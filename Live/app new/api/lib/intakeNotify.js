/**
 * Private team notify for intake. The recipient is server-only and must never
 * appear in HTML, JSON to the browser, or PUBLIC_ env.
 */
import { createTransport } from 'nodemailer';

export const DEFAULT_NOTIFY_EMAIL = 'allyabdullah@insurgo.systems';
const PUBLIC_FROM = 'Insurgo Systems <corporate@insurgo.systems>';

export function notifyRecipient() {
  const fromEnv = typeof process.env.INTAKE_NOTIFY_EMAIL === 'string'
    ? process.env.INTAKE_NOTIFY_EMAIL.trim()
    : '';
  return fromEnv || DEFAULT_NOTIFY_EMAIL;
}

export function formatIntakeEmail(record) {
  const lines = [
    `Name: ${record.name}`,
    `Business type: ${record.businessType}`,
    `Contact preference: ${record.contactPref}`,
    record.email ? `Email: ${record.email}` : 'Email: (none)',
    record.phone ? `Phone: ${record.phone}` : 'Phone: (none)',
    '',
    'Pain:',
    record.pain,
  ];
  if (record.transcript) {
    lines.push('', 'Chat transcript:', record.transcript);
  }
  lines.push('', `Submitted: ${record.at}`);
  return lines.join('\n');
}

function fromAddress() {
  const explicit = process.env.INTAKE_FROM_EMAIL?.trim();
  if (explicit) return explicit;
  if (process.env.RESEND_API_KEY) return PUBLIC_FROM;
  const smtpUser = process.env.SMTP_USER?.trim();
  if (smtpUser) return `Insurgo intake <${smtpUser}>`;
  return PUBLIC_FROM;
}

function hasSmtp() {
  return Boolean(
    process.env.SMTP_HOST?.trim()
      && process.env.SMTP_USER?.trim()
      && process.env.SMTP_PASS,
  );
}

async function sendResend({ to, from, subject, text, replyTo }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    const err = new Error(`resend ${res.status}`);
    err.code = 'INTAKE_NOTIFY_RESEND';
    err.detail = detail.slice(0, 200);
    throw err;
  }
  return { sent: 'resend' };
}

async function sendSmtp({ to, from, subject, text, replyTo }) {
  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = createTransport({
    host: process.env.SMTP_HOST.trim(),
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER.trim(),
      pass: process.env.SMTP_PASS,
    },
  });
  await transporter.sendMail({
    from,
    to,
    subject,
    text,
    ...(replyTo ? { replyTo } : {}),
  });
  return { sent: 'smtp' };
}

export async function notifyIntake(record) {
  const to = notifyRecipient();
  if (!to) return { skipped: 'no_recipient' };

  const resend = Boolean(process.env.RESEND_API_KEY);
  const smtp = hasSmtp();
  if (!resend && !smtp) return { skipped: 'no_transport' };

  const subject = `Audit request — ${record.businessType} — ${record.name}`;
  const payload = {
    to,
    from: fromAddress(),
    subject,
    text: formatIntakeEmail(record),
    replyTo: record.email || undefined,
  };

  if (resend) return sendResend(payload);
  return sendSmtp(payload);
}
