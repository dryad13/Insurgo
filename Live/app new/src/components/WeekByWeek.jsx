import { CONTENT } from '../content.js';

/* How a First Build runs, week by week. */
export default function WeekByWeek() {
  const { eyebrow, title, intro, steps } = CONTENT.weeks;

  return (
    <section id="weeks" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display">{title}</h2>
          <p className="body-lg" style={{ color: 'var(--text-tertiary)' }}>
            {intro}
          </p>
        </div>

        <ol className="weeks-track">
          {steps.map((step) => (
            <li key={step.week} className="card weeks-step">
              <span className="mono toa-index">{step.week}</span>
              <h3 className="h3">{step.title}</h3>
              <p className="toa-step-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
