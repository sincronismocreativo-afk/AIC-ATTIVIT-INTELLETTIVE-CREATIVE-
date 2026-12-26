import { useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroInizio } from './components/HeroInizio';
import { SearchResultsView, SectionView } from './components/SectionViews';
import {
  SEARCHABLE_CONTENT,
  type SearchableEntry,
  type SectionId,
} from './data/siteContent';
import type { EraId } from './data/unifiedTimeline';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('inizio');
  const [selectedPeriodId, setSelectedPeriodId] = useState<EraId>('all');
  const [timelinePhase, setTimelinePhase] = useState<string>('all');
  const [fontiTab, setFontiTab] = useState<'registri' | 'zenodo' | 'libri'>('registri');
  const [enciclopediaQuery, setEnciclopediaQuery] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const trimmedQuery = searchQuery.trim();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    const needle = trimmedQuery.toLowerCase();
    return SEARCHABLE_CONTENT.filter(
      (entry) =>
        entry.title.toLowerCase().includes(needle) ||
        entry.excerpt.toLowerCase().includes(needle) ||
        entry.sectionLabel.toLowerCase().includes(needle)
    );
  }, [trimmedQuery]);

  const handleSelectSection = (
    section: SectionId,
    options?: { fontiTab?: 'registri' | 'zenodo' | 'libri' }
  ) => {
    if (options?.fontiTab) {
      setFontiTab(options.fontiTab);
    } else if (section === 'fonti') {
      setFontiTab('registri');
    }
    if (section === 'enciclopedia') {
      setEnciclopediaQuery('');
    }
    if (section === 'timeline') {
      setTimelinePhase('all');
    }
    setSearchQuery('');
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnciclopedia = (query = '') => {
    setEnciclopediaQuery(query);
    setSearchQuery('');
    setActiveSection('enciclopedia');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPeriod = (periodId: EraId, phaseFilter = 'all') => {
    setSelectedPeriodId(periodId);
    setTimelinePhase(phaseFilter);
    setSearchQuery('');
    setActiveSection('timeline');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSearchResult = (entry: SearchableEntry) => {
    setSearchQuery('');
    if (entry.id.startsWith('chrono-')) {
      setSelectedPeriodId(entry.id.replace('chrono-', '') as EraId);
      setTimelinePhase('all');
    }
    if (entry.id.startsWith('book-')) {
      setFontiTab('libri');
    } else if (entry.id.startsWith('zen-')) {
      setFontiTab('zenodo');
    } else if (entry.section === 'fonti') {
      setFontiTab('registri');
    }
    setActiveSection(entry.section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-aic-body">
      <Header
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {trimmedQuery ? (
          <SearchResultsView
            query={trimmedQuery}
            results={searchResults}
            onSelectResult={handleSelectSearchResult}
            onClear={() => setSearchQuery('')}
          />
        ) : activeSection === 'inizio' ? (
          <HeroInizio
            selectedPeriodId={selectedPeriodId}
            onSelectPeriod={(p) => handleSelectPeriod(p, 'all')}
            onNavigate={handleSelectSection}
            onOpenEnciclopedia={handleOpenEnciclopedia}
          />
        ) : (
          <SectionView
            key={`${activeSection}-${fontiTab}-${enciclopediaQuery}-${timelinePhase}`}
            section={activeSection}
            selectedPeriodId={selectedPeriodId}
            onSelectPeriod={(p, phase) => handleSelectPeriod(p, phase ?? timelinePhase)}
            onBackToStart={() => handleSelectSection('inizio')}
            onNavigate={handleSelectSection}
            initialFontiTab={fontiTab}
            enciclopediaQuery={enciclopediaQuery}
            onOpenEnciclopedia={handleOpenEnciclopedia}
            initialTimelinePhase={timelinePhase}
          />
        )}
      </main>

      <Footer
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      />
    </div>
  );
}
