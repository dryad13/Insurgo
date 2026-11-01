import { motion } from 'framer-motion';
import { CONTENT } from '../content.js';
import SmartLink from './SmartLink.jsx';

const viewOnce = { once: true, margin: '-80px 0px' };

export default function SelectedWork() {
  const { eyebrow, title, intro, cards } = CONTENT.work;

  return (
    <section id="work" className="section">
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

        <div className="card-grid card-grid-3">
          {cards.map((card, i) => (
            <motion.article
              key={card.title}
              className="card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewOnce}
              transition={{ duration: 0.45, delay: 0.04 * i }}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-quaternary)' }}>
                  {card.division}
                </span>
                <span className={card.status === 'Concept' ? 'pill' : 'pill pill-accent'}>{card.status}</span>
              </div>
              <h3 className="h3">{card.title}</h3>
              <p className="body" style={{ color: 'var(--text-tertiary)' }}>
                {card.summary}
              </p>
              <SmartLink href={card.href} className="small" style={{ marginTop: 'auto', color: 'var(--text-secondary)' }}>
                {card.division} →
              </SmartLink>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
