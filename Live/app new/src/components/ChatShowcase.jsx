import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTENT, whatsappE164 } from '../content.js';
import SystemDiagram from './SystemDiagram.jsx';

const viewOnce = { once: true, margin: '-80px 0px' };
const CHAT_ENDPOINT = '/api/chat';
const CHAT_SESSION_STORAGE_KEY = 'insurgo.chat.session.v1';
const CHAT_MESSAGES_STORAGE_KEY = 'insurgo.chat.messages.v1';

function generateSessionId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `ins-${crypto.randomUUID()}`;
  }
  return `ins-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function lastAssistant(messages) {
  return [...messages].reverse().find((m) => m.role === 'assistant' && m.content.trim());
}

export default function ChatShowcase() {
  const { eyebrow, title, intro, placeholder, prompts, sampleResponse, handoff, storageNote } =
    CONTENT.chat;
  const [value, setValue] = useState('');
  const [messages, setMessages] = useState([]);
  const [isThinking, setIsThinking] = useState(false);
  const [errorNote, setErrorNote] = useState(null);
  const abortRef = useRef(null);
  const inputRef = useRef(null);
  const liveRef = useRef(null);
  const [chatSessionId, setChatSessionId] = useState('');
  const hasHydratedStorage = useRef(false);
  const wa = whatsappE164();

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const existing = window.localStorage.getItem(CHAT_SESSION_STORAGE_KEY);
    const id = existing || generateSessionId();
    if (!existing) window.localStorage.setItem(CHAT_SESSION_STORAGE_KEY, id);
    setChatSessionId(id);
    const stored = window.localStorage.getItem(CHAT_MESSAGES_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) setMessages(parsed);
      } catch {
        // ignore
      }
    }
    hasHydratedStorage.current = true;
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !hasHydratedStorage.current) return;
    window.localStorage.setItem(
      CHAT_MESSAGES_STORAGE_KEY,
      JSON.stringify(messages.filter((m) => m.role === 'user' || m.role === 'assistant').slice(-20)),
    );
  }, [messages]);

  function setAssistantContent(messageId, nextContent) {
    setMessages((prev) => prev.map((m) => (m.id === messageId ? { ...m, content: nextContent } : m)));
  }

  function appendAssistantDelta(messageId, delta) {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, content: `${m.content}${delta}` } : m)),
    );
  }

  async function readStreamToAssistant(response, assistantId) {
    if (!response.body) throw new Error('missing stream body');
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let receivedAnyText = false;
    while (true) {
      const { value: chunk, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(chunk, { stream: true });
      let eventBoundary = buffer.indexOf('\n\n');
      while (eventBoundary !== -1) {
        const eventBlock = buffer.slice(0, eventBoundary);
        buffer = buffer.slice(eventBoundary + 2);
        const dataLine = eventBlock.split('\n').find((line) => line.startsWith('data:'));
        if (dataLine) {
          const dataPayload = dataLine.slice(5).trim();
          if (dataPayload === '[DONE]') return receivedAnyText;
          try {
            const parsed = JSON.parse(dataPayload);
            if (typeof parsed.delta === 'string' && parsed.delta.length > 0) {
              receivedAnyText = true;
              setIsThinking(false);
              appendAssistantDelta(assistantId, parsed.delta);
            }
          } catch {
            // ignore
          }
        }
        eventBoundary = buffer.indexOf('\n\n');
      }
    }
    return receivedAnyText;
  }

  async function sendMessage(text) {
    const v = text.trim();
    if (!v) return;
    const assistantId = `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const priorHistory = messages
      .filter((m) => (m.role === 'user' || m.role === 'assistant') && m.content.trim())
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', content: v },
      { id: assistantId, role: 'assistant', content: '' },
    ]);
    setValue('');
    setErrorNote(null);
    setIsThinking(true);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: v, history: priorHistory, stream: true }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/event-stream')) {
        const streamed = await readStreamToAssistant(res, assistantId);
        if (!streamed) throw new Error('empty stream');
      } else {
        const data = await res.json();
        if (!data?.reply) throw new Error('empty reply');
        setAssistantContent(assistantId, data.reply);
        if (data.demo) {
          setErrorNote('Showing a sample response — live replies need a signed-in viewer.');
        }
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setAssistantContent(assistantId, sampleResponse);
      setErrorNote('Live endpoint unreachable — showing a sample response.');
    } finally {
      setIsThinking(false);
    }
  }

  const diagramSource = lastAssistant(messages)?.content || '';

  function handoffHref() {
    const transcript = messages
      .filter((m) => m.role === 'user' || m.role === 'assistant')
      .map((m) => `${m.role}: ${m.content}`)
      .join('\n')
      .slice(0, 1500);
    return `/#intake?transcript=${encodeURIComponent(transcript)}`;
  }

  return (
    <section id="assistant" className="section">
      <div className="container" style={{ maxWidth: 880 }}>
        <div className="section-heading">
          <motion.div className="eyebrow" whileInView={{ opacity: 1, y: 0 }} viewport={viewOnce}>
            {eyebrow}
          </motion.div>
          <motion.h2 className="display" whileInView={{ opacity: 1, y: 0 }} viewport={viewOnce}>
            {title}
          </motion.h2>
          <motion.p className="body-lg" whileInView={{ opacity: 1 }} viewport={viewOnce} style={{ color: 'var(--text-tertiary)' }}>
            {intro}
          </motion.p>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div
            className="chat-transcript"
            aria-live="polite"
            aria-relevant="additions"
            ref={liveRef}
          >
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={m.role === 'user' ? 'bubble bubble-user' : 'bubble bubble-ai'}
                >
                  {m.content}
                </motion.div>
              ))}
              {isThinking && (
                <motion.div key="thinking" className="bubble bubble-ai" aria-label="Assistant is thinking">
                  …
                </motion.div>
              )}
              {messages.length === 0 && (
                <p className="mono" style={{ textAlign: 'center', color: 'var(--text-quaternary)', fontSize: 12 }}>
                  Transcript will appear here
                </p>
              )}
            </AnimatePresence>
          </div>

          <SystemDiagram text={diagramSource || sampleResponse} />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '12px 0' }} aria-label="Suggested prompts">
            {prompts.map((p) => (
              <button key={p} type="button" className="pill" onClick={() => sendMessage(p)}>
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(value);
            }}
            className="chat-form"
          >
            <label className="sr-only" htmlFor="chat-input">
              {placeholder}
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              className="input"
              placeholder={placeholder}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary" disabled={!value.trim() || isThinking}>
              Send
            </button>
          </form>

          <div className="chat-actions">
            <a className="btn btn-primary" href={handoffHref()}>
              {handoff}
            </a>
            {wa && (
              <a
                className="btn btn-ghost"
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noreferrer"
              >
                Contact on WhatsApp
              </a>
            )}
          </div>
          <p className="mono small" style={{ color: errorNote ? 'var(--accent-active)' : 'var(--text-quaternary)', textAlign: 'center' }}>
            {errorNote || storageNote}
            {chatSessionId ? ` · ${chatSessionId.slice(0, 12)}` : ''}
          </p>
        </div>
      </div>
    </section>
  );
}
