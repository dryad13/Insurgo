# Remaining upgrade features — implementation plan

**Branch:** `US-Build`  
**Date:** 10 December 2026  
**Source:** unbuilt items from the Website Upgrade Change Document, checked against the current Astro site.

This is only the leftover work. Phase 0 security, Astro/SEO, US-first copy, intake schema, chat demo, `/demo`, legal pages, and the compact method row are already in.

Stay on **Render** (static site + `insurgo-api` + Hermes worker). Do not migrate to Netlify. Do not invent clients, metrics, testimonials, or prices. Do not restore the tall sticky Track/Optimize/Automate card.

---

## What you need to supply

Several slices cannot ship honestly without a decision or an asset. Until then, skip that slice rather than guessing.

| Blocker | Needed for | Default if unanswered |
|---|---|---|
| Booking URL (Cal.com or Calendly) | Calendar after intake, WhatsApp booking tool | Keep “we reply with a time”; no embed |
| Response-time sentence you will keep | Trust copy | Do not promise a number of hours/days |
| `TURNSTILE_SECRET` + `PUBLIC_TURNSTILE_SITE_KEY` | Bot check on the form | Form stays email-backup; production already fail-closed |
| `PUBLIC_WHATSAPP_E164` | WhatsApp CTA on chat and intake | Hide WhatsApp buttons |
| Founder name, one photo, 3–5 working principles | About section | Keep current unnamed About |
| Plausible domain | Analytics | Leave hook unused |
| Confirm old phone numbers are private | Git-history rewrite | Leave history as-is |
| Email send path (Resend API key, or SMTP) | Team notify on intake | Log + JSON file only |

Secrets stay in env / Render. Never `PUBLIC_` for private keys.

---

## Order

Do A then B. C and D can run in parallel after A. E after A so events exist. F is independent. G last.

```
A Intake that actually reaches you
B Trust content (needs your copy)
C Hero scene (sale loop + a11y list)
D Light motion (spotlight only)
E Analytics, Sentry, CI
F Hermes public-tool enforcement
G Docs + leftover a11y
```

---

## Slice A — Intake that reaches you

Highest conversion gap. The form validates and writes JSON; production Turnstile fail-closes; the page never loads a widget, nobody is emailed, and booking is `#intake`.

### A1. Turnstile on the form

- Load the Cloudflare widget in `IntakeForm.jsx` when `PUBLIC_TURNSTILE_SITE_KEY` is set.
- Pass the token in the existing `turnstileToken` field.
- Keep server `verifyTurnstile` fail-closed when `TURNSTILE_SECRET` is set.
- Local without keys: skip widget; API already returns a friendly error in production and can keep the local skip only if `NODE_ENV === 'development'` **and** secret unset — document that in README.
- CSP already allows `challenges.cloudflare.com`.

**Done when:** a real submit in production includes a Turnstile token; bots without it get 400; the widget is labelled and keyboard reachable.

### A2. Response-time copy

- One sentence in `CONTENT.cta` / `CONTENT.intake` / success state, only after you name a promise you keep.
- Example shape if you approve it: “We reply within one US business day.”

**Done when:** the same sentence appears on the form, success state, and FAQ “How do we start?”

### A3. Calendar after success

- Set `PUBLIC_BOOKING_URL` on the static site and API.
- Success card already shows “Open the booking calendar” when the URL is `http(s)`.
- Do **not** iframe Cal.com/Calendly until CSP `frame-src` is updated for that host.
- First ship: link out. Embed is a follow-up.

**Done when:** a successful intake shows a working calendar link; without the env var, success copy still stands alone.

### A4. Notify the team

Keep JSON files in `INTAKE_DIR` as the source of truth (Render disk or a bucket later).

Add a notifier in `api/lib/intakeHandler.js` after `persist()`:

