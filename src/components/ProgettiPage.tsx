import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, ExternalLink, X } from 'lucide-react';
import {
  InstitutionLogoBadge,
  InstitutionLogoBanner,
} from './InstitutionLogo';
import {
  BOOK_COVERS,
  BRAND_LOGOS,
  FAMILY_PORTRAITS,
  FDL_MINISTERIAL_CERTIFICATION,
  INSTITUTION_LOGOS,
  resolvePrimaryInstitutionLogo,
} from '../data/bookCovers';
import {
  CONNECTED_PORTALS,
  INTEGRATED_GUARANTEE_REGISTER,
  SIX_PILLARS,
} from '../data/aicPageData';
import {
  HUMANA_HUB_COURSES,
  HUMANA_HUB_DIVISIONS,
  HUMANA_HUB_PRINCIPLES,
} from '../data/humanaHubData';
import {
  INVENTIONS_CATALOG,
  LUCIO_PATENTS_CATALOG,
  PATENT_MILESTONES,
} from '../data/portalCatalogs';
import type { SectionId } from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';
import {
  VOLUME1_ACADEMIC_DETAILS,
  VOLUME1_BUSINESS_EVENTS_7,
  VOLUME1_FDL_INVENTIONS_41,
  VOLUME1_PATENT_LICENSING_3,
} from '../data/volume1ArchiveData';

interface ProgettiPageProps {
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
  onNavigate: (section: SectionId) => void;
  onOpenEnciclopedia: (query?: string) => void;
}

const PORTAL1_URL = 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/';
const PORTAL2_URL = 'https://fondazione-falace-1090621905770.europe-west2.run.app/';
const FASCICOLO_URL = 'https://fascicolo-progetto-fondazione-falace.netlify.app/';
const ENCICLOPEDIA_URL = 'https://enciclopedia-fondazione-falace.vercel.app/';

