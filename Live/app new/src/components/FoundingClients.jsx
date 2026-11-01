import { motion } from 'framer-motion';
import { CONTENT } from '../content.js';
import SmartLink from './SmartLink.jsx';

const viewOnce = { once: true, margin: '-80px 0px' };

export default function FoundingClients() {
  const { eyebrow, title, paragraphs, points, cta } = CONTENT.founding;

  return (
    <section id="founding" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewOnce}
          transition={{ duration: 0.6 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 40,
            alignItems: 'center',
            padding: 'clamp(28px, 5vw, 48px)',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-standard)',
            borderRadius: 'var(--r-lg)',
          }}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>
              {eyebrow}
            </div>
            <h2 className="display" style={{ maxWidth: '18ch' }}>
              {title}
            </h2>
            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
              {paragraphs.map((p, i) => (
                <p key={i} className="body" style={{ color: 'var(--text-tertiary)' }}>
                  {p}
                </p>
              ))}
            </div>
            <SmartLink
              href={cta.href}
              className="btn btn-primary btn-arrow"
              style={{ marginTop: 24 }}
            >
              {cta.label}
            </SmartLink>
          </div>

          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {points.map((p) => (
              <li
                key={p}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '24px 1fr',
                  gap: 12,
                  alignItems: 'center',
                  padding: '14px 16px',
                  background: 'var(--accent-tint)',
                  border: '1px solid var(--border-accent)',
                  borderRadius: 'var(--r-md)',
                }}
              >
                <span
                  aria-hidden
                  className="mono"
                  style={{ color: 'var(--accent-active)', fontSize: 14 }}
                >
                  ✓
                </span>
                <span style={{ fontSize: 15, fontWeight: 510, color: 'var(--text-primary)' }}>
                  {p}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
