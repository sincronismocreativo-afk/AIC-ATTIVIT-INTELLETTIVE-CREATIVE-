import { useMemo, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { INTEGRATED_GUARANTEE_REGISTER } from '../data/aicPageData';
import {
  INSTITUTION_LOGOS,
  resolvePrimaryInstitutionLogo,
} from '../data/bookCovers';
import {
  InstitutionLogoBadge,
  InstitutionLogoRow,
} from './InstitutionLogo';
import { INSTITUTIONAL_PLACES } from '../data/portalCatalogs';
import {
  CHRONO_ERA_BUCKETS,
  TIMELINE_150,
  TIMELINE_DISCIPLINES,
  type EraId,
  type TimelineRecord,
} from '../data/unifiedTimeline';

interface MappaPageProps {
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
}

const PHASE_GROUP_COLORS = {
  early: '#004b93', // Fasi 1–4 radici e simbolo
  mid: '#007a33', // Fasi 5–7 invenzione, laboratorio, Metodo
  late: '#8f1d2c', // Fase 8 Campo Unificato
} as const;

function getPhaseGroup(phase: string): 'early' | 'mid' | 'late' {
  if (phase === 'Fase 08') return 'late';
  if (phase === 'Fase 05' || phase === 'Fase 06' || phase === 'Fase 07') {
    return 'mid';
  }
  return 'early';
}

// Piecewise X-scale so 1880-1990 stays legible and 1990-2030 has generous room for 140+ schede
const MAP_W = 1040;
const MAP_H = 490;
const PAD_L = 148;
const PAD_R = 26;
const PAD_T = 26;
const PAD_B = 46;
const INNER_W = MAP_W - PAD_L - PAD_R;
const INNER_H = MAP_H - PAD_T - PAD_B;

function yearToX(year: number): number {
  const clamped = Math.max(1880, Math.min(2030, year));
  // 1880..1990 -> first 26% of width, 1990..2030 -> remaining 74%
  if (clamped <= 1990) {
    return PAD_L + ((clamped - 1880) / 110) * (INNER_W * 0.26);
  }
  return PAD_L + INNER_W * 0.26 + ((clamped - 1990) / 40) * (INNER_W * 0.74);
}

const AXIS_TICKS = [1880, 1900, 1920, 1940, 1960, 1980, 2000, 2020, 2030];

// Explicit documentary threads connecting related schede across years & disciplines
const DOCUMENTARY_THREADS = [
  { id: 'geniusom', label: 'GeniusOm / Ecomondo', terms: ['geniusom', 'ecomondo', 'shark tank', 'fatti vostri'] },
  { id: 'eco-tuta', label: 'Eco-Tuta Termodinamica', terms: ['eco-tuta', 'coronavirus', 'tuta termodinamica'] },
  { id: 'aero', label: 'Aero-Massaggiatore', terms: ['aero-massaggiatore', 'terapia dell\'aria', 'prokaire'] },
  { id: 'aic-sync', label: 'AIC-Sync© / Zenodo', terms: ['aic-sync', '17041593'] },
  { id: 'campo', label: 'Campo Unificato / S = φ(f)', terms: ['campo unificato', 's = φ(f)', '20414984', '17080308', '17793651'] },
  { id: 'opera-celeste', label: "L'Opera Celeste", terms: ['opera celeste', 'celestial opera'] },
  { id: 'sincronismo', label: 'Sincronismo Creativo', terms: ['sincronismo creativo', 'eventi paralleli'] },
  { id: 'eeg', label: 'Città della Scienza / EEG', terms: ['città della scienza', 'eeg', 'connection'] },
  { id: 'arte', label: 'Mostre / Capodimonte', terms: ['capodimonte', 'san severo al pendino', 'studio vecci'] },
  { id: 'fondazione', label: 'Fondazione AIC / Falace', terms: ['fondazione aic', 'fondazione falace', 'centro culturale arte e scienza'] },
  { id: 'famiglia', label: 'Radici familiari', terms: ['bisnonno', 'paolo falace', 'lucio falace'] },
  { id: 'frequenze', label: 'Frequenze / Musica', terms: ['frequenze hertziane', '432 hz', '40 composizioni', 'tunecore'] },
];

interface PositionedNode {
  record: TimelineRecord;
  x: number;
  y: number;
  group: 'early' | 'mid' | 'late';
  color: string;
}

interface ConnectionEdge {
  id: string;
  sourceId: string;
  targetId: string;
  label: string;
}

export function MappaPage({ onSelectPeriod }: MappaPageProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [disciplineFilter, setDisciplineFilter] = useState<string>('all');
  const [phaseGroupFilter, setPhaseGroupFilter] = useState<
    'all' | 'early' | 'mid' | 'late'
  >('all');

  const { nodes, nodeById, edges, connectedMap } = useMemo(() => {
    const laneHeight = INNER_H / TIMELINE_DISCIPLINES.length;
    const laneIndexMap = new Map<string, number>();
    TIMELINE_DISCIPLINES.forEach((d, idx) => laneIndexMap.set(d, idx));

    // Bucket by (year, discipline) to spread overlapping nodes deterministically
    const buckets = new Map<string, TimelineRecord[]>();
    for (const rec of TIMELINE_150) {
      const key = `${rec.year}-${rec.discipline}`;
      const list = buckets.get(key) ?? [];
      list.push(rec);
      buckets.set(key, list);
    }

    const computedNodes: PositionedNode[] = [];
    const lookup = new Map<string, PositionedNode>();

    for (const rec of TIMELINE_150) {
      const laneIdx = laneIndexMap.get(rec.discipline) ?? 4;
      const bucket = buckets.get(`${rec.year}-${rec.discipline}`) ?? [rec];
      const posIdx = bucket.indexOf(rec);
      const total = bucket.length;

      const baseX = yearToX(rec.year);
      const baseY = PAD_T + laneIdx * laneHeight + laneHeight / 2;

      // Deterministic grid-like offset inside the swimlane so every point is clickable
      let dx = 0;
      let dy = 0;
      if (total > 1) {
        const cols = Math.ceil(Math.sqrt(total * 1.4));
        const row = Math.floor(posIdx / cols);
        const col = posIdx % cols;
        const rows = Math.ceil(total / cols);
        const stepX = Math.min(11, 28 / Math.max(cols, 1));
        const stepY = Math.min(12, (laneHeight - 18) / Math.max(rows, 1));
        dx = (col - (cols - 1) / 2) * stepX;
        dy = (row - (rows - 1) / 2) * stepY;
      }

      const group = getPhaseGroup(rec.phase);
      const node: PositionedNode = {
        record: rec,
        x: Math.max(PAD_L + 8, Math.min(MAP_W - PAD_R - 8, baseX + dx)),
        y: Math.max(PAD_T + 10, Math.min(MAP_H - PAD_B - 10, baseY + dy)),
        group,
        color: PHASE_GROUP_COLORS[group],
      };
      computedNodes.push(node);
      lookup.set(rec.id, node);
    }

    // Build real documentary links by matching shared threads chronologically
    const computedEdges: ConnectionEdge[] = [];
    const seenPairs = new Set<string>();
    const conn = new Map<string, Array<{ targetId: string; label: string }>>();

    const addConn = (a: string, b: string, label: string) => {
      const pairKey = a < b ? `${a}|${b}` : `${b}|${a}`;
      if (seenPairs.has(pairKey)) return;
      seenPairs.add(pairKey);
      computedEdges.push({ id: pairKey, sourceId: a, targetId: b, label });
      conn.set(a, [...(conn.get(a) ?? []), { targetId: b, label }]);
      conn.set(b, [...(conn.get(b) ?? []), { targetId: a, label }]);
    };

    for (const thread of DOCUMENTARY_THREADS) {
      const matches = TIMELINE_150.filter((rec) => {
        const hay = `${rec.title} ${rec.description}`.toLowerCase();
        return thread.terms.some((t) => hay.includes(t));
      }).sort((a, b) => a.year - b.year || a.num - b.num);

      // Connect sequential items inside the documentary thread (cap overly dense links)
      const limited = matches.slice(0, 14);
      for (let i = 0; i < limited.length - 1; i++) {
        addConn(limited[i].id, limited[i + 1].id, thread.label);
      }
    }

    return {
      nodes: computedNodes,
      nodeById: lookup,
      edges: computedEdges,
      connectedMap: conn,
    };
  }, []);

  const activeId = selectedId ?? hoveredId;
  const selectedNode = selectedId ? nodeById.get(selectedId) ?? null : null;

  const activeNeighbors = useMemo(() => {
    const set = new Set<string>();
    if (!activeId) return set;
    set.add(activeId);
    for (const link of connectedMap.get(activeId) ?? []) {
      set.add(link.targetId);
    }
    return set;
  }, [activeId, connectedMap]);

  const relatedRecords = useMemo(() => {
    if (!selectedId) return [];
    const items = connectedMap.get(selectedId) ?? [];
    const unique = new Map<string, { node: PositionedNode; label: string }>();
    for (const l of items) {
      const n = nodeById.get(l.targetId);
      if (n && !unique.has(l.targetId)) {
        unique.set(l.targetId, { node: n, label: l.label });
      }
    }
    return Array.from(unique.values()).sort(
      (a, b) => a.node.record.year - b.node.record.year
    );
  }, [selectedId, connectedMap, nodeById]);

  const nodeVisible = (n: PositionedNode) => {
    if (disciplineFilter !== 'all' && n.record.discipline !== disciplineFilter) {
      return false;
    }
    if (phaseGroupFilter !== 'all' && n.group !== phaseGroupFilter) {
      return false;
    }
    return true;
  };

  const laneHeight = INNER_H / TIMELINE_DISCIPLINES.length;

  return (
    <div className="mt-6 space-y-10">
      <p className="text-[12.5px] font-bold uppercase tracking-[0.045em] text-aic-muted leading-[1.5]">
        Direzione Generale Archivi · Portale unico di accesso · 6 enti di tutela
      </p>

      {/* Filtri rapidi per disciplina */}
      <div className="space-y-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filtra la mappa per disciplina"
        >
          <button
            type="button"
            role="tab"
            aria-selected={disciplineFilter === 'all'}
            onClick={() => setDisciplineFilter('all')}
            className={`px-3 py-1.5 text-[12.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              disciplineFilter === 'all'
                ? 'bg-aic-blue text-white border-aic-blue'
                : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
            }`}
          >
            Tutte le discipline
          </button>
          {TIMELINE_DISCIPLINES.map((disc) => (
            <button
              key={disc}
              type="button"
              role="tab"
              aria-selected={disciplineFilter === disc}
              onClick={() => setDisciplineFilter(disc)}
              className={`px-3 py-1.5 text-[12.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                disciplineFilter === disc
                  ? 'bg-aic-blue text-white border-aic-blue'
                  : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
              }`}
            >
              {disc}
            </button>
          ))}
        </div>

        {/* Legenda interattiva per fasi */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-aic-body">
          {(
            [
              { id: 'early', label: 'Fasi 1–4 radici e simbolo', color: PHASE_GROUP_COLORS.early },
              { id: 'mid', label: 'Fasi 5–7 invenzione, laboratorio, Metodo', color: PHASE_GROUP_COLORS.mid },
              { id: 'late', label: 'Fase 8 Campo Unificato', color: PHASE_GROUP_COLORS.late },
            ] as const
          ).map((item) => {
            const active = phaseGroupFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setPhaseGroupFilter((prev) => (prev === item.id ? 'all' : item.id))
                }
                className={`inline-flex items-center gap-2 cursor-pointer transition-opacity ${
                  phaseGroupFilter !== 'all' && !active ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="inline-block w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className={active ? 'font-bold text-aic-ink' : ''}>
                  {item.label}
                </span>
              </button>
            );
          })}
          {selectedId && (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="ml-auto inline-flex items-center gap-1 text-[13px] font-bold text-aic-blue hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Mostra tutta la rete
            </button>
          )}
        </div>
      </div>

      {/* Mappa SVG interattiva delle 150 schede e dei legami */}
      <div className="border border-aic-line rounded-lg bg-white overflow-x-auto">
        <svg
          viewBox={`0 0 ${MAP_W} ${MAP_H}`}
          className="w-full min-w-[760px] h-auto block select-none"
          role="img"
          aria-label="Mappa interattiva delle connessioni delle 150 schede per anno e disciplina"
        >
          {/* Fasce orizzontali delle 6 discipline */}
          {TIMELINE_DISCIPLINES.map((disc, idx) => {
            const yTop = PAD_T + idx * laneHeight;
            return (
              <g key={disc}>
                <rect
                  x={PAD_L}
                  y={yTop}
                  width={INNER_W}
                  height={laneHeight}
                  fill={idx % 2 === 0 ? '#fafbfd' : '#ffffff'}
                />
                <line
                  x1={0}
                  x2={MAP_W - PAD_R}
                  y1={yTop}
                  y2={yTop}
                  stroke="#e3e8ef"
                  strokeWidth={1}
                />
                <text
                  x={14}
                  y={yTop + laneHeight / 2 + 4}
                  className="fill-[#1a1d23] text-[12.5px] font-bold"
                >
                  {disc}
                </text>
              </g>
            );
          })}
          <line
            x1={0}
            x2={MAP_W - PAD_R}
            y1={PAD_T + INNER_H}
            y2={PAD_T + INNER_H}
            stroke="#cbd5e1"
            strokeWidth={1}
          />

          {/* Linee verticali degli anni */}
          {AXIS_TICKS.map((tick) => {
            const x = yearToX(tick);
            return (
              <g key={tick}>
                <line
                  x1={x}
                  x2={x}
                  y1={PAD_T}
                  y2={PAD_T + INNER_H}
                  stroke="#e2e8f0"
                  strokeWidth={1}
                  strokeDasharray={tick === 1880 || tick === 2030 ? undefined : '3 4'}
                />
                <text
                  x={x}
                  y={MAP_H - 16}
                  textAnchor="middle"
                  className="fill-[#5a6577] text-[12px] font-semibold tabular-nums"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Collegamenti documentali */}
          <g>
            {edges.map((edge) => {
              const s = nodeById.get(edge.sourceId);
              const t = nodeById.get(edge.targetId);
              if (!s || !t) return null;
              if (!nodeVisible(s) && !nodeVisible(t)) return null;

              const isHighlighted =
                activeId !== null &&
                (edge.sourceId === activeId || edge.targetId === activeId);

              const opacity =
                activeId === null
                  ? 0.14
                  : isHighlighted
                  ? 0.85
                  : 0.04;

              const strokeColor = isHighlighted ? s.color : '#64748b';
              const midX = (s.x + t.x) / 2;
              const midY = (s.y + t.y) / 2 - (Math.abs(s.y - t.y) > 20 ? 10 : 18);

              return (
                <path
                  key={edge.id}
                  d={`M ${s.x} ${s.y} Q ${midX} ${midY} ${t.x} ${t.y}`}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isHighlighted ? 2.2 : 1}
                  strokeOpacity={opacity}
                  className="transition-opacity duration-150"
                />
              );
            })}
          </g>

          {/* Nodi (150 schede) */}
          <g>
            {nodes.map((node) => {
              const visible = nodeVisible(node);
              const isSelected = selectedId === node.record.id;
              const isConnected = activeId === null || activeNeighbors.has(node.record.id);
              const opacity = !visible ? 0.08 : isConnected ? 0.94 : 0.18;
              const radius = isSelected ? 7.5 : isConnected && activeId ? 5.8 : 4.5;

              return (
                <g
                  key={node.record.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() =>
                    setSelectedId((prev) =>
                      prev === node.record.id ? null : node.record.id
                    )
                  }
                  onMouseEnter={() => setHoveredId(node.record.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.record.displayDate}: ${node.record.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId((prev) =>
                        prev === node.record.id ? null : node.record.id
                      );
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <circle
                      r={12}
                      fill={node.color}
                      fillOpacity={0.18}
                      stroke={node.color}
                      strokeWidth={1.5}
                    />
                  )}
                  <circle
                    r={radius}
                    fill={node.color}
                    fillOpacity={opacity}
                    stroke="#ffffff"
                    strokeWidth={isSelected ? 2 : 1}
                  />
                  <title>{`${node.record.displayDate} · ${node.record.title}`}</title>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Pannello scheda selezionata sotto la mappa */}
      <section aria-live="polite" aria-label="Scheda selezionata dalla mappa">
        {!selectedNode ? (
          <div className="border border-aic-line rounded-lg bg-aic-surface px-6 py-5 text-[15.5px] text-aic-muted">
            Tocca un punto della mappa per isolare i suoi legami e aprire la sua
            scheda con periodo, evento e data.
          </div>
        ) : (
          <article className="border border-aic-blue/40 rounded-lg bg-white p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="text-[13.5px] text-aic-muted">
                <strong className="font-bold text-aic-blue tabular-nums">
                  {selectedNode.record.displayDate}
                </strong>
                {selectedNode.record.phase ? ` · ${selectedNode.record.phase}` : ''}
                {selectedNode.record.type ? ` · ${selectedNode.record.type}` : ''}
                {selectedNode.record.discipline
                  ? ` · ${selectedNode.record.discipline}`
                  : ''}
                {` · ${selectedNode.record.verification}`}
              </p>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="text-[13px] font-bold text-aic-blue hover:underline cursor-pointer"
              >
                Chiudi scheda
              </button>
            </div>

            <h2 className="font-sans font-bold text-[22px] sm:text-[26px] text-aic-blue leading-snug">
              {selectedNode.record.title}
            </h2>

            <p className="text-[16px] leading-[1.68] text-aic-body max-w-[74ch]">
              {selectedNode.record.description}
            </p>

            {selectedNode.record.url && (
              <a
                href={selectedNode.record.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-bold text-aic-blue hover:underline"
              >
                <InstitutionLogoBadge logo={INSTITUTION_LOGOS.zenodoCern} size="xs" />
                <span>Apri deposito Zenodo-CERN</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <div className="pt-4 border-t border-aic-line flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onSelectPeriod(
                    selectedNode.record.era,
                    selectedNode.record.phase || 'all'
                  )
                }
                className="text-[13.5px] font-bold text-aic-blue hover:underline cursor-pointer"
              >
                Apri questo periodo nella Timeline →
              </button>
            </div>

            {relatedRecords.length > 0 && (
              <div className="pt-5 border-t border-aic-line">
                <h3 className="font-sans font-bold text-[15px] uppercase tracking-[0.04em] text-aic-ink mb-3">
                  Legami documentali ({relatedRecords.length})
                </h3>
                <ul role="list" className="divide-y divide-aic-line">
                  {relatedRecords.map(({ node, label }) => (
                    <li key={node.record.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(node.record.id)}
                        className="w-full py-2.5 text-left flex flex-wrap items-baseline justify-between gap-2 hover:bg-aic-surface px-2 -mx-2 transition-colors cursor-pointer"
                      >
                        <span className="text-[15px] font-semibold text-aic-blue hover:underline">
                          <span className="tabular-nums text-aic-ink mr-2">
                            {node.record.year}
                          </span>
                          {node.record.title}
                        </span>
                        <span className="text-[12.5px] text-aic-muted">
                          {label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        )}
      </section>

      {/* Luoghi, biblioteche ed enti collegati */}
      <section
        aria-labelledby="mappa-enti-title"
        className="pt-10 border-t border-aic-line max-w-[920px]"
      >
        <h2
          id="mappa-enti-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Luoghi, biblioteche e sedi istituzionali
        </h2>
        <ul role="list" className="mt-4 divide-y divide-aic-line border-t border-b border-aic-line">
          {INSTITUTIONAL_PLACES.map((p) => (
            <li
              key={p.id}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
            >
              <div className="sm:col-span-3">
                <div className="font-sans font-bold text-[15.5px] text-aic-blue">
                  {p.city}
                </div>
                <div className="text-[12.5px] text-aic-muted">
                  {p.region} · {p.category}
                </div>
              </div>
              <div className="sm:col-span-9">
                <h3 className="font-sans font-bold text-[16.5px] text-aic-ink">
                  {p.institution}
                </h3>
                <p className="mt-0.5 text-[14.5px] leading-[1.55] text-aic-body">
                  {p.detail}
                </p>
                <InstitutionLogoRow
                  text={`${p.institution} ${p.detail}`}
                  size="sm"
                  className="mt-2"
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Registro Integrato Garanzie */}
      <section
        aria-labelledby="map-garanzie-title"
        className="pt-6 max-w-[820px]"
      >
        <h2
          id="map-garanzie-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Registro Integrato Garanzie
        </h2>
        <ul
          role="list"
          className="mt-4 divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden"
        >
          {INTEGRATED_GUARANTEE_REGISTER.map((row) => {
            const logo = resolvePrimaryInstitutionLogo(row.entity);
            return (
              <li
                key={row.num}
                className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <span className="inline-flex items-center gap-3 text-[15.5px] text-aic-ink font-medium min-w-0">
                  {logo && <InstitutionLogoBadge logo={logo} size="sm" />}
                  <span>
                    <strong className="font-bold text-aic-blue tabular-nums mr-1.5">
                      {row.num}.
                    </strong>
                    {row.entity}
                  </span>
                </span>
                <span className="text-[14.5px] font-bold text-aic-muted tabular-nums">
                  {row.value}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Indice cronologico */}
      <section aria-labelledby="map-indice-title" className="max-w-[760px]">
        <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-aic-line">
            <h2
              id="map-indice-title"
              className="font-sans font-bold text-[19px] sm:text-[21px] text-aic-blue leading-tight"
            >
              Indice cronologico
            </h2>
          </div>
          <ul role="list" className="divide-y divide-aic-line">
            {CHRONO_ERA_BUCKETS.map((period) => (
              <li key={period.id}>
                <button
                  type="button"
                  onClick={() => onSelectPeriod(period.id, 'all')}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left bg-white hover:bg-aic-surface transition-colors cursor-pointer"
                >
                  <span
                    className={`text-[15.5px] sm:text-[16px] leading-snug ${
                      period.id === 'all'
                        ? 'font-bold text-aic-ink'
                        : 'font-normal text-aic-body'
                    }`}
                  >
                    {period.label}
                  </span>
                  <span className="text-[14.5px] sm:text-[15px] text-aic-muted tabular-nums whitespace-nowrap shrink-0">
                    {period.countLabel}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
