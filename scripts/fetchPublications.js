#!/usr/bin/env node
/**
 * Fetch the DBLP publication list and write public/content/publications.json.
 *
 * Source: DBLP's SPARQL endpoint (sparql.dblp.org). The per-author XML page
 * (dblp.org/pid/<pid>.xml) sits behind a proof-of-work bot check that answers
 * scripts with an HTML challenge page, so it cannot be used from CI. The CV
 * repo (scripts/fetch_dblp.py) uses the same endpoint.
 *
 * arXiv/CoRR preprints whose title matches a published paper are folded into
 * that paper (its arXiv link is kept as `arxiv`), matching how the CV lists them.
 * A preprint whose title and authors changed too much to match is folded by a
 * `superseded_by` entry in publication-tags.yaml naming its published version.
 *
 * Modes:
 *   node scripts/fetchPublications.js           build mode: on failure, keep the
 *                                               existing snapshot and exit 0 so a
 *                                               deploy is never blocked by DBLP.
 *   node scripts/fetchPublications.js --strict  refresh mode (weekly workflow):
 *                                               any failure exits non-zero.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { readTags, dblpKey } from './applyPublicationTags.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DBLP_PID = '88/2610';
const PID_URI = `https://dblp.org/pid/${DBLP_PID}`;
const SPARQL_URL = 'https://sparql.dblp.org/sparql';
const SCHEMA = 'https://dblp.org/rdf/schema#';
const OUTPUT_PATH = path.join(__dirname, '../public/content/publications.json');
const MIN_EXPECTED = 50;
// Refuse a result that shrinks the list by more than this fraction.
const MAX_SHRINK = 0.1;
const STRICT = process.argv.includes('--strict');
const USER_AGENT = 'homepage-publications/2.0 (+https://github.com/profvjreddi/homepage)';

const TYPE_MAP = {
  Article: 'article',
  Inproceedings: 'inproceedings',
  Book: 'book',
  Incollection: 'incollection',
  Proceedings: 'proceedings',
  Phdthesis: 'phdthesis',
  Mastersthesis: 'mastersthesis',
};

const PREFIX = `PREFIX dblp: <${SCHEMA}>\n`;
const MINE = `{ ?pub dblp:authoredBy <${PID_URI}> } UNION { ?pub dblp:editedBy <${PID_URI}> }`;

const QUERIES = {
  pubs:
    PREFIX +
    `SELECT ?pub ?pred ?o WHERE { ${MINE} ?pub ?pred ?o .
      FILTER(?pred IN (dblp:bibtexType, dblp:title, dblp:yearOfPublication,
                       dblp:publishedIn, dblp:primaryDocumentPage, dblp:doi)) }`,
  signatures:
    PREFIX +
    `SELECT ?pub ?ord ?name WHERE { ${MINE} ?pub dblp:hasSignature ?sig .
      ?sig a dblp:AuthorSignature ; dblp:signatureOrdinal ?ord ; dblp:signatureDblpName ?name . }`,
};

class Refused extends Error {}

async function sparql(query) {
  const response = await fetch(SPARQL_URL, {
    method: 'POST',
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'application/sparql-results+json',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ query }),
    signal: AbortSignal.timeout(120_000),
  });
  if (!response.ok) throw new Refused(`SPARQL returned ${response.status} ${response.statusText}`);
  const ctype = response.headers.get('content-type') || '';
  const raw = await response.text();
  if (!ctype.includes('json')) {
    throw new Refused(
      `expected SPARQL JSON, got ${ctype || 'no content type'} (${raw.length} bytes); ` +
        'DBLP may have put the SPARQL endpoint behind its bot check too'
    );
  }
  return JSON.parse(raw).results.bindings.map((b) =>
    Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v.value]))
  );
}

// DBLP disambiguates homonyms with a numeric suffix ("David Kong 0001").
const cleanName = (name) => name.replace(/\s+\d{4}$/, '');
const normTitle = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, '');
const isPreprint = (p) => p.venue === 'CoRR';
const words = (t) => new Set(t.toLowerCase().match(/[a-z0-9]+/g) || []);
// Jaccard overlap of the two titles' word sets.
const wordOverlap = (a, b) => {
  const A = words(a), B = words(b);
  const shared = [...A].filter((w) => B.has(w)).length;
  return shared / (A.size + B.size - shared);
};
// Proceedings volumes carry no publishedIn; derive "CGO" from rec/conf/cgo/2017.
const venueFromKey = (uri) => (uri.match(/\/rec\/(?:conf|journals)\/([^/]+)\//)?.[1] || 'Unknown Venue').toUpperCase();

async function fetchPublications() {
  const [pubRows, sigRows] = await Promise.all([sparql(QUERIES.pubs), sparql(QUERIES.signatures)]);

  const recs = new Map();
  for (const { pub, pred, o } of pubRows) {
    if (!recs.has(pub)) recs.set(pub, {});
    const rec = recs.get(pub);
    const key = pred.replace(SCHEMA, '');
    if (rec[key] === undefined) rec[key] = o;
  }

  const authors = new Map();
  for (const { pub, ord, name } of sigRows) {
    if (!authors.has(pub)) authors.set(pub, []);
    authors.get(pub).push([Number(ord), cleanName(name)]);
  }

  const all = [];
  for (const [pub, rec] of recs) {
    const type = TYPE_MAP[(rec.bibtexType || '').split('#').pop()];
    if (!type || !rec.title) continue;
    const ee = rec.primaryDocumentPage || rec.doi;
    all.push({
      title: rec.title,
      authors: (authors.get(pub) || []).sort((a, b) => a[0] - b[0]).map(([, n]) => n),
      venue: rec.publishedIn || venueFromKey(pub),
      year: parseInt(rec.yearOfPublication, 10) || new Date().getFullYear(),
      type,
      url: pub,
      ...(ee ? { ee } : {}),
    });
  }

  // Fold preprints into their published versions: same title, or (when the
  // title was reworded for publication) same author list and mostly the same words.
  const published = new Map();
  for (const p of all) if (!isPreprint(p)) published.set(normTitle(p.title), p);
  const publishedList = all.filter((p) => !isPreprint(p));
  const byKey = new Map(publishedList.map((p) => [dblpKey(p), p]));
  const tags = readTags();
  const findPublished = (pre) =>
    byKey.get(tags[dblpKey(pre)]?.superseded_by) ||
    published.get(normTitle(pre.title)) ||
    publishedList
      .filter((p) => p.authors.join('|') === pre.authors.join('|') && p.year >= pre.year)
      .map((p) => [p, wordOverlap(p.title, pre.title)])
      .filter(([, score]) => score >= 0.6)
      .sort((a, b) => b[1] - a[1])[0]?.[0];
  const publications = [];
  let folded = 0;
  for (const p of all) {
    const target = isPreprint(p) && findPublished(p);
    if (target) {
      if (p.ee) target.arxiv = p.ee;
      folded += 1;
    } else {
      publications.push(p);
    }
  }

  publications.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  return { publications, recordCount: all.length, folded };
}

function readExisting() {
  try {
    const existing = JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf8'));
    return Array.isArray(existing.publications) ? existing : null;
  } catch {
    return null;
  }
}

async function main() {
  const existing = readExisting();
  console.log(`Querying DBLP SPARQL for ${PID_URI}...`);
  try {
    const { publications, recordCount, folded } = await fetchPublications();

    if (publications.length < MIN_EXPECTED) {
      throw new Refused(`only ${publications.length} publications (expected at least ${MIN_EXPECTED})`);
    }
    // Compare against the previous snapshot's DBLP record count, not its
    // displayed count, so the one-time preprint fold is not seen as a shrink.
    const previous = existing?.recordCount ?? existing?.publications.length ?? 0;
    if (recordCount < previous * (1 - MAX_SHRINK)) {
      throw new Refused(`DBLP returned ${recordCount} records, down from ${previous}; refusing to shrink the list`);
    }

    const payload = {
      source: SPARQL_URL,
      pid: DBLP_PID,
      fetchedAt: new Date().toISOString(),
      totalCount: publications.length,
      recordCount,
      publications,
    };
    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n');
    console.log(
      `Wrote ${publications.length} publications (${recordCount} DBLP records, ${folded} preprints folded) to ${OUTPUT_PATH}`
    );
  } catch (error) {
    if (!STRICT && existing && existing.publications.length >= MIN_EXPECTED) {
      console.warn(`DBLP fetch failed; keeping existing publications.json (fetched ${existing.fetchedAt})`);
      console.warn(String(error));
      return;
    }
    throw error;
  }
}

main().catch((error) => {
  console.error('Failed to fetch publications:', error);
  process.exit(1);
});
