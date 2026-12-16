import { useEffect, useRef, useState } from 'react';
import { CONTENT } from '../content.js';
import SmartLink from './SmartLink.jsx';

function currentPath() {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname;
}

function sectionId(href) {
  const hash = href.includes('#') ? href.split('#')[1] : '';
  return hash || null;
}

function isActiveLink(link, pathname, activeId) {
  const id = sectionId(link.href);
  if (link.href.startsWith('/services') && pathname.startsWith('/services')) return true;
  if (id && pathname === '/' && activeId === id) return true;
  if (!id && pathname === link.href) return true;
  return false;
}

export default function Navbar() {
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const underlineRef = useRef(null);
  const progressRef = useRef(null);
  const [pathname, setPathname] = useState('/');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    setPathname(currentPath());
  }, []);

  useEffect(() => {
    let ticking = false;

    function navSections() {
      return CONTENT.nav.links
        .map((link) => {
          const id = sectionId(link.href);
          const el = id ? document.getElementById(id) : null;
          return el ? { id, el } : null;
        })
        .filter(Boolean);
    }

    function placeUnderline(slide) {
      const nav = navRef.current;
      const bar = underlineRef.current;
      if (!nav || !bar) return;
      const items = [...nav.querySelectorAll('[data-nav-id]')];
      if (slide < 0 || items.length === 0) {
        bar.style.opacity = '0';
        return;
      }
      const i0 = Math.min(Math.floor(slide), items.length - 1);
      const i1 = Math.min(i0 + 1, items.length - 1);
      const t = slide - Math.floor(slide);
      const navBox = nav.getBoundingClientRect();
      const a = items[i0].getBoundingClientRect();
      const b = items[i1].getBoundingClientRect();
      const left = a.left - navBox.left + (b.left - a.left) * t;
      const width = a.width + (b.width - a.width) * t;
      bar.style.opacity = '1';
      bar.style.width = `${width}px`;
      bar.style.transform = `translateX(${left}px)`;
    }

    function update() {
      ticking = false;
      const y = window.scrollY;
      setScrolled((prev) => {
        const next = y > 8;
        return prev === next ? prev : next;
      });

      const viewH = window.innerHeight;
      const docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      const max = Math.max(docH - viewH, 1);
      const progress = Math.min(1, Math.max(0, y / max));
      if (progressRef.current) {
        progressRef.current.style.width = `${progress * 100}%`;
        progressRef.current.style.opacity = progress > 0.004 ? '1' : '0';
      }

      const path = window.location.pathname;
      const headerH = headerRef.current?.offsetHeight || 64;
      const probe = y + headerH + 16;
      const list = navSections();
      let nextId = null;
      let slide = -1;

      if (path.startsWith('/services')) {
        const services = CONTENT.nav.links.find((link) => link.href === '/#services');
        nextId = sectionId(services?.href || '') || 'services';
        const idx = CONTENT.nav.links.findIndex((link) => link.href === '/#services');
        slide = idx >= 0 ? idx : -1;
      } else if (path === '/' && list.length) {
        const tops = list.map((item) => item.el.getBoundingClientRect().top + window.scrollY);
        let i = -1;
        for (let k = 0; k < tops.length; k += 1) {
          if (probe >= tops[k] - 4) i = k;
        }
        if (i >= 0) {
          nextId = list[i].id;
          if (i < list.length - 1) {
            const span = Math.max(tops[i + 1] - tops[i], 1);
            const t = Math.min(1, Math.max(0, (probe - tops[i]) / span));
            const eased = t < 0.18 ? 0 : t > 0.88 ? 1 : (t - 0.18) / 0.7;
            slide = i + eased;
          } else {
            slide = i;
          }
        }
      }

      setActiveId((prev) => (prev === nextId ? prev : nextId));
      placeUnderline(slide);
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', update);
    };
  }, [pathname]);

  return (
    <header
      ref={headerRef}
      className="site-header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 20,
        overflow: 'visible',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        background: scrolled ? 'rgba(14, 14, 16, 0.82)' : 'rgba(14, 14, 16, 0)',
        backdropFilter: scrolled ? 'blur(14px) saturate(140%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px) saturate(140%)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
        transition: 'background 180ms ease, border-color 180ms ease, backdrop-filter 180ms ease',
      }}
    >
      <div
        className="container header-bar"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
        }}
      >
        <SmartLink
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            color: 'var(--text-primary)',
            fontWeight: 590,
            fontSize: 15,
            letterSpacing: '-0.2px',
          }}
        >
          <img
            src="/logo.svg"
            alt="Insurgo"
            className="brand-mark"
            style={{
              height: 44,
              width: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 0 10px rgba(251, 12, 12, 0.22))',
            }}
          />
        </SmartLink>

        <nav
          ref={navRef}
          aria-label="Primary"
          className="nav-desktop"
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: 28,
          }}
        >
          {CONTENT.nav.links.map((link) => {
            const id = sectionId(link.href);
            const active = isActiveLink(link, pathname, activeId);
            return (
              <SmartLink
                key={link.href}
                href={link.href}
                data-nav-id={id || link.href}
                aria-current={active ? 'true' : undefined}
                onClick={() => {
                  if (id) setActiveId(id);
                }}
                style={{
                  position: 'relative',
                  fontSize: 14,
                  fontWeight: 510,
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                  transition: 'color 140ms ease',
                  paddingBottom: 6,
                }}
              >
                {link.label}
              </SmartLink>
            );
          })}
          <span
            ref={underlineRef}
            className="nav-underline"
            aria-hidden
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              height: 2,
              width: 0,
              borderRadius: 2,
              background: 'var(--accent)',
              opacity: 0,
              pointerEvents: 'none',
              transform: 'translateX(0)',
              transition: 'opacity 180ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <SmartLink
            href={CONTENT.nav.cta.href}
            className="btn btn-primary nav-cta"
            style={{ padding: '8px 14px' }}
          >
            {CONTENT.nav.cta.label}
          </SmartLink>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className="nav-mobile-toggle"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-standard)',
              borderRadius: 6,
              padding: 8,
              color: 'var(--text-primary)',
              display: 'none',
              cursor: 'pointer',
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {menuOpen ? (
                <path d="M3 3l10 10M13 3L3 13" />
              ) : (
                <path d="M2 5h12M2 8h12M2 11h12" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={progressRef}
        className="nav-progress"
        aria-hidden
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: 2,
          width: '0%',
          background:
            'linear-gradient(90deg, transparent, var(--accent) 18%, var(--accent) 82%, transparent)',
          opacity: 0,
          pointerEvents: 'none',
        }}
      />

      {menuOpen && (
        <div
          id="mobile-nav"
          className="nav-mobile-panel"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            background: 'rgba(15, 16, 17, 0.96)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              paddingTop: 12,
              paddingBottom: 16,
            }}
          >
            {CONTENT.nav.links.map((link) => {
              const active = isActiveLink(link, pathname, activeId);
              return (
                <SmartLink
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'true' : undefined}
                  style={{
                    padding: '10px 0',
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontWeight: 510,
                    borderBottom: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  {active && (
                    <span
                      aria-hidden
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: 'var(--accent)',
                      }}
                    />
                  )}
                  {link.label}
                </SmartLink>
              );
            })}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: inline-flex !important; align-items: center; justify-content: center; }
        }
      `}</style>
    </header>
  );
}
