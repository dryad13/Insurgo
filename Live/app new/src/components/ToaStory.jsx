import { CONTENT } from '../content.js';

export default function ToaStory() {
  const { eyebrow, title, steps } = CONTENT.toa;
  return (
    <section id="approach" className="section toa-story">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display">{title}</h2>
        </div>
        <ol className="toa-track">
          {steps.map((step, i) => (
            <li key={step.id} className="toa-step card">
              <span className="mono toa-index">0{i + 1}</span>
              <h3 className="h3">{step.label}</h3>
              <p className="toa-step-title">{step.title}</p>
              <p className="toa-step-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
