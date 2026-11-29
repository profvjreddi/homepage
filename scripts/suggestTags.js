#!/usr/bin/env node
/**
 * Suggest tags for publications that are not yet in publication-tags.yaml.
 *
 * Run after fetchPublications.js and applyPublicationTags.js. For each
 * untagged paper it proposes regions and a benchmark flag, adds them to the tag
 * file, and writes a summary for the pull request the weekly workflow opens.
 * Nothing goes live until that pull request is merged.
 *
 * With ANTHROPIC_API_KEY set, Claude makes the suggestions, using every paper
 * already in the tag file as worked examples, so its choices follow the edits
 * you have made. Without a key it falls back to keyword rules, which need more
 * correcting.
 *
 *   node scripts/suggestTags.js [--summary path/to/pr-body.md]
 * Exits 0 whether or not it found anything; the workflow checks git diff.
 */
import fs from 'fs';
import { dblpKey, readTags, regionIds, writeTagFile, PUBS_PATH } from './applyPublicationTags.js';

const MODEL = 'claude-opus-5-5';
const summaryArg = process.argv.indexOf('--summary');
const SUMMARY_PATH = summaryArg > -1 ? process.argv[summaryArg + 1] : null;

// Used only without an API key. First match wins; no match leaves regions empty.
const KEYWORD_RULES = [
  [/\b(robot|drone|uav|aerial|autonomous machine|quadcopter)\b.*\b(accelerat|hardware|soc|chip|cach)/i, 'physical-ai'],
  [/\b(architecture 2\.0|design space exploration|llm.*(architect|hardware|chip)|ai agents? .*(architect|hardware))/i, 'hardware-agents'],
  [/\b(tinyml|tiny machine learning|accelerat|quantiz|edge ai|energy|power|inference|microcontroller|fpga)\b/i, 'efficient-ml'],
  [/\b(reinforcement learning|policy|embodied|navigation)\b/i, 'embodied-intelligence'],
  [/\b(robot|drone|uav|aerial|vehicle|autonomous|agent|multi-agent|safety)/i, 'autonomous-systems'],
  [/\b(dataset|benchmark|data-centric|mlops|federated|machine learning|neural)\b/i, 'ml-systems'],
  [/\b(processor|microarchitecture|cache|memory|voltage|cpu|gpu|compiler|instruction)\b/i, 'architecture'],
];
const BENCHMARK_RE = /(benchmark|dataset|\bperf\b|\bgym\b|\bsuite\b)/i;

function keywordSuggest(pub) {
  const rule = KEYWORD_RULES.find(([re]) => re.test(pub.title));
  return {
    regions: rule ? [rule[1]] : [],
    benchmark: BENCHMARK_RE.test(pub.title),
    reason: rule ? `keyword rule (${rule[1]})` : 'no keyword matched; please tag by hand',
  };
}

async function claudeSuggest(untagged, tagged, regions) {
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const client = new Anthropic();

  const examples = tagged
    .map((p) => `${p.year} | ${p.venue} | ${p.title} => regions=[${(p.regions || []).join(', ')}]${p.benchmark ? ' benchmark' : ''}`)
    .join('\n');
  const todo = untagged.map((p) => `${dblpKey(p)} | ${p.year} | ${p.venue} | ${p.title}`).join('\n');

  const schema = {
    type: 'object',
    properties: {
      papers: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            key: { type: 'string' },
            regions: { type: 'array', items: { type: 'string', enum: regions } },
            benchmark: { type: 'boolean' },
            reason: { type: 'string' },
          },
          required: ['key', 'regions', 'benchmark', 'reason'],
          additionalProperties: false,
        },
      },
    },
    required: ['papers'],
    additionalProperties: false,
  };

  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'medium', format: { type: 'json_schema', schema } },
    system:
      "You tag Prof. Vijay Janapa Reddi's publications with regions of his research map. " +
      'The map has three areas: Computer Architecture, Machine Learning Systems, and Autonomous Agents (robots, drones, learned policies, and AI agents). ' +
      'Region ids and areas: physical-ai = all three; architecture = architecture only; ml-systems = ML systems only; ' +
      'autonomous-systems = autonomy/agents only; efficient-ml = architecture + ML systems; ' +
      'hardware-agents = architecture + agents (AI for chip and system design); ' +
      'embodied-intelligence = ML systems + agents (learned policies on real machines). ' +
      'Usually give one region; give two only when neither alone fits; give none for editorials, proceedings front matter, and introductions. ' +
      'benchmark is true only when the main contribution is a benchmark, dataset, or shared evaluation infrastructure. ' +
      'The tagged papers below are the author-approved examples: match their judgments. Keep each reason to one short sentence.',
    messages: [
      {
        role: 'user',
        content: `Approved examples:\n${examples}\n\nTag each of these new papers (key | year | venue | title):\n${todo}`,
      },
    ],
  });

  if (response.stop_reason === 'refusal') throw new Error('Claude declined the tagging request');
  const text = response.content.find((b) => b.type === 'text')?.text;
  if (!text) throw new Error(`No text in response (stop_reason ${response.stop_reason})`);
  const byKey = new Map(JSON.parse(text).papers.map((p) => [p.key, p]));
  return untagged.map((p) => byKey.get(dblpKey(p)) ?? { ...keywordSuggest(p), reason: 'Claude skipped it; keyword rule used' });
}

async function main() {
  const { publications } = JSON.parse(fs.readFileSync(PUBS_PATH, 'utf8'));
  const tags = readTags();
  const untagged = publications.filter((p) => !(dblpKey(p) in tags));
  if (!untagged.length) {
    console.log('Every publication is tagged; nothing to suggest.');
    return;
  }

  const regions = regionIds();
  const tagged = publications.filter((p) => dblpKey(p) in tags);
  let suggestions;
  let source;
  if (process.env.ANTHROPIC_API_KEY) {
    try {
      suggestions = await claudeSuggest(untagged, tagged, regions);
      source = `Claude (${MODEL})`;
    } catch (error) {
      console.log(`::warning::Claude suggestions failed, using keyword rules: ${error.message}`);
    }
  }
  if (!suggestions) {
    suggestions = untagged.map(keywordSuggest);
    source ??= 'keyword rules (no ANTHROPIC_API_KEY secret)';
  }

  const rows = [];
  untagged.forEach((pub, i) => {
    const s = suggestions[i];
    const valid = s.regions.filter((r) => regions.includes(r));
    tags[dblpKey(pub)] = { regions: valid, ...(s.benchmark ? { benchmark: true } : {}) };
    rows.push(`| ${pub.title.replace(/\|/g, '/')} | ${pub.venue} ${pub.year} | ${valid.join(', ') || '(none)'} | ${s.benchmark ? 'yes' : ''} | ${s.reason.replace(/\|/g, '/')} |`);
  });
  writeTagFile(tags, publications);

  const body = [
    `DBLP lists ${untagged.length} new publication${untagged.length === 1 ? '' : 's'}. Suggested tags from ${source} are in \`public/content/publication-tags.yaml\`.`,
    '',
    'Merge to put them on the research map and publication filters, edit the file on this branch first, or close to leave them untagged (they still appear in the full list).',
    '',
    '| Paper | Venue | Regions | Benchmark | Why |',
    '|---|---|---|---|---|',
    ...rows,
    '',
    'To feature one on the map, add `featured: N` to its line.',
  ].join('\n');
  if (SUMMARY_PATH) fs.writeFileSync(SUMMARY_PATH, body + '\n');
  console.log(body);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