1. **Email** — `INTAKE_NOTIFY_EMAIL` via Resend (`RESEND_API_KEY`) or SMTP. Subject: `Audit request — {businessType} — {name}`. Body is the record, no secrets.
2. **WhatsApp** — optional POST to the existing bridge `/send` using `WA_BRIDGE_SECRET`, only if `INTAKE_NOTIFY_WA` is set. Failures log `intake_notify_fail`; the HTTP response to the visitor stays 200 if persist succeeded.

**Done when:** a test submit creates a JSON file and an email (or a logged skip if notify env is unset). Visitor never sees notify errors.

### A5. CRM later (do not block A1–A4)

Optional webhook `INTAKE_WEBHOOK_URL` (Notion/Airtable/Make). POST the same JSON. No extra product UI.

---

## Slice B — Trust content

Needs your words. Do not invent a biography or a photo.

### B1. Process timeline (audit → plan → build → handover)

New section between method and “How we work”, or replace the overlapping SystemCards carousel if it feels duplicate.

Four steps, each with **what the client keeps**:

| Step | Client gets |
|---|---|
| Audit | Map of how the business runs (free) |
| Plan | First piece to build, in writing |
| Build | That piece in use |
| Handover | They can run it without us in the room |

Copy in `src/content.js`. Accessible ordered list or cards. Not sticky, not 140vh.

**Done when:** all four steps are visible at once on desktop; none of the copy claims a public timeline length.

### B2. About

If you send a name, photo, and principles:

- Photo: AVIF + WebP + PNG fallback, explicit width/height, `alt` with the name.
- Principles: short list (async-first, own the system, automate last, etc.) — only true ones.
- Ownership guarantee already exists in Compare / FAQ; link it, do not duplicate a new legal claim.

If you do not send a photo: skip B2.

### B3. Demos on the homepage

A short “Try a sample” strip: POS/inventory sandbox → `/demo`, labelled Sample data. Placeholder card “Real work, when it is cleared to show” with no fake logo.

**Done when:** homepage links to `/demo`; `/demo` still has no backend.

### B4. On-page storage notice

Chat already has `storageNote`. Repeat one line near the intake form (“this request is stored so we can reply”). Privacy page stays the long version.

---

## Slice C — Hero “live system” scene

Current scene lights nodes on a timer. Caption and industry toggle exist. Duplicate HTML labels were removed on purpose.

### C1. Sale loop (~8 s)

In `HeroScene.jsx`, one cycle:

1. Sale node + caption `{qty} × {sku}`
2. POS ticket
3. Inventory count decrements in the caption
4. Low-stock node if stock crosses a threshold
5. Customer name
6. Sparkline: a tiny SVG path, not a screenshot of a product

Industry toggle still swaps Cafe / Retail / Repair sample SKUs. USD. Always “Sample data”.

Pause the interval when `document.hidden` or the scene is off-screen (the visibility listener is currently a no-op).

Reduced motion / `Save-Data`: paint the **last** frame (all nodes on, final caption), no interval.

### C2. Accessibility list

Restore a **visually hidden** `<ol>` of step names (`.sr-only`). Do not show it under the SVG.

**Done when:** screen readers get the steps; sighted users see labels once; tab-hidden pauses the loop.

### C3. Pointer-reactive grid (no new WebGL library)

Keep `ParticleField.jsx` (canvas 2D, DPR cap 1.5, IntersectionObserver). Add pointer offset for node positions; skip pointer on touch and reduced motion.

Do **not** add `ogl` or three.js unless canvas is visibly inadequate. Idle `import()` only if the field is split into its own module.

**Done when:** desktop pointer slightly shifts the field; phones and reduced motion stay static or slow.

---

## Slice D — Motion (keep it small)

Do not add Lenis. `html { scroll-behavior }` is intentionally instant so preview iframes do not feel like a reload.

Do not add page transitions or card tilt. Do not add a light theme (`prefers-color-scheme` stays dark).

### D1. Spotlight hover on service cards

- CSS radial highlight following `--mx` / `--my` on `pointermove`.
- Disable on `pointer: coarse` and `prefers-reduced-motion`.
- Apply to `.bento-grid .card` only.

### D2. Magnetic primary buttons

