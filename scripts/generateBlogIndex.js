import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDir = path.join(process.cwd(), 'content/blog');
const outputDir = path.join(process.cwd(), 'public/content');
const outputFile = path.join(outputDir, 'blog-index.json');
const siteUrl = 'https://vijay.seas.harvard.edu';

// Check if a blog-specific image exists (PNG or JPG)
function getBlogImage(slug) {
  const imageExtensions = ['.png', '.jpg', '.jpeg'];
  const imageDir = path.join(process.cwd(), 'public/images/blog');
  
  for (const ext of imageExtensions) {
    const imagePath = path.join(imageDir, `${slug}${ext}`);
    if (fs.existsSync(imagePath)) {
      return `${siteUrl}/images/blog/${slug}${ext}`;
    }
    // Also check for -venn or other suffixed versions
    const vennPath = path.join(imageDir, `${slug}-venn${ext}`);
    if (fs.existsSync(vennPath)) {
      return `${siteUrl}/images/blog/${slug}-venn${ext}`;
    }
  }
  
  // Fallback to profile image
  return `${siteUrl}/images/og-card.png`;
}

// Generate static HTML for a blog post with OG tags (for social media previews)
// Escape text for an HTML attribute or element body.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function generateBlogPostHtml(post) {
  const ogImage = getBlogImage(post.slug);
  const title = esc(post.title);
  const excerpt = esc(post.excerpt);
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Vijay Janapa Reddi</title>
    <meta name="description" content="${excerpt}">
    
    <!-- Open Graph / LinkedIn / Facebook -->
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${excerpt}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:url" content="${postUrl}" />
    <link rel="canonical" href="${postUrl}/" />
    <meta property="article:published_time" content="${post.date}" />
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${excerpt}" />
    <meta name="twitter:image" content="${ogImage}" />
    
    <!-- Redirect to SPA (same pattern as 404.html) -->
    <script type="text/javascript">
      sessionStorage.redirect = location.href;
    </script>
    <meta http-equiv="refresh" content="0;URL='/'">
  </head>
  <body>
    <p>Loading...</p>
  </body>
</html>`;
}

// Static routes declared in src/App.tsx. Keep in sync when adding a page.
const staticRoutes = [
  { path: '/', priority: '1.0' },
  { path: '/research', priority: '0.8' },
  { path: '/publications', priority: '0.8' },
  { path: '/teaching', priority: '0.8' },
  { path: '/join', priority: '0.8' },
  { path: '/eth', priority: '0.9' },
  { path: '/blog', priority: '0.7' },
  { path: '/profile', priority: '0.6' },
  { path: '/contact', priority: '0.5' },
];

// Search engines are the main way students find a page like /eth, so the
// sitemap is regenerated alongside the blog index rather than hand-maintained.
function generateSitemap(posts) {
  const today = new Date().toISOString().split('T')[0];

  const urls = [
    ...staticRoutes.map(
      route =>
        `  <url>\n    <loc>${siteUrl}${route.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${route.priority}</priority>\n  </url>`
    ),
    ...posts.map(
      post =>
        `  <url>\n    <loc>${siteUrl}/blog/${post.slug}/</loc>\n    <lastmod>${post.date}</lastmod>\n    <priority>0.6</priority>\n  </url>`
    ),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;

  fs.writeFileSync(path.join(process.cwd(), 'public/sitemap.xml'), sitemap);
  console.log(`Generated sitemap with ${urls.length} URLs`);
}

// RSS feed of every post, newest first, so readers can follow the blog in a feed reader.
function generateRss(posts) {
  const items = posts.map(
    (post) => `    <item>
      <title>${esc(post.title)}</title>
      <link>${siteUrl}/blog/${post.slug}</link>
      <guid isPermaLink="true">${siteUrl}/blog/${post.slug}</guid>
      <pubDate>${new Date(`${post.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${esc(post.excerpt)}</description>
    </item>`
  );
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Vijay Janapa Reddi: Blog</title>
    <link>${siteUrl}/blog</link>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Essays on machine learning systems, AI engineering, research, and graduate school.</description>
    <language>en-us</language>
${items.join('\n')}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(process.cwd(), 'public/rss.xml'), rss);
  console.log(`Generated RSS feed with ${posts.length} posts`);
}

function generateBlogIndex() {
  try {
    // Ensure output directory exists
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Check if content directory exists
    if (!fs.existsSync(contentDir)) {
      console.log('No blog content directory found, creating empty index');
      fs.writeFileSync(outputFile, JSON.stringify([], null, 2));
      return;
    }

    // Read all markdown files
    const files = fs.readdirSync(contentDir)
      .filter(file => file.endsWith('.md'))
      .sort()
      .reverse(); // Most recent first

    const posts = files.map(file => {
      const filePath = path.join(contentDir, file);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContent);
      
      const slug = file.replace('.md', '');
      
      // Copy markdown file to public directory for direct access
      const publicBlogDir = path.join(process.cwd(), 'public/content/blog');
      if (!fs.existsSync(publicBlogDir)) {
        fs.mkdirSync(publicBlogDir, { recursive: true });
      }
      fs.copyFileSync(filePath, path.join(publicBlogDir, file));
      
      return {
        slug,
        title: data.title || slug,
        date: data.date || new Date().toISOString().split('T')[0],
        excerpt: data.excerpt || content.substring(0, 200) + '...',
        tags: data.tags || [],
        filename: file
      };
    });

    // Sort by date (most recent first)
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Generate static HTML files for each blog post (for social media previews)
    const publicBlogPagesDir = path.join(process.cwd(), 'public/blog');
    posts.forEach(post => {
      const postDir = path.join(publicBlogPagesDir, post.slug);
      if (!fs.existsSync(postDir)) {
        fs.mkdirSync(postDir, { recursive: true });
      }
      const htmlContent = generateBlogPostHtml(post);
      fs.writeFileSync(path.join(postDir, 'index.html'), htmlContent);
    });
    console.log(`Generated ${posts.length} static blog post pages for social previews`);

    generateSitemap(posts);
    generateRss(posts);

    // Write the index file
    fs.writeFileSync(outputFile, JSON.stringify(posts, null, 2));
    
    console.log(`Generated blog index with ${posts.length} posts`);
    posts.forEach(post => {
      console.log(`  - ${post.title} (${post.date})`);
    });
    
  } catch (error) {
    console.error('Error generating blog index:', error);
    // Create empty index on error
    fs.writeFileSync(outputFile, JSON.stringify([], null, 2));
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  generateBlogIndex();
}

export default generateBlogIndex;