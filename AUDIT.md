# Insurgo security and integrity audit

**Branch:** `US-Build` (cut from `site-evolution` at `caf714f`)  
**Date:** 9 December 2026  
**Scope:** this repository only. The uploaded PDF did not inspect these files.

Production at [insurgo.systems](https://insurgo.systems) is a **Render static site** (`insurgosystems.onrender.com`, Cloudflare in front). `GET /api/chat` is 404 in production. Netlify functions in this repo were never what that domain ran. Hermes (`insurgo-hermes-gateway`) is a Render **worker** (no public HTTP).

This document records what was true **before** the Phase 0 fixes on `US-Build`, then what we locked.

---

## Findings (with file/line evidence)

### 1. WhatsApp proxies have no authentication

`Live/app new/netlify/functions/_whatsappBridge.js` only forwards to `WA_BRIDGE_URL`. There is no shared secret, header check, or origin check.

Callers that inherit this:

| File | Route | Lines |
|---|---|---|
| `Live/app new/netlify/functions/whatsapp-send.js` | `POST /api/whatsapp-send` | 1–32 |
| `Live/app new/netlify/functions/whatsapp-connect.js` | `POST /api/whatsapp-connect` | 1–25 |
| `Live/app new/netlify/functions/whatsapp-qr.js` | `GET /api/whatsapp-qr` | 1–25 |
| `Live/app new/netlify/functions/whatsapp-status.js` | `GET /api/whatsapp-status` | 1–25 |

Anyone who can hit those URLs can pair a WhatsApp session, read the QR, and send messages.

**Remediation:** `WA_BRIDGE_SECRET` required. Constant-time compare on every `/api/whatsapp-*` handler and on the bridge `/send`, `/qr`, `/connect`, `/status`, `/events`. Default deny if the secret is unset.

### 2. Bridge CORS defaults to `*`

`Live/whatsapp-bridge/src/server.js` lines 8–13:

```js
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || '*',
}));
```

`.env.example` documents `FRONTEND_ORIGIN=http://localhost:8888` but production can fall back to `*`.

**Remediation:** default origin is `https://insurgo.systems`. Localhost is allowed only when `NODE_ENV !== 'production'`. Unknown origins get no CORS grant.

### 3. Admin UI gated by a query string

`Live/app new/src/components/ChatShowcase.jsx` lines 95–98:

```js
const params = new URLSearchParams(window.location.search);
setIsWaAdmin(params.get('waAdmin') === '1');
```

`?waAdmin=1` exposes QR, connect, and send controls in the public chat island.

**Remediation:** query-string gate removed. Admin panel is a separate `/admin` page that requires `X-WA-Admin-Token` (env `WA_ADMIN_TOKEN`) on every bridge call. Not linked from the public nav.

### 4. Chat has no rate limit

`Live/app new/netlify/functions/chat.js` (`export default` from line 50) accepts any POST with a message. Length is capped (lines 24–25, 87–91) but there is no per-IP or daily budget. Failed upstream bodies are returned as `detail` (line 122), which can leak provider errors.

**Remediation:** per-IP sliding window + daily budget; 429 with a human message; log hashed IP + count, never the prompt. Strip upstream `detail` from client responses.

### 5. Chat system prompt disagrees with the site

`chat.js` lines 11–22 still describe “autonomous AI systems that replace manual growth operations”. Site copy in `Live/app new/src/content.js` is the four-division embedded tech team.

**Remediation:** one pitch module (`src/content.js` → `PITCH` / `CHAT_SYSTEM_PROMPT`). Chat API and Hermes prompt import or duplicate that string.

### 6. Hardcoded phone numbers

| Number | Where |
|---|---|
| `+16862046914` | `ChatShowcase.jsx` line 12–13 (`WHATSAPP_CONTACT_NUMBER`) |
| `+923333728901` | `render.yaml` `HERMES_ADMIN_E164`; `Live/whatsapp-bridge/hermes/.env.render.example` line 14; `public-admin-tool-policy.md` line 11 |

Git history is **not** rewritten unless those numbers are confirmed private.

**Remediation:** `PUBLIC_WHATSAPP_E164` / `HERMES_ADMIN_E164` env only. Examples use placeholders.

### 7. Hermes public tool policy is documentation, not enforcement

`Live/whatsapp-bridge/hermes/public-admin-tool-policy.md` lines 3–5: Hermes does not read `HERMES_ADMIN_E164`. `render.yaml` sets `GATEWAY_ALLOW_ALL_USERS=true` (lines 40–44) and comments that this is enough for an open public bot.

**Remediation:** `GATEWAY_ALLOW_ALL_USERS=true` is not sufficient. Public senders get a **read/discovery allowlist** only (`HERMES_PUBLIC_TOOLS`). Send/admin/shell tools stay off that list. Admin E.164 stays in env.

### 8. Secrets in git examples / comments

`OPENROUTER_API_KEY` is correctly env-only in `chat.js` line 58. Bridge has no secret at all (finding 1). Render blueprint stores admin phone in plaintext.

**Remediation:** `.env.example` files list names, never live values. Phones are env.

### 9. No security headers on the static site

The Vite `index.html` and `render.yaml` static service (`insurgo-website`, `render.yaml` lines 4–21) do not set CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, or `frame-ancestors`.

**Remediation:** `public/_headers` (copied into `dist/`) plus Render header notes.

### 10. SPA HTML for crawlers

`Live/app new/index.html` is a shell (`#root`). `scripts/prerender-routes.mjs` only injects noscript HTML for service routes. Marketing copy is not in the first HTML response.

**Remediation (Phase 1):** Astro static output, real HTML per route. Website **stays on Render**. Chat/intake move to a Render **web service**.

---

## Phase 0 lock list

- [x] Shared secret on WhatsApp proxies and bridge mutating routes; default deny
- [x] CORS locked to `https://insurgo.systems` (+ localhost in development)
- [x] `?waAdmin=1` removed
- [x] `/api/chat` per-IP + daily budget, length/type checks, friendly 429
- [x] Hermes public tool allowlist documented as required; admin E.164 in env
- [x] Phones and keys in env; `.env.example` updated; **no** git-history rewrite
- [x] Security headers for the static publish directory
- [x] This audit file

---

## What we did not do

- Did not rewrite git history for phone numbers
- Did not move the marketing site off Render to Netlify
- Did not delete the Hermes worker
- Did not invent clients, metrics, or testimonials
