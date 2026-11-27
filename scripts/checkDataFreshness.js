#!/usr/bin/env node
/**
 * Fail (exit 1) if a shipped data snapshot is older than MAX_AGE_DAYS.
 *
 * The weekly refresh runs every 7 days, so 21 days means at least two weekly
 * runs in a row failed to refresh that source. One miss is tolerated (Google
 * Scholar blocks scrapers some weeks); a pattern of misses fails the run and
 * GitHub emails the repo owner.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MAX_AGE_DAYS = Number(process.env.MAX_AGE_DAYS || 21);
const DAY_MS = 24 * 60 * 60 * 1000;

const SNAPSHOTS = [
  ['DBLP publications', '../public/content/publications.json'],
  ['Google Scholar stats', '../public/content/scholar-stats.json'],
];

let stale = 0;
for (const [label, rel] of SNAPSHOTS) {
  const file = path.join(__dirname, rel);
  let fetchedAt;
  try {
    fetchedAt = new Date(JSON.parse(fs.readFileSync(file, 'utf8')).fetchedAt);
  } catch (error) {
    console.log(`::error::${label}: cannot read fetchedAt from ${rel} (${error.message})`);
    stale += 1;
    continue;
  }
  const ageDays = Math.floor((Date.now() - fetchedAt.getTime()) / DAY_MS);
  if (Number.isNaN(ageDays) || ageDays > MAX_AGE_DAYS) {
    console.log(`::error::${label} last refreshed ${fetchedAt.toISOString()} (${ageDays} days ago, limit ${MAX_AGE_DAYS}).`);
    stale += 1;
  } else {
    console.log(`${label}: refreshed ${ageDays} days ago (${fetchedAt.toISOString()}).`);
  }
}

process.exit(stale ? 1 : 0);
