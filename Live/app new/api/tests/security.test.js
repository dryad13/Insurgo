import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  secretsEqual,
  parseOriginList,
  PRODUCTION_ORIGIN,
  isCrossSiteWrite,
  clientIp,
  requireBridgeSecret,
  requireAdminToken,
} from '../lib/security.js';
import { handleChat, validateChatBody } from '../lib/chatHandler.js';
import { isPaidChatAllowed } from '../lib/pitch.js';
import {
  consumeChatBudget,
  consumeIntakeBudget,
  resetRateLimits,
  CHAT_LIMITS,
  INTAKE_LIMITS,
} from '../lib/rateLimit.js';
import { validateIntake, verifyTurnstile } from '../lib/intakeHandler.js';

test('secretsEqual is constant-time-ish and rejects mismatches', () => {
  assert.equal(secretsEqual('abc', 'abc'), true);
  assert.equal(secretsEqual('abc', 'abd'), false);
  assert.equal(secretsEqual('', 'abc'), false);
  assert.equal(secretsEqual('abc', ''), false);
  assert.equal(secretsEqual(null, 'x'), false);
});

test('CORS origin list always includes production', () => {
  const set = parseOriginList('');
  assert.equal(set.has(PRODUCTION_ORIGIN), true);
});

test('cross-site writes with Sec-Fetch-Site=cross-site are refused', () => {
  const req = new Request('https://insurgo.systems/api/chat', {
    method: 'POST',
    headers: { 'sec-fetch-site': 'cross-site' },
  });
  assert.equal(isCrossSiteWrite(req), true);
  const same = new Request('https://insurgo.systems/api/chat', {
    method: 'POST',
    headers: { 'sec-fetch-site': 'same-origin' },
  });
  assert.equal(isCrossSiteWrite(same), false);
  const missing = new Request('https://insurgo.systems/api/chat', { method: 'POST' });
  assert.equal(isCrossSiteWrite(missing), false);
});

test('chat validation rejects empty and oversized messages', () => {
  assert.equal(validateChatBody({}).error, 'message is required');
  const long = 'x'.repeat(CHAT_LIMITS.maxContent + 1);
  assert.match(validateChatBody({ message: long }).error, /too long/);
  const ok = validateChatBody({ message: 'hello', history: [{ role: 'user', content: 'hi' }] });
  assert.equal(ok.message, 'hello');
  assert.equal(ok.history.length, 1);
});

test('chat rate limit trips after hourly budget', () => {
  resetRateLimits();
  const ip = '203.0.113.9';
  for (let i = 0; i < CHAT_LIMITS.perHour; i += 1) {
    assert.equal(consumeChatBudget(ip).ok, true);
  }
  const blocked = consumeChatBudget(ip);
  assert.equal(blocked.ok, false);
  assert.equal(blocked.reason, 'hourly');
});

test('intake schema requires name, type, pain, preference', () => {
  const bad = validateIntake({});
  assert.ok(bad.error);
  const honeypot = validateIntake({ company: 'bot', name: 'A' });
  assert.equal(honeypot.status, 204);
  const ok = validateIntake({
    name: 'Alex Rivera',
    businessType: 'cafe',
    pain: 'Tickets pile up after 5pm and nobody follows up.',
    contactPref: 'email',
    email: 'alex@example.com',
  });
  assert.ok(ok.record);
  assert.equal(ok.record.businessType, 'cafe');
});

test('intake accepts the current form options', () => {
  for (const businessType of ['no-tech', 'startup', 'other']) {
    const res = validateIntake({
      name: 'Alex Rivera',
      businessType,
      pain: 'We copy every order into a spreadsheet by hand.',
      contactPref: 'email',
      email: 'alex@example.com',
    });
    assert.ok(res.record, businessType);
    assert.equal(res.record.businessType, businessType);
  }
});

test('bridge secret default deny when unset', () => {
  const prev = process.env.WA_BRIDGE_SECRET;
  delete process.env.WA_BRIDGE_SECRET;
  const req = new Request('http://x/send', { headers: { 'x-wa-bridge-secret': 'nope' } });
  const res = requireBridgeSecret(req);
  assert.equal(res.status, 401);
  if (prev !== undefined) process.env.WA_BRIDGE_SECRET = prev;
});

