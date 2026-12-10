import { json, requireAdminToken } from './security.js';

const BRIDGE = (process.env.WA_BRIDGE_URL || 'http://localhost:8787').replace(/\/+$/, '');

export async function proxyBridge(path, init = {}) {
  const secret = process.env.WA_BRIDGE_SECRET || '';
  const headers = {
    ...(init.headers || {}),
  };
  if (secret) headers['X-WA-Bridge-Secret'] = secret;
  return fetch(`${BRIDGE}${path}`, { ...init, headers });
}

export async function handleWhatsapp(request, { path, method }) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (request.method !== method) {
    return json({ error: 'Method not allowed' }, 405);
  }

  const adminFail = requireAdminToken(request);
  if (adminFail) return adminFail;

  if (!process.env.WA_BRIDGE_SECRET) {
    return json(
      { error: 'WhatsApp bridge is locked (WA_BRIDGE_SECRET is not configured).' },
      401,
    );
  }

  try {
    const init = { method };
    if (method === 'POST') {
      const raw = await request.text();
      init.headers = { 'content-type': 'application/json' };
      init.body = raw || '{}';
    }
    const upstream = await proxyBridge(path, init);
    const data = await upstream.json().catch(() => ({ error: 'invalid upstream' }));
    return json(data, upstream.status);
  } catch {
    return json({ error: 'whatsapp bridge unavailable' }, 502);
  }
}
