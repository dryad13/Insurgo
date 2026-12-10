import { motion } from 'framer-motion';
import { CONTENT } from '../content.js';
import IntakeForm from './IntakeForm.jsx';

const viewOnce = { once: true, margin: '-80px 0px' };

export default function FinalCTA() {
  const { eyebrow, headline, subtext, note, pricing } = CONTENT.cta;

  return (
    <section id="intake" className="section" style={{ paddingBottom: 'clamp(48px, 8vw, 96px)' }}>
      <div className="container">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewOnce}
          transition={{ duration: 0.6 }}
          style={{
            padding: 'clamp(32px, 6vw, 64px)',
            background:
              'linear-gradient(180deg, rgba(251,12,12,0.08) 0%, rgba(251,12,12,0.02) 100%)',
            border: '1px solid var(--border-accent)',
            borderRadius: 'var(--r-lg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 16,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="display" style={{ maxWidth: '18ch' }}>
            {headline}
          </h2>
          <p className="body-lg" style={{ color: 'var(--text-tertiary)', maxWidth: '60ch' }}>
            {subtext}
          </p>
          {note && (
            <p className="small" style={{ color: 'var(--text-secondary)' }}>
              {note}
            </p>
          )}
          {pricing && (
            <p className="small" style={{ maxWidth: '62ch' }}>
              {pricing}
            </p>
          )}
          <div style={{ width: '100%', marginTop: 8 }}>
            <IntakeForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