test('admin token rejects wrong value and short secrets', () => {
  process.env.WA_ADMIN_TOKEN = 'short';
  const short = requireAdminToken(
    new Request('http://x', { headers: { 'x-wa-admin-token': 'short' } }),
  );
  assert.equal(short.status, 401);
  process.env.WA_ADMIN_TOKEN = 'correct-token-value-ok';
  const bad = requireAdminToken(
    new Request('http://x', { headers: { 'x-wa-admin-token': 'wrong-token-value-ok' } }),
  );
  assert.equal(bad.status, 401);
  const good = requireAdminToken(
    new Request('http://x', { headers: { 'x-wa-admin-token': 'correct-token-value-ok' } }),
  );
  assert.equal(good, null);
});

test('client IP uses the rightmost forwarded hop', () => {
  const spoofed = new Request('http://x', {
    headers: { 'x-forwarded-for': '203.0.113.1, 10.0.0.8' },
  });
  assert.equal(clientIp(spoofed), '10.0.0.8');
  const real = new Request('http://x', {
    headers: { 'x-real-ip': '198.51.100.4', 'x-forwarded-for': '203.0.113.1' },
  });
  assert.equal(clientIp(real), '198.51.100.4');
});

test('intake rate limit trips after hourly budget', () => {
  resetRateLimits();
  const ip = '198.51.100.20';
  for (let i = 0; i < INTAKE_LIMITS.perHour; i += 1) {
    assert.equal(consumeIntakeBudget(ip).ok, true);
  }
  assert.equal(consumeIntakeBudget(ip).ok, false);
});

test('turnstile fails closed when the secret is missing', async () => {
  const prev = process.env.TURNSTILE_SECRET;
  delete process.env.TURNSTILE_SECRET;
  const result = await verifyTurnstile('', '127.0.0.1');
  assert.equal(result.ok, false);
  if (prev !== undefined) process.env.TURNSTILE_SECRET = prev;
});

test('unauthenticated chat returns a sample and never calls OpenRouter', async () => {
  resetRateLimits();
  const prevNode = process.env.NODE_ENV;
  const prevKey = process.env.OPENROUTER_API_KEY;
  const prevApp = process.env.CURSOR_APP_ID;
  process.env.NODE_ENV = 'production';
  process.env.OPENROUTER_API_KEY = 'sk-should-never-be-sent';
  delete process.env.CURSOR_APP_ID;
  let fetched = 0;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    fetched += 1;
    return new Response('{}', { status: 200 });
  };
  try {
    const res = await handleChat(
      new Request('http://127.0.0.1/api/chat', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'sec-fetch-site': 'same-origin',
        },
        body: JSON.stringify({ message: 'hello from a stranger' }),
      }),
    );
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.demo, true);
    assert.equal(typeof data.reply, 'string');
    assert.ok(data.reply.length > 0);
    assert.equal(fetched, 0);
  } finally {
    globalThis.fetch = origFetch;
    if (prevNode === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevNode;
    if (prevKey === undefined) delete process.env.OPENROUTER_API_KEY;
    else process.env.OPENROUTER_API_KEY = prevKey;
    if (prevApp === undefined) delete process.env.CURSOR_APP_ID;
    else process.env.CURSOR_APP_ID = prevApp;
  }
});

test('paid chat requires a verified viewer', () => {
  assert.equal(isPaidChatAllowed(null), false);
  assert.equal(isPaidChatAllowed({ verified: false }), false);
  assert.equal(
    isPaidChatAllowed({ verified: true, simulated: true, sub: 'user:dev' }),
    process.env.NODE_ENV === 'development',
  );
  const prev = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  assert.equal(
    isPaidChatAllowed({ verified: true, simulated: true, sub: 'user:dev' }),
    false,
  );
  assert.equal(
    isPaidChatAllowed({ verified: true, simulated: false, sub: 'user:abc' }),
    true,
  );
  if (prev === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = prev;
});

test('CORS list does not add localhost unless NODE_ENV is development', () => {
  const prev = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  const prod = parseOriginList('');
  assert.equal(prod.has('http://localhost:4327'), false);
  process.env.NODE_ENV = 'development';
  const dev = parseOriginList('');
  assert.equal(dev.has('http://localhost:4327'), true);
  if (prev === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = prev;
});
