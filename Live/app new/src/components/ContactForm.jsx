import { useState } from 'react';
import { SITE } from '../content.js';

const SIZES = ['Just me', '2–10 people', '11–50 people', '51–200 people', 'More than 200'];
const SERVICES = [
  { id: 'build', label: 'Build' },
  { id: 'design', label: 'Design' },
  { id: 'grow', label: 'Grow' },
  { id: 'operate', label: 'Operate' },
  { id: 'unsure', label: 'Not sure yet' },
];
const TIMELINES = ['As soon as we can start', 'This quarter', 'This year', 'Just exploring'];

const EMPTY = {
  name: '',
  business: '',
  size: '',
  services: [],
  timeline: '',
  brief: '',
  budget: '',
};

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(null);

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function toggleService(id) {
    setValues((current) => {
      const has = current.services.includes(id);
      return {
        ...current,
        services: has ? current.services.filter((item) => item !== id) : [...current.services, id],
      };
    });
  }

  function submit(event) {
    event.preventDefault();
    if (!values.name.trim() || !values.business.trim() || !values.size || !values.timeline || !values.brief.trim()) {
      setError('Name, business, size, timeline, and a brief are required.');
      return;
    }
    if (values.services.length === 0) {
      setError('Choose at least one service.');
      return;
    }
    setError('');
    const services = SERVICES.filter((item) => values.services.includes(item.id))
      .map((item) => item.label)
      .join(', ');
    const body = [
      `Name: ${values.name.trim()}`,
      `Business: ${values.business.trim()}`,
      `Business size: ${values.size}`,
      `Services: ${services}`,
      `Timeline: ${values.timeline}`,
      `Budget: ${values.budget.trim() || 'Not specified'}`,
      '',
      values.brief.trim(),
    ].join('\n');
    // TODO: this static site has no form backend. Render does not run the Netlify
    // functions, so the brief is only delivered if the visitor sends the email.
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(`Project brief — ${values.business.trim()}`)}&body=${encodeURIComponent(body)}`;
    setSent({ mailto, business: values.business.trim() });
  }

  if (sent) {
    return (
      <div id="contact-form" className="card" role="status" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h3 className="h3">Brief ready to send.</h3>
        <p className="body" style={{ color: 'var(--text-secondary)' }}>
          We have your brief for {sent.business} in this browser. This site does not store submissions, so send it
          and it reaches {SITE.email}.
        </p>
        <a href={sent.mailto} className="btn btn-primary btn-arrow" style={{ alignSelf: 'flex-start' }}>
          Send the brief
        </a>
        <button
          type="button"
          className="btn btn-ghost"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => {
            setSent(null);
            setValues(EMPTY);
          }}
        >
          Start another brief
        </button>
      </div>
    );
  }

  return (
    <form id="contact-form" className="form-grid" onSubmit={submit} noValidate>
      <div className="form-row">
        <label className="field">
          <span>Name</span>
          <input className="input" name="name" autoComplete="name" value={values.name} onChange={(e) => update('name', e.target.value)} required />
        </label>
        <label className="field">
          <span>Business</span>
          <input className="input" name="business" autoComplete="organization" value={values.business} onChange={(e) => update('business', e.target.value)} required />
        </label>
      </div>

      <div className="form-row">
        <label className="field">
          <span>Business size</span>
          <select className="input" name="size" value={values.size} onChange={(e) => update('size', e.target.value)} required>
            <option value="">Select a size</option>
            {SIZES.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Timeline</span>
          <select className="input" name="timeline" value={values.timeline} onChange={(e) => update('timeline', e.target.value)} required>
            <option value="">Select a timeline</option>
            {TIMELINES.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="field" style={{ border: 0, margin: 0, padding: 0 }}>
        <legend>Services needed</legend>
        <div className="check-grid">
          {SERVICES.map((service) => (
            <label key={service.id} className="check">
              <input
                type="checkbox"
                name="services"
                value={service.id}
                checked={values.services.includes(service.id)}
                onChange={() => toggleService(service.id)}
              />
              <span>{service.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>Brief</span>
        <textarea
          className="input"
          name="brief"
          rows={5}
          value={values.brief}
          onChange={(e) => update('brief', e.target.value)}
          placeholder="What the business does, and what is stuck."
          required
        />
      </label>

      <label className="field">
        <span>Budget <em style={{ color: 'var(--text-quaternary)', fontStyle: 'normal' }}>optional</em></span>
        <input
          className="input"
          name="budget"
          value={values.budget}
          onChange={(e) => update('budget', e.target.value)}
          placeholder="Leave blank if you are not sure"
        />
      </label>

      {error && (
        <p className="small" role="alert" style={{ color: 'var(--accent-active)' }}>
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-primary btn-arrow" style={{ alignSelf: 'flex-start' }}>
        Submit brief
      </button>
    </form>
  );
}
