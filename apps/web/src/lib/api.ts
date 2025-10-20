import { env } from './env';

export type BrainEventType = 'start' | 'token' | 'done' | 'error';

export interface StartConversationResponse { id: string; [k: string]: any }

export async function startConversation(payload?: any): Promise<StartConversationResponse> {
  const r = await fetch(`${env.API_BASE_URL}/conversation/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload || {}),
  });
  if (!r.ok) throw new Error(`startConversation failed: ${r.status}`);
  return r.json();
}

export async function sendMessage(conversationId: string, payload: any & { sessionId?: string }) {
  const qp = payload?.sessionId ? `?sessionId=${encodeURIComponent(payload.sessionId)}` : '';
  const r = await fetch(`${env.API_BASE_URL}/conversation/${conversationId}/send${qp}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload || {}),
  });
  if (!r.ok) throw new Error(`sendMessage failed: ${r.status}`);
  return r.json();
}

export async function generateOneOff(payload: any) {
  const r = await fetch(`${env.API_BASE_URL}/generate`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
  });
  if (!r.ok) throw new Error(`generate failed: ${r.status}`);
  return r.json();
}

export async function getProfile() {
  const r = await fetch(`${env.API_BASE_URL}/profile`);
  if (!r.ok) throw new Error('profile fetch failed');
  return r.json();
}

export async function updateProfile(payload: any) {
  const r = await fetch(`${env.API_BASE_URL}/profile`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
  });
  if (!r.ok) throw new Error('profile update failed');
  return r.json();
}

export async function ttsSynthesize(text: string, voice?: string): Promise<Blob> {
  const r = await fetch(`${env.API_BASE_URL}/tts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, voice }),
  });
  if (!r.ok) throw new Error('tts failed');
  return r.blob();
}

export async function listEvents(sessionId: string) {
  const r = await fetch(`${env.API_BASE_URL}/api/events/${encodeURIComponent(sessionId)}`);
  if (!r.ok) throw new Error('events fetch failed');
  return r.json();
}

export async function logEvent(sessionId: string, type: 'message'|'tts'|'meta'|'error', payload: any) {
  const r = await fetch(`${env.API_BASE_URL}/api/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, type, payload }),
  });
  if (!r.ok) throw new Error('event log failed');
  return r.json();
}

export function openSSE(path: string, onEvent: (evt: { type: BrainEventType; data?: any }) => void) {
  let es: EventSource | null = null;
  let backoff = 1000;
  const url = path.startsWith('http') ? path : `${env.SSE_BASE_URL}${path}`;

  function connect() {
    es = new EventSource(url);
    es.addEventListener('start', (e) => onEvent({ type: 'start', data: safeParse((e as MessageEvent).data) }));
    es.addEventListener('token', (e) => onEvent({ type: 'token', data: safeParse((e as MessageEvent).data) }));
    es.addEventListener('done', (e) => onEvent({ type: 'done', data: safeParse((e as MessageEvent).data) }));
    es.addEventListener('error', (e) => onEvent({ type: 'error', data: safeParse((e as MessageEvent).data) }));
    es.onerror = () => {
      es?.close();
      es = null;
      setTimeout(connect, backoff);
      backoff = Math.min(backoff * 2, 15000);
    };
  }
  connect();
  return () => { es?.close(); es = null; };
}

function safeParse(s: any) { try { return JSON.parse(String(s)); } catch { return s; } }
