import { writeFile, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { json, clientIp, logAbuse, isCrossSiteWrite } from './security.js';
import { consumeIntakeBudget, INTAKE_LIMITS } from './rateLimit.js';
import { notifyIntake } from './intakeNotify.js';

// 'no-tech' and 'startup' match the current form. The older ids stay valid for links already sent.
const BUSINESS_TYPES = new Set([
  'no-tech',
  'startup',
  'cafe',
  'retail',
  'repair',
  'clinic',
  'other',
]);
const CONTACT_PREFS = new Set(['email', 'whatsapp', 'call']);

export function validateIntake(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid JSON body', status: 400 };
  }
  if (typeof body.company === 'string' && body.company.trim()) {
    return { error: 'ignored', status: 204 };
  }
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const businessType =
    typeof body.businessType === 'string' ? body.businessType.trim().toLowerCase() : '';
  const pain = typeof body.pain === 'string' ? body.pain.trim() : '';
  const contactPref =
    typeof body.contactPref === 'string' ? body.contactPref.trim().toLowerCase() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';

  if (name.length < 2 || name.length > 80) {
    return { error: 'Please enter your name.', status: 400 };
  }
  if (!BUSINESS_TYPES.has(businessType)) {
    return { error: 'Please choose a business type.', status: 400 };
  }
  if (pain.length < 8 || pain.length > 2000) {
    return { error: 'Tell us the biggest pain in a sentence or two.', status: 400 };
  }
  if (!CONTACT_PREFS.has(contactPref)) {
    return { error: 'Please choose how we should reach you.', status: 400 };
  }
  if (contactPref === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: 'A valid email is required.', status: 400 };
    }
  }
  if ((contactPref === 'whatsapp' || contactPref === 'call') && phone.length < 7) {
    return { error: 'A phone number is required for that contact preference.', status: 400 };
  }

  return {
    record: {
      name,
      businessType,
      pain,
      contactPref,
      email: email || null,
      phone: phone || null,
      transcript: typeof body.transcript === 'string' ? body.transcript.slice(0, 4000) : null,
      at: new Date().toISOString(),
    },
  };
}

export async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) {
    return { ok: false, error: 'Intake protection is not configured. Email us instead.' };
  }
  if (!token) return { ok: false, error: 'Please complete the verification.' };
  const body = new URLSearchParams({
    secret,
    response: token,
    remoteip: ip,
  });
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
  });
  const data = await res.json().catch(() => ({}));
  if (!data.success) return { ok: false, error: 'Verification failed. Try again.' };
  return { ok: true };
}

async function persist(record) {
  const dir = process.env.INTAKE_DIR || join(process.cwd(), '.data', 'intake');
  await mkdir(dir, { recursive: true });
  const existing = await readdir(dir).catch(() => []);
  if (existing.length >= INTAKE_LIMITS.maxFiles) {
    const err = new Error('intake store full');
    err.code = 'INTAKE_FULL';
    throw err;
  }
  const file = join(dir, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`);
  const payload = JSON.stringify(record);
  if (payload.length > 12_000) {
    const err = new Error('intake too large');
    err.code = 'INTAKE_LARGE';
    throw err;
  }
  await writeFile(file, payload, 'utf8');
  return file;
}

export async function handleIntake(request) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }
  if (isCrossSiteWrite(request)) {
    return json({ error: 'Cross-site requests are not allowed.' }, 403);
  }

  const ip = clientIp(request);
  const budget = consumeIntakeBudget(ip);
  if (!budget.ok) {
    logAbuse('intake_rate_limit', ip, { reason: budget.reason });
    return json(
      { error: 'Too many requests. Email corporate@insurgo.systems instead.' },
      429,
      { 'Retry-After': String(budget.retryAfterSec) },
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON body' }, 400);
  }

  const parsed = validateIntake(body);
  if (parsed.status === 204) {
    return json({ ok: true }, 200);
  }
  if (parsed.error) return json({ error: parsed.error }, parsed.status);

  const turnstile = await verifyTurnstile(body.turnstileToken, ip);
  if (!turnstile.ok) {
    logAbuse('intake_turnstile', ip);
    return json({ error: turnstile.error }, 400);
  }

  try {
    await persist(parsed.record);
  } catch (err) {
    logAbuse('intake_persist', ip, { code: err?.code || 'fail' });
    return json(
      { error: 'Could not store that request. Email corporate@insurgo.systems instead.' },
      503,
    );
  }

  let notify = 'none';
  try {
    const notified = await notifyIntake(parsed.record);
    notify = notified.sent || notified.skipped || 'none';
  } catch (err) {
    notify = 'fail';
    logAbuse('intake_notify_fail', ip, { code: err?.code || 'fail' });
  }
  logAbuse('intake_ok', ip, { type: parsed.record.businessType, notify });

  return json({
    ok: true,
    message: 'Thanks. We’ll reply with a time for your free call.',
  });
}
