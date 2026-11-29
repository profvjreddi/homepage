import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AREAS, REGIONS, paperLabel, shortVenue, type AreaId, type MapRegion } from '../data/researchMap';
import { getCachedPublications, type Publication } from '../utils/dblpCache';

// Geometry: three equal circles, each pair of centers 140 apart.
const R = 120;
const CENTERS: Record<AreaId, { x: number; y: number }> = {
  arch: { x: 230, y: 170 },
  mlsys: { x: 370, y: 170 },
  agents: { x: 300, y: 290 },
};
const ORDER: AreaId[] = ['arch', 'mlsys', 'agents'];
const CRIMSON = '#A51C30';
const DEFAULT_REGION = 'physical-ai';

// Where each region's name sits inside the diagram.
const LABELS: Record<string, { x: number; y: number; lines: string[]; size?: number }> = {
  'physical-ai': { x: 300, y: 214, lines: ['Physical AI'], size: 12.5 },
  architecture: { x: 170, y: 150, lines: ['Computer', 'architecture'] },
  'ml-systems': { x: 430, y: 150, lines: ['ML', 'systems'] },
  'autonomous-systems': { x: 300, y: 352, lines: ['Autonomous', 'systems'] },
  'efficient-ml': { x: 300, y: 122, lines: ['Efficient', 'ML'] },
  'hardware-agents': { x: 234, y: 254, lines: ['Arch', '2.0'], size: 12.5 },
  'embodied-intelligence': { x: 366, y: 254, lines: ['Embodied', 'AI'], size: 12.5 },
};

const regionKey = (areas: AreaId[]) => ORDER.filter((a) => areas.includes(a)).join('+');
const REGION_BY_KEY = Object.fromEntries(REGIONS.map((r) => [regionKey(r.areas), r]));
const REGION_BY_ID = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

function regionAt(x: number, y: number): MapRegion | null {
  const inside = ORDER.filter((a) => Math.hypot(x - CENTERS[a].x, y - CENTERS[a].y) <= R);
  return inside.length ? REGION_BY_KEY[regionKey(inside)] ?? null : null;
}

type RegionData = Record<string, { featured: Publication[]; count: number }>;
type Variant = 'labeled' | 'tiles' | 'dark';

/** Fills one region's exact shape: inside its circles, outside the others. */
function RegionShape({ region, fill, opacity = 1, prefix }: { region: MapRegion; fill: string; opacity?: number; prefix: string }) {
  const out = ORDER.filter((a) => !region.areas.includes(a));
  let shape = (
    <rect x={0} y={0} width={600} height={440} fill={fill} fillOpacity={opacity} mask={`url(#${prefix}-mask-${region.id})`} />
  );
  for (const a of region.areas) shape = <g clipPath={`url(#${prefix}-clip-${a})`}>{shape}</g>;
  return (
    <>
      <defs>
        <mask id={`${prefix}-mask-${region.id}`}>
          <rect x={0} y={0} width={600} height={440} fill="white" />
          {out.map((a) => (
            <circle key={a} cx={CENTERS[a].x} cy={CENTERS[a].y} r={R} fill="black" />
          ))}
        </mask>
      </defs>
      {shape}
    </>
  );
}

const Clips = ({ prefix }: { prefix: string }) => (
  <defs>
    {ORDER.map((a) => (
      <clipPath key={a} id={`${prefix}-clip-${a}`}>
        <circle cx={CENTERS[a].x} cy={CENTERS[a].y} r={R} />
      </clipPath>
    ))}
  </defs>
);

/** A small Venn glyph with one region filled: shows where a region sits at a glance. */
function MiniVenn({ region, size = 34, dim = false }: { region: MapRegion; size?: number; dim?: boolean }) {
  const prefix = `mini-${region.id}`;
  return (
    <svg viewBox="100 40 400 380" width={size} height={size} aria-hidden="true" className="shrink-0">
      <Clips prefix={prefix} />
      {ORDER.map((a) => (
        <circle key={a} cx={CENTERS[a].x} cy={CENTERS[a].y} r={R} fill="none" stroke={dim ? '#D1D5DB' : '#9CA3AF'} strokeWidth={14} />
      ))}
      <RegionShape region={region} fill={CRIMSON} prefix={prefix} />
    </svg>
  );
}

