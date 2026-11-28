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

// A point inside each region, used for its marker dot.
const ANCHORS: Record<string, { x: number; y: number }> = {
  'physical-ai': { x: 300, y: 210 },
  architecture: { x: 190, y: 140 },
  'ml-systems': { x: 410, y: 140 },
  'autonomous-systems': { x: 300, y: 345 },
  'efficient-ml': { x: 300, y: 128 },
  'hardware-agents': { x: 250, y: 248 },
  'embodied-intelligence': { x: 350, y: 248 },
};

const regionKey = (areas: AreaId[]) => ORDER.filter((a) => areas.includes(a)).join('+');
const REGION_BY_KEY = Object.fromEntries(REGIONS.map((r) => [regionKey(r.areas), r]));
const REGION_BY_ID = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

function regionAt(x: number, y: number): MapRegion | null {
  const inside = ORDER.filter((a) => Math.hypot(x - CENTERS[a].x, y - CENTERS[a].y) <= R);
  return inside.length ? REGION_BY_KEY[regionKey(inside)] ?? null : null;
}

const regionAreaNames = (r: MapRegion) => r.areas.map((a) => AREAS[a].short).join(' × ');

/** Fills one region's exact shape: inside its circles, outside the others. */
function RegionShape({ region, fill, opacity = 1 }: { region: MapRegion; fill: string; opacity?: number }) {
  const out = ORDER.filter((a) => !region.areas.includes(a));
  let shape = <rect x={0} y={0} width={600} height={440} fill={fill} fillOpacity={opacity} mask={`url(#rm-mask-${region.id})`} />;
  for (const a of region.areas) shape = <g clipPath={`url(#rm-clip-${a})`}>{shape}</g>;
  return (
    <>
      <defs>
        <mask id={`rm-mask-${region.id}`}>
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

export default function ResearchMap() {
  const [selected, setSelected] = useState<string | null>(() => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return REGION_BY_ID[h] ? h : null;
  });
  const [hovered, setHovered] = useState<string | null>(null);
  const [pubs, setPubs] = useState<Publication[]>([]);

  // Opened from a link like /research#hardware-agents: bring the map into view.
  useEffect(() => {
    if (selected) document.getElementById('research-map')?.scrollIntoView({ block: 'start' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    getCachedPublications()
      .then((p) => setPubs(p.publications))
      .catch(() => setPubs([]));
  }, []);

  // Keep the hash in sync so a region can be linked to directly.
  useEffect(() => {
    const url = window.location.pathname + window.location.search + (selected ? `#${selected}` : '');
    window.history.replaceState(null, '', url);
  }, [selected]);

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.slice(1);
      if (REGION_BY_ID[h]) setSelected(h);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Each region's papers come from the tag file: featured ones are shown, in
  // their featured order; the rest are counted and linked.
  const byRegion = useMemo(() => {
    const out: Record<string, { featured: Publication[]; count: number }> = {};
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

  const toPoint = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const m = svg.getScreenCTM();
    return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 };
  };

  const active = selected ? REGION_BY_ID[selected] : null;
  const focus = hovered ?? selected;

  return (
    <section id="research-map" aria-labelledby="research-map-title" className="scroll-mt-24">
      <div className="text-center mb-8">
        <h2 id="research-map-title" className="text-2xl font-bold text-gray-900 mb-2">
          What the group works on
        </h2>
        <p className="text-gray-600">
          Three areas, and the work that lives where they overlap. Click any region to see representative papers.
        </p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 items-start">
        {/* Diagram */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 lg:sticky lg:top-24">
          <svg
            viewBox="0 0 600 440"
            className="w-full h-auto cursor-pointer select-none"
            role="img"
            aria-label="Venn diagram of Computer Architecture, Machine Learning Systems, and AI Agents"
            onMouseMove={(e) => {
              const p = toPoint(e);
              setHovered(regionAt(p.x, p.y)?.id ?? null);
            }}
            onMouseLeave={() => setHovered(null)}
            onClick={(e) => {
              const p = toPoint(e);
              const r = regionAt(p.x, p.y);
              setSelected(r && r.id !== selected ? r.id : null);
            }}
          >
            <defs>
              {ORDER.map((a) => (
                <clipPath key={a} id={`rm-clip-${a}`}>
                  <circle cx={CENTERS[a].x} cy={CENTERS[a].y} r={R} />
                </clipPath>
              ))}
            </defs>

            {/* Base circles: tinted normally, grey when something is selected. */}
            {ORDER.map((a) => (
              <circle
                key={a}
                cx={CENTERS[a].x}
                cy={CENTERS[a].y}
                r={R}
                fill={active ? '#9CA3AF' : AREAS[a].color}
                fillOpacity={active ? 0.08 : 0.16}
                stroke={active ? '#9CA3AF' : AREAS[a].color}
                strokeWidth={2}
                style={{ transition: 'all 200ms' }}
              />
            ))}

            {/* Hover wash, then the selected region in crimson. */}
            {hovered && hovered !== selected && (
              <RegionShape region={REGION_BY_ID[hovered]} fill={active ? '#A51C30' : '#111827'} opacity={active ? 0.3 : 0.12} />
            )}
            {active && <RegionShape region={active} fill="#A51C30" />}

            {/* Area labels outside the circles. */}
            <text x={175} y={36} textAnchor="middle" className="font-bold" fontSize={17} fill={active ? '#9CA3AF' : AREAS.arch.color}>
              {AREAS.arch.short}
            </text>
            <text x={425} y={36} textAnchor="middle" className="font-bold" fontSize={17} fill={active ? '#9CA3AF' : AREAS.mlsys.color}>
              {AREAS.mlsys.short}
            </text>
            <text x={300} y={432} textAnchor="middle" className="font-bold" fontSize={17} fill={active ? '#9CA3AF' : AREAS.agents.color}>
              {AREAS.agents.short}
            </text>

            {/* Region markers. */}
            {REGIONS.map((r) => {
              const p = ANCHORS[r.id];
              const on = r.id === selected;
              return (
                <circle
                  key={r.id}
                  cx={p.x}
                  cy={p.y}
                  r={on ? 7 : 5}
                  fill={on ? 'white' : '#374151'}
                  stroke={on ? '#A51C30' : 'white'}
                  strokeWidth={2}
                  pointerEvents="none"
                />
              );
            })}
            <text
              x={300}
              y={198}
              textAnchor="middle"
              fontSize={13}
              fontWeight={700}
              fill={selected === 'physical-ai' ? 'white' : '#111827'}
              pointerEvents="none"
            >
              Physical AI
            </text>
          </svg>
          <p className="text-center text-xs text-gray-500 mt-2" aria-live="polite">
            {focus ? `${REGION_BY_ID[focus].label} · ${regionAreaNames(REGION_BY_ID[focus])}` : 'Hover or click a region'}
          </p>
        </div>

        {/* Region list: the legend, the detail panel, and the phone view in one. */}
        <ul className="space-y-2">
          {REGIONS.map((r) => {
            const open = r.id === selected;
            return (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => setSelected(open ? null : r.id)}
                  onMouseEnter={() => setHovered(r.id)}
                  onMouseLeave={() => setHovered(null)}
                  aria-expanded={open}
                  className={`w-full text-left rounded-lg px-4 py-3 transition-colors ${
                    open
                      ? 'bg-[#A51C30] text-white'
                      : active
                        ? 'bg-gray-50 text-gray-400 hover:text-gray-700'
                        : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold">
                      {r.label}
                      {r.subtitle && (
                        <span className={`font-normal ${open ? 'text-white/80' : 'text-gray-500'}`}> · {r.subtitle}</span>
                      )}
                    </span>
                    {/* One dot per area, filled when the region includes it. */}
                    <span className="flex gap-1 shrink-0" title={regionAreaNames(r)} aria-label={regionAreaNames(r)}>
                      {ORDER.map((a) => (
                        <span
                          key={a}
                          className="w-2.5 h-2.5 rounded-full border"
                          style={{
                            borderColor: open ? 'white' : AREAS[a].color,
                            backgroundColor: r.areas.includes(a) ? (open ? 'white' : AREAS[a].color) : 'transparent',
                            opacity: active && !open ? 0.4 : 1,
                          }}
                        />
                      ))}
                    </span>
                  </div>
                  {!open && (
                    <div className="text-xs mt-1 truncate">
                      {byRegion[r.id]?.featured.map(paperLabel).join(' · ')}
                    </div>
                  )}
                </button>
                {open && (
                  <div className="border border-t-0 border-[#A51C30]/20 rounded-b-lg px-4 py-4 -mt-1 bg-white">
                    <p className="text-gray-700 text-sm mb-3">{r.blurb}</p>
                    <ul className="space-y-2">
                      {byRegion[r.id]?.featured.map((p) => (
                        <li key={p.url} className="text-sm">
                          {p.ee || p.url ? (
                            <a
                              href={p.ee || p.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#A51C30] hover:underline"
                            >
                              {paperLabel(p)}
                            </a>
                          ) : (
                            <span className="font-medium text-gray-900">{paperLabel(p)}</span>
                          )}
                          <span className="text-gray-500">
                            {' '}
                            {p.venue === 'CoRR' ? 'preprint' : shortVenue(p.venue)} ’{String(p.year).slice(2)}
                          </span>
                          {p.benchmark && (
                            <span className="ml-2 align-middle text-[10px] uppercase tracking-wide font-semibold text-[#A51C30] bg-[#A51C30]/10 rounded px-1.5 py-0.5">
                              benchmark
                            </span>
                          )}
                          {paperLabel(p) !== p.title.replace(/\.$/, '') && (
                            <div className="text-xs text-gray-500">{p.title.replace(/\.$/, '')}</div>
                          )}
                        </li>
                      ))}
                    </ul>
                    {(byRegion[r.id]?.count ?? 0) > 0 && (
                      <Link
                        to={`/publications?region=${r.id}`}
                        className="inline-block mt-3 text-sm font-medium text-[#A51C30] hover:text-[#8B1A2B]"
                      >
                        All {byRegion[r.id].count} papers in {r.label} →
                      </Link>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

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
