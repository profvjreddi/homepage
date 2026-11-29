/**
 * The research map on /research: three areas, seven regions.
 *
 * Which papers appear where is NOT set here. Each paper's regions, and whether
 * it is featured on the map, live in public/content/publication-tags.yaml;
 * scripts/applyPublicationTags.js merges them into publications.json. This file
 * only names and describes the regions. Region ids are also URL hashes
 * (/research#hardware-agents) and the values used in the tag file.
 */

export type AreaId = 'arch' | 'mlsys' | 'agents';

export const AREAS: Record<AreaId, { name: string; short: string; color: string }> = {
  arch: { name: 'Computer Architecture', short: 'Computer Architecture', color: '#3B6FD8' },
  mlsys: { name: 'Machine Learning Systems', short: 'ML Systems', color: '#D9A21B' },
  agents: { name: 'Autonomous Agents', short: 'Autonomous Agents', color: '#2E9E6A' },
};

/** Publication filter values used before the areas were renamed. */
export const LEGACY_AREA_NAMES: Record<string, string> = {
  'Autonomous Agents': AREAS.agents.name,
  'AI Agents': AREAS.agents.name,
  'Autonomous Systems & AI Agents': AREAS.agents.name,
};

export interface MapRegion {
  id: string;
  label: string;
  subtitle?: string;
  areas: AreaId[];
  blurb: string;
}

export const REGIONS: MapRegion[] = [
  {
    id: 'physical-ai',
    label: 'Physical AI',
    areas: ['arch', 'mlsys', 'agents'],
    blurb:
      'Where all three meet: the computing inside robots, drones, and other autonomous machines, where hardware, learned models, and the mission have to be designed together.',
  },
  {
    id: 'architecture',
    label: 'Computer architecture',
    areas: ['arch'],
    blurb:
      'Processors, memory, and reliability, from voltage noise and mobile web browsing to new computing substrates.',
  },
  {
    id: 'ml-systems',
    label: 'ML systems',
    areas: ['mlsys'],
    blurb: 'The data, benchmarks, and platforms that turn models into deployed, measurable systems.',
  },
  {
    id: 'autonomous-systems',
    label: 'Autonomous agents',
    areas: ['agents'],
    blurb: 'How autonomous machines and AI agents behave, fail, and stay safe.',
  },
  {
    id: 'efficient-ml',
    label: 'Efficient ML systems',
    subtitle: 'Edge AI and TinyML',
    areas: ['arch', 'mlsys'],
    blurb:
      'Running ML within tight energy budgets, from microcontrollers to datacenters, and the benchmarks that make those comparisons fair.',
  },
  {
    id: 'hardware-agents',
    label: 'Architecture 2.0',
    subtitle: 'AI for computer architecture',
    areas: ['arch', 'agents'],
    blurb:
      'Using machine learning and AI agents, with shared datasets and benchmarks, to design the computer systems that run AI.',
  },
  {
    id: 'embodied-intelligence',
    label: 'Embodied intelligence',
    areas: ['mlsys', 'agents'],
    blurb: 'Learned policies and generative models that have to run on the machines they control.',
  },
];

/** DBLP venue strings that read poorly as tags. */
export const VENUE_SHORT: Record<string, string> = {
  'Nat.': 'Nature',
  'IEEE Comput. Archit. Lett.': 'CAL',
  Computer: 'IEEE Computer',
  'Mach. Learn.': 'Machine Learning',
  'ACM Trans. Archit. Code Optim.': 'TACO',
  'ACM SIGOPS Oper. Syst. Rev.': 'SIGOPS OSR',
  CoRR: 'arXiv',
};

export const shortVenue = (venue: string) =>
  VENUE_SHORT[venue] ?? venue.replace(/\s*\(\d+\)$/, '');

/** Map label for a paper: its tag-file label, else the title before its colon. */
export const paperLabel = (p: { title: string; label?: string }) =>
  p.label ?? p.title.replace(/\.$/, '').split(/:\s/)[0];

/** The three areas a paper belongs to, from its regions. */
export const areasOf = (regions: string[] = []) => {
  const ids = new Set<AreaId>();
  for (const r of regions) REGIONS.find((x) => x.id === r)?.areas.forEach((a) => ids.add(a));
  return [...ids];
};
