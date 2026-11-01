import { motion } from 'framer-motion';
import { CONTENT } from '../content.js';

const viewOnce = { once: true, margin: '-80px 0px' };

export default function About() {
  const { eyebrow, title, paragraphs, tagline } = CONTENT.about;

  return (
    <section id="about" className="section">
      <div className="container" style={{ maxWidth: 800 }}>
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewOnce}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 16 }}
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
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {paragraphs.map((paragraph) => (
            <motion.p
              key={paragraph}
              className="body-lg"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewOnce}
              style={{ color: 'var(--text-secondary)' }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
        <motion.p
          className="mono"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewOnce}
          style={{ marginTop: 32, color: 'var(--text-primary)', letterSpacing: '0.04em' }}
        >
          {tagline}
        </motion.p>
      </div>
    </section>
  );
}
