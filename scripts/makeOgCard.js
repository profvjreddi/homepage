#!/usr/bin/env node
/**
 * Render the 1200x630 social preview card (public/images/og-card.png) that
 * LinkedIn, Slack, and X show when the home page or a non-blog page is shared.
 * Rerun after a title or affiliation change:
 *   npm install --no-save puppeteer && node scripts/makeOgCard.js
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const photo = fs.readFileSync(path.join(root, 'public/images/profile.jpg')).toString('base64');
const out = path.join(root, 'public/images/og-card.png');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif;
         background: #fff; display: flex; align-items: center; padding: 0 90px; gap: 70px; border-top: 14px solid #A51C30; }
  img { width: 300px; height: 375px; object-fit: cover; border-radius: 18px; box-shadow: 0 10px 30px rgba(0,0,0,.12); }
  h1 { font-size: 64px; line-height: 1.05; color: #111827; letter-spacing: -1px; }
  .title { font-size: 32px; color: #374151; margin-top: 18px; }
  .org { font-size: 26px; color: #6B7280; margin-top: 8px; }
  .areas { font-size: 22px; color: #A51C30; font-weight: 600; margin-top: 40px; white-space: nowrap; }
  .url { font-size: 22px; color: #9CA3AF; margin-top: 14px; }
</style></head><body>
  <img src="data:image/jpeg;base64,${photo}">
  <div>
    <h1>Vijay Janapa Reddi</h1>
    <div class="title">Gordon McKay Professor</div>
    <div class="org">Harvard School of Engineering and Applied Sciences</div>
    <div class="areas">Computer Architecture · ML Systems · Autonomous Agents</div>
    <div class="url">vijay.seas.harvard.edu</div>
  </div>
</body></html>`;

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.setContent(html, { waitUntil: 'load' });
await page.screenshot({ path: out });
await browser.close();
console.log(`Wrote ${path.relative(root, out)}`);
