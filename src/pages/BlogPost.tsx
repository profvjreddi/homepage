import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown, { type Options as MarkdownOptions } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { parseFrontMatter } from '../utils/frontMatter';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import TableOfContents from '../components/TableOfContents';
import SocialShare from '../components/SocialShare';
import Comments from '../components/Comments';

type RehypePlugin = NonNullable<MarkdownOptions['rehypePlugins']>[number];

// A fenced code block that names its language, the only kind that gets highlighted.
// Allows longer fences (````) and fences inside blockquotes or list items.
const TAGGED_CODE_FENCE = /^[ \t>]*(`{3,}|~{3,})[ \t]*[A-Za-z]/m;

// Sidenote component for margin notes
interface SidenoteProps {
  children: React.ReactNode;
  id?: string;
}

function Sidenote({ children, id }: SidenoteProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <span className="sidenote-wrapper">
      <button 
        className="sidenote-toggle lg:hidden"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-label="Toggle sidenote"
      >
        <sup className="sidenote-marker">{id || '†'}</sup>
      </button>
      <span className="sidenote-marker lg:inline hidden">
        <sup>{id || '†'}</sup>
      </span>
      <span className={`sidenote ${isExpanded ? 'sidenote-expanded' : ''}`}>
        {children}
      </span>
    </span>
  );
}

import IMAGE_SIZES from '../data/blogImageSizes.json';

/** Blog PNG/JPEG images have a WebP copy beside them (scripts/makeWebp.js). */
const webpOf = (src?: string) =>
  src && /^\/images\/blog\/[^?#]+\.(png|jpe?g)$/i.test(src) ? src.replace(/\.(png|jpe?g)$/i, '.webp') : null;

/** An image served as WebP where the browser supports it, the original otherwise. */
function BlogImage({ src, alt, className, lazy = false }: { src?: string; alt?: string; className?: string; lazy?: boolean }) {
  // Known dimensions let the browser reserve the image's space, so text does not jump as it loads.
  const size = src ? (IMAGE_SIZES as Record<string, number[]>)[src] : undefined;
  const img = (
    <img
      src={src}
      alt={alt || ''}
      className={className}
      width={size?.[0]}
      height={size?.[1]}
      decoding="async"
      loading={lazy ? 'lazy' : undefined}
    />
  );
  const webp = webpOf(src);
  return webp ? (
    <picture>
      <source srcSet={webp} type="image/webp" />
      {img}
    </picture>
  ) : (
    img
  );
}

interface MarginFigureProps {
  src?: string;
  alt?: string;
  caption?: string;
  href?: string;
  credit?: string;
}

function MarginFigure({ src, alt, caption, href, credit }: MarginFigureProps) {
  const img = <BlogImage src={src} alt={alt} className="marginfigure-img" lazy />;

  return (
    <span className="marginfigure">
      <span className="marginfigure-frame">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {img}
          </a>
        ) : img}
        {caption && <span className="marginfigure-caption">{caption}</span>}
        {credit && <span className="marginfigure-credit">{credit}</span>}
      </span>
    </span>
  );
}

interface BlogPostData {
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  content: string;
}

interface BlogIndexItem {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  filename: string;
}

function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isTocVisible, setIsTocVisible] = useState(false);
  const [prevPost, setPrevPost] = useState<BlogIndexItem | null>(null);
  const [nextPost, setNextPost] = useState<BlogIndexItem | null>(null);
  const [highlightPlugin, setHighlightPlugin] = useState<RehypePlugin | null>(null);

  // Load the highlighter only for a post that has tagged code (see utils/codeHighlight).
  useEffect(() => {
    if (!post || !TAGGED_CODE_FENCE.test(post.content)) return;
    let cancelled = false;
    import('../utils/codeHighlight').then((m) => {
      if (!cancelled) setHighlightPlugin(() => m.highlightPlugin);
    });
    return () => {
      cancelled = true;
    };
  }, [post]);

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        
        // Load the blog post markdown file
        const response = await fetch(`/content/blog/${slug}.md`);
        if (!response.ok) {
          throw new Error('Post not found');
        }
        
        const markdownContent = await response.text();
        const { data, content } = parseFrontMatter(markdownContent);
        
        document.title = `${data.title} | Vijay Janapa Reddi`;
        setPost({
          title: data.title,
          date: data.date,
          excerpt: data.excerpt,
          tags: data.tags || [],
          content
        });

        // Load blog index to find previous/next posts
        try {
          const indexResponse = await fetch('/content/blog-index.json');
          if (indexResponse.ok) {
            const posts: BlogIndexItem[] = await indexResponse.json();
            const currentIndex = posts.findIndex(p => p.slug === slug);
            
            if (currentIndex !== -1) {
              // Next post is the one before in the array (newer posts first)
              if (currentIndex > 0) {
                setNextPost(posts[currentIndex - 1]);
              }
              // Previous post is the one after in the array (older posts)
              if (currentIndex < posts.length - 1) {
                setPrevPost(posts[currentIndex + 1]);
              }
            }
          }
        } catch (indexErr) {
          // If blog index fails to load, just continue without prev/next
          console.error('Failed to load blog index:', indexErr);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load post');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadPost();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="text-gray-500">Loading post...</div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-surface">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <p className="text-gray-600 mb-6">The blog post you're looking for doesn't exist.</p>
            <Link 
              to="/blog"
              className="inline-flex items-center text-crimson hover:text-crimson-dark font-medium transition-colors"
            >
              ← Back to Blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface overflow-x-clip">
      <div className="max-w-6xl mx-auto px-6 py-12 lg:pr-[22rem] xl:pr-96 overflow-visible">
        <Link to="/blog" className="text-crimson hover:text-crimson-dark font-medium mb-4 inline-flex items-center">
          ← Back to Blog
        </Link>
        
        {post ? (
          <>
            <h1 className="text-4xl font-bold text-gray-900 mt-4 mb-2">{post.title}</h1>
            <p className="text-sm text-gray-500 mb-4">
              {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <span key={tag} className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            
            {/* Table of Contents */}
            <TableOfContents 
              content={post.content}
              isVisible={isTocVisible}
              onToggle={() => setIsTocVisible(!isTocVisible)}
            />
            
            <div className="prose prose-lg prose-gray max-w-none overflow-visible dark:prose-invert">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={highlightPlugin ? [rehypeRaw, highlightPlugin] : [rehypeRaw]}
                urlTransform={(uri) => {
                  // ReactMarkdown sometimes strips the /blog/ part from the path
                  // This ensures the correct path is used for images in the blog directory
                  if (uri.startsWith('/images/') && !uri.startsWith('/images/blog/')) {
                    const filename = uri.split('/').pop();
                    return `/images/blog/${filename}`;
                  }
                  return uri.startsWith('/') ? uri : uri;
                }}
                components={{
                  // Custom styling for markdown elements
                  p: ({ children }) => (
                    <p className="text-gray-700 leading-relaxed mb-6">
                      {children}
                    </p>
                  ),
                  h1: ({ children }) => {
                    const text = children?.toString() || '';
                    const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').trim();
                    return (
                      <h1 id={id} className="text-3xl font-bold text-crimson mt-8 mb-4 first:mt-0">
                        {children}
                      </h1>
                    );
                  },
                  h2: ({ children }) => {
                    const text = children?.toString() || '';
                    const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').trim();
                    return (
                      <h2 id={id} className="text-2xl font-bold text-crimson mt-8 mb-4">
                        {children}
                      </h2>
                    );
                  },
                  h3: ({ children }) => {
                    const text = children?.toString() || '';
                    const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').trim();
                    return (
                      <h3 id={id} className="text-xl font-semibold text-crimson-dark mt-6 mb-3">
                        {children}
                      </h3>
                    );
                  },
                  h4: ({ children }) => {
                    const text = children?.toString() || '';
                    const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').trim();
                    return (
                      <h4 id={id} className="text-lg font-semibold text-crimson-dark mt-6 mb-3">
                        {children}
                      </h4>
                    );
                  },
                  h5: ({ children }) => {
                    const text = children?.toString() || '';
                    const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').trim();
                    return (
                      <h5 id={id} className="text-base font-semibold text-gray-800 mt-4 mb-2">
                        {children}
                      </h5>
                    );
                  },
                  h6: ({ children }) => {
                    const text = children?.toString() || '';
                    const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').trim();
                    return (
                      <h6 id={id} className="text-sm font-semibold text-gray-800 mt-4 mb-2">
                        {children}
                      </h6>
                    );
                  },
                  ul: ({ children }) => (
                    <ul className="list-disc list-outside text-gray-700 space-y-3 mb-6 ml-6 pl-2">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal list-outside text-gray-700 space-y-3 mb-6 ml-6 pl-2">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => (
                    <li className="text-gray-700 leading-relaxed pl-2">
                      {children}
                    </li>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-crimson pl-6 italic text-gray-700 bg-gray-50 py-4 my-6">
                      {children}
                    </blockquote>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-semibold text-gray-900">
                      {children}
                    </strong>
                  ),
                  em: ({ children }) => (
                    <em className="italic text-gray-700">
                      {children}
                    </em>
                  ),
                  code: ({ children }) => (
                    <code className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                      {children}
                    </code>
                  ),
                  pre: ({ children }) => (
                    <pre className="bg-gray-50 text-gray-900 p-4 rounded-lg overflow-x-auto mb-6 border border-gray-200">
                      {children}
                    </pre>
                  ),
                  a: ({ href, children }) => (
                    <a 
                      href={href}
                      className="text-crimson hover:text-crimson-dark font-medium underline hover:no-underline transition-colors"
                      target={href?.startsWith('http') ? '_blank' : undefined}
                      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {children}
                    </a>
                  ),
                  img: ({ src, alt }) => (
                    // Markdown puts images inside <p>, so the zoom wrapper must be inline.
                    <Zoom wrapElement="span">
                      <BlogImage
                        src={src}
                        alt={alt}
                        className="max-w-full h-auto rounded-lg shadow-md my-6 cursor-zoom-in"
                      />
                    </Zoom>
                  ),
                  // @ts-expect-error - sidenote is a custom HTML element
                  sidenote: ({ children, id }) => (
                    <Sidenote id={id}>{children}</Sidenote>
                  ),
                  // @ts-expect-error - marginfigure is a custom HTML element
                  marginfigure: ({ src, alt, caption, href, credit }) => (
                    <MarginFigure src={src} alt={alt} caption={caption} href={href} credit={credit} />
                  ),
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>

            {/* Social Share and Like */}
            <SocialShare 
              title={post.title}
              url={`/blog/${slug}`}
              excerpt={post.excerpt}
            />

            {slug && <Comments slug={slug} title={post.title} />}

            {/* Previous/Next Navigation */}
            {(prevPost || nextPost) && (
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex justify-between items-center gap-4">
                  <div className="flex-1">
                    {prevPost && (
                      <Link 
                        to={`/blog/${prevPost.slug}`}
                        className="group block"
                      >
                        <div className="text-sm text-gray-500 mb-1">← Previous Post</div>
                        <div className="text-crimson group-hover:text-crimson-dark font-medium transition-colors">
                          {prevPost.title}
                        </div>
                      </Link>
                    )}
                  </div>
                  <div className="flex-1 text-right">
                    {nextPost && (
                      <Link 
                        to={`/blog/${nextPost.slug}`}
                        className="group block"
                      >
                        <div className="text-sm text-gray-500 mb-1">Next Post →</div>
                        <div className="text-crimson group-hover:text-crimson-dark font-medium transition-colors">
                          {nextPost.title}
                        </div>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <p className="text-gray-600">The blog post you're looking for doesn't exist.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogPost; 