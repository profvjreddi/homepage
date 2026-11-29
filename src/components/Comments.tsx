import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const DisqusComments = lazy(() => import('./DisqusComments'));

/** Disqus loads only when the reader scrolls near the comments, so its scripts and cookies stay off the rest of the page. */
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

  return (
    <div ref={ref} className="min-h-[200px]">
      {visible && (
        <Suspense fallback={null}>
          <DisqusComments slug={slug} title={title} />
        </Suspense>
      )}
    </div>
  );
}

export default Comments;
