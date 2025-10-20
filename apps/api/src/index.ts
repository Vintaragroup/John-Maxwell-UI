import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import axios from 'axios';
import type { Request, Response } from 'express';
import { Readable } from 'stream';

type BrainEventType = 'start' | 'token' | 'done' | 'error';

interface SessionEvent {
  id: string;
  sessionId: string;
  createdAt: number;
  type: 'message' | 'tts' | 'meta' | 'error';
  payload: any;
}

const PORT = Number(process.env.PORT || 8080);
const BRAIN_BASE_URL = process.env.BRAIN_BASE_URL || '';
const BRAIN_API_KEY = process.env.BRAIN_API_KEY || '';
const HF_TTS_URL = process.env.HF_TTS_URL || '';
const HF_API_TOKEN = process.env.HF_API_TOKEN || '';

const CORS_ORIGINS = (process.env.CORS_ORIGINS || 'http://localhost:3000,http://localhost:5173')
  .split(',')
  .map((s) => s.trim());

// Axios instance for Brain
const brain = axios.create({
  baseURL: BRAIN_BASE_URL,
  headers: {
    'Authorization': BRAIN_API_KEY ? `Bearer ${BRAIN_API_KEY}` : undefined,
    'Content-Type': 'application/json',
  },
  timeout: 60_000,
});

// Simple in-memory ring buffer with TTL per session
const MAX_EVENTS = Number(process.env.BUFFER_MAX_EVENTS || 500);
const TTL_MS = Number(process.env.BUFFER_TTL_MS || 1000 * 60 * 60 * 6); // 6 hours
const sessions = new Map<string, { events: SessionEvent[]; lastAt: number }>();

function addEvent(sessionId: string, type: SessionEvent['type'], payload: any) {
  const now = Date.now();
  const bucket = sessions.get(sessionId) || { events: [], lastAt: now };
  const evt: SessionEvent = {
    id: `${sessionId}:${now}:${Math.random().toString(36).slice(2)}`,
    sessionId,
    createdAt: now,
    type,
    payload,
  };
  bucket.events.push(evt);
  if (bucket.events.length > MAX_EVENTS) bucket.events.splice(0, bucket.events.length - MAX_EVENTS);
  bucket.lastAt = now;
  sessions.set(sessionId, bucket);
}

// TTL cleanup
setInterval(() => {
  const now = Date.now();
  for (const [sid, bucket] of sessions) {
    if (now - bucket.lastAt > TTL_MS) sessions.delete(sid);
  }
}, 60_000).unref();

const app = express();

app.use(express.json({ limit: '1mb' }));
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (CORS_ORIGINS.includes(origin)) return cb(null, true);
    return cb(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 60_000, max: 200 }));

app.get('/health', (_req, res) => res.json({ ok: true }));

// Helper to forward requests to Brain
function forward(method: 'get'|'post', path: string, req: Request, res: Response) {
  const url = path;
  const headers = {
    ...(BRAIN_API_KEY ? { Authorization: `Bearer ${BRAIN_API_KEY}` } : {}),
    'Content-Type': 'application/json',
  };
  const config = { headers };
  const body = method === 'post' ? req.body : undefined;
  return brain[method](url, body, config)
    .then(r => res.status(r.status).set(r.headers as any).send(r.data))
    .catch(err => {
      const status = err.response?.status || 500;
      const data = err.response?.data || { error: err.message };
      res.status(status).json(data);
    });
}

