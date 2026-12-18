import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_NOTIFY_EMAIL,
  formatIntakeEmail,
  notifyIntake,
  notifyRecipient,
} from '../lib/intakeNotify.js';

const RECORD = {
  name: 'Alex Rivera',
  businessType: 'startup',
  contactPref: 'email',
  email: 'alex@example.com',
  phone: null,
  pain: 'We copy every order into a spreadsheet by hand.',
  transcript: null,
  at: '2026-12-18T06:00:00.000Z',
};

function withEnv(vars, fn) {
  const prev = {};
  for (const [key, value] of Object.entries(vars)) {
    prev[key] = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      for (const [key, value] of Object.entries(prev)) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
    });
}

test('notify recipient defaults privately and can be overridden', () => {
  return withEnv({ INTAKE_NOTIFY_EMAIL: undefined }, () => {
    assert.equal(notifyRecipient(), DEFAULT_NOTIFY_EMAIL);
  }).then(() =>
    withEnv({ INTAKE_NOTIFY_EMAIL: 'ops@example.com' }, () => {
      assert.equal(notifyRecipient(), 'ops@example.com');
    }),
  );
});

test('email body is the record and contains no secrets', () => {
  const text = formatIntakeEmail(RECORD);
  assert.match(text, /Alex Rivera/);
  assert.match(text, /startup/);
  assert.match(text, /alex@example.com/);
  assert.doesNotMatch(text, /RESEND|SMTP_PASS|TURNSTILE|Bearer/i);
});

test('notify skips when no email transport is configured', async () => {
  await withEnv(
    {
      RESEND_API_KEY: undefined,
      SMTP_HOST: undefined,
      SMTP_USER: undefined,
      SMTP_PASS: undefined,
    },
    async () => {
      const result = await notifyIntake(RECORD);
      assert.equal(result.skipped, 'no_transport');
    },
  );
});

test('Resend notify posts to the private inbox and never returns it', async () => {
  const origFetch = globalThis.fetch;
  let payload;
  globalThis.fetch = async (url, init) => {
    payload = { url, init };
    return new Response('{}', { status: 200 });
  };
  try {
    await withEnv(
      {
        RESEND_API_KEY: 're_test',
        INTAKE_NOTIFY_EMAIL: undefined,
        SMTP_HOST: undefined,
        SMTP_USER: undefined,
        SMTP_PASS: undefined,
      },
      async () => {
        const result = await notifyIntake(RECORD);
        assert.equal(result.sent, 'resend');
        assert.equal(payload.url, 'https://api.resend.com/emails');
        const body = JSON.parse(payload.init.body);
        assert.deepEqual(body.to, [DEFAULT_NOTIFY_EMAIL]);
        assert.equal(body.reply_to, 'alex@example.com');
        assert.match(body.subject, /startup/);
        assert.match(body.from, /corporate@insurgo.systems/);
        assert.deepEqual(result, { sent: 'resend' });
      },
    );
  } finally {
    globalThis.fetch = origFetch;
  }
});
