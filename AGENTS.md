# Base44 Dev Environment

## Stack
- Vite 7 + React 19 + TypeScript (client-side only, no backend, no database).
- Pure browser app: SHA-256 hashing and a deterministic governance reducer run client-side. No external services or secrets required.

## Run
- `docker compose -f docker-compose.base44.yml up -d` — runs `npm install` then `vite` (dev server with HMR) from a bind-mounted `node:22` image.
- Web entry point is on host port 3000 (mapped to Vite's 5173).

## Dev server config
- `vite.config.ts` sets `server.host: true` and `allowedHosts: true` so the preview's external hostname is accepted. This file was added for Base44; keep it.

## Verify
- `curl -sf -H "Host: external-preview.example.com" http://localhost:3000/` returns the app HTML.
- `curl -sf http://localhost:3000/src/main.tsx` returns live source (confirms dev mode, not a prebuilt bundle).

## Tests
- `npm test` (vitest), `npm run typecheck`, `npm run build`.
