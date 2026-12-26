import { X } from 'lucide-react';
import { AicLogo } from './AicLogo';
import { NAV_ITEMS, SITE_IDENTITY, type SectionId } from '../data/siteContent';

interface HeaderProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function Header({
  activeSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => {
            onSearchChange('');
            onSelectSection('inizio');
          }}
          className="flex items-center gap-3 text-left min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aic-blue"
          aria-label="Torna alla pagina iniziale AIC di Luca Falace"
        >
          <AicLogo variant="header" />
          <div className="min-w-0 leading-[1.18]">
            <div className="font-sans font-bold text-[12px] sm:text-[14px] tracking-[0.01em] text-aic-ink uppercase truncate">
              {SITE_IDENTITY.headerTop}
            </div>
            <div className="font-sans font-bold text-[12px] sm:text-[13px] text-aic-blue uppercase leading-[1.15]">
              {SITE_IDENTITY.headerAcronym}
            </div>
            <div className="font-sans font-bold text-[9.5px] sm:text-[11px] tracking-[0.02em] text-aic-blue uppercase leading-[1.15] line-clamp-2 sm:line-clamp-1">
              {SITE_IDENTITY.headerSub}
            </div>
          </div>
        </button>

        <div className="shrink-0 w-[112px] sm:w-[190px] lg:w-[220px] relative">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cerca..."
            aria-label="Cerca nel sito personale di Luca Falace"
            className="w-full bg-transparent border-0 border-b border-gray-500 py-1.5 pr-6 text-[14px] sm:text-[15px] text-aic-ink placeholder:text-gray-500 focus:outline-none focus:border-aic-blue transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Cancella ricerca"
              className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-aic-muted hover:text-aic-blue cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="aic-tricolor-rule w-full" aria-hidden="true" />

      <nav
        aria-label="Sezioni del sito"
        className="border-b border-aic-line bg-white"
      >
        <div className="max-w-[1160px] mx-auto px-2 sm:px-6 lg:px-8 flex items-stretch overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id && !searchQuery.trim();
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onSelectSection(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 sm:px-4 py-3 text-[12px] sm:text-[13px] font-bold tracking-[0.04em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-aic-blue ${
                  isActive
                    ? 'text-aic-blue'
                    : 'text-aic-ink hover:text-aic-blue'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[3px] transition-opacity duration-150 ${
                    isActive ? 'bg-aic-blue opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
