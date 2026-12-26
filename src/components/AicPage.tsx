import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { AicLogo } from './AicLogo';
import {
  InstitutionLogoBadge,
  InstitutionLogoBanner,
  InstitutionLogoRow,
} from './InstitutionLogo';
import {
  BRAND_LOGOS,
  FAMILY_PORTRAITS,
  resolvePrimaryInstitutionLogo,
} from '../data/bookCovers';
import {
  AIC_GLOSSARY_GROUPS,
  CONNECTED_PORTALS,
  INTEGRATED_GUARANTEE_REGISTER,
  RESEARCH_PHASES,
  SIX_PILLARS,
} from '../data/aicPageData';
import {
  SYNCHRONICITY_DESCRIPTION,
  SYNCHRONICITY_FORMULA,
  SYNCHRONICITY_LEVELS,
} from '../data/portalCatalogs';
import { SITE_IDENTITY } from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';
import {
  VOLUME1_BIBLIOGRAPHY_14,
  VOLUME1_BIO_TRANSDUCERS,
  VOLUME1_COMPARATIVE_MODELS,
  VOLUME1_CYCLE_7_STAGES,
  VOLUME1_EQUATIONS,
  VOLUME1_LHCB_RESPONSE_2026,
  VOLUME1_OUTCOMES_10,
  VOLUME1_PATTERNS_6,
  VOLUME1_REPRESENTATIVE_TRACKS_8,
  VOLUME1_RESONANCE_STATES,
  VOLUME1_SYNC_BIOMETRICS,
  VOLUME1_TECH_PARAMS,
} from '../data/volume1ArchiveData';
import {
  DOC_SERIES_3_PARTS,
  DOC_SERIES_SUMMARY,
  EX_FAIC_CHAPTERS_11,
  FONDAZIONE_AIC_SUSPENSION_NOTE,
  PRESIDIO_VALUES_3,
  RELATED_NOTARIAL_VOLUMES,
  SEDE_AIC_VOLUME2_INDEX_10,
  SINTONIZZATORE_CARRIERS_5,
  SINTONIZZATORE_NOTE,
  STUDIO_FREQUENZE_TRACKS_4,
} from '../data/previousPdfsData';

interface AicPageProps {
  onOpenEnciclopedia: (query?: string) => void;
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
}

