import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll to a section after in-app navigation. Do not touch scroll on the
 * initial load, and do not keep a live hash that the browser will snap back
 * to when a preview iframe resizes.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const lastKey = useRef(null);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    if (lastKey.current === key) return;
    const firstPaint = lastKey.current === null;
    lastKey.current = key;

    if (hash) {
      const id = decodeURIComponent(hash.replace(/^#/, ''));
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    if (!firstPaint) window.scrollTo(0, 0);
  }, [key, pathname, hash]);

  return null;
}
