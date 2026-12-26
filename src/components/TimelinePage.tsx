import { useMemo, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { INTEGRATED_GUARANTEE_REGISTER } from '../data/aicPageData';
import { resolveBookCoverByTitle } from '../data/bookCovers';
import {
  CHRONO_ERA_BUCKETS,
  TIMELINE_150,
  TIMELINE_DISCIPLINES,
  TIMELINE_PHASES,
  type EraId,
  type TimelineRecord,
} from '../data/unifiedTimeline';

interface TimelinePageProps {
  selectedPeriodId: EraId;
  onSelectPeriod: (periodId: EraId) => void;
  initialPhase?: string;
}

const ERA_HEADING_MAP: Record<Exclude<EraId, 'all'>, string> = {
  '1880': '1888 · Le radici familiari',
  '1960': 'Anni 1960',
  '1980': 'Anni 1980',
  '1990': 'Anni 1990',
  '2000': 'Anni 2000',
  '2010': 'Anni 2010',
  '2020': 'Anni 2020 (2020–2025)',
  '2026': 'Anno 2026',
  '2027': 'In preparazione (2027)',
};

const ERA_ORDER_ASC: Array<Exclude<EraId, 'all'>> = [
  '1880',
  '1960',
  '1980',
  '1990',
  '2000',
  '2010',
  '2020',
  '2026',
  '2027',
];

export function TimelinePage({
  selectedPeriodId,
  onSelectPeriod,
  initialPhase = 'all',
}: TimelinePageProps) {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [phaseFilter, setPhaseFilter] = useState<string>(initialPhase);
  const [disciplineFilter, setDisciplineFilter] = useState<string>('all');
  const [localQuery, setLocalQuery] = useState<string>('');
  const [zoomCover, setZoomCover] = useState<{ src: string; title: string } | null>(null);

  const filtered = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    const list = TIMELINE_150.filter((rec) => {
      if (selectedPeriodId !== 'all' && rec.era !== selectedPeriodId) {
        return false;
      }
      if (phaseFilter !== 'all' && rec.phase !== phaseFilter) {
        return false;
      }
      if (disciplineFilter !== 'all' && rec.discipline !== disciplineFilter) {
        return false;
      }
      if (!q) return true;
      return (
        rec.title.toLowerCase().includes(q) ||
        rec.description.toLowerCase().includes(q) ||
        rec.displayDate.toLowerCase().includes(q) ||
        rec.type.toLowerCase().includes(q) ||
        rec.caption.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.year - b.year || a.num - b.num;
      }
      return b.year - a.year || b.num - a.num;
    });
  }, [selectedPeriodId, phaseFilter, disciplineFilter, localQuery, sortOrder]);

  // Group filtered records by Era -> Year
  const groupedByEra = useMemo(() => {
    const eraOrder = sortOrder === 'asc' ? ERA_ORDER_ASC : [...ERA_ORDER_ASC].reverse();
    const groups: Array<{
      era: Exclude<EraId, 'all'>;
      heading: string;
      count: number;
      years: Array<{ year: number; items: TimelineRecord[] }>;
    }> = [];

    for (const era of eraOrder) {
      const eraItems = filtered.filter((r) => r.era === era);
      if (eraItems.length === 0) continue;

      const yearMap = new Map<number, TimelineRecord[]>();
      for (const item of eraItems) {
        const list = yearMap.get(item.year) ?? [];
        list.push(item);
        yearMap.set(item.year, list);
      }
      const yearsSorted = Array.from(yearMap.entries())
        .sort((a, b) => (sortOrder === 'asc' ? a[0] - b[0] : b[0] - a[0]))
        .map(([year, items]) => ({ year, items }));

      groups.push({
        era,
        heading: ERA_HEADING_MAP[era],
        count: eraItems.length,
        years: yearsSorted,
      });
    }
    return groups;
  }, [filtered, sortOrder]);

  const hasFilters =
    selectedPeriodId !== 'all' ||
    phaseFilter !== 'all' ||
    disciplineFilter !== 'all' ||
    localQuery.trim().length > 0;

  return (
    <div className="mt-6 space-y-10">
      <p className="text-[12.5px] font-bold uppercase tracking-[0.045em] text-aic-muted leading-[1.5]">
        Direzione Generale Archivi · Portale unico di accesso · 6 enti di tutela
      </p>

      {/* Sintesi Biografica Cronologica illustrata fino al 2018 */}
      <section
        aria-label="Sintesi Biografica Cronologica illustrata"
        className="border border-aic-line rounded-lg bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Dossier documentale · 37 tavole fino al 2018
          </p>
          <p className="text-[14.5px] text-aic-body leading-snug max-w-[66ch]">
            Sintesi biografica cronologica dettagliata con certificazioni originali MiBAC,
            Discoteca di Stato (DDS), PAN, Premio Ecomondo 2014 e brevetto UIBM.
          </p>
        </div>
        <a
          href="https://photos.app.goo.gl/9FjzuviTSudBR4SUA"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-surface transition-colors shrink-0"
        >
          Apri l&apos;album completo (37 tavole)
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      {/* Barra filtri e ordinamento */}
      <section
        aria-label="Filtri della Timeline"
        className="border border-aic-line rounded-lg bg-aic-surface p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-bold text-aic-ink mr-1">
              Ordine:
            </span>
            <button
              type="button"
              onClick={() => setSortOrder('asc')}
              className={`px-3 py-1.5 text-[13px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                sortOrder === 'asc'
                  ? 'bg-aic-blue text-white border-aic-blue'
                  : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
              }`}
            >
              Dal più antico
            </button>
            <button
              type="button"
              onClick={() => setSortOrder('desc')}
              className={`px-3 py-1.5 text-[13px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                sortOrder === 'desc'
                  ? 'bg-aic-blue text-white border-aic-blue'
                  : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
              }`}
            >
              Dal più recente
            </button>
          </div>

          <input
            type="search"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Cerca nelle 150 schede..."
            aria-label="Cerca nelle 150 schede della Timeline"
            className="w-full sm:w-[240px] bg-white border border-aic-line rounded-[4px] px-3 py-1.5 text-[14px] text-aic-ink placeholder:text-gray-500 focus:outline-none focus:border-aic-blue"
          />
        </div>

        {/* Decenni */}
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filtra per decennio">
          {CHRONO_ERA_BUCKETS.map((bucket) => {
            const active = selectedPeriodId === bucket.id;
            return (
              <button
                key={bucket.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectPeriod(bucket.id)}
                className={`px-3 py-1.5 text-[12.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-aic-blue text-white border-aic-blue'
                    : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
                }`}
              >
                {bucket.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Selettori Fase e Disciplina */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-center pt-1">
          <select
            value={phaseFilter}
            onChange={(e) => setPhaseFilter(e.target.value)}
            aria-label="Filtra per fase della ricerca"
            className="w-full bg-white border border-aic-line rounded-[4px] px-3 py-2 text-[13.5px] text-aic-ink focus:outline-none focus:border-aic-blue"
          >
            <option value="all">Tutte le fasi</option>
            {TIMELINE_PHASES.map((ph) => (
              <option key={ph.id} value={ph.id}>
                {ph.label}
              </option>
            ))}
          </select>

          <select
            value={disciplineFilter}
            onChange={(e) => setDisciplineFilter(e.target.value)}
            aria-label="Filtra per disciplina"
            className="w-full bg-white border border-aic-line rounded-[4px] px-3 py-2 text-[13.5px] text-aic-ink focus:outline-none focus:border-aic-blue"
          >
            <option value="all">Tutte le discipline</option>
            {TIMELINE_DISCIPLINES.map((disc) => (
              <option key={disc} value={disc}>
                {disc}
              </option>
            ))}
          </select>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-[13.5px] text-aic-muted tabular-nums">
            <span>
              {filtered.length === 1
                ? '1 scheda'
                : `${filtered.length} schede`}{' '}
              su 150
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  onSelectPeriod('all');
                  setPhaseFilter('all');
                  setDisciplineFilter('all');
                  setLocalQuery('');
                }}
                className="font-bold text-aic-blue hover:underline cursor-pointer whitespace-nowrap"
              >
                Azzera filtri
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Risultati raggruppati per decennio e anno */}
      {groupedByEra.length === 0 ? (
        <p className="py-10 text-[16px] text-aic-muted">
          Nessuna scheda corrisponde ai filtri selezionati. Prova a rimuovere uno
          dei filtri attivi.
        </p>
      ) : (
        <div className="space-y-12">
          {groupedByEra.map((eraGroup) => (
            <section key={eraGroup.era} aria-label={eraGroup.heading}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b-2 border-aic-blue">
                <h2 className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue leading-tight">
                  {eraGroup.heading}
                </h2>
                <span className="text-[14px] font-semibold text-aic-muted tabular-nums">
                  {eraGroup.count === 1 ? '1 scheda' : `${eraGroup.count} schede`}
                </span>
              </div>

              <div className="mt-6 space-y-8">
                {eraGroup.years.map((yearGroup) => (
                  <div
                    key={`${eraGroup.era}-${yearGroup.year}`}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
                  >
                    <div className="md:col-span-2 md:sticky md:top-[132px]">
                      <span className="font-sans font-bold text-[22px] sm:text-[24px] text-aic-ink tabular-nums">
                        {yearGroup.year}
                      </span>
                    </div>

                    <div className="md:col-span-10 space-y-4">
                      {yearGroup.items.map((rec) => {
                        const isBookEntry =
                          /libr|pubblic|romanzo|saggio|volume|edizione|ebook|manuale|catalogo|rivista|preparazione/i.test(
                            `${rec.type} ${rec.title} ${rec.caption}`
                          ) && !/mostra|inaugurazion|brevett.*eco-tuta|rai 2|shark tank/i.test(rec.title);
                        const coverSrc = isBookEntry
                          ? resolveBookCoverByTitle(rec.title, rec.year)
                          : undefined;
                        return (
                          <article
                            key={rec.id}
                            className="border border-aic-line rounded-lg bg-white p-5 sm:p-6"
                          >
                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                              {coverSrc && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setZoomCover({ src: coverSrc, title: rec.title })
                                  }
                                  className="shrink-0 w-[86px] sm:w-[96px] aspect-[2/3] rounded border border-aic-line bg-aic-surface overflow-hidden hover:border-aic-blue transition-colors cursor-zoom-in"
                                  aria-label={`Ingrandisci copertina: ${rec.title}`}
                                >
                                  <img
                                    src={coverSrc}
                                    alt={`Copertina: ${rec.title}`}
                                    loading="lazy"
                                    className="w-full h-full object-contain bg-white"
                                  />
                                </button>
                              )}
                              <div className="min-w-0 flex-1 w-full">
                                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[13px] text-aic-muted">
                                  <span>
                                    <strong className="font-semibold text-aic-ink tabular-nums">
                                      {rec.displayDate}
                                    </strong>
                                    {rec.phase ? ` · ${rec.phase}` : ''}
                                    {rec.type ? ` · ${rec.type}` : ''}
                                    {rec.discipline ? ` · ${rec.discipline}` : ''}
                                  </span>
                                  <span
                                    className={`font-bold whitespace-nowrap ${
                                      rec.verification === 'Verifica A'
                                        ? 'text-aic-accent-green'
                                        : rec.verification === 'Verifica B'
                                        ? 'text-aic-blue'
                                        : 'text-aic-muted'
                                    }`}
                                  >
                                    {rec.verification}
                                  </span>
                                </div>

                                <h3 className="mt-2 font-sans font-bold text-[18.5px] sm:text-[19.5px] text-aic-blue leading-snug">
                                  {rec.title}
                                </h3>

                                <p className="mt-2 text-[15.5px] leading-[1.66] text-aic-body">
                                  {rec.description}
                                </p>

                                {rec.url && (
                                  <a
                                    href={rec.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-2.5 inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline"
                                  >
                                    Apri deposito Zenodo-CERN
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                )}

                                {rec.caption && (
                                  <p className="mt-3 pt-2.5 border-t border-aic-line text-[12.5px] text-aic-muted leading-[1.5]">
                                    Fonte / riferimento: {rec.caption}
                                  </p>
                                )}
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Registro Integrato Garanzie */}
      <section
        aria-labelledby="tl-garanzie-title"
        className="pt-10 border-t border-aic-line max-w-[820px]"
      >
        <h2
          id="tl-garanzie-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Registro Integrato Garanzie
        </h2>
        <ul
          role="list"
          className="mt-4 divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden"
        >
          {INTEGRATED_GUARANTEE_REGISTER.map((row) => (
            <li
              key={row.num}
              className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
            >
              <span className="text-[15.5px] text-aic-ink font-medium">
                <strong className="font-bold text-aic-blue tabular-nums mr-1.5">
                  {row.num}.
                </strong>
                {row.entity}
              </span>
              <span className="text-[14.5px] font-bold text-aic-muted tabular-nums">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Indice cronologico */}
      <section
        aria-labelledby="tl-indice-title"
        className="max-w-[760px]"
      >
        <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-aic-line">
            <h2
              id="tl-indice-title"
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
                  onClick={() => {
                    onSelectPeriod(period.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left bg-white hover:bg-aic-surface transition-colors cursor-pointer"
                >
                  <span
                    className={`text-[15.5px] sm:text-[16px] leading-snug ${
                      period.id === 'all' || selectedPeriodId === period.id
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

      {zoomCover && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Copertina: ${zoomCover.title}`}
          onClick={() => setZoomCover(null)}
          className="fixed inset-0 z-50 bg-black/80 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[560px] w-full bg-white rounded-lg overflow-hidden shadow-2xl p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-sans font-bold text-[15px] text-aic-ink leading-snug">
                {zoomCover.title}
              </p>
              <button
                type="button"
                onClick={() => setZoomCover(null)}
                aria-label="Chiudi copertina"
                className="p-1 text-aic-muted hover:text-aic-ink cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={zoomCover.src}
              alt={`Copertina: ${zoomCover.title}`}
              className="w-full max-h-[75vh] object-contain rounded border border-aic-line bg-aic-surface"
            />
          </div>
        </div>
      )}
    </div>
  );
}
