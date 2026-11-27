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
  html = setMeta(html, 'property', 'og:url', SITE_URL + (route === '/' ? '' : route));
  html = setMeta(html, 'name', 'twitter:title', meta.title);
  html = setMeta(html, 'name', 'twitter:description', meta.description);

  const out = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  fs.writeFileSync(path.join(DIST, out), html);
  written += 1;
}
console.log(`Wrote ${written} route entry points with per-page metadata.`);
