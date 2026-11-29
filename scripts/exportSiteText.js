#!/usr/bin/env node
/**
 * Export the site as one plain-text file, public/llms-full.txt, for the "Ask VJ"
 * chat assistant (Chatbase) and any other AI tool that reads the site. The site
 * is a JavaScript app, so crawlers that do not run JavaScript see an empty page;
 * this file gives them the same content a visitor sees.
 *
 * Contents: every main page as rendered, each research region with its
 * description and featured papers, the full publication list with regions, and
 * every blog post in full.
 *
 *   npm install --no-save puppeteer
 *   npx vite build && npx vite preview --port 4179 &   (or pass a live URL)
 *   node scripts/exportSiteText.js [base-url]
 *
 * Then retrain the assistant in Chatbase (Data Sources -> Retrain) so it
 * picks up the new file.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.argv[2] || 'http://localhost:4179').replace(/\/$/, '');
const SITE = 'https://vijay.seas.harvard.edu';
const OUT = path.join(root, 'public/llms-full.txt');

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
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
for (const [route, title] of PAGES) {
  await page.goto(BASE + route, { waitUntil: 'networkidle0' });
  const text = await page.evaluate(() => (document.querySelector('main') || document.body).innerText);
  sections.push(`# ${title}\nURL: ${SITE}${route}\n\n${clean(text)}`);
}
await browser.close();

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

const header = `Vijay Janapa Reddi: the full text of ${SITE}, for AI assistants and readers.\nGenerated ${new Date().toISOString().slice(0, 10)} by scripts/exportSiteText.js.\n`;
fs.writeFileSync(OUT, `${header}\n${sections.join('\n\n---\n\n')}\n`);
console.log(`Wrote ${path.relative(root, OUT)}: ${sections.length} sections, ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB`);
