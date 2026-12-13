#!/usr/bin/env node
/**
 * Fetch Google Scholar stats and write public/content/scholar-stats.json.
 * Also keeps the embedded fallback in googleScholar.ts in sync.
 *
 * Google Scholar serves GitHub Actions runners a bot check instead of the
 * profile page, so the weekly workflow reads the profile through SerpApi's
 * Google Scholar Author API. The key comes from SERPAPI_KEY (a repo secret in
 * CI; locally, `export SERPAPI_KEY=$(cat ~/.serpapi_key)`). One call per run;
 * the free plan allows 250 a month.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SCHOLAR_ID = 'gy4UVGcAAAAJ';
const SCHOLAR_URL = `https://scholar.google.com/citations?hl=en&user=${SCHOLAR_ID}`;
const SERPAPI_URL = 'https://serpapi.com/search.json';
const JSON_PATH = path.join(__dirname, '../public/content/scholar-stats.json');
const GOOGLE_SCHOLAR_TS_PATH = path.join(__dirname, '../src/utils/googleScholar.ts');

async function fetchScholarStats() {
  const apiKey = (process.env.SERPAPI_KEY || '').trim();
  if (!apiKey) {
    throw new Error('SERPAPI_KEY is not set');
  }

  const url = new URL(SERPAPI_URL);
  url.search = new URLSearchParams({
    engine: 'google_scholar_author',
    author_id: SCHOLAR_ID,
    hl: 'en',
    api_key: apiKey,
  }).toString();

  console.log(`Fetching Scholar profile ${SCHOLAR_ID} via SerpApi...`);
  const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || body.error) {
    throw new Error(`SerpApi returned HTTP ${response.status}: ${body.error || 'no error message'}`);
  }

  // cited_by.table is [{citations:{all}}, {h_index:{all}}, {i10_index:{all}}].
  const table = body.cited_by?.table || [];
  const pick = (key) => table.find((row) => row[key])?.[key]?.all;
  const stats = {
    totalCitations: pick('citations'),
    hIndex: pick('h_index'),
    i10Index: pick('i10_index'),
  };

  if (![stats.totalCitations, stats.hIndex, stats.i10Index].every(Number.isInteger)) {
    throw new Error(`Unexpected SerpApi response shape: ${JSON.stringify(table)}`);
  }

  console.log('Extracted stats:', stats);
  return stats;
}

function writeScholarJson(stats) {
  const payload = {
    totalCitations: stats.totalCitations,
    hIndex: stats.hIndex,
    i10Index: stats.i10Index,
    fetchedAt: new Date().toISOString(),
    source: SCHOLAR_URL,
  };
  fs.mkdirSync(path.dirname(JSON_PATH), { recursive: true });
  fs.writeFileSync(JSON_PATH, JSON.stringify(payload, null, 2) + '\n');
  console.log(`Wrote ${JSON_PATH}`);
}

function updateFallbackInTs(stats) {
  if (!fs.existsSync(GOOGLE_SCHOLAR_TS_PATH)) return;
  let content = fs.readFileSync(GOOGLE_SCHOLAR_TS_PATH, 'utf8');
  const today = new Date().toISOString();

  content = content.replace(
    /totalCitations:\s*\d+,/,
    `totalCitations: ${stats.totalCitations},`
  );
  content = content.replace(/hIndex:\s*\d+,/, `hIndex: ${stats.hIndex},`);
  content = content.replace(/i10Index:\s*\d+,/, `i10Index: ${stats.i10Index},`);
  content = content.replace(
    /fetchedAt:\s*'[^']+'/,
    `fetchedAt: '${today}'`
  );

  fs.writeFileSync(GOOGLE_SCHOLAR_TS_PATH, content, 'utf8');
  console.log('Updated embedded fallback in googleScholar.ts');
}

async function main() {
  try {
    console.log('=== Google Scholar Stats Updater ===\n');
    const stats = await fetchScholarStats();
    writeScholarJson(stats);
    updateFallbackInTs(stats);

    console.log('\n=== Summary ===');
    console.log(`Citations: ${stats.totalCitations}`);
    console.log(`h-index: ${stats.hIndex}`);
    console.log(`i10-index: ${stats.i10Index}`);

    if (process.env.GITHUB_OUTPUT) {
      fs.appendFileSync(process.env.GITHUB_OUTPUT, `citations=${stats.totalCitations}\n`);
      fs.appendFileSync(process.env.GITHUB_OUTPUT, `h_index=${stats.hIndex}\n`);
      fs.appendFileSync(process.env.GITHUB_OUTPUT, `i10_index=${stats.i10Index}\n`);
    }
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();
