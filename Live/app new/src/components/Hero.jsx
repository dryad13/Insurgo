import { CONTENT } from '../content.js';
import HeroScene from './HeroScene.jsx';
import SmartLink from './SmartLink.jsx';

export default function Hero() {
  const { eyebrow, headline, headlineAccent, subheadline, primaryCta, secondaryCta, trust } =
    CONTENT.hero;

  return (
    <section
      id="top"
      className="section hero"
      style={{
        paddingTop: 'clamp(56px, 9vw, 120px)',
        paddingBottom: 48,
        position: 'relative',
      }}
    >
      <div className="container" style={{ textAlign: 'center', maxWidth: 1000, position: 'relative', zIndex: 1 }}>
        <div className="hero-kicker">
          <b aria-hidden />
          <span className="mono">{eyebrow}</span>
        </div>

        <h1 className="display-xl" style={{ marginTop: 22 }}>
          {headline} {headlineAccent ? <em>{headlineAccent}</em> : null}
        </h1>

        <p
          className="body-lg"
          style={{
            marginTop: 18,
            maxWidth: '62ch',
            color: 'var(--text-secondary)',
            marginLeft: 'auto',
            marginRight: 'auto',
            textWrap: 'balance',
          }}
        >
          {subheadline}
        </p>

        <div
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            marginTop: 32,
            justifyContent: 'center',
          }}
        >
          <SmartLink href={primaryCta.href} className="btn btn-primary btn-arrow">
            {primaryCta.label}
          </SmartLink>
          <SmartLink href={secondaryCta.href} className="btn btn-ghost">
            {secondaryCta.label}
          </SmartLink>
        </div>

        <HeroScene />

        {trust?.length > 0 && (
          <ul className="hero-trust">
            {trust.map((item) => (
              <li key={item.title}>
                <b>{item.title}</b>
                {item.body}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
