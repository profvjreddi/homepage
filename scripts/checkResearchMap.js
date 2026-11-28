#!/usr/bin/env node
/**
 * Check that every paper on the /research map still matches a DBLP title in
 * public/content/publications.json. An unmatched paper still renders, just
 * without venue, year, or link, so this is how a renamed title gets noticed.
 * Exits 1 with a GitHub ::error:: annotation per missing paper.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'src/data/researchMap.ts'), 'utf8');
const { publications } = JSON.parse(
  fs.readFileSync(path.join(root, 'public/content/publications.json'), 'utf8')
);

const titles = publications.map((p) => p.title.toLowerCase());
const matches = [...source.matchAll(/match:\s*'([^']+)'/g)].map((m) => m[1]);
const missing = matches.filter((m) => !titles.some((t) => t.includes(m.toLowerCase())));

if (missing.length) {
  for (const m of missing) {
    console.log(`::error file=src/data/researchMap.ts::No DBLP title contains "${m}"`);
  }
  process.exit(1);
}
console.log(`Research map: all ${matches.length} papers match a DBLP title.`);