/** The interactive Venn, with every region named inside it. */
function Diagram({
  selected,
  hovered,
  onHover,
  onPick,
  dark = false,
}: {
  selected: string;
  hovered: string | null;
  onHover: (id: string | null) => void;
  onPick: (id: string) => void;
  dark?: boolean;
}) {
  const toPoint = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const m = svg.getScreenCTM();
    return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 };
  };
  const prefix = dark ? 'rmd' : 'rml';
  const ink = dark ? '#F3F4F6' : '#1F2937';

  return (
    <svg
      viewBox="40 0 520 440"
      className="w-full h-auto cursor-pointer select-none"
      role="img"
      aria-label={`Venn diagram of ${ORDER.map((a) => AREAS[a].name).join(', ')}`}
      onMouseMove={(e) => {
        const p = toPoint(e);
        onHover(regionAt(p.x, p.y)?.id ?? null);
      }}
      onMouseLeave={() => onHover(null)}
      onClick={(e) => {
        const p = toPoint(e);
        const r = regionAt(p.x, p.y);
        if (r) onPick(r.id);
      }}
    >
      <Clips prefix={prefix} />
      {ORDER.map((a) => (
        <circle
          key={a}
          cx={CENTERS[a].x}
          cy={CENTERS[a].y}
          r={R}
          fill={AREAS[a].color}
          fillOpacity={dark ? 0.22 : 0.14}
          stroke={AREAS[a].color}
          strokeWidth={2.5}
        />
      ))}
      {hovered && hovered !== selected && (
        <RegionShape region={REGION_BY_ID[hovered]} fill={dark ? '#FFFFFF' : '#111827'} opacity={dark ? 0.14 : 0.1} prefix={prefix} />
      )}
      <RegionShape region={REGION_BY_ID[selected]} fill={CRIMSON} opacity={0.92} prefix={prefix} />

      <text x={168} y={30} textAnchor="middle" fontSize={16} fontWeight={700} fill={AREAS.arch.color}>
        {AREAS.arch.short}
      </text>
      <text x={432} y={30} textAnchor="middle" fontSize={16} fontWeight={700} fill={AREAS.mlsys.color}>
        {AREAS.mlsys.short}
      </text>
      <text x={300} y={432} textAnchor="middle" fontSize={16} fontWeight={700} fill={AREAS.agents.color}>
        {AREAS.agents.short}
      </text>

      {REGIONS.map((r) => {
        const l = LABELS[r.id];
        const size = l.size ?? 14;
        const on = r.id === selected;
        const top = l.y - ((l.lines.length - 1) * size * 1.1) / 2;
        return (
          <text
            key={r.id}
            x={l.x}
            textAnchor="middle"
            fontSize={size}
            fontWeight={on ? 700 : 600}
            fill={on ? '#FFFFFF' : ink}
            pointerEvents="none"
          >
            {l.lines.map((line, i) => (
              <tspan key={i} x={l.x} y={top + i * size * 1.1 + size * 0.35}>
                {line}
              </tspan>
            ))}
          </text>
        );
      })}
    </svg>
  );
}

