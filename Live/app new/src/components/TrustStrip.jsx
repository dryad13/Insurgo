import { CONTENT } from '../content.js';

export default function TrustStrip() {
  const { eyebrow, items } = CONTENT.trust;
  return (
    <section className="section trust-strip" aria-label="Trust">
      <div className="container">
        <p className="eyebrow" style={{ marginBottom: 20 }}>
          {eyebrow}
        </p>
        <ul className="trust-grid">
          {items.map((item) => (
            <li key={item.title} className="card trust-card">
              <h3 className="h3" style={{ fontSize: 16 }}>
                {item.title}
              </h3>
              <p className="small" style={{ marginTop: 8, color: 'var(--text-tertiary)' }}>
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
