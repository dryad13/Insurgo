import { CONTENT, PATHS, PATH_LIST } from '../content.js';

/* "Who we help": the two buyer paths, each linking to its own page. */
export default function Paths() {
  const { eyebrow, title } = CONTENT.paths;

  return (
    <section id="paths" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display">{title}</h2>
        </div>

        <div className="paths-grid">
          {PATH_LIST.map((slug) => {
            const path = PATHS[slug];
            return (
              <article key={slug} className="card path-card">
                <h3 className="h3">{path.label}</h3>
                <p className="body" style={{ color: 'var(--text-tertiary)' }}>
                  {path.pain}
                </p>
                <p className="body" style={{ color: 'var(--text-primary)' }}>
                  {path.body}
                </p>
                <a href={path.href} className="btn btn-ghost btn-arrow path-link">
                  {path.cta}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
