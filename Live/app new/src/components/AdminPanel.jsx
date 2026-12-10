import { useState } from 'react';

function adminHeaders(token) {
  return {
    'Content-Type': 'application/json',
    'X-WA-Admin-Token': token,
  };
}

export default function AdminPanel() {
  const [token, setToken] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState(null);
  const [qr, setQr] = useState('');
  const [to, setTo] = useState('');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);

  async function call(path, init = {}) {
    setBusy(true);
    setNote('');
    try {
      const res = await fetch(path, {
        ...init,
        headers: { ...adminHeaders(token), ...(init.headers || {}) },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNote(data.error || `HTTP ${res.status}`);
        return null;
      }
      return data;
    } catch (err) {
      setNote(String(err?.message || err));
      return null;
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card" style={{ marginTop: 24, display: 'grid', gap: 12 }}>
      <label>
        <span className="small">Admin token</span>
        <input
          className="input"
          type="password"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          autoComplete="off"
        />
      </label>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn btn-ghost"
          disabled={busy}
          onClick={async () => {
            const data = await call('/api/whatsapp-status');
            if (data) setStatus(data);
          }}
        >
          Status
        </button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={busy}
          onClick={async () => {
            const data = await call('/api/whatsapp-connect', { method: 'POST', body: '{}' });
            if (data) setStatus(data);
          }}
        >
          Connect
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          disabled={busy}
          onClick={async () => {
            const data = await call('/api/whatsapp-qr');
            if (data?.dataUrl) setQr(data.dataUrl);
          }}
        >
          QR
        </button>
      </div>
      {status && (
        <p className="mono small">
          connected={String(Boolean(status.connected))} hasQr={String(Boolean(status.hasQr))}
        </p>
      )}
      {qr && <img src={qr} alt="WhatsApp QR" style={{ width: 220, background: '#fff', padding: 8 }} />}
      <input className="input" placeholder="Recipient E.164" value={to} onChange={(e) => setTo(e.target.value)} />
      <textarea className="input" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
      <button
        type="button"
        className="btn btn-primary"
        disabled={busy}
        onClick={async () => {
          const data = await call('/api/whatsapp-send', {
            method: 'POST',
            body: JSON.stringify({ to, text }),
          });
          if (data) setNote('Sent.');
        }}
      >
        Send
      </button>
      {note && <p className="small">{note}</p>}
    </div>
  );
}
