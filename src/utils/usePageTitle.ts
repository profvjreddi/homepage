import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import routeMeta from '../data/routeMeta.json';

type Meta = { title?: string; sameAs?: string };
const routes = routeMeta as Record<string, Meta>;

const SITE_URL = 'https://vijay.seas.harvard.edu';

/** The address search engines should index for a path, matching scripts/prerenderRouteHtml.js. */
function canonicalFor(key: string, entry: Meta | undefined): string | null {
  if (entry) return SITE_URL + (entry.sameAs || key);
  if (/^\/blog\/[^/]+$/.test(key)) return `${SITE_URL}${key}/`;
  return null;
}

/**
 * Set the browser-tab title for top-level routes from src/data/routeMeta.json
 * (the same file the build uses for per-page link previews). Routes not listed
 * there, such as blog posts, set their own title. Also keeps the canonical link
 * and og:url in step after in-app navigation; each page's built HTML sets them
 * for a direct visit.
 */
export function usePageTitle(): void {
  const { pathname } = useLocation();
  useEffect(() => {
    const key = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const entry = routes[key];
    const meta = entry?.sameAs ? routes[entry.sameAs] : entry;
    if (meta?.title) document.title = meta.title;
    const url = canonicalFor(key, entry);
    if (url) {
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
    }
  }, [pathname]);
}
