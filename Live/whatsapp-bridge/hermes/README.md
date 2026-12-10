# Hermes + OpenRouter + WhatsApp on Render

This runbook is the production path for Insurgo's Phase 1 rollout.

## Scope

- Use Hermes native WhatsApp gateway (Hermes internally uses a Baileys-based session layer).
- Use OpenRouter as the model provider.
- Deploy on Render with persistent storage for WhatsApp session state.
- Keep existing legacy bridge untouched during this phase.
- Run with open public ingress and role-based tool restrictions.

## Prerequisites

- Render account and project
- OpenRouter API key
- WhatsApp number to pair (`PUBLIC_WHATSAPP_E164` / Render env — do not commit live numbers)
- Admin phone (`HERMES_ADMIN_E164` in Render env)

## 1) Render service setup

Use Render Blueprint with root [`render.yaml`](../../../render.yaml)
for both website and Hermes worker, or use local [`render.yaml`](./render.yaml)
for Hermes-only provisioning, or create the service manually:

- Runtime: Docker
- Disk: mounted at `/var/lib/hermes`
- Instances: `1` (single instance until session stability is proven)
- Health check: process-level/log-based (WhatsApp messaging has no simple public probe endpoint by default)

## 2) Environment variables

Start from [`./.env.render.example`](./.env.render.example) and set real values in Render:

- `OPENROUTER_API_KEY`
- `WHATSAPP_ENABLED=true`
- `GATEWAY_ALLOW_ALL_USERS=true` (opens pairing only — **not** full tool access)
- `HERMES_PUBLIC_TOOLS=capture_prospect,log_discovery,send_booking_link,mark_status,escalate_to_human`
- `HERMES_ADMIN_E164` (admin override, env only)
- `WHATSAPP_ALLOWED_USERS` optional (admins/operators only when needed)
- `HERMES_HOME`
- `XDG_CONFIG_HOME`

Role behavior:

- Unknown/public numbers: `HERMES_PUBLIC_TOOLS` only (read/discovery).
- Number matching `HERMES_ADMIN_E164`: full admin toolset.
- Any extra numbers in allowlist: operator access as explicitly configured.
- Policy source of truth: [`public-admin-tool-policy.md`](./public-admin-tool-policy.md)

## 3) First boot and pairing

After deploy, run one-time pairing from Render shell:

```bash
hermes whatsapp
```

Then complete QR/device pairing from WhatsApp Business.

If your Render service does not support one-off jobs/shell reliably, use startup
env controls as a fallback:

- Set `HERMES_ONE_OFF_COMMAND="hermes whatsapp"` and redeploy once.
- Watch logs and scan QR.
- Then clear `HERMES_ONE_OFF_COMMAND` and redeploy for normal gateway startup.

Alternative debug mode:

- Set `HERMES_PAUSE_START=true` to keep container running without launching the gateway.
- Open shell, run manual commands, then unset and redeploy.

Important safety behavior:

- Pair Hermes as a linked device session.
- Do not re-register the WhatsApp number on a new primary device.

## 4) Start messaging gateway

In **this** Docker/Render image, the container entrypoint runs `hermes gateway` in the **foreground** (see [`start.sh`](./start.sh)). That is the correct form for PID 1.

In a shell on the worker, you can do the same:

```bash
hermes gateway
```

`hermes gateway start` is for hosts where you have run `hermes gateway install` and have **systemd** (Linux) or **launchd** (macOS) managing a long-lived service. The slim image does not use that path.

Once running, send a test message and confirm a reply.

## 5) OpenRouter model selection

Run:

```bash
hermes model
```

Choose provider/model via OpenRouter. For production, **pin a known-stable model** (including non-free if needed) — free tiers can 503 or drop streams under load, which is painful on WhatsApp.

Full Insurgo WhatsApp **system prompt** (v1.1) lives in [`insurgo-system-prompt-v1.1.md`](./insurgo-system-prompt-v1.1.md); install it on the worker per [`../../hermes-ops-notes.md`](../../hermes-ops-notes.md).

## 6) Ops controls (minimum)

- Restart command: Render service restart
- Logs: Render logs + Hermes runtime output
- Recovery: verify session survives restart (see acceptance checklist)

## 7) Non-goals in Phase 1

- No MemPalace write-path integration yet
- No autonomy beyond defined public/admin tool matrix
- No multi-instance gateway scaling

## 8) Promotion gate to Phase 2

Phase 1 must pass all checks in [`phase1-acceptance.md`](./phase1-acceptance.md).
