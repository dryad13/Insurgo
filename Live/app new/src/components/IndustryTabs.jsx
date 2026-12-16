import { useState } from 'react';
import { INDUSTRIES } from '../content.js';

export default function IndustryTabs() {
  const [active, setActive] = useState(INDUSTRIES[0].id);
  const current = INDUSTRIES.find((i) => i.id === active) || INDUSTRIES[0];

  return (
    <section className="section" id="industries">
      <div className="container" style={{ maxWidth: 880 }}>
        <div className="section-heading">
          <p className="eyebrow">Examples</p>
          <h2 className="display">What this looks like in a business.</h2>
          <p className="body-lg" style={{ color: 'var(--text-tertiary)' }}>
            Made-up examples, not client results. The steps are the same; what we fix first is not.
          </p>
        </div>
        <div className="industry-toggle" role="tablist" aria-label="Example business">
          {INDUSTRIES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active === item.id}
              className={active === item.id ? 'is-active' : ''}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <article className="card" style={{ marginTop: 20 }} role="tabpanel">
          <h3 className="h3">{current.label}</h3>
          <p className="body" style={{ marginTop: 10, color: 'var(--text-tertiary)' }}>
            {current.pain}
          </p>
          <p className="mono" style={{ marginTop: 16, color: 'var(--accent-active)', fontSize: 13 }}>
            {current.flow}
          </p>
        </article>
      </div>
    </section>
  );
}