/** One region in full: what it is, which areas it joins, and its representative papers. */
function RegionDetail({ region, data, dark = false }: { region: MapRegion; data?: RegionData[string]; dark?: boolean }) {
  const muted = dark ? 'text-gray-400' : 'text-gray-500';
  return (
    <div>
      <div className="flex items-start gap-3 mb-3">
        <MiniVenn region={region} size={40} dim={dark} />
        <div>
          <h3 className={`text-xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{region.label}</h3>
          {region.subtitle && <p className={`text-sm ${muted}`}>{region.subtitle}</p>}
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {region.areas.map((a) => (
          <span
            key={a}
            className={`inline-flex items-center gap-1.5 text-xs font-medium rounded-full px-2.5 py-1 ${
              dark ? 'bg-white/10 text-gray-200' : 'bg-gray-100 text-gray-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: AREAS[a].color }} />
            {AREAS[a].short}
          </span>
        ))}
      </div>
      <p className={`text-sm mb-4 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{region.blurb}</p>
      <ul className="space-y-2.5">
        {data?.featured.map((p) => (
          <li key={p.url} className="text-sm">
            <a
              href={p.ee || p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`font-semibold hover:underline ${dark ? 'text-red-300' : 'text-[#A51C30]'}`}
            >
              {paperLabel(p)}
            </a>
            <span className={muted}>
              {' '}
              {p.venue === 'CoRR' ? 'preprint' : shortVenue(p.venue)} ’{String(p.year).slice(2)}
            </span>
            {p.benchmark && (
              <span
                className={`ml-2 align-middle text-[10px] uppercase tracking-wide font-semibold rounded px-1.5 py-0.5 ${
                  dark ? 'text-red-200 bg-red-300/15' : 'text-[#A51C30] bg-[#A51C30]/10'
                }`}
              >
                benchmark
              </span>
            )}
            {paperLabel(p) !== p.title.replace(/\.$/, '') && (
              <div className={`text-xs ${muted}`}>{p.title.replace(/\.$/, '')}</div>
            )}
          </li>
        ))}
      </ul>
      {(data?.count ?? 0) > 0 && (
        <Link
          to={`/publications?region=${region.id}`}
          className={`inline-block mt-4 text-sm font-semibold ${dark ? 'text-red-300 hover:text-red-200' : 'text-[#A51C30] hover:text-[#8B1A2B]'}`}
        >
          All {data!.count} papers in {region.label} →
        </Link>
      )}
    </div>
  );
}

/** Region buttons under the diagram: the legend on desktop, the navigation on phones. */
function RegionPills({ selected, onPick, onHover, dark = false }: { selected: string; onPick: (id: string) => void; onHover: (id: string | null) => void; dark?: boolean }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mt-4">
      {REGIONS.map((r) => {
        const on = r.id === selected;
        return (
          <button
            key={r.id}
            type="button"
            onClick={() => onPick(r.id)}
            onMouseEnter={() => onHover(r.id)}
            onMouseLeave={() => onHover(null)}
            aria-pressed={on}
            className={`text-xs font-medium rounded-full px-3 py-1.5 border transition-colors ${
              on
                ? 'bg-[#A51C30] border-[#A51C30] text-white'
                : dark
                  ? 'border-white/20 text-gray-300 hover:border-white/50'
                  : 'border-gray-300 text-gray-700 hover:border-gray-500'
            }`}
          >
            {r.label}
          </button>
        );
      })}
    </div>
  );
}

// Tiles are stacked like the diagram reads: the center, the overlaps, then the three areas.
const TILE_ROWS: string[][] = [
  ['physical-ai'],
  ['efficient-ml', 'hardware-agents', 'embodied-intelligence'],
  ['architecture', 'ml-systems', 'autonomous-systems'],
];

function Tiles({ selected, onPick, data }: { selected: string; onPick: (id: string) => void; data: RegionData }) {
  return (
    <div className="space-y-3">
      {TILE_ROWS.map((row, i) => (
        <div key={i}>
          <p className="text-[11px] uppercase tracking-wider font-semibold text-gray-400 mb-1.5">
            {['Where all three meet', 'Where two meet', 'The three areas'][i]}
          </p>
          <div className={`grid gap-3 ${row.length === 1 ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
            {row.map((id) => {
              const r = REGION_BY_ID[id];
              const on = id === selected;
              const stops = r.areas.map((a) => AREAS[a].color);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onPick(id)}
                  aria-pressed={on}
                  className={`relative text-left rounded-xl bg-white border overflow-hidden px-4 pt-4 pb-3 transition-shadow ${
                    on ? 'border-[#A51C30] ring-2 ring-[#A51C30]/30 shadow-md' : 'border-gray-200 hover:shadow-md'
                  }`}
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ background: stops.length > 1 ? `linear-gradient(90deg, ${stops.join(', ')})` : stops[0] }}
                  />
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-gray-900 leading-tight">{r.label}</div>
                      {r.subtitle && <div className="text-xs text-gray-500 mt-0.5">{r.subtitle}</div>}
                    </div>
                    <MiniVenn region={r} size={30} />
                  </div>
                  <div className="text-xs text-gray-600 mt-2 line-clamp-2">
                    {data[id]?.featured.map(paperLabel).join(' · ')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ResearchMap() {
  const variant: Variant = (() => {
    const v = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('map') : null;
    return v === 'tiles' || v === 'dark' ? v : 'labeled';
  })();
  const hashRegion = () => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return REGION_BY_ID[h] ? h : null;
  };
  const [selected, setSelected] = useState<string>(() => hashRegion() ?? DEFAULT_REGION);
  const [picked, setPicked] = useState(() => hashRegion() !== null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pubs, setPubs] = useState<Publication[]>([]);

  // Opened from a link like /research#hardware-agents: bring the map into view.
  useEffect(() => {
    if (picked) document.getElementById('research-map')?.scrollIntoView({ block: 'start' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    getCachedPublications()
      .then((p) => setPubs(p.publications))
      .catch(() => setPubs([]));
  }, []);

  // Once someone picks a region, keep it in the hash so it can be linked to.
  useEffect(() => {
    if (!picked) return;
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${selected}`);
  }, [selected, picked]);

  useEffect(() => {
    const onHash = () => {
      const h = hashRegion();
      if (h) setSelected(h);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Each region's papers come from the tag file: featured ones are shown, in
  // their featured order; the rest are counted and linked.
  const byRegion = useMemo(() => {
    const out: RegionData = {};
    for (const r of REGIONS) {
      const inRegion = pubs.filter((p) => p.regions?.includes(r.id));
      out[r.id] = {
        featured: inRegion
          .filter((p) => p.featured)
          .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0) || b.year - a.year),
        count: inRegion.length,
      };
    }
    return out;
  }, [pubs]);

  const pick = (id: string) => {
    setSelected(id);
    setPicked(true);
  };
  const region = REGION_BY_ID[selected];
  const dark = variant === 'dark';

  return (
    <section id="research-map" aria-labelledby="research-map-title" className="scroll-mt-24">
      <div className="text-center mb-8">
        <h2 id="research-map-title" className="text-2xl font-bold text-gray-900 mb-2">
          What the group works on
        </h2>
        <p className="text-gray-600">
          Three areas, and the work that lives where they overlap. Pick a region to see representative papers.
        </p>
      </div>

      {variant === 'tiles' ? (
        <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-6 items-start">
          <Tiles selected={selected} onPick={pick} data={byRegion} />
          <div className="rounded-xl border border-gray-200 bg-white p-6 lg:sticky lg:top-24">
            <RegionDetail region={region} data={byRegion[selected]} />
          </div>
        </div>
      ) : (
        <div
          className={`grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-8 items-start rounded-2xl ${
            dark ? 'bg-gray-900 p-6 sm:p-8' : ''
          }`}
        >
          <div className={dark ? '' : 'rounded-xl border border-gray-200 bg-white p-5'}>
            <Diagram selected={selected} hovered={hovered} onHover={setHovered} onPick={pick} dark={dark} />
            <RegionPills selected={selected} onPick={pick} onHover={setHovered} dark={dark} />
          </div>
          <div className={dark ? 'lg:pt-4' : 'rounded-xl border border-gray-200 bg-white p-6'}>
            <RegionDetail region={region} data={byRegion[selected]} dark={dark} />
          </div>
        </div>
      )}

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-1">The thread through all of it</h3>
          <p className="text-sm text-gray-600">
            Open benchmarks and shared infrastructure the field can build on: MLPerf, DataPerf,
            RobotPerf, ArchGym, and QuArch. Papers marked{' '}
            <span className="text-[10px] uppercase tracking-wide font-semibold text-[#A51C30] bg-[#A51C30]/10 rounded px-1.5 py-0.5">
              benchmark
            </span>{' '}
            above are part of it.
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-1">Building the field</h3>
          <p className="text-sm text-gray-600">
            Teaching AI engineering as a discipline: the open{' '}
            <a href="https://mlsysbook.ai" target="_blank" rel="noopener noreferrer" className="text-[#A51C30] hover:underline">
              Machine Learning Systems
            </a>{' '}
            textbook, the TinyML series on edX, Harvard&apos;s CS249r, and the case for{' '}
            <Link to="/blog/ai-engineering" className="text-[#A51C30] hover:underline">
              AI engineering
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
