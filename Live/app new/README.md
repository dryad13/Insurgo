# Insurgo website (`Live/app new`)

Astro static site with React islands. US-first copy. Hosted on **Render** (not Netlify). Chat and intake run as a separate Render **web service**.

Insurgo is your own tech team, without hiring one — never an agency. Do not invent clients, metrics, testimonials, or prices.

## Run locally

```bash
cd "Live/app new"
npm install
cp .env.example .env          # optional
npm run dev                   # http://127.0.0.1:4327
```

Section and card entry motion uses `@astroanimate/core` (`FadeInText`, `ScaleIn`) via `src/components/Reveal.astro` and `RevealScale.astro`. The package peers Astro 4–6; this site is Astro 7, so `.npmrc` sets `legacy-peer-deps=true`. Hero stays unwrapped so the first screen does not wait on a scroll observer.

The site builds real HTML for `/`, `/packages`, `/about`, `/for/{no-tech-team,startups}`, `/services/{build,design,grow,operate}`, `/demo`, `/privacy`, `/terms`. Chat falls back to a sample reply if `/api/chat` is down or the caller is not a signed-in viewer. Paid model calls never run for anonymous visitors.

## Live API (chat + intake)

```bash
# terminal 2
cd "Live/app new"
OPENROUTER_API_KEY=… node api/server.js   # :8788
```

Astro’s Vite proxy forwards `/api` to `http://127.0.0.1:8788`. Without a key, or without a signed-in viewer, chat shows the sample response.

Intake posts to `/api/intake`. Turnstile is required in production (`TURNSTILE_SECRET`). Locally it is skipped if the secret is unset. The public mailto backup stays `corporate@insurgo.systems`. After a lead is stored, the API emails a private inbox (`INTAKE_NOTIFY_EMAIL`) via Resend (`RESEND_API_KEY`) or SMTP (`SMTP_HOST` / `SMTP_USER` / `SMTP_PASS`). That address is never sent to the browser. Without a send path, the API still writes JSON under `INTAKE_DIR` and logs `notify: no_transport`. Set the mail env on the **insurgo-api** Render service, not in chat.

## WhatsApp

The public site only opens `wa.me` when `PUBLIC_WHATSAPP_E164` is set. It never talks to the Baileys bridge.

Bridge mutating routes require `WA_BRIDGE_SECRET`. The unlinked `/admin` page requires `WA_ADMIN_TOKEN` on every call. There is no `?waAdmin=1`.

## Production (Render)

- **insurgo-website** — this Astro static build (`dist/`).
- **insurgo-api** — `node api/server.js` (`/api/chat`, `/api/intake`, authenticated WhatsApp proxies).
- **insurgo-hermes-gateway** — WhatsApp worker, no public HTTP.

Point the static site at the API with same-origin rewrites or `PUBLIC_API_URL`.

## Scripts

| Script | What |
|---|---|
| `npm run dev` | Astro on 4327 |
| `npm run dev:api` | Render API locally |
| `npm run build` | Static output to `dist/` |
| `npm test` | Auth, rate limit, intake validation |
| `npm run lint` | ESLint |

## Copy source

`src/content.js` is the site copy. Keep `api/lib/pitch.js` and `Live/whatsapp-bridge/hermes/insurgo-system-prompt-v1.1.md` in lockstep with `PITCH` / `CHAT_SYSTEM_PROMPT`.
