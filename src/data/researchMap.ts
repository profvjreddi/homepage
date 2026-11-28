/**
 * The research map on /research: three areas, seven regions.
 *
 * This is the only hand-maintained part. Each paper names a short label and a
 * `match` string that appears in its DBLP title; venue, year, and link are
 * filled in from public/content/publications.json, which refreshes weekly.
 * A paper that cannot be matched still shows, without a link, and
 * scripts/checkResearchMap.js reports it in the weekly refresh.
 */

export type AreaId = 'arch' | 'mlsys' | 'agents';

export const AREAS: Record<AreaId, { name: string; short: string; color: string }> = {
  arch: { name: 'Computer Architecture', short: 'Computer Architecture', color: '#3B6FD8' },
  mlsys: { name: 'Machine Learning Systems', short: 'ML Systems', color: '#D9A21B' },
  agents: { name: 'AI Agents', short: 'AI Agents', color: '#2E9E6A' },
};

export interface MapPaper {
  label: string;
  /** Case-insensitive substring of the DBLP title. Omit for non-paper items. */
  match?: string;
  /** Shown instead of the DBLP venue, or for items not in DBLP. */
  note?: string;
  /** Link for items not in DBLP. */
  href?: string;
  /** An open benchmark or shared infrastructure: the thread across every region. */
  benchmark?: boolean;
}

export interface MapRegion {
  id: string; // also the URL hash: /research#hardware-agents
  label: string;
  subtitle?: string;
  areas: AreaId[];
  blurb: string;
  papers: MapPaper[];
}

export const REGIONS: MapRegion[] = [
  {
    id: 'physical-ai',
    label: 'Physical AI',
    areas: ['arch', 'mlsys', 'agents'],
    blurb:
      'Where all three meet: robots and autonomous machines that need purpose-built hardware, efficient learned models, and agents that act safely in the world.',
    papers: [
      { label: 'RoboShape', match: 'RoboShape: Using Topology Patterns' },
      { label: 'OctoCache', match: 'OctoCache: Caching Voxels' },
      { label: 'The Magnificent Seven', match: 'Invited: The Magnificent Seven' },
    ],
  },
  {
    id: 'architecture',
    label: 'Architecture',
    areas: ['arch'],
    blurb: 'New computing substrates and the design methods to explore them quickly.',
    papers: [
      { label: 'Bendable RISC-V CPU', match: 'Bendable non-silicon RISC-V' },
      { label: 'ARTEMIS', match: 'ARTEMIS: Agile Discovery' },
      { label: '333-eDRAM', match: '333-eDRAM' },
    ],
  },
  {
    id: 'ml-systems',
    label: 'ML systems',
    areas: ['mlsys'],
    blurb: 'The data, tooling, and teaching that turn models into deployed systems.',
    papers: [
      { label: 'MLSysBook.ai', note: 'open textbook', href: 'https://mlsysbook.ai' },
      { label: 'MLPerf Training', match: 'MLPerf Training Benchmark', benchmark: true },
      { label: 'DataPerf', match: 'DataPerf: Benchmarks for Data-Centric', benchmark: true },
      { label: 'Edge Impulse', match: 'Edge Impulse: An MLOps Platform' },
    ],
  },
  {
    id: 'autonomous-systems',
    label: 'Autonomous systems',
    areas: ['agents'],
    blurb: 'Measuring and hardening the computing inside robots and drones.',
    papers: [
      { label: 'RobotPerf', match: 'RobotPerf: An Open-Source', benchmark: true },
      { label: 'MAVFI', match: 'MAVFI: An End-to-End Fault Analysis' },
      { label: 'GenAI agents: safety', match: 'Generative AI Agents in Autonomous Machines' },
    ],
  },
  {
    id: 'efficient-ml',
    label: 'Edge AI',
    subtitle: 'Efficient ML systems',
    areas: ['arch', 'mlsys'],
    blurb:
      'Running ML within tight energy budgets, from microwatt sensors to megawatt datacenters, and measuring it so the comparison is fair. This is where TinyML and MLPerf began.',
    papers: [
      { label: 'MLPerf Inference', match: 'MLPerf Inference Benchmark', benchmark: true },
      { label: 'MLPerf Tiny', match: 'MLPerf Tiny Benchmark', benchmark: true },
      { label: 'MLPerf Power', match: 'MLPerf Power: Benchmarking the Energy Efficiency', benchmark: true },
      { label: 'Lifetime-aware edge', match: 'Lifetime-Aware Design for Item-Level' },
      { label: 'CFU Playground', match: 'CFU Playground: Full-Stack' },
    ],
  },
  {
    id: 'hardware-agents',
    label: 'Architecture 2.0',
    subtitle: 'AI agents that design hardware',
    areas: ['arch', 'agents'],
    blurb:
      'Architecture 2.0: using AI agents, datasets, and benchmarks to design the computer systems that run AI.',
    papers: [
      { label: 'Architecture 2.0', match: 'Architecture 2.0: Foundations' },
      { label: 'ArchGym', match: 'ArchGym: An Open-Source Gymnasium', benchmark: true },
      { label: 'QuArch', match: 'QuArch: A Question-Answering Dataset', benchmark: true },
      { label: 'AgentDSE', match: 'AgentDSE', note: 'preprint' },
    ],
  },
  {
    id: 'embodied-intelligence',
    label: 'Embodied intelligence',
    areas: ['mlsys', 'agents'],
    blurb: 'Making learned agents fast and efficient enough to run on the machines they control.',
    papers: [
      { label: 'GenAI embodied systems', match: 'Generative AI in Embodied Systems' },
      { label: 'ReCA', match: 'ReCA: Integrated Acceleration' },
      { label: 'Spiking RL', match: 'Adaptive Surrogate Gradients for Sequential' },
    ],
  },
];

/** DBLP venue strings that read poorly as tags. */
export const VENUE_SHORT: Record<string, string> = {
  'Nat.': 'Nature',
  'IEEE Comput. Archit. Lett.': 'CAL',
  Computer: 'IEEE Computer',
  'IEEE Micro': 'IEEE Micro',
  CoRR: 'arXiv',
};

export const shortVenue = (venue: string) =>
  VENUE_SHORT[venue] ?? venue.replace(/\s*\(\d+\)$/, '');
