import { CONTENT, PACKAGES } from '../content.js';

/*
 * Package cards. `ids` limits which packages show; `detailed` adds the "includes" list.
 * A package with `price: null` shows only its priceNote: prices are never invented here.
 */
export default function Packages({ ids, detailed = false, showHeading = true, showMore = true }) {
  const { eyebrow, title, intro, more } = CONTENT.packages;
  const list = ids ? PACKAGES.filter((p) => ids.includes(p.id)) : PACKAGES;

  return (
    <section id="packages" className="section">
      <div className="container">
        {showHeading && (
          <div className="section-heading">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="display">{title}</h2>
            <p className="body-lg" style={{ color: 'var(--text-tertiary)' }}>
              {intro}
            </p>
          </div>
        )}

        <div className="packages-grid">
          {list.map((pkg) => (
            <article
              key={pkg.id}
              id={pkg.id}
              className={pkg.id === 'free-plan' ? 'card package-card' : 'card card-accent package-card'}
            >
              <div className="package-top">
                <h3 className="h3">{pkg.name}</h3>
                <span className="pill">{pkg.for}</span>
              </div>

              <p className="body" style={{ color: 'var(--text-secondary)' }}>
                {pkg.summary}
              </p>

              {detailed && pkg.includes?.length > 0 && (
                <ul className="plain-list package-includes">
                  {pkg.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <dl className="package-facts">
                <div>
                  <dt className="mono">Timeline</dt>
                  <dd>{pkg.timeline}</dd>
                </div>
                <div>
                  <dt className="mono">Price</dt>
                  <dd>{pkg.price || pkg.priceNote}</dd>
                </div>
                <div>
                  <dt className="mono">Our promise</dt>
                  <dd>{pkg.guarantee}</dd>
                </div>
              </dl>

              <a href={pkg.cta.href} className="btn btn-primary btn-arrow package-cta">
                {pkg.cta.label}
              </a>
            </article>
          ))}
        </div>

        {showMore && more && (
          <p style={{ marginTop: 24, textAlign: 'center' }}>
            <a href={more.href} className="btn btn-ghost">
              {more.label}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
