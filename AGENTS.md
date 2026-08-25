# Insurgo

Marketing website + AI chat for a systems-engineering studio, plus WhatsApp integration backends. Active code lives under `Live/`; `old/` is archived and not developed.

## Cursor Cloud specific instructions

### Services and how to run them

Package manager is **npm** (Node 22 works). There is **no lint or test setup** in the active projects (`Live/app new`, `Live/whatsapp-bridge`) — only the archived `old/` apps have ESLint.

| Service | Dir | Run (dev) | Port | Notes |
|---|---|---|---|---|
| Website (React/Vite) — core product | `Live/app new` | `npm run dev` | 5174 | Standard Vite dev. Commands are in `package.json`. |
| Website + serverless API | `Live/app new` | `npx netlify-cli dev` (aka `npm run dev:netlify`) | 8888 | Wires Vite + `netlify/functions/*` (`/api/chat`, WhatsApp proxies). `netlify-cli` is not a dep; `npx` fetches it on first use. |
| WhatsApp bridge (Baileys) | `Live/whatsapp-bridge` | `npm run dev` | 8787 | Needs `.env` (`cp .env.example .env`). |
| Hermes gateway (production) | `Live/whatsapp-bridge/hermes` | Docker build from `hermes/Dockerfile` | — | Production-only Python worker (Render). Heavy; not part of normal local dev. |

### Non-obvious caveats

- **Chat works without any API key.** Running `npm run dev` (Vite only) serves the full site, but `/api/chat` is not available, so the chat UI gracefully falls back to a canned "sample response" and shows the note *"Live endpoint unreachable — showing a sample response."* This is expected, not a bug (see `Live/app new/README.md` and the fallback in `src/components/ChatShowcase.jsx`).
- **Real AI replies require two things:** run `npx netlify-cli dev` (so `/api/chat` exists) **and** set `OPENROUTER_API_KEY` (in `Live/app new/.env.local`, from `.env.example`). Without the key the function returns a 500 "OPENROUTER_API_KEY is not configured". Optional `OPENROUTER_MODEL` (default `anthropic/claude-3.5-sonnet`).
- **WhatsApp bridge starts and stays "not connected" until paired.** On boot it exposes `/health`, `/status`, `/connect`, `/qr`, `/send`, `/events` and generates a QR (`/status` → `hasQr:true`). Actually linking requires scanning the QR with a real WhatsApp account (external), so local dev normally stops at "QR ready".
- **WhatsApp admin panel** is reached at `http://localhost:8888/?waAdmin=1` (needs `netlify dev` + the bridge running, with `WA_BRIDGE_URL=http://localhost:8787`). The public "Contact on WhatsApp" button just opens a `wa.me` deep link — no backend send.
- The Vite server proxies `/api` → `http://localhost:8888`, so run `netlify dev` alongside `npm run dev` if you want live API calls without using the 8888 URL directly.
