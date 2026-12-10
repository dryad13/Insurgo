import { useEffect, useState } from 'react';
import { CONTENT } from '../content.js';

export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = () => document.getElementById('intake');
    const onScroll = () => {
      const el = form();
      if (!el) {
        setShow(window.scrollY > 480);
        return;
      }
      const rect = el.getBoundingClientRect();
      const formVisible = rect.top < window.innerHeight && rect.bottom > 0;
      setShow(window.scrollY > 480 && !formVisible);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="sticky-cta">
      <a href={CONTENT.nav.cta.href} className="btn btn-primary">
        {CONTENT.nav.cta.label}
      </a>
    </div>
  );
}
