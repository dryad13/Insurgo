import { useEffect } from 'react';
import { SITE } from './content.js';

export function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    document.title = title;
    const set = (selector, attr, value) => {
      const el = document.head.querySelector(selector);
      if (el && value) el.setAttribute(attr, value);
    };
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', `${SITE.url}${path === '/' ? '/' : path}`);
    set('meta[name="twitter:title"]', 'content', title);
    set('meta[name="twitter:description"]', 'content', description);
    set('link[rel="canonical"]', 'href', `${SITE.url}${path === '/' ? '/' : path}`);
  }, [title, description, path]);
}