// Parse and proxy SSE
async function proxySSE(targetUrl: string, req: Request, res: Response, sessionId?: string) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no', // for nginx
  });

  const controller = new AbortController();
  req.on('close', () => controller.abort());

  try {
    const response = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        ...(BRAIN_API_KEY ? { Authorization: `Bearer ${BRAIN_API_KEY}` } : {}),
        'Accept': 'text/event-stream',
      },
      signal: controller.signal,
    } as any);

    if (!response.ok || !response.body) {
      res.write(`event: error\n`);
      res.write(`data: ${JSON.stringify({ message: 'Upstream SSE failed', status: response.status })}\n\n`);
      res.end();
      return;
    }

    const readable = Readable.fromWeb(response.body as any);
    let buffer = '';
    readable.on('data', (chunk) => {
      buffer += chunk.toString();
      const parts = buffer.split('\n\n');
      buffer = parts.pop() || '';
      for (const part of parts) {
        // Each part may contain event: <type> and data: <json>
        let evt: BrainEventType | undefined;
        const dataLines: string[] = [];
        for (const line of part.split('\n')) {
          if (line.startsWith('event:')) evt = line.slice(6).trim() as BrainEventType;
          else if (line.startsWith('data:')) dataLines.push(line.slice(5).trim());
        }
        const dataRaw = dataLines.join('\n');
        let payload: any = undefined;
        try { payload = dataRaw ? JSON.parse(dataRaw) : undefined; } catch {}

        // Forward to client
        if (evt) res.write(`event: ${evt}\n`);
        if (dataRaw) res.write(`data: ${dataRaw}\n`);
        res.write('\n');

        // Mirror into buffer
        if (sessionId && evt) {
          const type: SessionEvent['type'] = evt === 'token' ? 'message' : evt === 'error' ? 'error' : 'meta';
          addEvent(sessionId, type, { evt, payload });
        }
      }
    });

    readable.on('end', () => res.end());
    readable.on('error', (e) => {
      res.write(`event: error\n`);
      res.write(`data: ${JSON.stringify({ message: String(e) })}\n\n`);
      res.end();
    });
  } catch (e: any) {
    res.write(`event: error\n`);
    res.write(`data: ${JSON.stringify({ message: String(e?.message || e) })}\n\n`);
    res.end();
  }
}

// REST proxies to Brain
app.post('/conversation/start', async (req, res) => {
  const r = await brain.post('/conversation/start', req.body);
  res.status(r.status).json(r.data);
});

app.post('/conversation/:id/send', async (req, res) => {
  const { id } = req.params;
  const r = await brain.post(`/conversation/${id}/send`, req.body);
  // log outbound user message to buffer if sessionId provided
  const sessionId = (req.query.sessionId as string) || req.body.sessionId;
  if (sessionId) addEvent(sessionId, 'message', { role: 'user', text: req.body?.text });
  res.status(r.status).json(r.data);
});

app.post('/generate', (req, res) => forward('post', '/generate', req, res));
app.get('/profile', (req, res) => forward('get', '/profile', req, res));
app.post('/profile', (req, res) => forward('post', '/profile', req, res));
app.post('/tts', async (req, res) => {
  // Prefer Brain /tts if base URL provided, else proxy to HF
  if (BRAIN_BASE_URL) return forward('post', '/tts', req, res);
  if (!HF_TTS_URL) return res.status(500).json({ error: 'No TTS configured' });
  try {
    const r = await axios.post(HF_TTS_URL, req.body, {
      headers: {
        ...(HF_API_TOKEN ? { Authorization: `Bearer ${HF_API_TOKEN}` } : {}),
        'Content-Type': 'application/json',
      },
      responseType: 'arraybuffer',
    });
    res.setHeader('Content-Type', r.headers['content-type'] || 'audio/mpeg');
    res.status(200).send(r.data);
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'TTS failed' });
  }
});
app.post('/generate/voice', (req, res) => forward('post', '/generate/voice', req, res));

// SSE proxies
app.get('/conversation/:id/stream', async (req, res) => {
  const { id } = req.params;
  const sessionId = (req.query.sessionId as string) || id;
  const url = `${BRAIN_BASE_URL}/conversation/${id}/stream`;
  proxySSE(url, req, res, sessionId);
});

app.get('/generate/stream', async (req, res) => {
  const sessionId = (req.query.sessionId as string) || 'generate';
  const url = `${BRAIN_BASE_URL}/generate/stream`;
  proxySSE(url, req, res, sessionId);
});

// Events API for dashboards
app.get('/api/events/:sessionId', (req, res) => {
  const sid = req.params.sessionId;
  const bucket = sessions.get(sid);
  res.json({ sessionId: sid, events: bucket?.events || [] });
});

app.post('/api/events', (req, res) => {
  const { sessionId, type, payload } = req.body || {};
  if (!sessionId) return res.status(400).json({ error: 'sessionId required' });
  addEvent(String(sessionId), type || 'meta', payload || null);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on :${PORT}`);
});