export function ProgettiPage({
  onSelectPeriod,
  onNavigate,
  onOpenEnciclopedia,
}: ProgettiPageProps) {
  const [showPatentsArchive, setShowPatentsArchive] = useState(false);
  const [showVol1Details, setShowVol1Details] = useState(false);
  const [showHumanaCatalog, setShowHumanaCatalog] = useState(false);
  const [zoomDoc, setZoomDoc] = useState<{
    src: string;
    title: string;
    caption?: string;
  } | null>(null);
  const [humanaCourseCat, setHumanaCourseCat] = useState<string>('Tutte');
  const [officeFilter, setOfficeFilter] = useState<'all' | 'IT' | 'WO'>('all');

  const humanaCategories = useMemo(
    () => ['Tutte', ...Array.from(new Set(HUMANA_HUB_COURSES.map((c) => c.cat)))],
    []
  );

  const filteredHumanaCourses = useMemo(() => {
    if (humanaCourseCat === 'Tutte') return HUMANA_HUB_COURSES;
    return HUMANA_HUB_COURSES.filter((c) => c.cat === humanaCourseCat);
  }, [humanaCourseCat]);

  const lucioFiltered = useMemo(() => {
    if (officeFilter === 'all') return LUCIO_PATENTS_CATALOG;
    return LUCIO_PATENTS_CATALOG.filter((p) => p.office === officeFilter);
  }, [officeFilter]);

  return (
    <div className="mt-8 space-y-12">
      {/* Introduzione */}
      <p className="text-[16.5px] leading-[1.68] text-aic-body max-w-[900px]">
        I progetti del Dott. Luca Falace, in ordine di importanza: primo il Progetto
        Fondazione Falace, con i suoi portali, poi Humana Hub e l&apos;Enciclopedia
        delle AIC.
      </p>

      {/* Primo progetto — Progetto Fondazione Falace */}
      <section aria-labelledby="progetto-ff-title" className="border border-aic-line rounded-lg bg-white p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
          <div className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              Primo progetto · Progetto futuro, nuova seconda Fondazione
            </p>
            <h2
              id="progetto-ff-title"
              className="mt-1.5 font-sans font-bold text-[26px] sm:text-[32px] leading-tight text-aic-ink"
            >
              Progetto Fondazione Falace delle Attività Intellettive Creative AIC
            </h2>
            <p className="mt-2.5 text-[15.5px] font-semibold text-aic-blue">
              Due realtà distinte, mai da confondere: la Fondazione AIC, costituita nel
              2024, e il Progetto Fondazione Falace delle Attività Intellettive Creative
              AIC, la nuova seconda Fondazione con il nome di famiglia, progetto futuro.
            </p>
          </div>
          <div className="w-full sm:w-[230px] md:w-[250px] aspect-[16/9] shrink-0 rounded-lg border border-aic-line bg-[#b08d72] overflow-hidden shadow-xs">
            <img
              src={BRAND_LOGOS.fondazioneFalace.src}
              alt={BRAND_LOGOS.fondazioneFalace.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <p className="text-[15.5px] leading-[1.68] text-aic-body max-w-[82ch]">
          La Fondazione Falace: protezione, validazione e promozione delle Attività
          Intellettive Creative AIC nel mondo, con l&apos;archivio storico familiare, le
          opere, la ricerca e i diritti intellettuali del Dott. Luca Falace. La nuova
          Fondazione Falace, con il nome di famiglia, è un nuovo progetto sulla base
          identica della precedente Fondazione AIC: atto e statuto scritti dal Dott. Luca
          Falace, sua proprietà intellettuale registrata dal 2005 al 2026. In essa si
          valorizza inoltre il lavoro di scienza e invenzioni di Lucio Falace e la
          rivalutazione del patrimonio artistico culturale di Paolo Falace, con lo stesso
          obiettivo della precedente Fondazione: promuovere il Metodo AIC del
          Sincronismo Creativo.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={PORTAL1_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
          >
            Approfondimenti — Progetto Fondazione Falace
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={FASCICOLO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-surface transition-colors"
          >
            Apri il Fascicolo
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Schede dei portali principali */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-aic-line">
          <article className="border border-aic-line rounded-lg p-5 bg-aic-surface flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                Portale N°1 · Con N°2 incluso
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink leading-snug">
                Rappresentanza e Archivio Storico
              </h3>
              <p className="mt-2 text-[14px] leading-[1.58] text-aic-body">
                Il Portale N°1 di Rappresentanza include al suo interno il Portale N°2,
                Archivio Storico della Fondazione: il portale definitivo del Progetto
                Fondazione Falace.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={PORTAL1_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline"
              >
                Apri Portale N°1
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={PORTAL2_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline"
              >
                Apri Portale N°2
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          <article className="border border-aic-line rounded-lg p-5 bg-aic-surface flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                Portale N°3 · Simulativo
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink leading-snug">
                Humana Hub AIC
              </h3>
              <p className="mt-2 text-[14px] leading-[1.58] text-aic-body">
                Il sito simulativo del progetto sociale internazionale Humana Hub AIC:
                Digitalizzazione dei Servizi Culturali, simulazione dimostrativa in
                sviluppo.
              </p>
            </div>
            <a
              href="#humana-hub-section"
              className="inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline"
            >
              Scheda Humana Hub AIC
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </article>

          <article className="border border-aic-line rounded-lg p-5 bg-aic-surface flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                Documenti e Hub
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink leading-snug">
                Fascicolo e Indice Generale
              </h3>
              <p className="mt-2 text-[14px] leading-[1.58] text-aic-body">
                Il Fascicolo del Progetto Fondazione Falace e il Portale Hub ufficiale,
                Indice Generale di Accesso ai Portali.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={FASCICOLO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline"
              >
                Fascicolo
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={PORTAL1_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline"
              >
                Portale Hub
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* FF · Patrimonio delle Attività Intellettive Creative */}
      <section aria-labelledby="ff-patrimonio-title" className="max-w-[940px] space-y-5">
        <div className="border-b border-aic-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              Progetto futuro · Nuova seconda Fondazione · Nome di famiglia
            </p>
            <h2
              id="ff-patrimonio-title"
              className="mt-1 font-sans font-bold text-[24px] text-aic-blue"
            >
              FF · Fondazione Falace — Patrimonio delle Attività Intellettive Creative
            </h2>
          </div>
          <div className="w-[152px] h-[86px] shrink-0 rounded border border-aic-line bg-[#b08d72] overflow-hidden">
            <img
              src={BRAND_LOGOS.fondazioneFalace.src}
              alt={BRAND_LOGOS.fondazioneFalace.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <p className="text-[15.5px] leading-[1.68] text-aic-body">
          Indice Generale di Accesso ai Portali del Progetto. La chiave d&apos;accesso
          unificata al patrimonio scientifico, filosofico e artistico delle Attività
          Intellettive Creative AIC: l&apos;archivio digitale di trent&apos;anni di
          ricerca indipendente sul Sincronismo Creativo e sul Campo Unificato AIC-EC-HZ.
          All&apos;interno: <strong>50 pubblicazioni indicizzate</strong>,{' '}
          <strong>3 brevetti industriali</strong>,{' '}
          <strong>41 invenzioni registrate</strong> e l&apos;archivio delle
          sperimentazioni e delle partecipazioni televisive storiche.
        </p>

        {/* I 5 Portali Collegati */}
        <div className="pt-2">
          <h3 className="font-sans font-bold text-[19px] text-aic-ink mb-3">
            I 5 Portali Collegati
          </h3>
          <ol className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
            {CONNECTED_PORTALS.map((portal) => (
              <li
                key={portal.num}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <span className="font-sans font-bold text-[15.5px] text-aic-ink">
                    <span className="text-aic-blue tabular-nums mr-2">{portal.num}.</span>
                    {portal.title}
                  </span>
                  <p className="mt-0.5 text-[14px] text-aic-muted pl-5">
                    {portal.description}
                  </p>
                </div>
                {portal.url && (
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline shrink-0 pl-5 sm:pl-0"
                  >
                    Apri
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* I 6 Pilastri Istituzionali */}
        <div className="pt-4">
          <h3 className="font-sans font-bold text-[19px] text-aic-ink mb-3">
            Tutela del Patrimonio delle Attività Intellettive Creative di Luca Falace
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SIX_PILLARS.map((pillar) => {
              const logo = resolvePrimaryInstitutionLogo(pillar.entity);
              return (
                <article
                  key={pillar.num}
                  className="border border-aic-line rounded-lg bg-white p-4 flex flex-col"
                >
                  {logo && (
                    <InstitutionLogoBanner
                      logo={logo}
                      heightClass="h-[72px]"
                      className="mb-3"
                    />
                  )}
                  <p className="text-[12px] font-bold text-aic-blue tabular-nums">
                    {pillar.num} · {pillar.entity}
                  </p>
                  <p className="mt-1 text-[14.5px] text-aic-body">{pillar.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* I Due Maestri di Famiglia & Missione */}
      <section aria-labelledby="due-maestri-progetti" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="border border-aic-line rounded-lg bg-white p-6 space-y-3">
          <h2
            id="due-maestri-progetti"
            className="font-sans font-bold text-[21px] text-aic-blue"
          >
            I Due Maestri di Famiglia — Arte & Scienza
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <figure className="border border-aic-line rounded overflow-hidden bg-aic-surface/40">
              <img
                src={FAMILY_PORTRAITS.lucio.src}
                alt={FAMILY_PORTRAITS.lucio.alt}
                loading="lazy"
                className="w-full h-[140px] object-cover object-top"
              />
              <figcaption className="px-2.5 py-1.5 text-[12px] font-bold text-aic-ink border-t border-aic-line">
                Lucio Falace · la Scienza
              </figcaption>
            </figure>
            <figure className="border border-aic-line rounded overflow-hidden bg-aic-surface/40">
              <img
                src={FAMILY_PORTRAITS.paolo.src}
                alt={FAMILY_PORTRAITS.paolo.alt}
                loading="lazy"
                className="w-full h-[140px] object-cover object-top"
              />
              <figcaption className="px-2.5 py-1.5 text-[12px] font-bold text-aic-ink border-t border-aic-line">
                Paolo Falace · l&apos;Arte
              </figcaption>
            </figure>
          </div>
          <p className="text-[15px] leading-[1.65] text-aic-body">
            <strong>Lucio Falace, la Scienza</strong> — Archivio Storico e Scientifico
            Paterno: la documentazione e le ricerche, pilastro scientifico e razionale
            dell&apos;opera.
          </p>
          <p className="text-[15px] leading-[1.65] text-aic-body">
            <strong>Paolo Falace, l&apos;Arte</strong> — Archivio Storico Artistico,
            Teatrale, RAI e Cinematografico: quarant&apos;anni di attività artistica e
            culturale d&apos;avanguardia.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('origini')}
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline cursor-pointer pt-1"
          >
            Apri pagina Origini Arte & Scienza
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </article>

        <article className="border border-aic-line rounded-lg bg-white p-6 space-y-3">
          <h2 className="font-sans font-bold text-[21px] text-aic-blue">
            La missione oltre il patrimonio familiare
          </h2>
          <p className="text-[15px] leading-[1.65] text-aic-body">
            La futura Fondazione Falace estende la propria missione oltre il patrimonio
            familiare, aprendo le porte al mondo intero, con lo stesso spirito che dal
            2005 ad oggi ha guidato ogni passo di questo percorso. Dal 2005 il Dott. Luca
            Falace ospita e sostiene gratuitamente artisti e creativi di tutto il mondo
            sui suoi canali: prima con una mailing list di oltre 152.000 persone sul
            portale Ning, poi su tutte le piattaforme social.
          </p>
        </article>
      </section>

      {/* Altro progetto — Humana Hub AIC */}
      <section
        id="humana-hub-section"
        aria-labelledby="humana-hub-title"
        className="scroll-mt-24 border border-aic-line rounded-lg bg-aic-surface p-6 sm:p-8 space-y-4"
      >
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Altro progetto · Portale N°3 · Simulazione dimostrativa in sviluppo
          </p>
          <h2
            id="humana-hub-title"
            className="mt-1 font-sans font-bold text-[26px] text-aic-ink"
          >
            Humana Hub AIC — Digitalizzazione dei Servizi Culturali
          </h2>
        </div>

        <p className="text-[15.5px] leading-[1.68] text-aic-body max-w-[82ch]">
          Humana Hub AIC è il portale internazionale della Fondazione Falace delle
          Attività Intellettive Creative: strumento di servizi per la tutela, la
          valorizzazione, la divulgazione, la promozione, la creazione e la mediazione
          del patrimonio intellettivo e culturale umano. Uno strumento di tutela reale:
          artisti, ricercatori e creativi di tutto il mondo tutelati dal copyright e
          dall&apos;intelligenza artificiale, con data certa e con il marchio ufficiale
          della Fondazione Falace. Primo portale al mondo dedicato esclusivamente alla
          tutela, alla validazione e alla promozione delle Attività Intellettive Creative
          AIC, Arte e Scienza insieme.
        </p>

        <p className="text-[13.5px] text-aic-muted">
          Nota: simulazione dimostrativa in sviluppo; profili e opere presenti nel
          prototipo sono simulazioni funzionali a scopo esemplificativo. © 2026
          Fondazione Falace delle Attività Intellettive Creative AIC. Proprietà
          Intellettuale di Luca Falace dal 2005.
        </p>

        <div className="flex flex-wrap gap-2.5">
          <a
            href="https://progetto-portale-fondazione-falace.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
          >
            Apri Humana Hub
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://archivio-fondazione-falace.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-white/70 transition-colors"
          >
            Portale Flusso Continuo
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 6 Principi Etici */}
        <div className="pt-4 border-t border-aic-line space-y-3">
          <h3 className="font-sans font-bold text-[18px] text-aic-blue">
            I 6 Principi Etici della Fondazione
          </h3>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {HUMANA_HUB_PRINCIPLES.map((p) => (
              <li
                key={p.id}
                className="border border-aic-line rounded bg-white p-4 space-y-1"
              >
                <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue tabular-nums">
                  Principio {p.id}
                </p>
                <h4 className="font-sans font-bold text-[15.5px] text-aic-ink">
                  {p.title}
                </h4>
                <p className="text-[13.5px] leading-[1.55] text-aic-body">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* 8 Sezioni / Divisioni AIC (A–H) */}
        <div className="pt-4 border-t border-aic-line space-y-3">
          <h3 className="font-sans font-bold text-[18px] text-aic-blue">
            Le 8 Sezioni / Divisioni AIC (A–H)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {HUMANA_HUB_DIVISIONS.map((div) => (
              <article
                key={div.code}
                className="border border-aic-line rounded bg-white p-4 space-y-2"
              >
                <h4 className="font-sans font-bold text-[15.5px] text-aic-ink">
                  <span className="inline-block w-6 text-aic-blue">{div.code}.</span>
                  {div.title}
                </h4>
                <ul className="space-y-1.5 text-[13.5px] leading-[1.5] text-aic-body">
                  {div.items.map((item) => (
                    <li key={item.id} className="flex items-baseline gap-2">
                      <span className="text-[12px] font-bold text-aic-blue tabular-nums shrink-0">
                        {item.id}
                      </span>
                      <span>{item.desc}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* 40 Corsi della Fondazione (espandibile e filtrabile) */}
        <div className="border border-aic-line rounded-lg bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setShowHumanaCatalog((v) => !v)}
            aria-expanded={showHumanaCatalog}
            className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
          >
            <div>
              <h3 className="font-sans font-bold text-[17.5px] text-aic-blue">
                Catalogo formativo: {HUMANA_HUB_COURSES.length} Corsi della Fondazione
              </h3>
              <p className="text-[13.5px] text-aic-muted mt-0.5">
                Elenco completo estratto dal Portale Simulativo Humana Hub, filtrabile per area tematica.
              </p>
            </div>
            {showHumanaCatalog ? (
              <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
            )}
          </button>

          {showHumanaCatalog && (
            <div className="p-5 border-t border-aic-line space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {humanaCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setHumanaCourseCat(cat)}
                    className={`px-3 py-1.5 text-[12.5px] font-semibold border rounded transition-colors cursor-pointer ${
                      humanaCourseCat === cat
                        ? 'bg-aic-blue text-white border-aic-blue'
                        : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredHumanaCourses.map((course) => (
                  <li
                    key={course.id}
                    className="border border-aic-line rounded bg-aic-surface/40 p-3.5"
                  >
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-aic-blue tabular-nums">
                      #{course.id} · {course.cat}
                    </p>
                    <h4 className="mt-0.5 font-sans font-bold text-[14.5px] text-aic-ink">
                      {course.name}
                    </h4>
                    <p className="mt-1 text-[13px] leading-[1.5] text-aic-body">
                      {course.desc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      {/* Altro progetto — Enciclopedia delle AIC */}
      <section
        aria-labelledby="progetto-enciclopedia-title"
        className="border border-aic-line rounded-lg bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="max-w-[65ch]">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Altro progetto
          </p>
          <h2
            id="progetto-enciclopedia-title"
            className="mt-1 font-sans font-bold text-[22px] text-aic-ink"
          >
            Enciclopedia delle AIC
          </h2>
          <p className="mt-1.5 text-[15px] leading-[1.6] text-aic-body">
            L&apos;Enciclopedia delle Attività Intellettive Creative: voci, nomi e
            acronimi della ricerca AIC, con Biblioteca, Bibliografia e Biografia.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onOpenEnciclopedia('');
              onNavigate('enciclopedia');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors cursor-pointer"
          >
            Apri nel sito
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <a
            href={ENCICLOPEDIA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold border border-aic-blue text-aic-blue rounded hover:bg-aic-surface transition-colors"
          >
            Portale esterno
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Catalogo tecnico invenzioni e brevetti (espandibile) */}
      <section className="border border-aic-line rounded-lg bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => setShowPatentsArchive((v) => !v)}
          aria-expanded={showPatentsArchive}
          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
        >
          <div>
            <h2 className="font-sans font-bold text-[19px] text-aic-blue">
              Approfondimento tecnico: Invenzioni e Brevetti (Luca & Lucio Falace)
            </h2>
            <p className="text-[13.5px] text-aic-muted mt-0.5">
              {INVENTIONS_CATALOG.length} invenzioni principali di Luca Falace, iter
              brevettuale 1998–2006 e {LUCIO_PATENTS_CATALOG.length} brevetti storici di
              Lucio Falace.
            </p>
          </div>
          {showPatentsArchive ? (
            <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
          )}
        </button>

        {showPatentsArchive && (
          <div className="p-6 border-t border-aic-line space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INVENTIONS_CATALOG.map((inv) => (
                <article
                  key={inv.id}
                  className="border border-aic-line rounded-lg p-5 bg-aic-surface/50"
                >
                  <p className="text-[12.5px] font-semibold text-aic-muted tabular-nums">
                    {inv.year}
                    {inv.patentNum ? ` · ${inv.patentNum}` : ''}
                  </p>
                  <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink">
                    {inv.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-aic-body">
                    {inv.description}
                  </p>
                </article>
              ))}
            </div>

            <div>
              <h3 className="font-sans font-bold text-[18px] text-aic-blue mb-3">
                Iter storico del brevetto industriale (1998–2006)
              </h3>
              <ol className="divide-y divide-aic-line border-t border-b border-aic-line">
                {PATENT_MILESTONES.map((step) => (
                  <li
                    key={step.year}
                    className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                  >
                    <div className="sm:col-span-2 font-bold text-aic-blue tabular-nums">
                      {step.year}
                    </div>
                    <div className="sm:col-span-10">
                      <span className="font-bold text-aic-ink">{step.title}</span>
                      <p className="text-[14px] text-aic-body">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={FAMILY_PORTRAITS.lucio.src}
                    alt={FAMILY_PORTRAITS.lucio.alt}
                    loading="lazy"
                    className="w-11 h-11 rounded object-cover object-top border border-aic-line shrink-0"
                  />
                  <h3 className="font-sans font-bold text-[18px] text-aic-blue">
                    Brevetti di Lucio Falace ({LUCIO_PATENTS_CATALOG.length})
                  </h3>
                </div>
                <div className="flex gap-1.5">
                  {(['all', 'IT', 'WO'] as const).map((office) => (
                    <button
                      key={office}
                      type="button"
                      onClick={() => setOfficeFilter(office)}
                      className={`px-3 py-1 text-[12.5px] font-semibold border cursor-pointer ${
                        officeFilter === office
                          ? 'bg-aic-blue text-white border-aic-blue'
                          : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
                      }`}
                    >
                      {office === 'all' ? 'Tutti' : office}
                    </button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto border border-aic-line rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-aic-surface border-b border-aic-line text-[12px] font-bold uppercase tracking-[0.04em] text-aic-ink">
                      <th className="py-2.5 px-4 w-[140px]">Codice</th>
                      <th className="py-2.5 px-4">Titolo invenzione</th>
                      <th className="py-2.5 px-4 w-[80px]">Ufficio</th>
                      <th className="py-2.5 px-4 w-[70px] text-right">Anno</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-aic-line text-[13.5px]">
                    {lucioFiltered.map((p) => (
                      <tr key={p.code} className="hover:bg-aic-surface/50">
                        <td className="py-2.5 px-4 font-semibold text-aic-blue tabular-nums whitespace-nowrap">
                          {p.code}
                        </td>
                        <td className="py-2.5 px-4 text-aic-body">{p.title}</td>
                        <td className="py-2.5 px-4 text-aic-muted">{p.office}</td>
                        <td className="py-2.5 px-4 text-aic-muted tabular-nums text-right">
                          {p.year}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Integrazione da Archivio Integrale Volume 1 di 6: 41 invenzioni FDL, licenze, formazione e convegni */}
      <section className="border border-aic-line rounded-lg bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => setShowVol1Details((v) => !v)}
          aria-expanded={showVol1Details}
          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
        >
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
              Integrazione Archivio Integrale · Volume 1 di 6 (Sezioni 4, 5, 12, 13)
            </p>
            <h2 className="font-sans font-bold text-[19px] text-aic-ink mt-0.5">
              Catalogo Codici FDL (0008–0041), Licenze Brevetti, Formazione &amp; Convegni
            </h2>
            <p className="text-[13.5px] text-aic-muted mt-0.5">
              Elenco completo delle {VOLUME1_FDL_INVENTIONS_41.length} voci FDL documentate (0008–0041 su 41 invenzioni), 3 modalità di licenza, valutazioni 24 CFU FIT, ruoli d’impresa e {VOLUME1_BUSINESS_EVENTS_7.length} eventi 2013–2017.
            </p>
          </div>
          {showVol1Details ? (
            <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
          )}
        </button>

        {showVol1Details && (
          <div className="p-6 border-t border-aic-line space-y-8">
            {/* 41 Invenzioni FDL */}
            <div className="space-y-4">
              <h3 className="font-sans font-bold text-[18px] text-aic-blue">
                Sistema Codici FDL — Invenzioni e Brevetti (0008–0041)
              </h3>
              <div className="border border-aic-line rounded-lg bg-aic-surface/60 p-4 flex flex-col sm:flex-row gap-4 items-start">
                <div className="shrink-0 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomDoc({
                        src: BOOK_COVERS.invenzioniCodiciFdl,
                        title: 'Invenzioni e Brevetti — I Codici FDL delle Invenzioni',
                        caption: `${FDL_MINISTERIAL_CERTIFICATION.isbn} · 41 invenzioni dal 1998 al 2018.`,
                      })
                    }
                    className="w-[82px] aspect-[2/3] rounded border border-aic-line bg-white overflow-hidden hover:border-aic-blue transition-colors cursor-zoom-in"
                    aria-label="Ingrandisci copertina del volume Invenzioni e Brevetti"
                  >
                    <img
                      src={BOOK_COVERS.invenzioniCodiciFdl}
                      alt="Copertina: Invenzioni e Brevetti — I Codici FDL delle Invenzioni"
                      loading="lazy"
                      className="w-full h-full object-contain bg-white"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomDoc({
                        src: FDL_MINISTERIAL_CERTIFICATION.imageSrc,
                        title: FDL_MINISTERIAL_CERTIFICATION.title,
                        caption: `${FDL_MINISTERIAL_CERTIFICATION.protocol} · ${FDL_MINISTERIAL_CERTIFICATION.isbn}`,
                      })
                    }
                    className="w-[82px] aspect-[2/3] rounded border border-aic-line bg-white overflow-hidden hover:border-aic-blue transition-colors cursor-zoom-in"
                    aria-label={`Ingrandisci ${FDL_MINISTERIAL_CERTIFICATION.shortLabel}`}
                  >
                    <img
                      src={FDL_MINISTERIAL_CERTIFICATION.imageSrc}
                      alt={FDL_MINISTERIAL_CERTIFICATION.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top bg-white"
                    />
                  </button>
                </div>
                <div className="space-y-1.5 text-[13.5px] leading-[1.55] text-aic-body">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <InstitutionLogoBadge logo={INSTITUTION_LOGOS.mibac} size="sm" />
                    <p className="font-bold text-aic-ink">
                      Tutela con data certa — Volume unico depositato al Ministero del Diritto d’Autore
                    </p>
                  </div>
                  <p>{FDL_MINISTERIAL_CERTIFICATION.legalNote}</p>
                  <p className="text-[12.5px] text-aic-muted">
                    {FDL_MINISTERIAL_CERTIFICATION.protocol} · {FDL_MINISTERIAL_CERTIFICATION.isbn}
                  </p>
                </div>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[13.5px]">
                {VOLUME1_FDL_INVENTIONS_41.map((item) => (
                  <li
                    key={item.code}
                    className="border border-aic-line rounded bg-aic-surface/40 px-3.5 py-2.5"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.04em] text-aic-blue">
                      {item.group}
                      {item.status ? ` · ${item.status}` : ''}
                    </p>
                    <p className="font-sans font-bold text-aic-ink mt-0.5">
                      {item.title}
                    </p>
                    <p className="font-mono text-[11.5px] text-aic-muted break-all">
                      {item.code}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3 Modalità di Licenza */}
            <div>
              <h3 className="font-sans font-bold text-[18px] text-aic-blue mb-3">
                Modalità di Sfruttamento Legale dei Brevetti
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {VOLUME1_PATENT_LICENSING_3.map((lic) => (
                  <article
                    key={lic.title}
                    className="border border-aic-line rounded bg-white p-4 space-y-1.5"
                  >
                    <h4 className="font-sans font-bold text-[15px] text-aic-ink">
                      {lic.title}
                    </h4>
                    <p className="text-[13.5px] leading-[1.55] text-aic-body">
                      {lic.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Formazione 24 CFU, materie e ruoli d'impresa */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-aic-line rounded bg-aic-surface/40 p-4 space-y-2">
                <h3 className="font-sans font-bold text-[16px] text-aic-blue">
                  24 CFU FIT (2017–2018) &amp; Ambiti d&apos;insegnamento
                </h3>
                <ul className="space-y-1 text-[13.5px] text-aic-body list-disc pl-4">
                  {VOLUME1_ACADEMIC_DETAILS.cfu24.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                  {VOLUME1_ACADEMIC_DETAILS.subjects.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-aic-line rounded bg-aic-surface/40 p-4 space-y-2">
                <h3 className="font-sans font-bold text-[16px] text-aic-blue">
                  Ruoli imprenditoriali e collaborazioni aggiuntive
                </h3>
                <ul className="space-y-1 text-[13.5px] text-aic-body list-disc pl-4">
                  {VOLUME1_ACADEMIC_DETAILS.extraBusinessRoles.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 8 Eventi imprenditoriali e televisivi */}
            <div>
              <h3 className="font-sans font-bold text-[18px] text-aic-blue mb-3">
                Cronologia Convegni, Premi e Media (2013–2017)
              </h3>
              <ol className="divide-y divide-aic-line border-t border-b border-aic-line">
                {VOLUME1_BUSINESS_EVENTS_7.map((ev) => (
                  <li
                    key={`${ev.date}-${ev.title}`}
                    className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                  >
                    <div className="sm:col-span-3 text-[13.5px] font-bold text-aic-blue tabular-nums">
                      {ev.date}
                    </div>
                    <div className="sm:col-span-9">
                      <p className="font-sans font-bold text-[15px] text-aic-ink">
                        {ev.title} — <span className="font-normal text-aic-muted">{ev.venue}</span>
                      </p>
                      <p className="text-[13.5px] text-aic-body">{ev.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </section>

      {/* Registro Integrato Garanzie */}
      <section aria-labelledby="garanzie-progetti-title" className="pt-8 border-t border-aic-line max-w-[920px]">
        <h2
          id="garanzie-progetti-title"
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
      <section aria-labelledby="indice-cronologico-progetti" className="max-w-[920px]">
        <div className="border border-aic-line rounded-lg bg-white p-5 sm:p-6">
          <h2
            id="indice-cronologico-progetti"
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

      {zoomDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomDoc.title}
          onClick={() => setZoomDoc(null)}
          className="fixed inset-0 z-50 bg-black/80 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[680px] w-full bg-white rounded-lg overflow-hidden shadow-2xl p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5">
                <p className="font-sans font-bold text-[15px] text-aic-ink leading-snug">
                  {zoomDoc.title}
                </p>
                {zoomDoc.caption && (
                  <p className="text-[12.5px] text-aic-muted leading-snug">
                    {zoomDoc.caption}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setZoomDoc(null)}
                aria-label="Chiudi immagine"
                className="p-1 text-aic-muted hover:text-aic-ink cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={zoomDoc.src}
              alt={zoomDoc.title}
              className="w-full max-h-[78vh] object-contain rounded border border-aic-line bg-aic-surface"
            />
          </div>
        </div>
      )}
    </div>
  );
}
