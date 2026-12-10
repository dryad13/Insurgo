import { createHash, timingSafeEqual } from 'node:crypto';
import { consumeAdminAuthBudget } from './rateLimit.js';

export const PRODUCTION_ORIGIN = 'https://insurgo.systems';

export function parseOriginList(raw) {
  const extras = String(raw || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const origins = new Set([PRODUCTION_ORIGIN, ...extras]);
  if (process.env.NODE_ENV === 'development') {
    origins.add('http://localhost:4321');
    origins.add('http://127.0.0.1:4321');
    origins.add('http://localhost:4327');
    origins.add('http://127.0.0.1:4327');
    origins.add('http://localhost:8888');
    origins.add('http://localhost:5174');
    origins.add('http://127.0.0.1:5174');
  }
  return origins;
}

export function allowedOrigins() {
  return parseOriginList(process.env.FRONTEND_ORIGIN);
}

export function isLocalhostOrigin(origin) {
  try {
    const u = new URL(origin);
    return u.hostname === 'localhost' || u.hostname === '127.0.0.1';
  } catch {
    return false;
  }
}

export function corsHeaders(request, { methods = 'GET,POST,OPTIONS' } = {}) {
  const origin = request.headers.get('origin') || '';
  const allowed = allowedOrigins();
  const ok =
    allowed.has(origin) ||
    (process.env.NODE_ENV === 'development' && isLocalhostOrigin(origin));
  if (!ok) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': methods,
    'Access-Control-Allow-Headers':
      'Content-Type, X-WA-Bridge-Secret, X-WA-Admin-Token',
    'Access-Control-Max-Age': '600',
    Vary: 'Origin',
  };
}

export function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...extra,
    },
  });
}

export function withCors(request, response) {
  const headers = corsHeaders(request);
  const next = new Headers(response.headers);
  for (const [k, v] of Object.entries(headers)) next.set(k, v);
  return new Response(response.body, { status: response.status, headers: next });
}

/**
 * Block cross-site writes when the browser sends Sec-Fetch-Site.
 * Missing header is allowed (non-browser clients, curl, older browsers).
 */
export function isCrossSiteWrite(request) {
  if (request.method === 'GET' || request.method === 'HEAD' || request.method === 'OPTIONS') {
    return false;
  }
  const site = request.headers.get('sec-fetch-site');
  if (!site) return false;
  return site !== 'same-origin' && site !== 'none';
}

export function secretsEqual(provided, expected) {
  if (!expected || !provided) return false;
  const a = Buffer.from(String(provided));
  const b = Buffer.from(String(expected));
  if (a.length !== b.length) {
    const dummy = Buffer.alloc(b.length);
    timingSafeEqual(dummy, b);
    return false;
  }
  return timingSafeEqual(a, b);
}

export function requireBridgeSecret(request) {
  const expected = process.env.WA_BRIDGE_SECRET || '';
  if (!expected) {
    return json(
      { error: 'WhatsApp bridge is locked (WA_BRIDGE_SECRET is not configured).' },
      401,
    );
  }
  const provided =
    request.headers.get('x-wa-bridge-secret') ||
    request.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ||
    '';
  if (!secretsEqual(provided, expected)) {
    return json({ error: 'Unauthorized' }, 401);
  }
  return null;
}

export function requireAdminToken(request) {
  const expected = process.env.WA_ADMIN_TOKEN || '';
  if (!expected || expected.length < 20) {
    return json({ error: 'Admin is locked (WA_ADMIN_TOKEN is not configured).' }, 401);
  }
  const provided = request.headers.get('x-wa-admin-token') || '';
  if (secretsEqual(provided, expected)) return null;
  const ip = clientIp(request);
  const budget = consumeAdminAuthBudget(ip);
  if (!budget.ok) {
    logAbuse('admin_lockout', ip);
    return json({ error: 'Too many attempts. Try again later.' }, 429, {
      'Retry-After': String(budget.retryAfterSec),
    });
  }
  logAbuse('admin_auth_fail', ip);
  return json({ error: 'Unauthorized' }, 401);
}

/**
 * Hosting proxies append to X-Forwarded-For. The leftmost value is
 * client-controlled. Prefer X-Real-IP, then the rightmost forwarded hop.
 */
export function clientIp(request) {
  const real = request.headers.get('x-real-ip');
  if (real && real.trim()) return real.trim();
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const parts = forwarded
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length) return parts[parts.length - 1];
  }
  return 'unknown';
}

export function hashIp(ip) {
  return createHash('sha256').update(String(ip)).digest('hex').slice(0, 16);
}

export function logAbuse(kind, ip, extra = {}) {
  // Hashed IP only — never prompts, names, or emails.
  console.warn(
    JSON.stringify({
      t: new Date().toISOString(),
      kind,
      ip: hashIp(ip),
      ...extra,
    }),
  );
}
