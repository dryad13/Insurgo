import { getIdentity } from '../../cursor/identity.js';
import { CHAT_SYSTEM_PROMPT, SAMPLE_REPLY, isPaidChatAllowed } from './pitch.js';
import {
  json,
  clientIp,
  logAbuse,
  isCrossSiteWrite,
} from './security.js';
import { CHAT_LIMITS, consumeChatBudget } from './rateLimit.js';

const MAX_HISTORY_ITEMS = CHAT_LIMITS.maxHistory;
const MAX_CONTENT_LENGTH = CHAT_LIMITS.maxContent;

export function normalizeHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  return rawHistory
    .slice(-MAX_HISTORY_ITEMS)
    .map((item) => ({
      role: item?.role === 'assistant' ? 'assistant' : 'user',
      content: typeof item?.content === 'string' ? item.content.trim() : '',
    }))
    .filter((m) => m.content.length > 0)
    .map((m) => ({
      ...m,
      content: m.content.slice(0, MAX_CONTENT_LENGTH),
    }));
}

export function validateChatBody(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid JSON body', status: 400 };
  }
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message) {
    return { error: 'message is required', status: 400 };
  }
  if (message.length > MAX_CONTENT_LENGTH) {
    return {
      error: `That message is too long (${MAX_CONTENT_LENGTH} character max).`,
      status: 400,
    };
  }
  return {
    message,
    history: normalizeHistory(body.history),
    stream: Boolean(body.stream),
  };
}

function buildOpenRouterMessages(message, history) {
  return [
    { role: 'system', content: CHAT_SYSTEM_PROMPT },
    ...history,
    { role: 'user', content: message },
  ];
}

export async function handleChat(request) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }
  if (isCrossSiteWrite(request)) {
    return json({ error: 'Cross-site requests are not allowed.' }, 403);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON body' }, 400);
  }

  const parsed = validateChatBody(body);
  if (parsed.error) return json({ error: parsed.error }, parsed.status);

  const ip = clientIp(request);
  const budget = consumeChatBudget(ip);
  if (!budget.ok) {
    logAbuse('chat_rate_limit', ip, { reason: budget.reason });
    return json(
      {
        error:
          'You have reached the chat limit for now. Try again later, or book a free audit instead.',
      },
      429,
      { 'Retry-After': String(budget.retryAfterSec) },
    );
  }

  const identity = await getIdentity(request);
  if (!isPaidChatAllowed(identity)) {
    logAbuse('chat_demo', ip);
    return json({ reply: SAMPLE_REPLY, demo: true });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return json(
      { error: 'OPENROUTER_API_KEY is not configured on the server.' },
      500,
    );
  }

  try {
    const openRouterPayload = {
      model: process.env.OPENROUTER_MODEL || 'anthropic/claude-3.5-sonnet',
      max_tokens: 450,
      temperature: 0.6,
      messages: buildOpenRouterMessages(parsed.message, parsed.history),
      stream: parsed.stream,
    };

    const upstream = await fetch(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
          'HTTP-Referer': process.env.URL || 'https://insurgo.systems',
          'X-Title': 'Insurgo Systems',
        },
        body: JSON.stringify(openRouterPayload),
      },
    );

    if (!upstream.ok) {
      logAbuse('chat_upstream', ip, { status: upstream.status });
      return json({ error: 'The assistant is unavailable right now.' }, 502);
    }

    if (parsed.stream) {
      const encoder = new TextEncoder();
      const decoder = new TextDecoder();
      const upstreamReader = upstream.body?.getReader();
      if (!upstreamReader) {
        return json({ error: 'The assistant is unavailable right now.' }, 502);
      }

      const stream = new ReadableStream({
        async start(controller) {
          let buffer = '';
          let finished = false;
          try {
            while (true) {
              const { value, done } = await upstreamReader.read();
              if (done) break;
              buffer += decoder.decode(value, { stream: true });
              let lineBreak = buffer.indexOf('\n');
              while (lineBreak !== -1) {
                const line = buffer.slice(0, lineBreak).trim();
                buffer = buffer.slice(lineBreak + 1);
                if (!line.startsWith('data:')) {
                  lineBreak = buffer.indexOf('\n');
                  continue;
                }
                const payload = line.slice(5).trim();
                if (payload === '[DONE]') {
                  controller.enqueue(encoder.encode('data: [DONE]\n\n'));
                  finished = true;
                  controller.close();
                  return;
                }
                try {
                  const parsedChunk = JSON.parse(payload);
                  const delta = parsedChunk?.choices?.[0]?.delta?.content;
                  if (typeof delta === 'string' && delta.length > 0) {
                    controller.enqueue(
                      encoder.encode(`data: ${JSON.stringify({ delta })}\n\n`),
                    );
                  }
                } catch {
                  // ignore malformed chunks
                }
                lineBreak = buffer.indexOf('\n');
              }
            }
          } catch {
            if (!finished) {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({ error: 'stream interrupted' })}\n\n`,
                ),
              );
            }
          } finally {
            if (!finished) {
              controller.enqueue(encoder.encode('data: [DONE]\n\n'));
              controller.close();
            }
          }
        },
      });

      return new Response(stream, {
        status: 200,
        headers: {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-store, no-transform',
          Connection: 'keep-alive',
        },
      });
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return json({ error: 'The assistant returned an empty reply.' }, 502);
    }
    return json({ reply });
  } catch {
    logAbuse('chat_failed', ip);
    return json({ error: 'The assistant is unavailable right now.' }, 500);
  }
}
