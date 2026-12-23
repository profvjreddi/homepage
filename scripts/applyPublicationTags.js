#!/usr/bin/env node
/**
 * Merge public/content/publication-tags.yaml into publications.json.
 *
 * The tag file is the one hand-maintained list of what each paper is about.
 * Keys are DBLP record ids (the part of the dblp.org/rec/ URL after "rec/").
 * Each entry may set:
 *   regions:   region ids from src/data/researchMap.ts ([] = reviewed, no region)
 *   featured:  a number; featured papers appear on the research map, lowest first
 *   benchmark: true for benchmarks, datasets, and shared infrastructure
 *   label:     short name for the map (default: the title before its colon)
 *   title:     corrects a title DBLP has garbled
 *   superseded_by: on a preprint, the DBLP id of its published version, when the
 *              title or authors changed too much for fetchPublications.js to
 *              fold the two automatically. The preprint is then listed once,
 *              as the published paper's arXiv link.
 *
 * Runs after fetchPublications.js in the build and the weekly refresh. Papers
 * missing from the tag file still show on the site, untagged; the weekly
 * refresh opens a pull request suggesting tags for them (suggestTags.js).
 *
 * Exits 1 on an unknown region id. Warns on tags for papers DBLP no longer lists.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const TAGS_PATH = path.join(root, 'public/content/publication-tags.yaml');
export const PUBS_PATH = path.join(root, 'public/content/publications.json');
const MAP_PATH = path.join(root, 'src/data/researchMap.ts');
const TAG_FIELDS = ['regions', 'featured', 'benchmark', 'label', 'tagged'];

export const dblpKey = (pub) => pub.url.replace('https://dblp.org/rec/', '');

/** Region ids, read from the map's source so there is one list. */
export function regionIds() {
  const src = fs.readFileSync(MAP_PATH, 'utf8');
  const block = src.slice(src.indexOf('export const REGIONS'));
  return [...block.matchAll(/^\s{4}id: '([a-z0-9-]+)'/gm)].map((m) => m[1]);
}

export function readTags() {
  return fs.existsSync(TAGS_PATH) ? yaml.load(fs.readFileSync(TAGS_PATH, 'utf8')) || {} : {};
}

/**
 * Write the tag file in its canonical layout: newest year first, one paper per
 * line, the title as a trailing comment so the file reads without DBLP open.
 */
export function writeTagFile(tags, publications, header = TAG_FILE_HEADER) {
  const byKey = new Map(publications.map((p) => [dblpKey(p), p]));
  // A folded preprint is no longer in the list; file it beside its published version.
  const placeOf = (key) => byKey.get(key) ?? byKey.get(tags[key]?.superseded_by);
  const keys = Object.keys(tags).sort((a, b) => {
    const pa = placeOf(a), pb = placeOf(b);
    return (pb?.year ?? 0) - (pa?.year ?? 0) || (pa?.dblpTitle ?? pa?.title ?? a).localeCompare(pb?.dblpTitle ?? pb?.title ?? b);
  });
  const lines = [header.trimEnd(), ''];
  let year = null;
  for (const key of keys) {
    const pub = byKey.get(key);
    const place = placeOf(key);
    if (place && place.year !== year) {
      year = place.year;
      lines.push('', `# ${year}`);
    }
    const t = tags[key];
    const fields = [`regions: [${(t.regions || []).join(', ')}]`];
    if (t.featured) fields.push(`featured: ${Number(t.featured)}`);
    if (t.benchmark) fields.push('benchmark: true');
    if (t.label) fields.push(`label: ${JSON.stringify(t.label)}`);
    if (t.title) fields.push(`title: ${JSON.stringify(t.title)}`);
    if (t.superseded_by) fields.push(`superseded_by: ${t.superseded_by}`);
    const title = pub
      ? (pub.dblpTitle ?? pub.title).replace(/\.$/, '')
      : byKey.has(t.superseded_by) ? 'preprint, listed as its published version' : '';
    lines.push(`${key}: {${fields.join(', ')}}${title ? `  # ${title.slice(0, 90)}` : ''}`);
  }
  fs.writeFileSync(TAGS_PATH, lines.join('\n') + '\n');
}

const TAG_FILE_HEADER = `# What each publication is about. The one hand-maintained list behind the
# research map (/research) and the publication filters (/publications).
#
# Key: the DBLP record id, i.e. the part of the paper's dblp.org/rec/ URL after "rec/".
# Fields:
#   regions    one or more of: physical-ai, architecture, ml-systems,
#              autonomous-systems, efficient-ml, hardware-agents, embodied-intelligence
#              ([] = reviewed, belongs to no region). Defined in src/data/researchMap.ts.
#   featured   show on the research map; lower numbers first within a region
#   benchmark  a benchmark, dataset, or shared infrastructure
#   label      short name on the map (default: the title before its colon)
#   title      corrects a title DBLP has garbled
#   superseded_by  on a preprint: the DBLP id of its published version, when the
#              title or authors changed too much to be folded automatically
#
# New DBLP papers missing from this file still appear on the site, untagged.
# The weekly refresh opens a pull request suggesting tags for them.
`;

function main() {
  const payload = JSON.parse(fs.readFileSync(PUBS_PATH, 'utf8'));
  const tags = readTags();
  const valid = new Set(regionIds());
  const errors = [];

  const byKey = new Map(payload.publications.map((p) => [dblpKey(p), p]));
  for (const [key, t] of Object.entries(tags)) {
    for (const r of t.regions || []) {
      if (!valid.has(r)) errors.push(`${key}: unknown region "${r}"`);
    }
    if (t.superseded_by) {
      // Folded into its published version by fetchPublications.js.
      if (!byKey.has(t.superseded_by)) {
        console.log(`::warning file=public/content/publication-tags.yaml::${key} is superseded_by ${t.superseded_by}, which DBLP does not list`);
      }
      continue;
    }
    if (!byKey.has(key)) {
      console.log(`::warning file=public/content/publication-tags.yaml::Tag for ${key}, which DBLP no longer lists`);
    }
  }
  if (errors.length) {
    for (const e of errors) console.log(`::error file=public/content/publication-tags.yaml::${e}`);
    process.exit(1);
  }

  let tagged = 0;
  for (const pub of payload.publications) {
    for (const f of TAG_FIELDS) delete pub[f];
    if (pub.dblpTitle) {
      pub.title = pub.dblpTitle;
      delete pub.dblpTitle;
    }
    const t = tags[dblpKey(pub)];
    if (!t) continue;
    tagged += 1;
    pub.tagged = true;
    pub.regions = t.regions || [];
    if (t.featured) pub.featured = Number(t.featured);
    if (t.benchmark) pub.benchmark = true;
    if (t.label) pub.label = t.label;
    if (t.title) {
      pub.dblpTitle = pub.title;
      pub.title = t.title;
    }
  }

  fs.writeFileSync(PUBS_PATH, JSON.stringify(payload, null, 2) + '\n');
  const untagged = payload.publications.length - tagged;
  console.log(`Applied tags to ${tagged} of ${payload.publications.length} publications (${untagged} untagged).`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
