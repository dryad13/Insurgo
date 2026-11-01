import { Link, useParams } from 'react-router-dom';
import { CONTENT, SERVICE_LIST, SERVICES, SITE } from '../content.js';
import BuilderMindset from './BuilderMindset.jsx';
import { usePageMeta } from '../usePageMeta.js';

export default function ServicePage() {
  const { slug } = useParams();
  const service = SERVICES[slug];

  usePageMeta({
    title: service ? service.metaTitle : `Not found | ${SITE.name}`,
    description: service ? service.description : SITE.description,
    path: service ? `/services/${service.slug}` : '/services',
  });

  if (!service) {
    return (
      <main className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <h1 className="display">That division is not on this site.</h1>
          <p className="body" style={{ marginTop: 16, color: 'var(--text-tertiary)' }}>
            Build, Design, Grow, and Operate are the four divisions.
          </p>
          <Link to="/#services" className="btn btn-primary" style={{ marginTop: 24 }}>
            Back to services
          </Link>
        </div>
      </main>
    );
  }

  const related = SERVICE_LIST.filter((item) => item !== service.slug).map((item) => SERVICES[item]);

  return (
    <main>
      <section className="section" style={{ paddingTop: 'clamp(72px, 10vw, 120px)' }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <p className="eyebrow" style={{ marginBottom: 16 }}>{service.name}</p>
          <h1 className="display">{service.title}</h1>
          <p className="body-lg" style={{ marginTop: 20, color: 'var(--text-tertiary)', maxWidth: '62ch' }}>
            {service.problem}
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 860, display: 'flex', flexDirection: 'column', gap: 28 }}>
          <article className="card">
            <h2 className="h3">Who it is for</h2>
            <p className="body" style={{ marginTop: 12, color: 'var(--text-tertiary)' }}>{service.who}</p>
          </article>

          <article>
            <h2 className="h3">What you receive</h2>
            <ul className="plain-list" style={{ marginTop: 12 }}>
              {service.receives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article>
            <h2 className="h3">Process</h2>
            <ol className="plain-list numbered" style={{ marginTop: 12 }}>
              {service.process.map((step) => (
                <li key={step.title}>
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 590 }}>{step.title}</strong>
                  <span style={{ display: 'block', color: 'var(--text-tertiary)', marginTop: 4 }}>{step.description}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="card">
            <h2 className="h3">Timeline</h2>
            <p className="body" style={{ marginTop: 12, color: 'var(--text-tertiary)' }}>{service.timeline}</p>
          </article>

          <article id="how-we-price" className="card">
            <h2 className="h3">Starting price</h2>
            <p className="body" style={{ marginTop: 12, color: 'var(--text-tertiary)' }}>
              We share a starting figure after we understand the work. Nothing is listed on this page.
            </p>
            <p className="small" style={{ marginTop: 12 }}>{CONTENT.cta.pricing}</p>
          </article>

          <article>
            <h2 className="h3">FAQ</h2>
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 16 }}>
              {service.faqs.map((item) => (
                <div key={item.q}>
                  <h3 className="h3" style={{ fontSize: 16 }}>{item.q}</h3>
                  <p className="body" style={{ marginTop: 6, color: 'var(--text-tertiary)' }}>{item.a}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {service.promise && <BuilderMindset />}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 className="h3">Related services</h2>
          <div className="card-grid" style={{ marginTop: 16 }}>
            {related.map((item) => (
              <Link key={item.slug} to={`/services/${item.slug}`} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                  {item.name}
                </span>
                <span className="body" style={{ color: 'var(--text-secondary)' }}>{item.title}</span>
              </Link>
            ))}
          </div>
          <Link to="/#contact" className="btn btn-primary btn-arrow" style={{ marginTop: 28 }}>
            Start a Project
          </Link>
        </div>
      </section>
    </main>
  );
}
