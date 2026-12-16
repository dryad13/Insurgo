import { useMemo, useState } from 'react';
import { CONTENT } from '../content.js';

export default function TimeCalculator() {
  const { eyebrow, title, intro, hoursLabel, rateLabel, result, disclaimer, handoff } =
    CONTENT.calculator;
  const [hours, setHours] = useState('6');
  const [rate, setRate] = useState('40');

  const math = useMemo(() => {
    const h = Number(hours);
    const r = Number(rate);
    if (!Number.isFinite(h) || !Number.isFinite(r) || h < 0 || r < 0) return null;
    const yearHours = h * 52;
    const usd = yearHours * r;
    return { yearHours, usd };
  }, [hours, rate]);

  return (
    <section className="section" id="calculator">
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="section-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display">{title}</h2>
          <p className="body-lg" style={{ color: 'var(--text-tertiary)' }}>
            {intro}
          </p>
        </div>
        <form className="card" onSubmit={(e) => e.preventDefault()} style={{ display: 'grid', gap: 16 }}>
          <label>
            <span className="small">{hoursLabel}</span>
            <input
              className="input"
              type="number"
              min="0"
              max="80"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </label>
          <label>
            <span className="small">{rateLabel}</span>
            <input
              className="input"
              type="number"
              min="0"
              max="1000"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </label>
          {math ? (
            <p className="body" role="status">
              {result}{' '}
              <strong>
                {math.yearHours.toLocaleString('en-US')} hours / year · $
                {math.usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </strong>
            </p>
          ) : (
            <p className="body">Enter your own numbers.</p>
          )}
          {math && handoff && (
            <a
              className="btn btn-ghost"
              style={{ justifySelf: 'start' }}
              href={`/#intake?note=${encodeURIComponent(
                `My estimate: about ${hours} hours a week on manual work, ${math.yearHours.toLocaleString('en-US')} hours a year, worth about $${math.usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}.`,
              )}`}
            >
              {handoff}
            </a>
          )}
          <p className="small" style={{ color: 'var(--text-quaternary)' }}>
            {disclaimer}
          </p>
        </form>
      </div>
    </section>
  );
}
