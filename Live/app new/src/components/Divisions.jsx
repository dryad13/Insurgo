import { motion } from 'framer-motion';
import { CONTENT } from '../content.js';
import SmartLink from './SmartLink.jsx';

const viewOnce = { once: true, margin: '-80px 0px' };

export default function Divisions() {
  const { eyebrow, title, intro, cards } = CONTENT.divisions;

  return (
    <section id="services" className="section">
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

        <div className="card-grid">
          {cards.map((card, i) => (
            <motion.article
              key={card.slug}
              className="card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewOnce}
              transition={{ duration: 0.45, delay: 0.05 * i }}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <span className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                {card.name}
              </span>
              <h3 className="h3">{card.title}</h3>
              <p className="body" style={{ color: 'var(--text-tertiary)' }}>
                {card.summary}
              </p>
              <SmartLink href={card.href} className="btn btn-ghost" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                View {card.name}
              </SmartLink>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
