import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import routeMeta from '../data/routeMeta.json';

type Meta = { title?: string; sameAs?: string };
const routes = routeMeta as Record<string, Meta>;

/**
 * Set the browser-tab title for top-level routes from src/data/routeMeta.json
 * (the same file the build uses for per-page link previews). Routes not listed
 * there, such as blog posts, set their own title.
 */
export function usePageTitle(): void {
  const { pathname } = useLocation();
  useEffect(() => {
    const key = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const entry = routes[key];
    const meta = entry?.sameAs ? routes[entry.sameAs] : entry;
    if (meta?.title) document.title = meta.title;
  }, [pathname]);
}