- Translate a few pixels toward the cursor on `Book a free audit` only.
- Same coarse/reduced-motion guards.
- Keyboard focus is a ring, not a magnet.

**Done when:** desktop hover is subtle; touch and reduced motion are unchanged.

---

## Slice E — Analytics, monitoring, CI

### E1. Plausible events

`PUBLIC_PLAUSIBLE_DOMAIN` already loads the script. Add `data-api` only if self-hosted.

Events (no PII): `cta_audit`, `cta_system`, `intake_start`, `intake_submit`, `chat_start`, `calendar_open`.

**Done when:** clicking those controls fires the event when Plausible is configured; no event when the domain is unset.

### E2. Sentry on `insurgo-api`

- `@sentry/node` in `api/server.js`.
- DSN from `SENTRY_DSN`.
- Scrub Authorization, tokens, intake email/phone, chat message bodies.

Uptime: Render health checks already hit `/health`. Optional Better Stack later; not in-repo.

### E3. CI

Add Origin/GitHub workflow on `US-Build` and PRs:

1. `npm ci` in `Live/app new`
2. `npm test`
3. `npm run lint`
4. `npm run build`
5. Lighthouse CI using existing `lighthouserc.json` (warn on perf, fail a11y &lt; 0.9)
6. axe on `/`, `/demo`, `/services/build` (playwright + `@axe-core/playwright`)
7. `gitleaks` or equivalent secret scan

Record **actual** Lighthouse mobile numbers in the PR, never a claimed score.

**Done when:** a failing test or axe violation blocks merge.

---

## Slice F — Hermes public-tool enforcement

Today `HERMES_PUBLIC_TOOLS` is an env string and a markdown policy. Hermes does not clearly filter tools in this repo.

- Locate the worker’s tool-dispatch (Docker image / Python).
- If sender E.164 ≠ `HERMES_ADMIN_E164`, allow only the comma-separated `HERMES_PUBLIC_TOOLS` list.
- Deny send / shell / filesystem / secrets / admin tools for everyone else.
- Log `hermes_tool_denied` with hashed sender, never the body.

**Done when:** a non-admin probe cannot invoke a send/admin tool; admin number still can.

---

## Slice G — Docs and leftover a11y

### G1. Maintenance guide

Add `Live/app new/MAINTENANCE.md`:

- Copy lives in `src/content.js`; keep `api/lib/pitch.js` and the Hermes prompt in lockstep
- How to add a sample demo vs a cleared case study
- Env vars from `.env.example`
- Render services: website, api, hermes worker
- How to run and deploy

Fold a short pointer into root `README.md`.

### G2. Mobile menu focus trap

When `#mobile-nav` is open: trap Tab, Escape closes, restore focus to the toggle.

### G3. Contrast note

Button fill is dark text (`#140404`) on `#fb0c0c`. Re-check every pair with a contrast tool when D1/D2 add overlays. Put the measured ratios in the PR, not in marketing copy.

### G4. Admin auth

Keep `WA_ADMIN_TOKEN` on `/admin`. Do not add Netlify Identity. Optional later: HTTP Basic in front of `/admin` on Render. Out of scope unless the token-only page is leaking.

### G5. Unused files

Delete or stop shipping `Preloader.jsx`, `ScrollManager.jsx`, `ContactForm.jsx` if nothing imports them.

---

## Explicitly out of scope

- Netlify as the production host
- Git-history rewrite until phones are confirmed private
- Fake founding-client pricing or “limited spots”
- Restoring sticky 140vh Track/Optimize/Automate
- Full-screen Three.js, background video, custom cursor, Urdu/RTL
- Light theme
- Lenis smooth scroll
- CRM UI
- Signed-session admin (Render has no Netlify Identity)

---

## Suggested first PR

**A1 + A2 + A3** (Turnstile widget, optional promise sentence, calendar link) plus **C2** (sr-only hero steps) and **G5** (delete dead components).

That unblocks real intake without waiting on founder photo, Sentry, or Hermes internals.
