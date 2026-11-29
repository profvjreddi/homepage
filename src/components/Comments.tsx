import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const DisqusComments = lazy(() => import('./DisqusComments'));

/**
 * Giscus stores comments in the repo's GitHub Discussions: no ads, no tracking
 * cookies. To switch from Disqus, enable Discussions on profvjreddi/homepage,
 * install the giscus GitHub app (github.com/apps/giscus), then copy the repo and
 * category ids that giscus.app shows into the two fields below. While they are
 * empty, posts keep using Disqus.
 */
const GISCUS = {
  repo: 'profvjreddi/homepage',
  repoId: '',
  category: 'Blog comments',
  categoryId: '',
};

function Giscus({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.childElementCount) return;
    const s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    const attrs: Record<string, string> = {
      'data-repo': GISCUS.repo,
      'data-repo-id': GISCUS.repoId,
      'data-category': GISCUS.category,
      'data-category-id': GISCUS.categoryId,
      'data-mapping': 'specific',
      'data-term': `blog/${slug}`,
      'data-strict': '1',
      'data-reactions-enabled': '1',
      'data-input-position': 'top',
      'data-theme': 'light',
      'data-lang': 'en',
      'data-loading': 'lazy',
    };
    for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
    el.appendChild(s);
  }, [slug]);
  return <div ref={ref} />;
}

/** Comments load only when the reader scrolls near them, so third-party code stays off the rest of the page. */
function Comments({ slug, title }: { slug: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '400px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const useGiscus = Boolean(GISCUS.repoId && GISCUS.categoryId);
  return (
    <div ref={ref} className="min-h-[200px]">
      {visible &&
        (useGiscus ? (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Comments</h2>
            <Giscus slug={slug} />
          </div>
        ) : (
          <Suspense fallback={null}>
            <DisqusComments slug={slug} title={title} />
          </Suspense>
        ))}
    </div>
  );
}

export default Comments;
