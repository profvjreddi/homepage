#!/usr/bin/env node
/**
 * Post-build: write one HTML entry point per top-level route (dist/research.html,
 * dist/eth.html, ...) with that page's own <title>, description, and Open Graph
 * tags. GitHub Pages serves /research from research.html, so:
 *   - link previews (Slack, LinkedIn, email) show the right page, not the home page;
 *   - a direct visit loads the app at once instead of bouncing through 404.html.
 * Page metadata lives in src/data/routeMeta.json, which the app also reads to set
 * the browser-tab title. Add a route there when adding a page to src/App.tsx.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, '../dist');
const SITE_URL = 'https://vijay.seas.harvard.edu';
const routes = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/routeMeta.json'), 'utf8'));

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Replace the content="" of a <meta> identified by name= or property=, failing loudly
// if index.html no longer has the tag (so a template edit cannot silently disable this).
function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`index.html has no <meta ${attr}="${key}">`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
}

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

let written = 0;
for (const [route, entry] of Object.entries(routes)) {
  const meta = entry.sameAs ? routes[entry.sameAs] : entry;
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  html = setMeta(html, 'name', 'description', meta.description);
  html = setMeta(html, 'property', 'og:title', meta.title);
  html = setMeta(html, 'property', 'og:description', meta.description);
  // An alias such as /sabbatical points search engines and link previews at the page it shows.
  const canonicalUrl = SITE_URL + (entry.sameAs || (route === '/' ? '/' : route));
  html = setMeta(html, 'property', 'og:url', canonicalUrl);
  if (!/<link rel="canonical" href="[^"]*" \/>/.test(html)) throw new Error('index.html has no <link rel="canonical">');
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`);
  html = setMeta(html, 'name', 'twitter:title', meta.title);
  html = setMeta(html, 'name', 'twitter:description', meta.description);

  const out = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  fs.writeFileSync(path.join(DIST, out), html);
  // GitHub Pages serves /blog from blog.html but /blog/ from blog/index.html. Where the
  // route is also a folder (the blog's posts live under /blog/), fill that folder's index too.
  const dir = path.join(DIST, route.slice(1));
  if (route !== '/' && fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
    fs.writeFileSync(path.join(dir, 'index.html'), html);
  }
  written += 1;
}
console.log(`Wrote ${written} route entry points with per-page metadata.`);

// Blog posts. generateBlogIndex.js writes public/blog/<slug>/index.html carrying the
// post's title, excerpt, and image, and Vite copies it into dist. That stub sends the
// browser to the home page, which search engines read as "this post moved to /".
// Replace each stub with the app itself carrying the stub's metadata, so a post loads
// directly and is indexed under its own address. Values are copied as already escaped.
const setMetaRaw = (html, attr, key, value) => {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`index.html has no <meta ${attr}="${key}">`);
  return html.replace(re, (_, pre, post) => `${pre}${value}${post}`);
};
const blogDir = path.join(DIST, 'blog');
let posts = 0;
for (const slug of fs.existsSync(blogDir) ? fs.readdirSync(blogDir) : []) {
  const file = path.join(blogDir, slug, 'index.html');
  if (!fs.existsSync(file)) continue;
  const stub = fs.readFileSync(file, 'utf8');
  const read = (attr, key) => {
    const m = stub.match(new RegExp(`<meta\\s+${attr}="${key}"\\s+content="([^"]*)"`));
    if (!m) throw new Error(`blog/${slug}/index.html has no <meta ${attr}="${key}">`);
    return m[1];
  };
  const pageTitle = stub.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!pageTitle) throw new Error(`blog/${slug}/index.html has no <title>`);
  const url = `${SITE_URL}/blog/${slug}/`;
  let html = template.replace(/<title>[^<]*<\/title>/, () => `<title>${pageTitle}</title>`);
  html = setMetaRaw(html, 'name', 'description', read('name', 'description'));
  html = setMetaRaw(html, 'property', 'og:type', 'article');
  html = setMetaRaw(html, 'property', 'og:title', read('property', 'og:title'));
  html = setMetaRaw(html, 'property', 'og:description', read('property', 'og:description'));
  html = setMetaRaw(html, 'property', 'og:image', read('property', 'og:image'));
  html = setMetaRaw(html, 'property', 'og:url', url);
  const published = read('property', 'article:published_time');
  html = html.replace(/(<meta property="og:url" content="[^"]*" \/>)/, `$1\n    <meta property="article:published_time" content="${published}" />`);
  html = setMetaRaw(html, 'name', 'twitter:title', read('name', 'twitter:title'));
  html = setMetaRaw(html, 'name', 'twitter:description', read('name', 'twitter:description'));
  html = setMetaRaw(html, 'name', 'twitter:image', read('name', 'twitter:image'));
  // The site card's 1200x630 size does not describe a post's own image.
  html = html.replace(/\s*<meta property="og:image:(width|height)" content="[^"]*" \/>/g, '');
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  fs.writeFileSync(file, html);
  posts += 1;
}
console.log(`Wrote ${posts} blog post entry points with per-post metadata.`);
