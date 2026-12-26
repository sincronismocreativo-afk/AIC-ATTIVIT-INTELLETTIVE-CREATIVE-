import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  X,
} from 'lucide-react';
import { INTEGRATED_GUARANTEE_REGISTER } from '../data/aicPageData';
import {
  InstitutionLogoBadge,
  InstitutionLogoRow,
} from './InstitutionLogo';
import {
  INSTITUTION_LOGOS,
  resolveBookCoverByTitle,
  resolvePrimaryInstitutionLogo,
} from '../data/bookCovers';
import {
  AMAZON_KDP_LIST,
  ARCHIVE_PDF_DOCUMENTS,
  CHRONOLOGICAL_PUBLICATIONS,
  DOC_EPISODES_30,
  DOCUMENTED_FACTS,
  FONDAZIONE_AIC_ORIGIN_SECTIONS,
  FONTI_HUB_URLS,
  GROUPED_OFFICIAL_LINKS,
  INSTITUTIONAL_SOURCES,
  KEY_OFFICIAL_LINKS,
  MATH_STATIONS_5,
  PATENT_CODES,
  PORTAL_PDF_DOSSIERS,
  VERIFICATION_LEVELS,
} from '../data/fontiData';
import {
  BOOKS_CATALOG,
  LEGAL_PROTOCOLS,
  ZENODO_DEPOSITS,
} from '../data/portalCatalogs';
import {
  LEGAL_REGISTRIES,
  type SectionId,
} from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';

interface FontiPageProps {
  initialTab?: 'registri' | 'zenodo' | 'libri';
  onOpenEnciclopedia: (query?: string) => void;
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
  onNavigate: (section: SectionId) => void;
}

type FontiTab = 'registri' | 'zenodo' | 'libri' | 'archivio';

