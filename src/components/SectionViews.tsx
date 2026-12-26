import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AicPage } from './AicPage';
import { EnciclopediaView } from './EnciclopediaView';
import { FilmografiaPage } from './FilmografiaPage';
import { FontiPage } from './FontiPage';
import { GalleriaPage } from './GalleriaPage';
import { MappaPage } from './MappaPage';
import { OriginiPage } from './OriginiPage';
import { ProgettiPage } from './ProgettiPage';
import { TimelinePage } from './TimelinePage';
import {
  NAV_ITEMS,
  SITE_IDENTITY,
  type SearchableEntry,
  type SectionId,
} from '../data/siteContent';
import type { EraId } from '../data/unifiedTimeline';

interface SectionViewProps {
  section: Exclude<SectionId, 'inizio'>;
  selectedPeriodId: EraId;
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
  onBackToStart: () => void;
  onNavigate: (section: SectionId) => void;
  initialFontiTab?: 'registri' | 'zenodo' | 'libri';
  enciclopediaQuery?: string;
  onOpenEnciclopedia: (query?: string) => void;
  initialTimelinePhase?: string;
}

export function SectionView({
  section,
  selectedPeriodId,
  onSelectPeriod,
  onBackToStart,
  onNavigate,
  initialFontiTab = 'registri',
  enciclopediaQuery = '',
  onOpenEnciclopedia,
  initialTimelinePhase = 'all',
}: SectionViewProps) {
  const navMeta = NAV_ITEMS.find((item) => item.id === section);
  const headingTitle =
    section === 'mappa'
      ? 'Mappa delle connessioni'
      : section === 'galleria'
      ? 'Galleria fotografica'
      : section === 'origini'
      ? 'Origini Arte & Scienza'
      : section === 'fonti'
      ? 'Archivio delle fonti'
      : section === 'enciclopedia'
      ? 'Enciclopedia delle Attività Intellettive Creative AIC'
      : navMeta?.navLabel;

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-10 sm:pb-20">
      <button
        type="button"
        onClick={onBackToStart}
        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-aic-blue hover:underline cursor-pointer mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Torna a Inizio
      </button>

      <div className="border-b border-aic-line pb-6">
        <p className="font-sans font-bold uppercase text-[12px] tracking-[0.06em] text-aic-blue">
          {SITE_IDENTITY.name} · {navMeta?.navLabel}
        </p>
        <h1 className="mt-2 font-sans font-bold text-[30px] sm:text-[40px] leading-[1.12] text-aic-blue">
          {headingTitle}
        </h1>
        {navMeta?.description && (
          <p className="mt-3 text-[17px] leading-[1.6] text-aic-muted max-w-[68ch]">
            {navMeta.description}
          </p>
        )}
      </div>

      {section === 'aic' && (
        <AicPage
          onOpenEnciclopedia={onOpenEnciclopedia}
          onSelectPeriod={onSelectPeriod}
        />
      )}
      {section === 'timeline' && (
        <TimelinePage
          selectedPeriodId={selectedPeriodId}
          onSelectPeriod={(p) => onSelectPeriod(p)}
          initialPhase={initialTimelinePhase}
        />
      )}
      {section === 'mappa' && <MappaPage onSelectPeriod={onSelectPeriod} />}
      {section === 'filmografia' && (
        <FilmografiaPage
          onSelectPeriod={onSelectPeriod}
          onNavigate={onNavigate}
        />
      )}
      {section === 'galleria' && (
        <GalleriaPage
          onSelectPeriod={onSelectPeriod}
          onNavigate={onNavigate}
        />
      )}
      {section === 'origini' && <OriginiPage onSelectPeriod={onSelectPeriod} />}
      {section === 'fonti' && (
        <FontiPage
          initialTab={initialFontiTab}
          onOpenEnciclopedia={onOpenEnciclopedia}
          onSelectPeriod={onSelectPeriod}
          onNavigate={onNavigate}
        />
      )}
      {section === 'progetti' && (
        <ProgettiPage
          onSelectPeriod={onSelectPeriod}
          onNavigate={onNavigate}
          onOpenEnciclopedia={onOpenEnciclopedia}
        />
      )}
      {section === 'enciclopedia' && (
        <EnciclopediaView initialQuery={enciclopediaQuery} />
      )}
    </div>
  );
}

interface SearchResultsViewProps {
  query: string;
  results: SearchableEntry[];
  onSelectResult: (entry: SearchableEntry) => void;
  onClear: () => void;
}

export function SearchResultsView({
  query,
  results,
  onSelectResult,
  onClear,
}: SearchResultsViewProps) {
  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-10 sm:pb-20">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-aic-line pb-5">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Ricerca nel portale personale
          </p>
          <h1 className="mt-1 font-sans font-bold text-[28px] sm:text-[34px] text-aic-ink leading-tight">
            Risultati per «{query}»
          </h1>
          <p className="mt-1 text-[14.5px] text-aic-muted tabular-nums">
            {results.length === 1
              ? '1 voce trovata'
              : `${results.length} voci trovate`}
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="text-[14px] font-semibold text-aic-blue hover:underline cursor-pointer"
        >
          Cancella ricerca
        </button>
      </div>

      {results.length === 0 ? (
        <p className="mt-8 text-[16.5px] text-aic-muted max-w-[60ch]">
          Nessuna corrispondenza trovata. Prova con termini come «Ecomondo»,
          «Zenodo», «UIBM», «Opera Celeste», «Shark Tank», «AIC-Sync» o «Lucio».
        </p>
      ) : (
        <ul role="list" className="mt-4 divide-y divide-aic-line max-w-[860px]">
          {results.slice(0, 60).map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                onClick={() => onSelectResult(entry)}
                className="w-full py-5 text-left group flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                    {entry.sectionLabel}
                  </p>
                  <h2 className="mt-1 font-sans font-bold text-[18.5px] text-aic-ink group-hover:text-aic-blue transition-colors leading-snug">
                    {entry.title}
                  </h2>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-aic-body">
                    {entry.excerpt}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-aic-muted group-hover:text-aic-blue shrink-0 mt-6 transition-colors" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
