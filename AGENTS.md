# Insurgo

Marketing website + AI chat for a systems-engineering studio, plus WhatsApp integration backends. Active code lives under `Live/`; `old/` is archived and not developed.

The live marketing site is an **Astro** static build in `Live/app new`, hosted on **Render**. Chat and intake are a Render **web service** (`node api/server.js`). Do not migrate the public site to Netlify. Netlify config is leftover local/dev only.

Never call Insurgo an agency. Do not invent clients, metrics, testimonials, or prices. US-first copy (USD, American English); Pakistan is a secondary audience. The “owned by you, not rented” promise is only for Build and Operate.

## Cursor Cloud specific instructions

### Services and how to run them

Package manager is **npm** (Node 22 works).

| Service | Dir | Run (dev) | Port | Notes |
|---|---|---|---|---|
| Website (Astro + React islands) | `Live/app new` | `npm run dev` | 4327 | Static HTML per route. Proxies `/api` → `:8788`. |
| Chat / intake API | `Live/app new` | `npm run dev:api` | 8788 | Needs `OPENROUTER_API_KEY` for live chat. |
| WhatsApp bridge (Baileys) | `Live/whatsapp-bridge` | `npm run dev` | 8787 | Needs `.env` with `WA_BRIDGE_SECRET`. Default deny. |
| Hermes gateway (production) | `Live/whatsapp-bridge/hermes` | Docker from `hermes/Dockerfile` | — | Render **worker**, no public HTTP. |

### Non-obvious caveats

- **Chat works without any API key.** `npm run dev` serves the site; `/api/chat` is missing unless the API is running, so the chat UI falls back to a sample response and notes *"Live endpoint unreachable — showing a sample response."* That is expected.
- **Real AI replies** need `npm run dev:api` (or a deployed `insurgo-api`) **and** `OPENROUTER_API_KEY`. Optional `OPENROUTER_MODEL` (default `anthropic/claude-3.5-sonnet`). Chat is rate-limited per IP.
- **WhatsApp bridge** stays “not connected” until paired. `/health` is open. `/status`, `/qr`, `/connect`, `/send`, `/events` require `WA_BRIDGE_SECRET`. Public site never calls the bridge; `/admin` uses `WA_ADMIN_TOKEN`. There is no `?waAdmin=1`.
- **Hermes:** `GATEWAY_ALLOW_ALL_USERS=true` only opens pairing. Public senders are limited to `HERMES_PUBLIC_TOOLS` (read/discovery). Admin E.164 is env-only.
- Copy lives in `Live/app new/src/content.js`. Keep `api/lib/pitch.js` and the Hermes system prompt aligned with it.
- Lint: `npm run lint` in `Live/app new`. Tests: `npm test` (intake, chat validation, auth, rate limit).
