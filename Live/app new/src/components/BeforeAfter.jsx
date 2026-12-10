import { useState } from 'react';
import { CONTENT } from '../content.js';

export default function BeforeAfter() {
  const { eyebrow, title, beforeLabel, afterLabel, before, after } = CONTENT.beforeAfter;
  const [pos, setPos] = useState(50);

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 880 }}>
        <div className="section-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display">{title}</h2>
        </div>
        <div className="ba-grid">
          <article className="card">
            <h3 className="h3">{beforeLabel}</h3>
            <ul className="plain-list" style={{ marginTop: 12 }}>
              {before.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="card card-accent">
            <h3 className="h3">{afterLabel}</h3>
            <ul className="plain-list" style={{ marginTop: 12 }}>
              {after.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
        <label className="ba-slider">
          <span className="sr-only">Blend before and after emphasis</span>
          <input
            type="range"
            min="0"
            max="100"
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
          />
        </label>
        <p className="small" style={{ color: 'var(--text-quaternary)', textAlign: 'center' }}>
          Slider is emphasis only — both lists stay readable. Sample comparison, not a client result.
        </p>
      </div>
    </section>
  );
}
