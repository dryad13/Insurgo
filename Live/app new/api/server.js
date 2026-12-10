/**
 * Render web service for /api/chat, /api/intake, and authenticated WhatsApp proxies.
 * The marketing site stays a Render static service.
 */
import http from 'node:http';
import { handleChat } from './lib/chatHandler.js';
import { handleIntake } from './lib/intakeHandler.js';
import { handleWhatsapp } from './lib/whatsappProxy.js';
import { corsHeaders, json, withCors } from './lib/security.js';

const PORT = Number(process.env.PORT || 8788);
const MAX_BODY_BYTES = Number(process.env.MAX_BODY_BYTES || 16_384);

const ROUTES = [
  { method: 'POST', path: '/api/chat', handler: handleChat },
  { method: 'OPTIONS', path: '/api/chat', handler: handleChat },
  { method: 'POST', path: '/api/intake', handler: handleIntake },
  { method: 'OPTIONS', path: '/api/intake', handler: handleIntake },
  {
    method: 'POST',
    path: '/api/whatsapp-send',
    handler: (req) => handleWhatsapp(req, { path: '/send', method: 'POST' }),
  },
  {
    method: 'POST',
    path: '/api/whatsapp-connect',
    handler: (req) => handleWhatsapp(req, { path: '/connect', method: 'POST' }),
  },
  {
    method: 'GET',
    path: '/api/whatsapp-qr',
    handler: (req) => handleWhatsapp(req, { path: '/qr', method: 'GET' }),
  },
  {
    method: 'GET',
    path: '/api/whatsapp-status',
    handler: (req) => handleWhatsapp(req, { path: '/status', method: 'GET' }),
  },
];

async function toWebRequest(req) {
  const host = req.headers.host || '127.0.0.1';
  const url = `http://${host}${req.url}`;
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (v == null) continue;
    headers.set(k, Array.isArray(v) ? v.join(', ') : String(v));
  }
  const method = req.method || 'GET';
  if (method === 'GET' || method === 'HEAD') {
    return new Request(url, { method, headers });
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const err = new Error('payload too large');
      err.code = 'PAYLOAD_TOO_LARGE';
      throw err;
    }
    chunks.push(chunk);
  }
  const body = Buffer.concat(chunks);
  return new Request(url, { method, headers, body });
}

async function dispatch(request) {
  const url = new URL(request.url);
  if (url.pathname === '/health' || url.pathname === '/api/health') {
    return json({ ok: true, service: 'insurgo-api' });
  }
  const route = ROUTES.find(
    (r) => r.path === url.pathname && (r.method === request.method || request.method === 'OPTIONS'),
  );
  if (!route) return json({ error: 'Not found' }, 404);
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders(request) });
  }
  return route.handler(request);
}

const server = http.createServer(async (req, res) => {
  try {
    const request = await toWebRequest(req);
    const response = withCors(request, await dispatch(request));
    res.writeHead(response.status, Object.fromEntries(response.headers.entries()));
    if (response.body) {
      const buf = Buffer.from(await response.arrayBuffer());
      res.end(buf);
    } else {
      res.end();
    }
  } catch (err) {
    if (err?.code === 'PAYLOAD_TOO_LARGE') {
      res.writeHead(413, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Request is too large.' }));
      return;
    }
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'internal error' }));
    console.error(err);
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Insurgo API listening on :${PORT}`);
});
