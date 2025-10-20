# Maxwell Leadership Monorepo

This repo contains a Vite + React + TypeScript web app and a Node/Express API gateway with REST + SSE proxying. It’s containerized for dev/staging and ready for production migration.

## Environments

- Root `.env` is used by the API (CORS, Brain/HF tokens). Example keys:
  - BRAIN_BASE_URL, BRAIN_API_KEY
  - HF_TTS_URL, HF_API_TOKEN
  - CORS_ORIGINS (comma-separated origins)
- Web env is passed as Vite vars:
  - VITE_API_BASE_URL, VITE_SSE_BASE_URL

## Local Dev (containers + hot reload)

The dev profile runs the API in watch mode and Vite dev server on LAN.

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml --profile dev up --build
```

Open the app:
- Web (Vite): http://localhost:5173
- API: http://localhost:8080

Tip: iPhone on the same Wi‑Fi can access via your Mac IP (e.g., http://192.168.x.x:5173). Ensure CORS_ORIGINS includes that origin.

## Staging (production-like images)

Build and run production images locally:

```bash
docker compose -f docker-compose.staging.yml --profile staging up --build -d
```

Open the app:
- Web (static): http://localhost:3000
- API (container): http://localhost:8081
- HTTPS proxy (Caddy): https://localhost:8443

The HTTPS proxy routes:
- `/api/*` → API
- everything else → Web

Override API/Web base URLs for the built web image (defaults point to the HTTPS proxy):

```bash
VITE_API_BASE_URL=https://your-api.example.com \
VITE_SSE_BASE_URL=https://your-api.example.com \
docker compose -f docker-compose.staging.yml --profile staging up --build -d
```

## CI/CD to GHCR

The included workflow builds/pushes images to GHCR with metadata-based tags.
- API: `ghcr.io/<repo>-api`
- Web: `ghcr.io/<repo>-web`

It uses the repo root as build context with per-app Dockerfiles so TypeScript settings are available during builds.

## Notes

- Voice chat uses SSE only (no websockets) and logs to an in-memory ring buffer exposed at `/api/events`.
- For iPhone mic access, use the built-in HTTPS proxy:
  - Trust the local CA once: `./scripts/trust-caddy-cert.sh` (requires `brew install mkcert`)
  - On LAN, set: `export LAN_HOST=$(ipconfig getifaddr en0).sslip.io` and open `https://$LAN_HOST:8443` on iPhone.
  - Ensure `CORS_ORIGINS` includes `https://$LAN_HOST:8443`.

# John Maxwell Voice — Monorepo (Web + API)

This repo contains:

- apps/web — Vite + React + TS frontend
- apps/api — Node/Express API gateway (REST + SSE) proxying to your Brain
- packages/shared — shared types

## Quick start (local)

- Install pnpm (recommended) or npm
- Install deps per workspace
- Run both apps in dev

```sh
pnpm install
pnpm -w run dev
```

Open http://localhost:3000 for web, API on http://localhost:8081 in staging, or use https://localhost:8443 via the proxy.

## Docker

- Dev profile

```sh
docker compose --profile dev up --build
```

- Staging profile (detached)

```sh
docker compose --profile staging up -d --build
```

## Env vars

Copy `.env.example` to `.env` and set:

- BRAIN_BASE_URL, BRAIN_API_KEY
- HF_TTS_URL, HF_API_TOKEN (if using HF directly)
- VITE_API_BASE_URL, VITE_SSE_BASE_URL for frontend

## Notes

- No database; the API gateway maintains an in-memory ring buffer with TTL for events.
- SSE only (no WebSocket). UI streams tokens and plays TTS on completion.
  # Voice Interaction Components

  This is a code bundle for Voice Interaction Components. The original project is available at https://www.figma.com/design/gvSjU0lwK9k96fNiYzngjV/Voice-Interaction-Components.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  