export function FontiPage({
  initialTab = 'registri',
  onOpenEnciclopedia,
  onSelectPeriod,
  onNavigate,
}: FontiPageProps) {
  const [activeTab, setActiveTab] = useState<FontiTab>(initialTab);
  const [bookEra, setBookEra] = useState<'all' | 'pre_ai' | 'recent'>('all');
  const [bookQuery, setBookQuery] = useState('');
  const [expandedLinkGroups, setExpandedLinkGroups] = useState<
    Record<string, boolean>
  >({ tv_premi_brevetti: true });
  const [showKdp, setShowKdp] = useState(false);
  const [showDocEpisodes, setShowDocEpisodes] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [zoomCover, setZoomCover] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const filteredChronoBooks = useMemo(() => {
    const q = bookQuery.trim().toLowerCase();
    return CHRONOLOGICAL_PUBLICATIONS.filter((b) => {
      if (bookEra !== 'all' && b.era !== bookEra) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.year.toLowerCase().includes(q) ||
        (b.isbn || '').toLowerCase().includes(q) ||
        (b.sbn || '').toLowerCase().includes(q) ||
        (b.note || '').toLowerCase().includes(q)
      );
    });
  }, [bookEra, bookQuery]);

  const filteredPortalBooks = useMemo(() => {
    const q = bookQuery.trim().toLowerCase();
    if (!q) return BOOKS_CATALOG;
    return BOOKS_CATALOG.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.publisher.toLowerCase().includes(q) ||
        (b.isbn || '').toLowerCase().includes(q) ||
        (b.sbnCode || '').toLowerCase().includes(q) ||
        String(b.year).includes(q)
    );
  }, [bookQuery]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const toggleGroup = (groupId: string) => {
    setExpandedLinkGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const jumpTo = (tab: FontiTab, elementId: string) => {
    setActiveTab(tab);
    window.setTimeout(() => {
      document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  return (
    <div className="mt-8 space-y-12">
      {/* Introduzione e indice rapido */}
      <section aria-label="Introduzione Archivio delle fonti" className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Archivio Storico — 6 Dipartimenti', action: () => jumpTo('registri', 'fonti-registri') },
            { label: 'Catalogo opere e pubblicazioni', action: () => jumpTo('libri', 'fonti-tab-panel') },
            { label: 'Dettagli CERN — Depositi Zenodo', action: () => jumpTo('zenodo', 'fonti-tab-panel') },
            { label: 'Le origini della Fondazione AIC', action: () => jumpTo('archivio', 'origini-fondazione-aic') },
            { label: 'Documentari — 30 episodi', action: () => jumpTo('archivio', 'documentari-30') },
            { label: 'Teoria e Invenzioni', action: () => jumpTo('archivio', 'catena-matematica') },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={btn.action}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13.5px] font-semibold border border-aic-line bg-white text-aic-blue hover:border-aic-blue hover:bg-aic-surface rounded transition-colors cursor-pointer"
            >
              <span>{btn.label}</span>
              <ArrowDown className="w-3.5 h-3.5 shrink-0" />
            </button>
          ))}
        </div>

        <p className="text-[16px] leading-[1.68] text-aic-body max-w-[920px]">
          Da dove viene ogni scheda: portali documentali, libri e depositi. La
          cronologia completa delle pubblicazioni e delle invenzioni fino al 2025 viene
          dal PDF «Proprietà Intellettuale e Diritto d&apos;Autore di Luca Falace» (20
          pagine, aggiornato 30 luglio 2025); le schede 2026 (Volume Terzo, deposito
          S = φ(f)) vengono dalle altre fonti documentali aggiornate al 2026. La
          «Documentazione istituzionale su siti web accreditati e social network
          verificati» (83 pagine) raccoglie testate, cataloghi e profili verificati.
          Humana Hub AIC è un portale simulativo in sviluppo.
        </p>
      </section>

      {/* Collegamenti ufficiali — fonti certe */}
      <section aria-labelledby="fonti-hub-title" className="space-y-6">
        <div className="border-b border-aic-line pb-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Documentazione istituzionale · 83 pagine
          </p>
          <h2
            id="fonti-hub-title"
            className="mt-1 font-sans font-bold text-[26px] text-aic-ink leading-tight"
          >
            Collegamenti ufficiali — fonti certe
          </h2>
          <p className="mt-2 text-[15.5px] leading-[1.62] text-aic-muted max-w-[880px]">
            Tutti i collegamenti importanti su siti ufficiali, fonti note e autorevoli
            raccolti dall&apos;autore sul suo sito: Wikipedia, RAI, Premio Sviluppo
            Sostenibile Ecomondo, Google Patents, Movimento Europeo Italia, OPAC SBN,
            testate e profili verificati.
          </p>
        </div>

        <div className="border border-aic-line rounded-lg bg-aic-surface p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-[68ch]">
            <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
              Hub ufficiale dei collegamenti
            </p>
            <h3 className="mt-1 font-sans font-bold text-[19px] text-aic-ink">
              Documentazione istituzionale su siti web accreditati e social network verificati
            </h3>
            <p className="mt-1.5 text-[14.5px] text-aic-body">
              Televisioni nazionali, premi, brevetti, cataloghi nazionali, librerie e
              profili verificati, raccolti in un&apos;unica pagina dell&apos;archivio
              storico Altervista.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={FONTI_HUB_URLS.altervistaHub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
            >
              Apri hub ufficiale Altervista
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={FONTI_HUB_URLS.altervistaHome}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-white/70 transition-colors"
            >
              Archivio Storico Altervista
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 8 collegamenti chiave */}
        <div>
          <h3 className="font-sans font-bold text-[15px] uppercase tracking-[0.05em] text-aic-ink mb-3">
            I collegamenti chiave, in testa
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {KEY_OFFICIAL_LINKS.map((item) => (
              <a
                key={item.url + item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-aic-line rounded-lg bg-white p-4 hover:border-aic-blue transition-colors group flex flex-col justify-between gap-2"
              >
                <div>
                  <h4 className="font-sans font-bold text-[15.5px] text-aic-blue group-hover:underline leading-snug">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="mt-1 text-[14px] leading-[1.55] text-aic-body">
                      {item.description}
                    </p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-aic-muted">
                  Apri fonte ufficiale
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Collegamenti raggruppati espandibili */}
        <div className="space-y-3">
          <h3 className="font-sans font-bold text-[15px] uppercase tracking-[0.05em] text-aic-ink">
            Tutti i collegamenti ufficiali raggruppati
          </h3>
          <div className="border border-aic-line rounded-lg divide-y divide-aic-line bg-white overflow-hidden">
            {GROUPED_OFFICIAL_LINKS.map((group) => {
              const isOpen = !!expandedLinkGroups[group.id];
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="font-sans font-bold text-[16px] text-aic-ink">
                        {group.label}
                      </span>
                      <span className="block text-[13px] text-aic-muted mt-0.5 tabular-nums">
                        {group.totalNote}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <ul className="px-5 pb-4 pt-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 border-t border-aic-line/60 bg-aic-surface/40">
                      {group.links.map((link) => (
                        <li key={link.url + link.title}>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-baseline gap-1.5 text-[14px] text-aic-blue hover:underline leading-snug py-1"
                          >
                            <span>{link.title}</span>
                            <ExternalLink className="w-3 h-3 shrink-0 translate-y-[1px]" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tabbed Core Sections */}
      <section id="fonti-tab-panel" className="scroll-mt-24 pt-4">
        <div
          className="flex flex-wrap items-center gap-1.5 pb-5 border-b border-aic-line"
          role="tablist"
          aria-label="Sezioni dell'Archivio delle fonti"
        >
          {(
            [
              { id: 'registri', label: `Registri, Brevetti e Fatti (${LEGAL_PROTOCOLS.length})` },
              { id: 'libri', label: `Pubblicazioni 2005–2027 (50)` },
              { id: 'zenodo', label: `CERN Zenodo DOI (${ZENODO_DEPOSITS.length})` },
              { id: 'archivio', label: 'Portali, 30 Episodi e Verifica' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTab === t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-3.5 py-2 text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                activeTab === t.id
                  ? 'bg-aic-blue text-white border-aic-blue'
                  : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: Registri, Fonti istituzionali, Brevetti e Fatti */}
        {activeTab === 'registri' && (
          <div id="fonti-registri" className="mt-8 space-y-12 max-w-[960px]">
            <div>
              <h2 className="font-sans font-bold text-[22px] text-aic-blue">
                Fonti istituzionali importanti
              </h2>
              <p className="mt-1 text-[15px] text-aic-muted">
                I registri e le sedi che documentano le opere e i depositi: MiBAC,
                MAXXI, Capodimonte, DDS Discoteca di Stato, Deposito Legale del
                Ministero, PAN Palazzo delle Arti.
              </p>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {INSTITUTIONAL_SOURCES.map((src) => (
                  <article
                    key={src.id}
                    className="border border-aic-line rounded-lg p-5 bg-white"
                  >
                    <InstitutionLogoRow
                      text={`${src.title} ${src.description}`}
                      size="sm"
                      className="mb-3"
                    />
                    <h3 className="font-sans font-bold text-[16.5px] text-aic-blue">
                      {src.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-aic-body">
                      {src.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-sans font-bold text-[22px] text-aic-blue">
                Brevetti e depositi — tutti i codici
              </h2>
              <ul className="mt-4 divide-y divide-aic-line border-t border-b border-aic-line">
                {PATENT_CODES.map((pat) => (
                  <li
                    key={pat.code}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                  >
                    <div className="sm:col-span-4">
                      <span className="font-sans font-bold text-[16px] text-aic-ink block">
                        {pat.title}
                      </span>
                      <span className="text-[13.5px] font-semibold text-aic-blue tabular-nums block">
                        {pat.code}
                      </span>
                      <InstitutionLogoRow
                        text={`${pat.title} ${pat.details}`}
                        size="xs"
                        className="mt-1.5"
                      />
                    </div>
                    <div className="sm:col-span-8 text-[14.5px] leading-[1.6] text-aic-body">
                      <p>{pat.details}</p>
                      {pat.url && (
                        <a
                          href={pat.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[13.5px] font-semibold text-aic-blue hover:underline"
                        >
                          Verifica registro pubblico
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans font-bold text-[22px] text-aic-blue">
                Fatti documentati, con la loro provenienza
              </h2>
              <ul className="mt-4 divide-y divide-aic-line border-t border-b border-aic-line">
                {DOCUMENTED_FACTS.map((fact) => (
                  <li
                    key={fact.topic}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-5 items-baseline"
                  >
                    <div className="sm:col-span-4 font-sans font-bold text-[15px] text-aic-ink">
                      {fact.topic}
                    </div>
                    <div className="sm:col-span-8 text-[14.5px] leading-[1.6] text-aic-body">
                      <p>{fact.detail}</p>
                      {fact.url && (
                        <a
                          href={fact.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[13.5px] font-semibold text-aic-blue hover:underline"
                        >
                          {fact.urlLabel || 'Apri fonte'}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans font-bold text-[20px] text-aic-ink mb-3">
                Registri legali e enti di tutela
              </h2>
              <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
                {LEGAL_REGISTRIES.map((reg) => {
                  const logo = resolvePrimaryInstitutionLogo(reg.entity);
                  return (
                    <li
                      key={reg.id}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-center"
                    >
                      <div className="sm:col-span-4 flex items-center gap-3 font-sans font-bold text-[15.5px] text-aic-blue min-w-0">
                        {logo && <InstitutionLogoBadge logo={logo} size="sm" />}
                        <span>{reg.entity}</span>
                      </div>
                      <div className="sm:col-span-8 text-[15px] leading-[1.6] text-aic-body">
                        {reg.description}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h2 className="font-sans font-bold text-[20px] text-aic-ink mb-3">
                Certificazioni e protocolli documentati
              </h2>
              <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
                {LEGAL_PROTOCOLS.map((prot) => (
                  <li key={prot.id} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-sans font-bold text-[17px] text-aic-blue">
                        {prot.title}
                      </h3>
                      <span className="text-[13.5px] text-aic-muted tabular-nums">
                        {prot.date}
                      </span>
                    </div>
                    <p className="mt-1 text-[13.5px] font-semibold text-aic-ink">
                      {prot.protocol}
                      {prot.office ? ` · ${prot.office}` : ''}
                    </p>
                    <p className="mt-1 text-[15px] leading-[1.6] text-aic-body">
                      {prot.object}
                    </p>
                    <InstitutionLogoRow
                      text={`${prot.title} ${prot.protocol} ${prot.office ?? ''} ${prot.object}`}
                      size="xs"
                      className="mt-2"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 2: Tutte le pubblicazioni 2005–2027 & Amazon KDP */}
        {activeTab === 'libri' && (
          <div className="mt-8 space-y-10 max-w-[960px]">
            <div className="border border-aic-line rounded-lg bg-aic-surface p-5 sm:p-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                50 libri pubblicati dal 2005 a oggi · 46 libri pubblicati prima dell&apos;IA
              </p>
              <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
                Tutte le pubblicazioni: date certe, ISBN e OPAC SBN
              </h2>
              <p className="mt-2 text-[15px] leading-[1.62] text-aic-body">
                Autore, ricercatore e scrittore dal 2005: 46 libri pubblicati prima
                dell&apos;intelligenza artificiale, catalogati in OPAC SBN e depositati
                MiC.
              </p>
              <InstitutionLogoRow text="OPAC SBN MiC" size="md" className="mt-3" />
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={FONTI_HUB_URLS.opacSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  OPAC SBN — ricerca autore Falace Luca
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.amazon.com/Luca-Falace/e/B008KI1BZC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  Pagina autore Amazon
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://photos.app.goo.gl/8HtJPprBbRsEu9YR9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  Album copertine libri (1)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://photos.app.goo.gl/FQqKiMVqoAJPA4Kt7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  Album copertine libri (2)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: 'Tutte (2005–2027)' },
                    { id: 'pre_ai', label: '2005–2023 · Pre-IA (46 libri)' },
                    { id: 'recent', label: '2024–2027 · Recenti' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBookEra(item.id)}
                    className={`px-3 py-1.5 text-[13px] font-semibold border transition-colors cursor-pointer ${
                      bookEra === item.id
                        ? 'bg-aic-blue text-white border-aic-blue'
                        : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={bookQuery}
                onChange={(e) => setBookQuery(e.target.value)}
                placeholder="Cerca titolo, ISBN, SBN, anno..."
                aria-label="Filtra pubblicazioni"
                className="w-full sm:w-[260px] bg-transparent border-0 border-b border-gray-500 py-1.5 text-[14.5px] text-aic-ink placeholder:text-gray-500 focus:outline-none focus:border-aic-blue"
              />
            </div>

            <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
              {filteredChronoBooks.map((item, idx) => {
                const coverSrc = resolveBookCoverByTitle(item.title, item.year);
                return (
                  <li
                    key={`${item.year}-${item.title}-${idx}`}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-start"
                  >
                    <div className="sm:col-span-3 flex items-start gap-3">
                      {coverSrc && (
                        <button
                          type="button"
                          onClick={() =>
                            setZoomCover({ src: coverSrc, title: item.title })
                          }
                          className="shrink-0 w-[56px] sm:w-[62px] aspect-[2/3] rounded border border-aic-line bg-white overflow-hidden hover:border-aic-blue transition-colors cursor-zoom-in"
                          aria-label={`Ingrandisci copertina: ${item.title}`}
                        >
                          <img
                            src={coverSrc}
                            alt={`Copertina: ${item.title}`}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </button>
                      )}
                      <div>
                        <span className="font-sans font-bold text-[15px] text-aic-blue tabular-nums block">
                          {item.year}
                        </span>
                        <span className="text-[12.5px] text-aic-muted tabular-nums">
                          {item.dateLabel}
                        </span>
                      </div>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-sans font-bold text-[16.5px] text-aic-ink leading-snug">
                        {item.title}
                      </h3>
                      {(item.isbn || item.sbn) && (
                        <p className="mt-0.5 text-[13px] font-semibold text-aic-blue tabular-nums">
                          {item.isbn ? `ISBN: ${item.isbn}` : ''}
                          {item.isbn && item.sbn ? ' · ' : ''}
                          {item.sbn ? `OPAC SBN: ${item.sbn}` : ''}
                        </p>
                      )}
                      {item.note && (
                        <p className="mt-1 text-[14px] text-aic-body leading-[1.55]">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Amazon KDP toggle */}
            <div className="border border-aic-line rounded-lg bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setShowKdp((v) => !v)}
                aria-expanded={showKdp}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
              >
                <div>
                  <h3 className="font-sans font-bold text-[17px] text-aic-blue">
                    Libri pubblicati con Amazon KDP — ASIN e date di invio ({AMAZON_KDP_LIST.length})
                  </h3>
                  <p className="text-[13.5px] text-aic-muted mt-0.5">
                    Ordine cronologico inverso come nel documento dell&apos;autore.
                  </p>
                </div>
                {showKdp ? (
                  <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
                )}
              </button>
              {showKdp && (
                <div className="overflow-x-auto border-t border-aic-line">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-aic-surface border-b border-aic-line text-[12px] font-bold uppercase tracking-[0.04em] text-aic-ink">
                        <th className="py-2.5 px-4">Titolo</th>
                        <th className="py-2.5 px-4">Formato</th>
                        <th className="py-2.5 px-4">ASIN</th>
                        <th className="py-2.5 px-4">Data invio</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-aic-line text-[13.5px]">
                      {AMAZON_KDP_LIST.map((row) => {
                        const coverSrc = resolveBookCoverByTitle(row.title);
                        return (
                          <tr key={row.asin + row.title} className="hover:bg-aic-surface/60">
                            <td className="py-2.5 px-4 font-semibold text-aic-ink">
                              <div className="flex items-center gap-3">
                                {coverSrc && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setZoomCover({ src: coverSrc, title: row.title })
                                    }
                                    className="shrink-0 w-[34px] aspect-[2/3] rounded border border-aic-line bg-white overflow-hidden hover:border-aic-blue transition-colors cursor-zoom-in"
                                    aria-label={`Ingrandisci copertina: ${row.title}`}
                                  >
                                    <img
                                      src={coverSrc}
                                      alt={`Copertina: ${row.title}`}
                                      loading="lazy"
                                      className="w-full h-full object-contain"
                                    />
                                  </button>
                                )}
                                <span>{row.title}</span>
                              </div>
                            </td>
                            <td className="py-2.5 px-4 text-aic-muted whitespace-nowrap">
                              {row.format}
                            </td>
                            <td className="py-2.5 px-4 text-aic-blue font-semibold tabular-nums whitespace-nowrap">
                              {row.asin}
                            </td>
                            <td className="py-2.5 px-4 text-aic-muted tabular-nums whitespace-nowrap">
                              {row.submittedDate}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Catalogo completo dei Portali (51 voci) */}
            <div>
              <h3 className="font-sans font-bold text-[19px] text-aic-ink mb-3 tabular-nums">
                Catalogo esteso dai portali ({filteredPortalBooks.length} di {BOOKS_CATALOG.length})
              </h3>
              <ul className="divide-y divide-aic-line border-t border-b border-aic-line">
                {filteredPortalBooks.map((book) => {
                  const coverSrc = resolveBookCoverByTitle(book.title, book.year);
                  return (
                    <li
                      key={book.id}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-start"
                    >
                      <div className="sm:col-span-2 flex items-start gap-3">
                        {coverSrc && (
                          <button
                            type="button"
                            onClick={() =>
                              setZoomCover({ src: coverSrc, title: book.title })
                            }
                            className="shrink-0 w-[56px] sm:w-[62px] aspect-[2/3] rounded border border-aic-line bg-white overflow-hidden hover:border-aic-blue transition-colors cursor-zoom-in"
                            aria-label={`Ingrandisci copertina: ${book.title}`}
                          >
                            <img
                              src={coverSrc}
                              alt={`Copertina: ${book.title}`}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          </button>
                        )}
                        <span className="font-sans font-bold text-[14.5px] text-aic-blue tabular-nums">
                          {book.year}
                        </span>
                      </div>
                      <div className="sm:col-span-10">
                        <h4 className="font-sans font-bold text-[16.5px] text-aic-ink">
                          {book.title}
                        </h4>
                        <p className="mt-0.5 text-[13px] text-aic-muted tabular-nums">
                          {book.publisher}
                          {book.isbn ? ` · ISBN ${book.isbn}` : ''}
                          {book.sbnCode ? ` · SBN ${book.sbnCode}` : ''}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-4">
                          {book.sbnPermalink && (
                            <a
                              href={book.sbnPermalink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[13px] font-semibold text-aic-blue hover:underline"
                            >
                              Scheda OPAC SBN
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {book.link && (
                            <a
                              href={book.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[13px] font-semibold text-aic-blue hover:underline"
                            >
                              Scheda pubblicazione
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 3: I quattro depositi Zenodo/CERN */}
        {activeTab === 'zenodo' && (
          <div className="mt-8 space-y-6 max-w-[940px]">
            <div className="border border-aic-line rounded-lg bg-aic-surface p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <InstitutionLogoBadge
                logo={INSTITUTION_LOGOS.zenodoCern}
                size="lg"
                className="shrink-0"
              />
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  Archivio Digitale Scientifico dell&apos;Unione Europea · Open Access
                </p>
                <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
                  I quattro depositi Zenodo/CERN
                </h2>
                <p className="mt-1.5 text-[15px] leading-[1.62] text-aic-body">
                  La produzione teorica, brevettuale ed inventiva del Dott. Luca Falace è
                  depositata e catalogata con indici perenni DOI sui server del CERN di
                  Ginevra tramite il repository Zenodo.
                </p>
              </div>
            </div>

            <ul role="list" className="space-y-5">
              {ZENODO_DEPOSITS.map((dep) => {
                const isCopied = copiedId === dep.id;
                return (
                  <li
                    key={dep.id}
                    className="border border-aic-line rounded-lg bg-white p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <InstitutionLogoBadge logo={INSTITUTION_LOGOS.zenodoCern} size="sm" />
                      <p className="text-[13px] font-semibold text-aic-muted tabular-nums">
                        {dep.published} · {dep.type} · DOI{' '}
                        <span className="text-aic-blue">{dep.doi}</span>
                      </p>
                    </div>
                    <h3 className="mt-2 font-sans font-bold text-[20px] text-aic-blue leading-snug">
                      {dep.title}
                    </h3>
                    <p className="mt-2.5 text-[15.5px] leading-[1.65] text-aic-body">
                      {dep.abstract}
                    </p>
                    <div className="mt-4 pt-4 border-t border-aic-line space-y-2">
                      <p className="text-[13.5px] text-aic-muted leading-[1.55]">
                        <strong className="text-aic-ink">Citazione (APA):</strong>{' '}
                        {dep.citation}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => handleCopy(dep.id, dep.citation)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-semibold border border-aic-line text-aic-ink hover:border-aic-blue hover:text-aic-blue rounded transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#007A33]" />
                              Citazione copiata
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copia citazione APA
                            </>
                          )}
                        </button>
                        <a
                          href={dep.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
                        >
                          Vedi record su Zenodo.org
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* TAB 4: Origini Fondazione AIC, 30 Episodi, Catena Matematica, Portali e Livelli A/B/C */}
        {activeTab === 'archivio' && (
          <div className="mt-8 space-y-12 max-w-[960px]">
            {/* Le origini della Fondazione AIC */}
            <div id="origini-fondazione-aic" className="scroll-mt-24 space-y-4">
              <div className="border-b border-aic-line pb-3">
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  Archivio Accademico e Registro Editoriale (Anno 2024)
                </p>
                <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
                  Le origini della Fondazione AIC
                </h2>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-aic-body">
                  La Fondazione AIC (costituita nel 2024, inaugurata il 24 ottobre 2024 a
                  Villa Scipione, Napoli) è di proprietà intellettuale del Dott. Luca
                  Falace, presidente onorario, ideatore e fondatore. Rimane sempre
                  distinta dal futuro Progetto Fondazione Falace delle Attività
                  Intellettive Creative AIC.
                </p>
              </div>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 border border-aic-line rounded-lg bg-white p-5 text-[14.5px]">
                {FONDAZIONE_AIC_ORIGIN_SECTIONS.map((sec, idx) => (
                  <li key={sec} className="flex items-baseline gap-2.5 py-1">
                    <span className="font-bold text-aic-blue tabular-nums w-6 shrink-0">
                      {idx + 1}.
                    </span>
                    <span className="text-aic-body">{sec}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 30 Episodi Documentari */}
            <div id="documentari-30" className="scroll-mt-24 border border-aic-line rounded-lg bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setShowDocEpisodes((v) => !v)}
                aria-expanded={showDocEpisodes}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                    Dietro le Quinte della Meccanica Quantistica
                  </p>
                  <h2 className="font-sans font-bold text-[20px] text-aic-ink mt-0.5">
                    Copioni & Sceneggiature Disponibili (30 Episodi)
                  </h2>
                </div>
                {showDocEpisodes ? (
                  <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
                )}
              </button>
              {showDocEpisodes && (
                <ol className="divide-y divide-aic-line border-t border-aic-line">
                  {DOC_EPISODES_30.map((ep) => (
                    <li
                      key={ep.num}
                      className="px-5 py-3 flex items-baseline gap-3.5 hover:bg-aic-surface/50"
                    >
                      <span className="font-bold text-[13.5px] text-aic-blue tabular-nums w-6 shrink-0">
                        {ep.num}
                      </span>
                      <div>
                        <p className="font-sans font-bold text-[15px] text-aic-ink">
                          {ep.title}
                        </p>
                        <p className="text-[13.5px] text-aic-muted">{ep.subtitle}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {/* La Catena della Prova Matematica: Cinque Stazioni */}
            <div id="catena-matematica" className="scroll-mt-24 space-y-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  Formalizzazione Matematica · Trilogia AIC-EC Vol. III
                </p>
                <h2 className="mt-1 font-sans font-bold text-[24px] text-aic-ink">
                  La Catena della Prova Matematica: Cinque Stazioni
                </h2>
              </div>
              <ol className="space-y-3">
                {MATH_STATIONS_5.map((st) => (
                  <li
                    key={st.num}
                    className="border border-aic-line rounded-lg bg-white p-5"
                  >
                    <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                      Stazione {st.num}
                    </p>
                    <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink">
                      {st.title}
                    </h3>
                    <p className="mt-2 px-3 py-2 bg-aic-surface border border-aic-line rounded font-mono text-[13.5px] text-aic-blue overflow-x-auto">
                      {st.formula}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-aic-body">
                      {st.explanation}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Indice Generale dei 5 Portali della nuova Fondazione Falace + PDF verificati */}
            <div className="border border-aic-line rounded-lg bg-aic-surface p-6 space-y-5">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  Progetto della nuova seconda Fondazione Falace (distinto da Fondazione AIC 2024)
                </p>
                <h2 className="mt-1 font-sans font-bold text-[22px] text-aic-ink">
                  Indice Generale dei 5 Portali &amp; Dossier PDF
                </h2>
                <p className="mt-1.5 text-[15px] text-aic-body leading-[1.6]">
                  Accesso unificato ai portali ufficiali del progetto della nuova
                  Fondazione Falace delle Attività Intellettive Creative (AIC). Ordine
                  di importanza dello studioso: Premio Ecomondo primo, Zenodo-CERN e
                  Brevetti sullo stesso piano, musica ultima.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={FONTI_HUB_URLS.hubBase44}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
                >
                  Hub Generale (5 portali)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={FONTI_HUB_URLS.portal1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-white/70 transition-colors"
                >
                  1. Rappresentanza
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={FONTI_HUB_URLS.portal2}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-white/70 transition-colors"
                >
                  2. Archivio Storico
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={FONTI_HUB_URLS.enciclopedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-white/70 transition-colors"
                >
                  3. Enciclopedia (online)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={FONTI_HUB_URLS.humanaHub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-white/70 transition-colors"
                >
                  4. Humana Hub
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={FONTI_HUB_URLS.flussoContinuo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-white/70 transition-colors"
                >
                  5. Flusso Continuo
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onOpenEnciclopedia('');
                    onNavigate('enciclopedia');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-ink text-aic-ink bg-white rounded hover:bg-aic-surface transition-colors cursor-pointer"
                >
                  Enciclopedia AIC interna
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="pt-4 border-t border-aic-line">
                <h3 className="font-sans font-bold text-[15px] text-aic-ink mb-2.5">
                  Dossier PDF originali dal Portale di Rappresentanza ({PORTAL_PDF_DOSSIERS.length})
                </h3>
                <ul className="divide-y divide-aic-line border border-aic-line rounded bg-white">
                  {PORTAL_PDF_DOSSIERS.map((pdf) => (
                    <li
                      key={pdf.url}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="font-sans font-bold text-[14.5px] text-aic-ink">
                          {pdf.title}
                        </p>
                        <p className="text-[13px] text-aic-muted">{pdf.description}</p>
                      </div>
                      <a
                        href={pdf.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-bold text-aic-blue hover:underline shrink-0"
                      >
                        Apri PDF
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-aic-line">
                <h3 className="font-sans font-bold text-[15px] text-aic-ink mb-1">
                  Documenti PDF &amp; E-Book verificati dall&apos;Archivio Storico ({ARCHIVE_PDF_DOCUMENTS.length})
                </h3>
                <p className="text-[13px] text-aic-muted mb-2.5">
                  Include atti, statuto e perizie della Fondazione AIC (costituita nel 2024),
                  schede brevettuali e pubblicazioni esterne verificate (HTTP 200).
                </p>
                <ul className="divide-y divide-aic-line border border-aic-line rounded bg-white">
                  {ARCHIVE_PDF_DOCUMENTS.map((pdf) => (
                    <li
                      key={pdf.url}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="font-sans font-bold text-[14.5px] text-aic-ink">
                          {pdf.title}
                        </p>
                        <p className="text-[13px] text-aic-muted">{pdf.description}</p>
                      </div>
                      <a
                        href={pdf.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-bold text-aic-blue hover:underline shrink-0"
                      >
                        Apri documento
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Livelli di verifica */}
            <div>
              <h2 className="font-sans font-bold text-[20px] text-aic-blue mb-3">
                Livelli di verifica
              </h2>
              <ul className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
                {VERIFICATION_LEVELS.map((lvl) => (
                  <li key={lvl.code} className="px-5 py-3.5 flex items-baseline gap-4">
                    <span className="font-sans font-bold text-[15px] text-aic-blue w-6 shrink-0">
                      {lvl.code}
                    </span>
                    <span className="text-[14.5px] text-aic-body leading-[1.55]">
                      {lvl.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Registro Integrato Garanzie */}
      <section aria-labelledby="garanzie-fonti-title" className="pt-8 border-t border-aic-line max-w-[920px]">
        <h2
          id="garanzie-fonti-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Registro Integrato Garanzie
        </h2>
        <p className="mt-1 text-[14.5px] text-aic-muted">
          Proprietà intellettuale e tutela delle AIC, diritto d&apos;autore e brevetti di
          Luca Falace
        </p>
        <ul className="mt-4 divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
          {INTEGRATED_GUARANTEE_REGISTER.map((row) => {
            const logo = resolvePrimaryInstitutionLogo(row.entity);
            return (
              <li
                key={row.num}
                className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2"
              >
                <span className="inline-flex items-center gap-3 text-[15px] font-semibold text-aic-ink min-w-0">
                  {logo && <InstitutionLogoBadge logo={logo} size="sm" />}
                  <span>
                    <span className="text-aic-blue tabular-nums mr-2">{row.num}.</span>
                    {row.entity}
                  </span>
                </span>
                <span className="text-[14.5px] font-bold text-aic-blue tabular-nums">
                  {row.value}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Indice cronologico */}
      <section aria-labelledby="indice-cronologico-fonti" className="max-w-[920px]">
        <div className="border border-aic-line rounded-lg bg-white p-5 sm:p-6">
          <h2
            id="indice-cronologico-fonti"
            className="font-sans font-bold text-[18px] text-aic-blue mb-3"
          >
            Indice cronologico
          </h2>
          <ul className="divide-y divide-aic-line">
            {CHRONO_ERA_BUCKETS.map((era) => (
              <li key={era.id}>
                <button
                  type="button"
                  onClick={() => onSelectPeriod(era.id)}
                  className="w-full py-2.5 flex items-center justify-between gap-4 text-left hover:text-aic-blue transition-colors cursor-pointer"
                >
                  <span className="text-[15px] font-medium text-aic-ink">
                    {era.label}
                  </span>
                  <span className="text-[14px] text-aic-muted tabular-nums">
                    {era.countLabel}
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
