import { motion } from 'framer-motion';
import { CONTENT } from '../content.js';

const viewOnce = { once: true, margin: '-80px 0px' };

function Row({ text, positive }) {
  return (
    <li
      style={{
        display: 'grid',
        gridTemplateColumns: '20px 1fr',
        gap: 12,
        alignItems: 'start',
        padding: '10px 0',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <span
        aria-hidden
        className="mono"
        style={{
          fontSize: 13,
          lineHeight: 1.5,
          color: positive ? 'var(--accent-active)' : 'var(--text-quaternary)',
        }}
      >
        {positive ? '✓' : '✕'}
      </span>
      <span
        className="body"
        style={{ color: positive ? 'var(--text-secondary)' : 'var(--text-tertiary)' }}
      >
        {text}
      </span>
    </li>
  );
}

export default function Compare() {
  const { eyebrow, title, intro, columns } = CONTENT.compare;

  return (
    <section id="compare" className="section">
      <div className="container">
        <div className="section-heading">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewOnce}
            transition={{ duration: 0.5 }}
          >
            {eyebrow}
          </motion.div>
          <motion.h2
            className="display"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewOnce}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            {title}
          </motion.h2>
          <motion.p
            className="body-lg"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewOnce}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ color: 'var(--text-tertiary)' }}
          >
            {intro}
          </motion.p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
            maxWidth: 900,
            margin: '0 auto',
          }}
        >
          {columns.map((col, i) => {
            const positive = col.kind === 'us';
            return (
              <motion.div
                key={col.heading}
                className={positive ? 'card card-accent' : 'card'}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewOnce}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <h3 className="h3" style={{ color: positive ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {col.heading}
                  </h3>
                  {positive && <span className="pill pill-accent">Insurgo</span>}
                </div>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {col.points.map((p) => (
                    <Row key={p} text={p} positive={positive} />
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
