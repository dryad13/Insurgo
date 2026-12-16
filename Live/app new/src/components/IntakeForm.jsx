import { useEffect, useMemo, useState } from 'react';
import { CONTENT, SITE, bookingHref } from '../content.js';

const EMPTY = {
  name: '',
  businessType: 'no-tech',
  pain: '',
  contactPref: 'email',
  email: '',
  phone: '',
  company: '',
  transcript: '',
};

export default function IntakeForm({ transcript = '' }) {
  const copy = CONTENT.intake;
  const [values, setValues] = useState({ ...EMPTY, transcript });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');
  const booking = bookingHref();

  /* Prefill from links like /#intake?transcript=… (chat) or /#intake?note=… (cost estimate). */
  useEffect(() => {
    const hash = window.location.hash || '';
    const q = hash.indexOf('?');
    if (q < 0) return;
    const params = new URLSearchParams(hash.slice(q + 1));
    const fromChat = params.get('transcript') || '';
    const note = params.get('note') || '';
    if (!fromChat && !note) return;
    setValues((current) => ({
      ...current,
      transcript: current.transcript || fromChat,
      pain: current.pain || note,
    }));
  }, []);

  const mailto = useMemo(() => {
    const body = [
      `Name: ${values.name}`,
      `Business type: ${values.businessType}`,
      `Contact: ${values.contactPref}`,
      values.email ? `Email: ${values.email}` : '',
      values.phone ? `Phone: ${values.phone}` : '',
      '',
      values.pain,
      values.transcript ? `\nChat transcript:\n${values.transcript}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${SITE.email}?subject=${encodeURIComponent('Free call request')}&body=${encodeURIComponent(body)}`;
  }, [values]);

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setStatus('sending');
    try {
      const res = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          turnstileToken: window.turnstileToken || '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || copy.error);
        setStatus('error');
        return;
      }
      setStatus('sent');
    } catch {
      setError(copy.error);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="card" role="status" style={{ display: 'grid', gap: 12 }}>
        <h3 className="h3">{copy.success}</h3>
        {booking.startsWith('http') && (
          <a href={booking} className="btn btn-primary">
            Open the booking calendar
          </a>
        )}
      </div>
    );
  }

  return (
    <form id="contact-form" className="card intake-form" onSubmit={submit}>
      <label className="hp" aria-hidden="true">
        Company
        <input
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(e) => update('company', e.target.value)}
        />
      </label>
      <label>
        <span className="small">{copy.fields.name}</span>
        <input
          className="input"
          required
          name="name"
          value={values.name}
          onChange={(e) => update('name', e.target.value)}
        />
      </label>
      <fieldset>
        <legend className="small">{copy.fields.businessType}</legend>
        <div className="pref-row" role="radiogroup" aria-label={copy.fields.businessType}>
          {copy.types.map((t) => (
            <label key={t.id} className={`pref ${values.businessType === t.id ? 'is-on' : ''}`}>
              <input
                type="radio"
                name="businessType"
                checked={values.businessType === t.id}
                onChange={() => update('businessType', t.id)}
              />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        <span className="small">{copy.fields.pain}</span>
        <textarea
          className="input"
          required
          rows={4}
          value={values.pain}
          onChange={(e) => update('pain', e.target.value)}
        />
      </label>
      <fieldset>
        <legend className="small">{copy.fields.contactPref}</legend>
        <div className="pref-row">
          {copy.prefs.map((p) => (
            <label key={p.id} className={`pref ${values.contactPref === p.id ? 'is-on' : ''}`}>
              <input
                type="radio"
                name="contactPref"
                checked={values.contactPref === p.id}
                onChange={() => update('contactPref', p.id)}
              />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>
      {(values.contactPref === 'email' || values.contactPref === 'call') && (
        <label>
          <span className="small">{copy.fields.email}</span>
          <input
            className="input"
            type="email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            required={values.contactPref === 'email'}
          />
        </label>
      )}
      {(values.contactPref === 'whatsapp' || values.contactPref === 'call') && (
        <label>
          <span className="small">{copy.fields.phone}</span>
          <input
            className="input"
            value={values.phone}
            onChange={(e) => update('phone', e.target.value)}
            required
          />
        </label>
      )}
      {error && (
        <p className="small" role="alert" style={{ color: 'var(--accent-active)' }}>
          {error}{' '}
          <a href={mailto}>Send via email instead</a>
        </p>
      )}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : copy.submit}
        </button>
        <a href={mailto} className="btn btn-ghost">
          Email backup
        </a>
        {booking.startsWith('http') && (
          <a href={booking} className="btn btn-ghost">
            Open calendar
          </a>
        )}
      </div>
    </form>
  );
}
