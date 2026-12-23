#!/usr/bin/env node
/**
 * Export the site as one plain-text file, llms-full.txt, for the "Ask VJ" chat
 * assistant (Chatbase) and any other AI tool that reads the site. The site is a
 * JavaScript app, so crawlers that do not run JavaScript see an empty page; this
 * file gives them the same content a visitor sees.
 *
 * Contents: every main page as rendered, each research region with its
 * description and featured papers, the full publication list with regions,
 * every blog post in full, and the text of the CV (public/documents/cv.pdf).
 *
 *   npm run build && npm run export:text      (renders dist/ with vite preview)
 *   node scripts/exportSiteText.js <base-url> (renders a running or live site)
 *
 * Writes dist/llms-full.txt when dist/ exists, and public/llms-full.txt, the
 * committed copy that is served if an export ever fails. The deploy workflow
 * runs it on every deploy, so https://vijay.seas.harvard.edu/llms-full.txt is
 * current; Chatbase reads that URL as a website source.
 *
 * Needs Chrome (CHROME_PATH overrides where to find it) and, for the CV,
 * pdftotext from poppler.
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';
import yaml from 'js-yaml';
import { preview } from 'vite';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://vijay.seas.harvard.edu';
const DIST = path.join(root, 'dist');
const OUTS = [path.join(root, 'public/llms-full.txt'), ...(fs.existsSync(DIST) ? [path.join(DIST, 'llms-full.txt')] : [])];
const CV = path.join(root, 'public/documents/cv.pdf');

const CHROME = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && fs.existsSync(p));
if (!CHROME) throw new Error('Chrome not found; set CHROME_PATH.');

// With no URL given, serve the built site from dist/ for the length of the export.
let server = null;
let BASE = process.argv[2];
if (!BASE) {
  if (!fs.existsSync(DIST)) throw new Error('No dist/ to render; run npm run build first, or pass a URL.');
  server = await preview({ root, logLevel: 'warn', preview: { port: 4179, strictPort: false, open: false } });
  BASE = server.resolvedUrls.local[0];
}
BASE = BASE.replace(/\/$/, '');

const PAGES = [
  ['/', 'Home'],
  ['/profile', 'About'],
  ['/research', 'Research'],
  ['/teaching', 'Teaching'],
  ['/join', 'Join the group (undergraduate research)'],
  ['/eth', 'ETH Zurich sabbatical'],
  ['/contact', 'Contact'],
];

const clean = (t) =>
  t
    .replace(/ /g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

// Region names and descriptions, read from the map's source so there is one list.
function regions() {
  const src = fs.readFileSync(path.join(root, 'src/data/researchMap.ts'), 'utf8');
  const block = src.slice(src.indexOf('export const REGIONS'));
  const out = [];
  for (const m of block.matchAll(/id: '([^']+)',\s*label: '([^']+)',(?:\s*subtitle: '([^']+)',)?[\s\S]*?blurb:\s*'([^']+)'/g)) {
    out.push({ id: m[1], label: m[2], subtitle: m[3], blurb: m[4].replace(/\s+/g, ' ') });
  }
  return out;
}

const sections = [];
const browser = await puppeteer.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
for (const [route, title] of PAGES) {
  await page.goto(BASE + route, { waitUntil: 'networkidle0' });
  const text = await page.evaluate(() => (document.querySelector('main') || document.body).innerText);
  sections.push(`# ${title}\nURL: ${SITE}${route}\n\n${clean(text)}`);
}
await browser.close();
if (server) await server.close();

// Latest updates in full; the home page shows each one shortened.
const { updates = [] } = yaml.load(fs.readFileSync(path.join(root, 'public/content/updates.yaml'), 'utf8')) || {};
const absolute = (link) => (link.startsWith('/') ? SITE + link : link);
sections.push(
  `# Latest updates\nURL: ${SITE}/\n\n${updates
    .map((u) => `- ${u.date}. ${u.title}. ${u.description}${u.link ? ` (${absolute(u.link)})` : ''}`)
    .join('\n')}`,
);

// Research map: regions, descriptions, featured papers.
const { publications, fetchedAt: lastUpdated } = JSON.parse(fs.readFileSync(path.join(root, 'public/content/publications.json'), 'utf8'));
const regionList = regions();
const label = Object.fromEntries(regionList.map((r) => [r.id, r.label]));
const map = regionList.map((r) => {
  const featured = publications
    .filter((p) => p.regions?.includes(r.id) && p.featured)
    .sort((a, b) => a.featured - b.featured)
    .map((p) => `- ${p.title.replace(/\.$/, '')} (${p.venue} ${p.year})`);
  const count = publications.filter((p) => p.regions?.includes(r.id)).length;
  return `## ${r.label}${r.subtitle ? ` (${r.subtitle})` : ''}\n${r.blurb}\n${count} papers. Representative papers:\n${featured.join('\n')}\nAll papers: ${SITE}/publications?region=${r.id}`;
});
sections.push(`# Research map: three areas and seven regions\nURL: ${SITE}/research\n\nThe three areas are Computer Architecture, Machine Learning Systems, and Autonomous Agents. Each region is one area or an overlap of areas.\n\n${map.join('\n\n')}`);

// Publications.
const pubs = [...publications]
  .sort((a, b) => b.year - a.year)
  .map((p) => {
    const tags = [...(p.regions || []).map((r) => label[r]).filter(Boolean), p.benchmark ? 'benchmark' : ''].filter(Boolean);
    return `- ${p.year}. ${p.title.replace(/\.$/, '')}. ${p.authors?.join(', ')}. ${p.venue}.${tags.length ? ` [${tags.join('; ')}]` : ''}`;
  });
sections.push(`# Publications (${publications.length}, from DBLP, updated ${String(lastUpdated || '').slice(0, 10)})\nURL: ${SITE}/publications\n\n${pubs.join('\n')}`);

// Blog posts in full.
const blogDir = path.join(root, 'public/content/blog');
const index = JSON.parse(fs.readFileSync(path.join(root, 'public/content/blog-index.json'), 'utf8'));
for (const post of index) {
  const md = fs.readFileSync(path.join(blogDir, `${post.slug}.md`), 'utf8').replace(/^---[\s\S]*?---\s*/, '');
  const body = md
    .replace(/<sidenote[^>]*>([\s\S]*?)<\/sidenote>/g, ' ($1)')
    .replace(/<marginfigure[^>]*\/?>(<\/marginfigure>)?/g, '')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, '$2 ($1)')
    .replace(/<[^>]+>/g, '');
  sections.push(`# Blog: ${post.title}\nURL: ${SITE}/blog/${post.slug}\nDate: ${post.date}\n\n${clean(body)}`);
}

// The CV, so one file carries everything the assistant needs.
try {
  const cv = execFileSync('pdftotext', ['-enc', 'UTF-8', CV, '-'], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  sections.push(`# CV (curriculum vitae)\nURL: ${SITE}/documents/cv.pdf\n\n${clean(cv)}`);
} catch (err) {
  throw new Error(`Could not read the CV with pdftotext (install poppler): ${err.message}`);
}

const header = `Vijay Janapa Reddi: the full text of ${SITE}, for AI assistants and readers.\nGenerated ${new Date().toISOString().slice(0, 10)} by scripts/exportSiteText.js.\n`;
const text = `${header}\n${sections.join('\n\n---\n\n')}\n`;
for (const out of OUTS) fs.writeFileSync(out, text);
console.log(`Wrote ${OUTS.map((o) => path.relative(root, o)).join(' and ')}: ${sections.length} sections, ${(Buffer.byteLength(text) / 1024).toFixed(0)} KB`);