export function AicPage({ onOpenEnciclopedia, onSelectPeriod }: AicPageProps) {
  const [showVol1Supplement, setShowVol1Supplement] = useState(false);
  const [vol1Tab, setVol1Tab] = useState<
    'equazioni' | 'biometria' | 'ciclo' | 'hardware' | 'modelli' | 'bibliografia'
  >('equazioni');
  const [showPrevPdfSupplement, setShowPrevPdfSupplement] = useState(false);
  const [prevPdfTab, setPrevPdfTab] = useState<
    'presidio' | 'frequenze' | 'volumi' | 'documentario'
  >('presidio');

  return (
    <div className="mt-6 space-y-14">
      {/* Introduzione enti di tutela e titolo AIC */}
      <section aria-labelledby="aic-main-heading">
        <p className="text-[12.5px] font-bold uppercase tracking-[0.045em] text-aic-muted leading-[1.5]">
          Direzione Generale Archivi · Portale unico di accesso · 6 enti di tutela
        </p>
        <p className="mt-1 text-[13.5px] text-aic-ink leading-[1.6]">
          Tutela e registrazione presso gli enti:{' '}
          <strong className="font-semibold">
            1. MiC / MiBAC · 2. UIBM · 3. OPAC SBN · 4. CERN Zenodo · 5. Discoteca di
            Stato · 6. Museo MAXXI
          </strong>
        </p>
        <InstitutionLogoRow
          text="MiC MiBAC UIBM OPAC SBN CERN Zenodo Discoteca di Stato MAXXI"
          size="md"
          className="mt-3"
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <h2
              id="aic-main-heading"
              className="font-sans font-bold text-[28px] sm:text-[34px] text-aic-blue leading-tight"
            >
              AIC — Attività Intellettive Creative
            </h2>

            <div className="mt-5 space-y-4 text-[16.5px] sm:text-[17.5px] leading-[1.7] text-aic-body max-w-[66ch]">
              <p>
                <strong className="font-bold text-aic-ink">AIC</strong> è
                l&apos;acronimo di{' '}
                <strong className="font-bold text-aic-blue">
                  Attività Intellettive Creative
                </strong>
                , ideato e creato dal Dott. Luca Falace: i processi creativi usati
                sistematicamente come strumenti di indagine e verifica teorica, dal
                1997 ad oggi.
              </p>
              <p>
                Dal Sincronismo Creativo al Metodo AIC, fino alla Teoria del Campo
                Unificato AIC-EC-HZ e alla Legge{' '}
                <strong className="font-bold text-aic-ink">
                  {SYNCHRONICITY_FORMULA}
                </strong>
                : ogni nome e ogni acronimo di questa pagina è cliccabile e porta
                alle sue voci nell&apos;Enciclopedia AIC.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenEnciclopedia()}
                className="inline-flex items-center gap-1.5 bg-aic-blue text-white px-4 py-2.5 text-[14px] font-bold hover:bg-aic-navy transition-colors cursor-pointer"
              >
                Apri l&apos;Enciclopedia AIC
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenEnciclopedia('AIC')}
                className="inline-flex items-center gap-1.5 border border-aic-blue text-aic-blue px-4 py-2.5 text-[14px] font-bold hover:bg-aic-surface transition-colors cursor-pointer"
              >
                Cerca «AIC» nell&apos;Enciclopedia
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col items-start lg:items-center">
            <AicLogo variant="hero" />
            <p className="mt-3 max-w-[228px] text-left lg:text-center font-sans font-bold text-[11px] leading-[1.4] tracking-[0.03em] text-aic-navy uppercase">
              {SITE_IDENTITY.logoOwnership}
            </p>
          </aside>
        </div>
      </section>

      {/* Le due Fondazioni */}
      <section
        aria-labelledby="due-fondazioni-title"
        className="pt-10 border-t border-aic-line"
      >
        <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
          Fondazione AIC costituita · Fondazione Falace progetto
        </p>
        <h2
          id="due-fondazioni-title"
          className="mt-1.5 font-sans font-bold text-[26px] sm:text-[32px] text-aic-ink leading-tight"
        >
          Le due Fondazioni
        </h2>
        <p className="mt-2.5 text-[16.5px] leading-[1.65] text-aic-body max-w-[70ch]">
          Due realtà distinte, mai da confondere: la{' '}
          <strong className="font-bold text-aic-ink">Fondazione AIC</strong>,
          costituita nel 2024, e il{' '}
          <strong className="font-bold text-aic-ink">
            Progetto Fondazione Falace delle Attività Intellettive Creative AIC
          </strong>
          , la nuova seconda Fondazione con il nome di famiglia, progetto futuro.
        </p>

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Fondazione AIC */}
          <article className="border border-aic-line rounded-lg bg-white p-6 sm:p-7 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                  Costituita nel 2024 · Inaugurata il 24 ottobre 2024 a Villa Scipione,
                  Napoli
                </p>
                <h3 className="mt-1.5 font-sans font-bold text-[23px] text-aic-blue">
                  Fondazione AIC
                </h3>
              </div>
              <div className="w-[74px] h-[74px] shrink-0 rounded border border-aic-line bg-[#000b33] overflow-hidden flex items-center justify-center">
                <img
                  src={BRAND_LOGOS.aic.src}
                  alt={BRAND_LOGOS.aic.alt}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <p className="text-[15.5px] leading-[1.68] text-aic-body">
              La Fondazione AIC nasce sulla base della formazione in arte e scienza
              del Dott. Luca Falace, grazie a Lucio Falace, la scienza, e a Paolo
              Falace, l&apos;arte, i Due Maestri di Famiglia, e in omaggio a loro,
              per incentivare e promuovere arte e scienza per gli altri: incentivare
              le arti e le scienze, promuovere e aiutare tutte le Attività
              Intellettive Creative, acronimo e significato AIC del Dott. Luca
              Falace. Come da atto e statuto della Fondazione AIC, promuovere la
              Teoria del Sincronismo Creativo attraverso il Metodo: il Metodo è AIC,
              attraverso le AIC Attività Intellettive Creative. Tutto blindato allo
              studio del Dott. Luca Falace, scritto in atto e statuto della
              Fondazione AIC: il Dott. Luca Falace è il creatore del Metodo AIC, il
              nome da cui prende la Fondazione.
            </p>
            <p className="text-[15px] leading-[1.65] text-aic-body">
              Creazione della Fondazione AIC di Luca Falace — progetto ideato,
              scritto e realizzato da Luca Falace. Genesi Fondazione AIC, Progetto
              Social Business 2005–2023: documentazione tutelata presso notaio, 494
              pagine PDF 2023. Rielaborazione del progetto Fondazione dei Beni
              Culturali: attività didattiche e formative artistiche e scientifiche,
              patrimonio culturale.
            </p>
            <p className="text-[14.5px] leading-[1.62] text-aic-muted pt-3 border-t border-aic-line">
              Materiale, allegati, social business, progetto, nome, logo e grafica,
              ruoli, organigramma, sito privato soci, Atto informativo per il Notaio:
              registrati 2005 O.L.A.F. e 2007 Ministero per i Beni Culturali,
              copyright 2005–2024. Scelta dei ruoli e degli organi decisa
              personalmente dal Dott. Luca Falace, ideatore e creatore, Presidente
              Onorario, supervisione, visione ed equilibrio. Estratti di atto
              notarile e statuto dal libro <em>Sincronismo Creativo</em> 2024,
              pagine 470–487.
            </p>
          </article>

          {/* Progetto Fondazione Falace */}
          <article className="border border-aic-line rounded-lg bg-aic-surface p-6 sm:p-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-navy">
                  Progetto futuro · Nuova seconda Fondazione · Nome di famiglia
                </p>
                <h3 className="mt-1.5 font-sans font-bold text-[23px] text-aic-navy leading-snug">
                  FF · Progetto Fondazione Falace delle Attività Intellettive Creative
                  AIC
                </h3>
              </div>
              <div className="w-[148px] h-[84px] shrink-0 rounded border border-aic-line bg-[#b08d72] overflow-hidden flex items-center justify-center">
                <img
                  src={BRAND_LOGOS.fondazioneFalace.src}
                  alt={BRAND_LOGOS.fondazioneFalace.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="text-[15.5px] leading-[1.68] text-aic-body">
              La nuova Fondazione Falace, con il nome di famiglia, è un nuovo
              progetto sulla base identica della precedente Fondazione AIC: atto e
              statuto scritti dal Dott. Luca Falace, sua proprietà intellettuale
              registrata dal 2005 al 2026.
            </p>
            <p className="text-[15.5px] leading-[1.68] text-aic-body">
              In essa si valorizza inoltre il lavoro di scienza e invenzioni di Lucio
              Falace e la rivalutazione del patrimonio artistico culturale di Paolo
              Falace, con lo stesso obiettivo della precedente Fondazione: promuovere
              il Metodo AIC del Sincronismo Creativo.
            </p>
            <p className="text-[15px] leading-[1.65] text-aic-body">
              Protezione, validazione e promozione delle Attività Intellettive
              Creative AIC nel mondo: archivio storico familiare, opere, ricerca e
              diritti intellettuali del Dott. Luca Falace, con i portali di
              Rappresentanza e Archivio Storico e l&apos;Atlante del Patrimonio.
            </p>
            <p className="text-[14.5px] leading-[1.62] text-aic-muted pt-3 border-t border-aic-line">
              All&apos;interno: 50 pubblicazioni indicizzate, 3 brevetti industriali,
              41 invenzioni registrate e l&apos;archivio delle sperimentazioni e
              delle partecipazioni televisive storiche.
            </p>
          </article>
        </div>
      </section>

      {/* I 5 Portali Collegati */}
      <section
        aria-labelledby="portali-collegati-title"
        className="pt-10 border-t border-aic-line"
      >
        <h2
          id="portali-collegati-title"
          className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
        >
          I 5 Portali Collegati
        </h2>
        <p className="mt-2 text-[15.5px] leading-[1.65] text-aic-muted max-w-[70ch]">
          Il disegno originario sin dall&apos;anno 2005: indice generale di accesso
          al patrimonio scientifico, filosofico e artistico delle Attività
          Intellettive Creative AIC.
        </p>

        <ol className="mt-5 divide-y divide-aic-line border-t border-b border-aic-line max-w-[920px]">
          {CONNECTED_PORTALS.map((portal) => (
            <li
              key={portal.num}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
            >
              <div className="sm:col-span-4 font-sans font-bold text-[16.5px] text-aic-ink">
                <span className="text-aic-blue tabular-nums mr-1.5">
                  {portal.num}.
                </span>
                {portal.title}
              </div>
              <div className="sm:col-span-8 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[15.5px] text-aic-body">
                  {portal.description}
                </span>
                {portal.url && (
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline shrink-0"
                  >
                    Apri portale
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Tutela del Patrimonio — I sei pilastri istituzionali */}
      <section
        aria-labelledby="sei-pilastri-title"
        className="pt-10 border-t border-aic-line"
      >
        <h2
          id="sei-pilastri-title"
          className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
        >
          Tutela del Patrimonio delle Attività Intellettive Creative di Luca Falace
        </h2>
        <p className="mt-2 text-[15.5px] leading-[1.65] text-aic-body max-w-[70ch]">
          I quattro canali dell&apos;ingegno, strumento di verifica scientifica: i
          sei pilastri istituzionali incaricati della custodia legale delle opere,
          delle pubblicazioni e dei brevetti.
        </p>

        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIX_PILLARS.map((pillar) => {
            const logo = resolvePrimaryInstitutionLogo(pillar.entity);
            return (
              <li
                key={pillar.num}
                className="border border-aic-line rounded-lg p-5 bg-white flex flex-col"
              >
                {logo && (
                  <InstitutionLogoBanner
                    logo={logo}
                    heightClass="h-[80px]"
                    className="mb-3.5"
                  />
                )}
                <p className="text-[12.5px] font-bold text-aic-blue tabular-nums">
                  {pillar.num}
                </p>
                <h3 className="mt-1 font-sans font-bold text-[17px] text-aic-ink leading-snug">
                  {pillar.entity}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-aic-body">
                  {pillar.detail}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* I Due Maestri di Famiglia & Missione */}
      <section
        aria-labelledby="maestri-famiglia-title"
        className="pt-10 border-t border-aic-line grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-7 space-y-4">
          <h2
            id="maestri-famiglia-title"
            className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
          >
            I Due Maestri di Famiglia — Arte &amp; Scienza
          </h2>
          <p className="text-[16px] leading-[1.68] text-aic-body">
            <strong className="font-bold text-aic-ink">
              Lucio Falace, la Scienza
            </strong>{' '}
            — Archivio Storico e Scientifico Paterno: la documentazione e le
            ricerche, pilastro scientifico e razionale dell&apos;opera.{' '}
            <strong className="font-bold text-aic-ink">
              Paolo Falace, l&apos;Arte
            </strong>{' '}
            — Archivio Storico Artistico, Teatrale, RAI e Cinematografico:
            quarant&apos;anni di attività artistica e culturale d&apos;avanguardia.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <figure className="border border-aic-line rounded-lg bg-white overflow-hidden">
              <img
                src={FAMILY_PORTRAITS.lucio.src}
                alt={FAMILY_PORTRAITS.lucio.alt}
                loading="lazy"
                className="w-full h-[180px] object-cover object-top bg-aic-surface"
              />
              <figcaption className="px-3 py-2 text-[12.5px] font-semibold text-aic-ink border-t border-aic-line">
                Lucio Falace (padre) · Scienza
              </figcaption>
            </figure>
            <figure className="border border-aic-line rounded-lg bg-white overflow-hidden">
              <img
                src={FAMILY_PORTRAITS.paolo.src}
                alt={FAMILY_PORTRAITS.paolo.alt}
                loading="lazy"
                className="w-full h-[180px] object-cover object-top bg-aic-surface"
              />
              <figcaption className="px-3 py-2 text-[12.5px] font-semibold text-aic-ink border-t border-aic-line">
                Paolo Falace (zio) · Arte e scena
              </figcaption>
            </figure>
          </div>
          <p className="text-[15.5px] leading-[1.68] text-aic-body">
            La futura Fondazione Falace estende la propria missione oltre il
            patrimonio familiare, aprendo le porte al mondo intero, con lo stesso
            spirito che dal 2005 ad oggi ha guidato ogni passo di questo percorso.
            Dal 2005 il Dott. Luca Falace ospita e sostiene gratuitamente artisti e
            creativi di tutto il mondo sui suoi canali: prima con una mailing list di
            oltre 152.000 persone sul portale Ning, poi su tutte le piattaforme
            social.
          </p>
        </div>

        <aside className="lg:col-span-5 border border-aic-line rounded-lg p-6 bg-aic-surface space-y-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.055em] text-aic-blue">
            Digitalizzazione dei Servizi Culturali · Simulazione dimostrativa
          </p>
          <h3 className="font-sans font-bold text-[20px] text-aic-ink leading-snug">
            Humana Hub AIC
          </h3>
          <p className="text-[14.5px] leading-[1.62] text-aic-body">
            Portale internazionale dedicato alla tutela, valorizzazione,
            divulgazione e promozione delle Attività Intellettive Creative AIC:
            artisti, ricercatori e creativi tutelati dal copyright e dall&apos;AI
            con data certa. Tutti i profili e le opere nel dimostrativo sono
            simulazioni funzionali a scopo esemplificativo; il progetto è in fase di
            sviluppo.
          </p>
        </aside>
      </section>

      {/* Genesi e Proprietà intellettuale esclusiva */}
      <section
        aria-labelledby="genesi-ip-title"
        className="pt-10 border-t border-aic-line grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        <div className="space-y-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
            Costituita il 20 settembre 2024, ore 12:50 · Inaugurata il 24 ottobre 2024
          </p>
          <h2
            id="genesi-ip-title"
            className="font-sans font-bold text-[23px] text-aic-ink"
          >
            Genesi della Fondazione Arte e Scienza
          </h2>
          <p className="text-[15.5px] leading-[1.68] text-aic-body">
            Il padre Lucio, la scienza, e lo zio Paolo, l&apos;arte: l&apos;impatto
            combinato delle due dimensioni forma la visione del Dott. Luca Falace,
            unire arte e scienza nelle Attività Intellettive Creative e nel Metodo
            AIC del Sincronismo Creativo. Atto notarile e statuto scritti
            personalmente dal Dott. Luca Falace e pubblicati online dal 2005;
            Fondazione AIC costituita il 20 settembre 2024 alle ore 12:50 e
            inaugurata il 24 ottobre 2024 a Villa Scipione, Napoli.
          </p>
          <p className="text-[15px] leading-[1.65] text-aic-muted">
            Terza edizione de <em>Il Sincronismo Creativo</em> (Iemme Edizioni,
            2013, copertina verde): nella rassegna di dicembre 2016 della
            Biblioteca San Giorgio di Pistoia (<em>SanGiorgioRassegna</em>, a. 9
            - n. 16) al 13° posto in classifica mondiale dei libri propedeutici
            alla sincronicità — fonte ufficiale{' '}
            <a
              href="https://www.sangiorgio.comune.pistoia.it/assets/NewSite/Attivita/Pubblicazioni/LeggeAttrazione.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-aic-blue hover:underline font-medium"
            >
              PDF originale Biblioteca San Giorgio di Pistoia
            </a>
            .
          </p>
        </div>

        <div className="border border-aic-line rounded-lg p-6 bg-white space-y-3.5">
          <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-accent-red">
            Proprietà intellettuale in ogni parte
          </p>
          <h2 className="font-sans font-bold text-[21px] text-aic-ink leading-snug">
            Proprietà Intellettuale e Copyright di Luca Falace
          </h2>
          <p className="text-[14.5px] leading-[1.65] text-aic-body">
            Proprietà intellettuale esclusiva del Dott. Luca Falace su progetto
            Fondazione AIC, atto costitutivo, statuto, teoria, nome AIC Attività
            Intellettive Creative, significato, creazioni grafiche, logo e design.
            Diritti non ceduti alla Fondazione né a nessun altro membro, nemmeno con
            ratifica di atto e statuto.
          </p>
          <p className="text-[14px] leading-[1.6] text-aic-muted">
            Prove: carteggio con il notaio, pubblicazioni sui siti web dal 2005,
            Amazon 2017 Centro Culturale Arte e Scienza, libro Fondazione 2022,
            registrazioni OLAF SIAE e Ministero per i Beni Culturali dal 2005.
            Utilizzo previa autorizzazione esplicita e scritta.
          </p>
        </div>
      </section>

      {/* Nove Livelli della Sincronicità */}
      <section
        aria-labelledby="aic-livelli-title"
        className="pt-10 border-t border-aic-line"
      >
        <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
          Modello Teorico di Luca Falace
        </p>
        <h2
          id="aic-livelli-title"
          className="mt-1 font-sans font-bold text-[24px] sm:text-[28px] text-aic-ink leading-tight"
        >
          I Nove Livelli della Sincronicità — {SYNCHRONICITY_FORMULA}
        </h2>
        <p className="mt-2 text-[16px] leading-[1.65] text-aic-body max-w-[70ch]">
          {SYNCHRONICITY_DESCRIPTION}.
        </p>
        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 border-t border-aic-line pt-6">
          {SYNCHRONICITY_LEVELS.map((level) => (
            <li key={level.num} className="pb-5 border-b border-aic-line">
              <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue tabular-nums">
                Livello {level.num}
              </p>
              <h3 className="mt-1 font-sans font-bold text-[17px] text-aic-ink leading-snug">
                {level.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.6] text-aic-body">
                {level.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Nomi e acronimi cliccabili -> Enciclopedia AIC */}
      <section
        aria-labelledby="nomi-acronimi-title"
        className="pt-10 border-t border-aic-line"
      >
        <h2
          id="nomi-acronimi-title"
          className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
        >
          Nomi e acronimi — Enciclopedia AIC
        </h2>
        <p className="mt-2 text-[15.5px] leading-[1.65] text-aic-muted max-w-[70ch]">
          Tocca un nome: si apre l&apos;Enciclopedia AIC già cercata su quella voce,
          con i testi integrali Medium e WordPress.
        </p>

        <div className="mt-7 space-y-10">
          {AIC_GLOSSARY_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="font-sans font-bold text-[18px] text-aic-ink pb-2.5 border-b border-aic-line">
                {group.title}
              </h3>
              <ul
                role="list"
                className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {group.items.map((item) => {
                  const portrait =
                    item.label === 'Lucio Falace'
                      ? FAMILY_PORTRAITS.lucio
                      : item.label === 'Paolo Falace'
                      ? FAMILY_PORTRAITS.paolo
                      : undefined;
                  const brandLogo =
                    item.label === 'Fondazione Falace'
                      ? { ...BRAND_LOGOS.fondazioneFalace, bg: 'bg-[#b08d72]', fit: 'object-cover' }
                      : item.label === 'AIC' ||
                        item.label === 'Attività Intellettive Creative' ||
                        item.label === 'Fondazione AIC'
                      ? { ...BRAND_LOGOS.aic, bg: 'bg-[#000b33]', fit: 'object-contain' }
                      : undefined;
                  const instLogo =
                    !portrait && !brandLogo
                      ? resolvePrimaryInstitutionLogo(item.label, { preferDarkIcbsa: true })
                      : undefined;
                  return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onOpenEnciclopedia(item.query)}
                      className="w-full h-full border border-aic-line rounded-lg p-4 bg-white hover:border-aic-blue hover:bg-aic-surface transition-colors text-left flex flex-col justify-between cursor-pointer group"
                    >
                      <div>
                        {portrait && (
                          <div className="mb-3 overflow-hidden rounded border border-aic-line bg-aic-surface aspect-[4/3]">
                            <img
                              src={portrait.src}
                              alt={portrait.alt}
                              loading="lazy"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        )}
                        {brandLogo && (
                          <div
                            className={`mb-3 overflow-hidden rounded border border-aic-line h-[88px] flex items-center justify-center ${brandLogo.bg}`}
                          >
                            <img
                              src={brandLogo.src}
                              alt={brandLogo.alt}
                              loading="lazy"
                              className={`max-h-full max-w-full w-full h-full ${brandLogo.fit}`}
                            />
                          </div>
                        )}
                        {instLogo && (
                          <InstitutionLogoBanner
                            logo={instLogo}
                            heightClass="h-[78px]"
                            className="mb-3"
                          />
                        )}
                        <span className="font-sans font-bold text-[16.5px] text-aic-blue group-hover:underline block">
                          {item.label}
                        </span>
                        <span className="mt-1.5 text-[14px] leading-[1.55] text-aic-body block">
                          {item.description}
                        </span>
                      </div>
                      <span className="mt-3 text-[12.5px] font-bold text-aic-blue">
                        Enciclopedia AIC →
                      </span>
                    </button>
                  </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Le 8 fasi della ricerca */}
      <section
        aria-labelledby="fasi-ricerca-title"
        className="pt-10 border-t border-aic-line"
      >
        <h2
          id="fasi-ricerca-title"
          className="font-sans font-bold text-[24px] sm:text-[28px] text-aic-blue"
        >
          Le fasi della ricerca
        </h2>
        <p className="mt-2 text-[15.5px] leading-[1.65] text-aic-muted max-w-[70ch]">
          Come si è sviluppata la ricerca, fase per fase, dalle radici al Campo
          Unificato. Tocca una fase per aprire le relative schede nella Timeline.
        </p>

        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {RESEARCH_PHASES.map((phase) => (
            <li key={phase.num}>
              <button
                type="button"
                onClick={() => onSelectPeriod('all', `Fase ${phase.num}`)}
                className="w-full h-full border border-aic-line rounded-lg p-5 bg-white hover:border-aic-blue hover:bg-aic-surface transition-colors text-left cursor-pointer"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-sans font-bold text-[14px] text-aic-blue tabular-nums">
                    {phase.num}
                  </span>
                  <span className="text-[12.5px] text-aic-muted tabular-nums">
                    {phase.range} · {phase.count}
                  </span>
                </div>
                <h3 className="mt-1.5 font-sans font-bold text-[18.5px] text-aic-ink leading-snug">
                  {phase.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-aic-body">
                  {phase.description}
                </p>
                <InstitutionLogoRow
                  text={`${phase.title} ${phase.description}`}
                  size="sm"
                  className="mt-3"
                />
              </button>
            </li>
          ))}
        </ol>
      </section>

      {/* Integrazione scientifica da Archivio Integrale Vol. 1 di 6 (espandibile) */}
      <section aria-labelledby="aic-vol1-title" className="pt-4">
        <div className="border border-aic-line rounded-lg bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setShowVol1Supplement((v) => !v)}
            aria-expanded={showVol1Supplement}
            className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-aic-surface transition-colors cursor-pointer"
          >
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                Integrazione Archivio Integrale · Volume 1 di 6 (Sezioni 6–11)
              </p>
              <h2
                id="aic-vol1-title"
                className="font-sans font-bold text-[20px] text-aic-ink mt-0.5"
              >
                Corpus Matematico, Parametri Biometrici, 10 Risultanze &amp; Bibliografia Zenodo-CERN
              </h2>
              <p className="text-[13.5px] text-aic-muted mt-0.5">
                {VOLUME1_EQUATIONS.length} formule principali, 9 livelli biometrici, 7 stadi operativi, risposta LHCb 2026, 6 pattern isocronici, 8 tracce a 432 Hz e {VOLUME1_BIBLIOGRAPHY_14.length} riferimenti.
              </p>
            </div>
            {showVol1Supplement ? (
              <ChevronUp className="w-4 h-4 text-aic-blue shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-aic-muted shrink-0" />
            )}
          </button>

          {showVol1Supplement && (
            <div className="p-6 border-t border-aic-line space-y-6">
              <div className="flex flex-wrap gap-1.5 border-b border-aic-line pb-4">
                {(
                  [
                    { id: 'equazioni', label: `Equazioni (${VOLUME1_EQUATIONS.length})` },
                    { id: 'biometria', label: 'Biometria 9 Livelli' },
                    { id: 'ciclo', label: '10 Risultanze & 7 Stadi' },
                    { id: 'hardware', label: 'Hardware Biologico & LHCb' },
                    { id: 'modelli', label: 'Pattern, Modelli & 432 Hz' },
                    { id: 'bibliografia', label: `Bibliografia (${VOLUME1_BIBLIOGRAPHY_14.length})` },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setVol1Tab(t.id)}
                    className={`px-3 py-1.5 text-[13px] font-semibold border rounded transition-colors cursor-pointer ${
                      vol1Tab === t.id
                        ? 'bg-aic-blue text-white border-aic-blue'
                        : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {vol1Tab === 'equazioni' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {VOLUME1_EQUATIONS.map((eq) => (
                    <article
                      key={eq.num}
                      className="border border-aic-line rounded bg-aic-surface/40 p-4 space-y-1.5"
                    >
                      <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue tabular-nums">
                        Formula {eq.num} · {eq.category}
                      </p>
                      <h3 className="font-sans font-bold text-[15.5px] text-aic-ink">
                        {eq.name}
                      </h3>
                      <p className="px-2.5 py-1.5 bg-white border border-aic-line rounded font-mono text-[13px] text-aic-blue overflow-x-auto">
                        {eq.formula}
                      </p>
                      <p className="text-[13.5px] leading-[1.55] text-aic-body">
                        {eq.description}
                      </p>
                      <p className="text-[12.5px] text-aic-muted">{eq.linkage}</p>
                    </article>
                  ))}
                </div>
              )}

              {vol1Tab === 'biometria' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13.5px]">
                    <thead>
                      <tr className="border-b-2 border-aic-line text-aic-blue">
                        <th className="py-2 pr-3 font-bold">Liv.</th>
                        <th className="py-2 pr-3 font-bold">Nome</th>
                        <th className="py-2 pr-3 font-bold">Banda Hz</th>
                        <th className="py-2 pr-3 font-bold">Coerenza EEG</th>
                        <th className="py-2 pr-3 font-bold">HRV RMSSD</th>
                        <th className="py-2 pr-3 font-bold">Sigillo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-aic-line">
                      {VOLUME1_SYNC_BIOMETRICS.map((row) => (
                        <tr key={row.level} className="align-top">
                          <td className="py-2.5 pr-3 font-bold text-aic-blue tabular-nums">
                            {row.level}
                          </td>
                          <td className="py-2.5 pr-3">
                            <span className="font-bold text-aic-ink block">{row.name}</span>
                            <span className="text-[12.5px] text-aic-muted">{row.description}</span>
                          </td>
                          <td className="py-2.5 pr-3 whitespace-nowrap">{row.band}</td>
                          <td className="py-2.5 pr-3 whitespace-nowrap">{row.coherence}</td>
                          <td className="py-2.5 pr-3 whitespace-nowrap">{row.rmssd}</td>
                          <td className="py-2.5 pr-3 font-mono text-[12.5px] text-aic-blue">
                            {row.formula}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {vol1Tab === 'ciclo' && (
                <div className="space-y-8">
                  <div>
                    <h3 className="font-sans font-bold text-[18px] text-aic-blue mb-3">
                      I 7 Stadi del Ciclo Operativo AIC-EC-HZ
                    </h3>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {VOLUME1_CYCLE_7_STAGES.map((s) => (
                        <li
                          key={s.num}
                          className="border border-aic-line rounded bg-aic-surface/40 p-3.5"
                        >
                          <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-blue tabular-nums">
                            Stadio {s.num}
                          </p>
                          <p className="font-sans font-bold text-[15px] text-aic-ink mt-0.5">
                            {s.stage}
                          </p>
                          <p className="text-[13px] text-aic-body mt-0.5">{s.element}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-[18px] text-aic-blue mb-3">
                      Le 10 Risultanze Teoriche e Sperimentali Indipendenti
                    </h3>
                    <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {VOLUME1_OUTCOMES_10.map((o) => (
                        <li
                          key={o.num}
                          className="border border-aic-line rounded bg-white p-4 space-y-1"
                        >
                          <p className="text-[12px] font-bold text-aic-blue tabular-nums">
                            {o.num}. {o.title}
                          </p>
                          {o.formula && (
                            <p className="font-mono text-[12.5px] text-aic-ink bg-aic-surface px-2 py-1 rounded inline-block">
                              {o.formula}
                            </p>
                          )}
                          <p className="text-[13.5px] leading-[1.55] text-aic-body">
                            {o.description}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {vol1Tab === 'hardware' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {VOLUME1_BIO_TRANSDUCERS.map((bt) => (
                      <article
                        key={bt.title}
                        className="border border-aic-line rounded bg-aic-surface/40 p-4 space-y-1.5"
                      >
                        <h3 className="font-sans font-bold text-[15.5px] text-aic-blue">
                          {bt.title}
                        </h3>
                        <p className="text-[13.5px] leading-[1.55] text-aic-body">
                          {bt.description}
                        </p>
                      </article>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {VOLUME1_TECH_PARAMS.map((tp) => (
                      <div
                        key={tp.label}
                        className="border border-aic-line rounded bg-white p-3.5"
                      >
                        <p className="text-[12px] text-aic-muted">{tp.label}</p>
                        <p className="font-sans font-bold text-[15px] text-aic-blue mt-1 tabular-nums">
                          {tp.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="font-sans font-bold text-[17px] text-aic-blue mb-2.5">
                      Stati di Risonanza (Simulatore Campo Unificato AIC-EC-HZ)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {VOLUME1_RESONANCE_STATES.map((rs) => (
                        <div
                          key={rs.title}
                          className="border border-aic-line rounded bg-white p-4"
                        >
                          <p className="font-sans font-bold text-[14.5px] text-aic-ink">
                            {rs.title}
                          </p>
                          <p className="text-[13.5px] text-aic-body mt-1">{rs.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <article className="border border-aic-line rounded bg-aic-surface p-5 space-y-1.5">
                    <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                      Nota scientifica {VOLUME1_LHCB_RESPONSE_2026.year} · {VOLUME1_LHCB_RESPONSE_2026.code}
                    </p>
                    <h3 className="font-sans font-bold text-[17px] text-aic-ink">
                      {VOLUME1_LHCB_RESPONSE_2026.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-aic-body">
                      {VOLUME1_LHCB_RESPONSE_2026.context}
                    </p>
                  </article>
                </div>
              )}

              {vol1Tab === 'modelli' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-sans font-bold text-[17px] text-aic-blue mb-2.5">
                      I 6 Pattern di Connessione Isocronica
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {VOLUME1_PATTERNS_6.map((pt) => (
                        <article
                          key={pt.num}
                          className="border border-aic-line rounded bg-aic-surface/40 p-4 space-y-1"
                        >
                          <p className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-aic-blue">
                            Pattern {pt.num} · {pt.subtitle}
                          </p>
                          <h4 className="font-sans font-bold text-[15px] text-aic-ink">
                            {pt.title}
                          </h4>
                          <p className="text-[13.5px] text-aic-body">{pt.description}</p>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-sans font-bold text-[17px] text-aic-blue mb-2.5">
                      Modelli Comparativi di Riferimento
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {VOLUME1_COMPARATIVE_MODELS.map((cm) => (
                        <article
                          key={cm.author}
                          className="border border-aic-line rounded bg-white p-4 space-y-1"
                        >
                          <p className="text-[12px] font-bold text-aic-blue">
                            {cm.author} · {cm.period}
                          </p>
                          <h4 className="font-sans font-bold text-[15px] text-aic-ink">
                            {cm.theory}
                          </h4>
                          <p className="text-[13.5px] text-aic-body">{cm.synthesis}</p>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-sans font-bold text-[17px] text-aic-blue mb-2.5">
                      Tracce musicali rappresentative (40 composizioni a 432 Hz)
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13.5px] text-aic-body">
                      {VOLUME1_REPRESENTATIVE_TRACKS_8.map((tr) => (
                        <li
                          key={tr}
                          className="border border-aic-line rounded bg-aic-surface/30 px-3.5 py-2"
                        >
                          {tr}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {vol1Tab === 'bibliografia' && (
                <ol className="divide-y divide-aic-line border border-aic-line rounded bg-white">
                  {VOLUME1_BIBLIOGRAPHY_14.map((ref, idx) => (
                    <li
                      key={ref}
                      className="px-4 py-2.5 text-[13.5px] leading-[1.55] text-aic-body flex items-baseline gap-2.5"
                    >
                      <span className="font-bold text-aic-blue tabular-nums w-6 shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{ref}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Integrazione PDF precedenti — Sezione AIC (12 pp.) e Inizio e Presentazione (204 pp.) */}
      <section
        aria-labelledby="prev-pdf-supplement-title"
        className="pt-10 border-t border-aic-line"
      >
        <div className="border border-aic-line rounded-lg bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setShowPrevPdfSupplement((prev) => !prev)}
            className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#f7f9fc] transition-colors cursor-pointer"
            aria-expanded={showPrevPdfSupplement}
          >
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-aic-muted">
                Integrazione additiva · PDF precedenti (senza sostituzioni)
              </p>
              <h2
                id="prev-pdf-supplement-title"
                className="mt-0.5 font-sans font-bold text-[19px] text-aic-blue"
              >
                Integrazione Sezione AIC (12 pp.) e Inizio e Presentazione (204 pp.)
              </h2>
            </div>
            {showPrevPdfSupplement ? (
              <ChevronUp className="w-5 h-5 text-aic-blue shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-aic-blue shrink-0" />
            )}
          </button>

          {showPrevPdfSupplement && (
            <div className="px-5 pb-6 pt-3 border-t border-aic-line space-y-5 bg-[#fafcff]">
              <p className="text-[14px] leading-[1.6] text-aic-body">
                Solo gli elementi non già presenti nel sito, estratti dai due PDF allegati{' '}
                <em>PDF Sezione AIC</em> (12 pp.) e <em>PDF Inizio e Presentazione</em> (204 pp.).
                Tutti i contenuti già esistenti, i protocolli legali e i nomi completi restano
                invariati.
              </p>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['presidio', 'Sospensione 2024 e 3 Valori'],
                    ['frequenze', 'Studio Frequenze e Sintonizzatore'],
                    ['volumi', 'Layout 3D Sede e Registro ex FAIC'],
                    ['documentario', 'Serie 3 Parti (40 episodi)'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPrevPdfTab(id)}
                    className={`px-3 py-1.5 rounded text-[13px] font-bold border transition-colors cursor-pointer ${
                      prevPdfTab === id
                        ? 'bg-aic-blue text-white border-aic-blue'
                        : 'bg-white text-aic-blue border-aic-line hover:bg-[#eef4fb]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {prevPdfTab === 'presidio' && (
                <div className="space-y-4">
                  <div className="p-4 border border-aic-line rounded bg-white space-y-2">
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-muted">
                      {FONDAZIONE_AIC_SUSPENSION_NOTE.date} · Fondazione AIC (distinta dal progetto futuro Fondazione Falace)
                    </p>
                    <h3 className="font-sans font-bold text-[16.5px] text-aic-blue">
                      {FONDAZIONE_AIC_SUSPENSION_NOTE.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-aic-body">
                      {FONDAZIONE_AIC_SUSPENSION_NOTE.text}
                    </p>
                    <p className="text-[13.5px] italic leading-[1.6] text-aic-body">
                      {FONDAZIONE_AIC_SUSPENSION_NOTE.rationale}
                    </p>
                    <p className="text-[12.5px] text-aic-muted">
                      {FONDAZIONE_AIC_SUSPENSION_NOTE.note}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-sans font-bold text-[15.5px] text-aic-blue mb-2.5">
                      I 3 Valori di Presidio del Sincronismo d’Origine
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {PRESIDIO_VALUES_3.map((val) => (
                        <div
                          key={val.num}
                          className="p-4 border border-aic-line rounded bg-white space-y-1.5"
                        >
                          <p className="text-[12px] font-bold text-aic-muted tabular-nums">
                            {val.num}
                          </p>
                          <h4 className="font-sans font-bold text-[15.5px] text-aic-blue">
                            {val.title}
                          </h4>
                          <p className="text-[13.5px] leading-[1.55] text-aic-body">
                            {val.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {prevPdfTab === 'frequenze' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-sans font-bold text-[15.5px] text-aic-blue mb-2.5">
                      Composizioni &amp; Canali (Studio Frequenze — Track 01–04)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {STUDIO_FREQUENZE_TRACKS_4.map((track) => (
                        <div
                          key={track.code}
                          className="p-4 border border-aic-line rounded bg-white space-y-1.5"
                        >
                          <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-aic-muted">
                            {track.code} · {track.rights}
                          </p>
                          <h4 className="font-sans font-bold text-[15.5px] text-aic-blue">
                            {track.title}
                          </h4>
                          <p className="text-[13.5px] leading-[1.55] text-aic-body">
                            {track.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 border border-aic-line rounded bg-white space-y-3">
                    <h3 className="font-sans font-bold text-[15.5px] text-aic-blue">
                      Sintonizzatore Hertziano AIC — 5 portanti risonanti
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {SINTONIZZATORE_CARRIERS_5.map((carrier) => (
                        <li
                          key={carrier.hz}
                          className="px-3.5 py-2.5 border border-aic-line rounded bg-[#fafcff]"
                        >
                          <p className="font-sans font-bold text-[15px] text-aic-blue tabular-nums">
                            {carrier.hz}
                          </p>
                          <p className="text-[13px] text-aic-body">{carrier.label}</p>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[12.5px] leading-[1.55] text-aic-muted">
                      * {SINTONIZZATORE_NOTE}
                    </p>
                  </div>
                </div>
              )}

              {prevPdfTab === 'volumi' && (
                <div className="space-y-5">
                  <div className="p-4 border border-aic-line rounded bg-white space-y-3">
                    <h3 className="font-sans font-bold text-[15.5px] text-aic-blue">
                      Progetto Metrico &amp; Architettonico Sede AIC — Volume II (Layout 3D, 10 pagine)
                    </h3>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {SEDE_AIC_VOLUME2_INDEX_10.map((entry) => (
                        <li
                          key={entry.page}
                          className="px-3 py-2 border border-aic-line rounded bg-[#fafcff] flex items-center justify-between gap-3 text-[13.5px]"
                        >
                          <span className="text-aic-ink font-medium">{entry.title}</span>
                          <span className="text-aic-muted font-bold tabular-nums shrink-0">
                            {entry.page}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="p-4 border border-aic-line rounded bg-white space-y-2.5">
                    <h3 className="font-sans font-bold text-[15.5px] text-aic-blue">
                      Volumi Notarili collegati (II–IV)
                    </h3>
                    <ul className="divide-y divide-aic-line">
                      {RELATED_NOTARIAL_VOLUMES.map((vol) => (
                        <li key={vol.title} className="py-2.5 text-[13.5px] leading-[1.55]">
                          <strong className="text-aic-blue">{vol.title}:</strong>{' '}
                          <span className="text-aic-body">{vol.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 border border-aic-line rounded bg-white space-y-2.5">
                    <h3 className="font-sans font-bold text-[15.5px] text-aic-blue">
                      Fondazione AIC · Registro Storico e Tutela Legale (ex FAIC) — Indice 11 capitoli
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[13.5px] text-aic-body">
                      {EX_FAIC_CHAPTERS_11.map((ch) => (
                        <li key={ch} className="py-1 border-b border-aic-line/60">
                          {ch}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {prevPdfTab === 'documentario' && (
                <div className="space-y-4">
                  <div className="p-4 border border-aic-line rounded bg-white">
                    <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-muted">
                      {DOC_SERIES_SUMMARY.totalEpisodes} episodi complessivi ·{' '}
                      {DOC_SERIES_SUMMARY.uploadedEpisodes} caricati ·{' '}
                      {DOC_SERIES_SUMMARY.uploadingEpisodes} in corso di caricamento
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-aic-body">
                      {DOC_SERIES_SUMMARY.note}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {DOC_SERIES_3_PARTS.map((ep) => (
                      <div
                        key={ep.part}
                        className="p-4 border border-aic-line rounded bg-white space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11.5px] font-bold uppercase tracking-[0.04em]">
                          <span className="text-aic-blue">{ep.part}</span>
                          <span className={ep.live ? 'text-aic-blue' : 'text-aic-muted'}>
                            {ep.status}
                          </span>
                        </div>
                        <h4 className="font-sans font-bold text-[15.5px] leading-[1.35] text-aic-ink">
                          {ep.title}
                        </h4>
                        <p className="text-[13.5px] leading-[1.55] text-aic-body">
                          {ep.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Registro Integrato Garanzie */}
      <section
        aria-labelledby="registro-garanzie-title"
        className="pt-10 border-t border-aic-line max-w-[820px]"
      >
        <h2
          id="registro-garanzie-title"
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
        <p className="mt-3 text-[13.5px] text-aic-muted">
          Premio Sviluppo Sostenibile Ecomondo 2014, con adesione del Presidente
          della Repubblica Italiana, primo su tutti.
        </p>
      </section>

      {/* Indice cronologico */}
      <section
        aria-labelledby="aic-indice-crono-title"
        className="pt-4 max-w-[760px]"
      >
        <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-aic-line">
            <h2
              id="aic-indice-crono-title"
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
                  onClick={() => onSelectPeriod(period.id)}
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
