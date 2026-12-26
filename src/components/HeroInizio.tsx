import { useState } from 'react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { AicLogo } from './AicLogo';
import { InstitutionLogoBadge } from './InstitutionLogo';
import { INSTITUTION_LOGOS } from '../data/bookCovers';
import { SITE_IDENTITY, type SectionId } from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';

interface HeroInizioProps {
  selectedPeriodId: string;
  onSelectPeriod: (periodId: EraId) => void;
  onNavigate: (
    section: SectionId,
    options?: { fontiTab?: 'registri' | 'zenodo' | 'libri' }
  ) => void;
  onOpenEnciclopedia: (query?: string) => void;
}

const ZENODO_LINKS = [
  {
    title: 'Brevetto AIC-Sync',
    doi: '10.5281/zenodo.17041593',
    url: 'https://doi.org/10.5281/zenodo.17041593',
  },
  {
    title:
      'La Teoria del Sincronismo Creativo: Formalizzazione del Campo Unificato Esteso e della Potenzialità Creativa con Evidenze Sperimentali Preliminari',
    doi: '10.5281/zenodo.17080308',
    url: 'https://doi.org/10.5281/zenodo.17080308',
  },
  {
    title: 'I Nove Livelli della Sincronicità nella Teoria del Sincronismo Creativo',
    doi: '10.5281/zenodo.17793651',
    url: 'https://doi.org/10.5281/zenodo.17793651',
  },
  {
    title:
      'INTERAZIONE PSICOFISICA CON IL CAMPO UNIFICATO AIC-EC: Formalizzazione della Legge S = φ(f) e del Ciclo Operativo AIC-EC-HZ',
    doi: '10.5281/zenodo.20414984',
    url: 'https://doi.org/10.5281/zenodo.20414984',
  },
];

const VERIFIED_MIBAC_IMG = '/assets/sintesi-2018/sb_08.jpg';
const VERIFIED_OPERA_CELESTE_PRESENTATION = '/assets/opera-celeste/opera_01.jpg';
const VERIFIED_PAN_DOC = '/assets/sintesi-2018/sb_06.jpg';
const VERIFIED_UIBM_DOC = '/assets/sintesi-2018/sb_32.jpg';
const VERIFIED_DDS_DOC = '/assets/sintesi-2018/sb_07.jpg';
const VERIFIED_SC_2005 =
  'https://lucafalace.altervista.org/wp-content/uploads/2011/08/SINCRONISMO-CREATIVO-314x480.jpg';
const VERIFIED_EVENTI_2012 =
  'https://lucafalace.altervista.org/wp-content/uploads/2011/08/14-Sicronismo-Creativo_seconda-edizione-2012-320x461.jpg';
const VERIFIED_SC_2013 =
  'https://lucafalace.altervista.org/wp-content/uploads/2011/08/19-Sicronismo-Creativo_terza-edizione-2013-320x474.jpg';

interface AcronymCard {
  label: string;
  query: string;
  imageUrl?: string;
  imageBgClass?: string;
  isAicLogo?: boolean;
  monogram?: string;
  subLabel?: string;
}

const ACRONYM_CARDS: AcronymCard[] = [
  { label: 'AIC', query: 'AIC', isAicLogo: true },
  {
    label: 'Metodo AIC',
    query: 'Metodo AIC',
    imageUrl: VERIFIED_SC_2013,
  },
  {
    label: 'Sincronismo Creativo',
    query: 'Sincronismo Creativo',
    imageUrl: VERIFIED_SC_2005,
  },
  {
    label: 'Campo Unificato AIC-EC-HZ',
    query: 'AIC-EC-HZ',
    monogram: 'AIC-EC-HZ',
    subLabel: 'Teoria del Campo Unificato',
  },
  {
    label: 'S = φ(f)',
    query: 'S = φ(f)',
    monogram: 'S = φ(f)',
    subLabel: 'Legge di Risonanza',
  },
  {
    label: 'GeniusOm',
    query: 'GeniusOm',
    imageUrl: '/assets/shark-tank/st_08.jpg',
  },
  {
    label: 'Eco-Tuta',
    query: 'Eco-Tuta',
    monogram: 'Eco-Tuta',
    subLabel: 'IT201800003616U1',
  },
  {
    label: 'AIC-Sync',
    query: 'AIC-Sync',
    monogram: 'AIC-SYNC©',
    subLabel: 'DOI 17041593',
  },
  {
    label: 'Zenodo-CERN',
    query: 'Zenodo',
    imageUrl: INSTITUTION_LOGOS.zenodoCern.src,
    imageBgClass: INSTITUTION_LOGOS.zenodoCern.bgClass,
  },
  {
    label: 'MiC / MiBAC',
    query: 'MiBAC',
    imageUrl: INSTITUTION_LOGOS.mibac.src,
    imageBgClass: INSTITUTION_LOGOS.mibac.bgClass,
  },
  {
    label: 'UIBM',
    query: 'UIBM',
    imageUrl: INSTITUTION_LOGOS.uibm.src,
    imageBgClass: INSTITUTION_LOGOS.uibm.bgClass,
  },
  {
    label: 'OPAC SBN',
    query: 'OPAC SBN',
    imageUrl: INSTITUTION_LOGOS.opacSbn.src,
    imageBgClass: INSTITUTION_LOGOS.opacSbn.bgClass,
  },
  {
    label: 'DDS',
    query: 'Discoteca di Stato',
    imageUrl: INSTITUTION_LOGOS.icbsaDark.src,
    imageBgClass: INSTITUTION_LOGOS.icbsaDark.bgClass,
  },
  {
    label: 'MAXXI',
    query: 'MAXXI',
    imageUrl: INSTITUTION_LOGOS.maxxi.src,
    imageBgClass: INSTITUTION_LOGOS.maxxi.bgClass,
  },
  {
    label: 'Ecomondo',
    query: 'Ecomondo',
    imageUrl: '/assets/covers/cover_09.jpg',
  },
];

function CardThumb({
  src,
  alt,
  monogram,
  subLabel,
  contain = false,
  wide = false,
}: {
  src?: string;
  alt: string;
  monogram?: string;
  subLabel?: string;
  contain?: boolean;
  wide?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div
        className={`mx-auto mb-3 overflow-hidden rounded border border-aic-line flex items-center justify-center ${
          wide
            ? 'h-[112px] sm:h-[124px] w-full max-w-[240px] bg-[#0f0f0f]'
            : 'h-[112px] w-[112px] sm:h-[124px] sm:w-[124px] bg-white'
        }`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full ${
            contain ? (wide ? 'object-contain' : 'object-contain p-1') : 'object-cover object-top'
          }`}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto mb-3 h-[112px] w-[112px] sm:h-[124px] sm:w-[124px] rounded border border-aic-line bg-[#001744] text-white flex flex-col items-center justify-center px-2 text-center">
      <span className="font-sans font-bold text-[15px] leading-tight tracking-[0.03em]">
        {monogram ?? alt}
      </span>
      {subLabel && (
        <span className="mt-1 text-[10.5px] leading-tight text-white/80">
          {subLabel}
        </span>
      )}
    </div>
  );
}

export function HeroInizio({
  selectedPeriodId,
  onSelectPeriod,
  onNavigate,
  onOpenEnciclopedia,
}: HeroInizioProps) {
  return (
    <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-9 sm:pb-20">
      {/* Sezione di apertura / biografia personale */}
      <section
        aria-labelledby="titolo-luca-falace"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
      >
        <div className="lg:col-span-8 flex flex-col">
          <p className="font-sans font-bold uppercase text-[13px] sm:text-[14px] leading-[1.45] tracking-[0.045em] text-aic-blue max-w-[68ch]">
            {SITE_IDENTITY.kicker}
          </p>

          <h1
            id="titolo-luca-falace"
            className="mt-4 font-sans font-bold text-[38px] sm:text-[48px] lg:text-[52px] leading-[1.08] tracking-[-0.015em] text-aic-blue"
            style={{ textWrap: 'balance' }}
          >
            {SITE_IDENTITY.name}
          </h1>

          <div className="mt-3 sm:mt-4">
            <p className="text-[19px] sm:text-[21px] font-bold text-aic-ink leading-[1.3]">
              {SITE_IDENTITY.roleTitle}
            </p>
            <p className="text-[18px] sm:text-[20px] font-normal text-aic-muted leading-[1.35] mt-0.5">
              {SITE_IDENTITY.roleSubtitle}
            </p>
          </div>

          <p className="mt-4 text-[18px] sm:text-[19px] font-semibold text-aic-blue leading-[1.35]">
            {SITE_IDENTITY.disciplines}
          </p>

          {/* Logo quadrato AIC visibile qui su mobile come nello screenshot */}
          <figure className="mt-7 mb-2 flex flex-col items-start lg:hidden">
            <AicLogo variant="hero" />
            <figcaption className="mt-3 w-[210px] sm:w-[228px] text-center font-sans font-bold text-[11px] leading-[1.35] tracking-[0.03em] text-aic-navy uppercase">
              {SITE_IDENTITY.logoOwnership}
            </figcaption>
          </figure>

          <div className="mt-6 sm:mt-7 space-y-5 text-[16.5px] sm:text-[17.5px] leading-[1.68] text-aic-body max-w-[66ch]">
            <p>
              <strong className="font-bold text-aic-blue">
                Premi e riconoscimenti:
              </strong>{' '}
              Premio Sviluppo Sostenibile Ecomondo 2014 – Migliore invenzione e
              brevetto, con adesione del Presidente della Repubblica Italiana.
            </p>

            <p>
              <strong className="font-bold text-aic-blue">
                Presidente Onorario, ideatore e proprietario dei diritti d&apos;autore
                della Fondazione AIC
              </strong>{' '}
              e dell&apos;intero progetto Fondazione AIC.
            </p>

            <p>
              <strong className="font-bold text-aic-blue">Specializzazioni:</strong>{' '}
              Teoria del Campo Unificato AIC-EC, ricerca storico-artistica, innovazione
              e divulgazione culturale; Fondamenti Storici della Teoria del Sincronismo
              Creativo (AIC).
            </p>

            <p>
              Oltre vent&apos;anni di ricerca, documento per documento: dal primo studio
              sugli Eventi Paralleli al Sincronismo Creativo, fino alla Teoria del
              Campo Unificato AIC-EC-HZ e alla Legge{' '}
              <strong className="font-bold text-aic-ink">S = φ(f)</strong>.
            </p>

            <p>
              <strong className="font-bold text-aic-blue">
                Cronologia compiuta dello studioso:
              </strong>{' '}
              il percorso realizzato, con premi, depositi, brevetti, libri, opere,
              invenzioni e fasi della ricerca in ordine di importanza — Premio Ecomondo
              2014 primo su tutti, Zenodo-CERN e Brevetti sullo stesso piano, musica
              ultima. Il sito personale esistente dello studioso, da condividere con il
              link.
            </p>
          </div>
        </div>

        {/* Colonna destra desktop: marchio AIC */}
        <aside className="hidden lg:flex lg:col-span-4 flex-col items-center lg:pt-8">
          <figure className="flex flex-col items-center">
            <AicLogo variant="hero" />
            <figcaption className="mt-4 max-w-[228px] text-center font-sans font-bold text-[11.5px] leading-[1.4] tracking-[0.03em] text-aic-navy uppercase">
              {SITE_IDENTITY.logoOwnership}
            </figcaption>
          </figure>
        </aside>
      </section>

      {/* 1. Premio Ecomondo 2014 — foto in alto + pannello blu come da bozza */}
      <section
        aria-labelledby="premio-ecomondo-title"
        className="mt-10 sm:mt-14 border-2 border-[#0055a5] bg-white overflow-hidden"
      >
        <div className="bg-white p-4 sm:p-6 flex justify-center">
          <img
            src="/assets/covers/cover_09.jpg"
            alt="Premiazione Ecomondo 2014: Luca Falace con la targa del Premio Sviluppo Sostenibile GeniusOm"
            className="w-full max-w-[340px] object-contain"
          />
        </div>

        <div className="bg-[#00529b] text-white px-5 py-7 sm:px-10 sm:py-9 text-center">
          <p className="text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.08em] text-white/90">
            PREMIO · ECOMONDO 2014
          </p>
          <h2
            id="premio-ecomondo-title"
            className="mt-2 font-sans font-bold text-[26px] sm:text-[32px] leading-[1.15] text-white"
            style={{ textWrap: 'balance' }}
          >
            Premio Sviluppo Sostenibile Ecomondo 2014
          </h2>
          <p className="mt-2.5 text-[15.5px] sm:text-[17px] font-semibold text-white/95 max-w-[54ch] mx-auto">
            Migliore invenzione e brevetto, con adesione del Presidente della
            Repubblica Italiana.
          </p>

          <blockquote className="mt-5 pt-5 border-t border-white/25 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/95 max-w-[60ch] mx-auto">
            «GENIUSOM Srl, per la progettazione di un compattatore a comparti
            differenziati, particolarmente adatto per utenze di una certa dimensione
            (scuole, ospedali, condomini ecc) perché riducendo i volumi dei rifiuti
            conferiti in modo differenziato ne favorisce la raccolta (anche con spazi
            ridotti a disposizione e con minori frequenze di ritiro) e il trasporto,
            abbassandone i costi, agli impianti di trattamento e di riciclo.»
          </blockquote>

          <div className="mt-5">
            <a
              href="https://premiosvilupposostenibile.org/edizione-2014/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-white underline underline-offset-4 hover:text-white/85"
            >
              Fonte ufficiale: Premio Sviluppo Sostenibile, edizione 2014
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Griglia metriche a 2 colonne come nella bozza */}
      <section
        aria-label="Sintesi del patrimonio intellettuale e documentale"
        className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {/* Zenodo · CERN — 4 */}
        <article className="border border-aic-line bg-white p-5 sm:p-6 text-center flex flex-col">
          <div className="mx-auto mb-3 h-[112px] w-[148px] sm:h-[124px] sm:w-[164px] overflow-hidden rounded border border-aic-line bg-[#0033a0] flex items-center justify-center p-2">
            <img
              src={INSTITUTION_LOGOS.zenodoCern.src}
              alt={INSTITUTION_LOGOS.zenodoCern.alt}
              loading="lazy"
              className="max-h-full max-w-full w-auto h-auto object-contain"
            />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            ZENODO · CERN
          </p>
          <p className="mt-1 font-sans font-bold text-[38px] leading-none text-[#00529b] tabular-nums">
            4
          </p>
          <h2 className="mt-1.5 font-sans font-bold text-[16px] text-aic-ink leading-snug">
            Depositi Scientifici Zenodo-CERN
          </h2>
          <p className="mt-1 text-[12.5px] text-aic-muted">
            Teoria del Campo Unificato AIC-EC-HZ · Legge S = φ(f)
          </p>

          <ul className="mt-3 space-y-2.5 text-[12px] leading-[1.45] text-aic-body flex-1">
            {ZENODO_LINKS.map((item) => (
              <li key={item.doi}>
                <span>{item.title} </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-aic-blue underline break-all"
                >
                  DOI {item.doi} ↗
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onNavigate('fonti', { fontiTab: 'zenodo' })}
            className="mt-4 pt-3 border-t border-aic-line text-[13px] font-bold text-aic-blue hover:underline cursor-pointer"
          >
            Dettagli Zenodo-CERN →
          </button>
        </article>

        {/* UIBM — 3 */}
        <article className="border border-aic-line bg-white p-5 sm:p-6 text-center flex flex-col">
          <CardThumb
            src={VERIFIED_UIBM_DOC}
            alt="Certificato ufficiale Brevetto GeniusOm — Ministero dello Sviluppo Economico, UIBM"
            contain
          />
          <div className="flex items-center justify-center gap-2 mb-1">
            <InstitutionLogoBadge logo={INSTITUTION_LOGOS.uibm} size="md" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            UIBM
          </p>
          <p className="mt-1 font-sans font-bold text-[38px] leading-none text-[#00529b] tabular-nums">
            3
          </p>
          <h2 className="mt-1.5 font-sans font-bold text-[16px] text-aic-ink leading-snug">
            Brevetti UIBM
          </h2>
          <div className="mt-2 space-y-1.5 text-[12.5px] leading-[1.5] text-aic-body flex-1">
            <p>
              <strong>GeniusOm</strong>
              <br />
              NA2013A000029 · ITNA20130029A1 (2013)
            </p>
            <p>
              <strong>Eco-Tuta</strong>
              <br />
              202018000003616 · IT201800003616U1 (2018)
            </p>
            <p>
              <strong>AIC-Sync© (2024)</strong> ·{' '}
              <a
                href="https://doi.org/10.5281/zenodo.17041593"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-aic-blue underline break-all"
              >
                DOI 10.5281/zenodo.17041593 ↗
              </a>
            </p>
            <p className="text-aic-muted pt-1">
              Più 2 internazionali: Aero-Massaggiatore WO2006051414A1 · Raffiche
              pneumatiche WO2007/141636 (a nome di Viviana Falace e AnnaMaria De
              Martino).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('progetti')}
            className="mt-4 pt-3 border-t border-aic-line text-[13px] font-bold text-aic-blue hover:underline cursor-pointer"
          >
            Apri Progetti e Brevetti →
          </button>
        </article>

        {/* SBN — 50 */}
        <article className="border border-aic-line bg-white p-5 sm:p-6 text-center flex flex-col justify-between">
          <div>
            <CardThumb
              src={VERIFIED_OPERA_CELESTE_PRESENTATION}
              alt="Presentazioni libri e conferenze di Luca Falace"
            />
            <div className="flex items-center justify-center gap-2 mb-1">
              <InstitutionLogoBadge logo={INSTITUTION_LOGOS.opacSbn} size="md" />
              <InstitutionLogoBadge logo={INSTITUTION_LOGOS.mibac} size="md" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              SBN
            </p>
            <p className="mt-1 font-sans font-bold text-[38px] leading-none text-[#00529b] tabular-nums">
              50
            </p>
            <h2 className="mt-1.5 font-sans font-bold text-[16px] text-aic-ink leading-snug">
              Libri Pubblicati dal 2005 a oggi
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.52] text-aic-body">
              46 libri pubblicati prima dell&apos;intelligenza artificiale, catalogati
              in OPAC SBN e depositati MiC · autore, ricercatore e scrittore dal 2005
              · date certe, ISBN e OPAC SBN di ogni pubblicazione.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('fonti', { fontiTab: 'libri' })}
            className="mt-4 pt-3 border-t border-aic-line text-[13px] font-bold text-aic-blue hover:underline cursor-pointer"
          >
            Elenco completo in Fonti →
          </button>
        </article>

        {/* MiBAC — 250 */}
        <article className="border border-aic-line bg-white p-5 sm:p-6 text-center flex flex-col justify-between">
          <div>
            <CardThumb
              src={VERIFIED_MIBAC_IMG}
              alt="Documentazione Ministero per i Beni Culturali, 2007"
              contain
            />
            <div className="flex flex-wrap items-center justify-center gap-2 mb-1">
              <InstitutionLogoBadge logo={INSTITUTION_LOGOS.mibac} size="md" />
              <InstitutionLogoBadge logo={INSTITUTION_LOGOS.icbsa} size="md" />
              <InstitutionLogoBadge logo={INSTITUTION_LOGOS.maxxi} size="md" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              MiBAC
            </p>
            <p className="mt-1 font-sans font-bold text-[38px] leading-none text-[#00529b] tabular-nums">
              250
            </p>
            <h2 className="mt-1.5 font-sans font-bold text-[16px] text-aic-ink leading-snug">
              Opere Visive
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.52] text-aic-body">
              Registrate MiBAC · esposizioni MAXXI e Capodimonte · Fonti importanti:
              DDS Discoteca di Stato e Museo dell&apos;Audiovisivo · Deposito Legale
              Ministero · PAN Palazzo delle Arti.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('fonti', { fontiTab: 'registri' })}
            className="mt-4 pt-3 border-t border-aic-line text-[13px] font-bold text-aic-blue hover:underline cursor-pointer"
          >
            Dettaglio in Fonti →
          </button>
        </article>

        {/* Ministero del Diritto d'Autore — 41 */}
        <article className="border border-aic-line bg-white p-5 sm:p-6 text-center flex flex-col justify-between">
          <div>
            <CardThumb
              alt="41 Invenzioni d'Ingegno"
              monogram="41 INVENZIONI"
              subLabel="1998–2018"
            />
            <div className="flex items-center justify-center mb-1">
              <InstitutionLogoBadge logo={INSTITUTION_LOGOS.mibac} size="sm" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-aic-blue">
              MINISTERO DEL DIRITTO D&apos;AUTORE
            </p>
            <p className="mt-1 font-sans font-bold text-[38px] leading-none text-[#00529b] tabular-nums">
              41
            </p>
            <h2 className="mt-1.5 font-sans font-bold text-[16px] text-aic-ink leading-snug">
              Invenzioni d&apos;Ingegno
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.52] text-aic-body">
              Sviluppi termo-dinamici indagati in tre generazioni.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('progetti')}
            className="mt-4 pt-3 border-t border-aic-line text-[13px] font-bold text-aic-blue hover:underline cursor-pointer"
          >
            Esplora Progetti →
          </button>
        </article>

        {/* MEDIA — 41 */}
        <article className="border border-aic-line bg-white p-5 sm:p-6 text-center flex flex-col justify-between">
          <div>
            <CardThumb
              src="/assets/aistudio/Screenshot_20261224_154735_YouTube_a3a627f1.jpg"
              alt="Copertina del documentario Dalla meccanica quantistica al Campo Unificato di Luca Falace"
              wide
              contain
            />
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              MEDIA
            </p>
            <p className="mt-1 font-sans font-bold text-[38px] leading-none text-[#00529b] tabular-nums">
              41
            </p>
            <h2 className="mt-1.5 font-sans font-bold text-[16px] text-aic-ink leading-snug">
              Episodi Storici
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.52] text-aic-body">
              Storiografia video: «Oltre il velo di Copenaghen» · «Dalla meccanica
              quantistica al Campo Unificato Hertziano di Luca Falace».
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('filmografia')}
            className="mt-4 pt-3 border-t border-aic-line text-[13px] font-bold text-aic-blue hover:underline cursor-pointer"
          >
            Apri Filmografia →
          </button>
        </article>

        {/* USA — 40 Composizioni Musicali (ultima) */}
        <article className="border border-aic-line bg-white p-5 sm:p-6 text-center flex flex-col justify-between sm:col-span-1">
          <div>
            <CardThumb
              alt="40 Composizioni Musicali"
              monogram="40 BRANI"
              subLabel="Editori USA"
            />
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              USA
            </p>
            <p className="mt-1 font-sans font-bold text-[38px] leading-none text-[#00529b] tabular-nums">
              40
            </p>
            <h2 className="mt-1.5 font-sans font-bold text-[16px] text-aic-ink leading-snug">
              Composizioni Musicali
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.52] text-aic-body">
              Pubblicate da editori USA americani · risonanza coesiva e
              d&apos;isocronia.
            </p>
          </div>
        </article>
      </section>

      {/* Riga riepilogo + due pulsanti */}
      <div className="mt-8 text-center space-y-4">
        <p className="text-[14px] leading-[1.6] text-aic-body max-w-[66ch] mx-auto">
          In questo archivio: 150 schede documentali · 8 fasi della ricerca · 4 paper
          Zenodo · 1.014 foto Flickr · hub ufficiale Altervista in Fonti · Archivio dei
          Portali 1, 2 e 4 · Enciclopedia AIC in Fonti
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('fonti', { fontiTab: 'registri' })}
            className="px-5 py-2.5 text-[14px] font-bold text-aic-blue border border-aic-blue bg-white hover:bg-aic-surface transition-colors cursor-pointer"
          >
            Archivio dei Portali 1, 2 e 4
          </button>
          <button
            type="button"
            onClick={() => onNavigate('enciclopedia')}
            className="px-5 py-2.5 text-[14px] font-bold text-aic-blue border border-aic-blue bg-white hover:bg-aic-surface transition-colors cursor-pointer"
          >
            Enciclopedia AIC
          </button>
        </div>
      </div>

      {/* NOMI E ACRONIMI — TOCCA PER L'ENCICLOPEDIA AIC */}
      <section aria-labelledby="nomi-acronimi-title" className="mt-10 sm:mt-12">
        <h2
          id="nomi-acronimi-title"
          className="text-center font-sans font-bold uppercase text-[12.5px] tracking-[0.07em] text-aic-blue mb-5"
        >
          NOMI E ACRONIMI — TOCCA PER L&apos;ENCICLOPEDIA AIC
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {ACRONYM_CARDS.map((card) => (
            <button
              key={card.label}
              type="button"
              onClick={() => onOpenEnciclopedia(card.query)}
              className="border border-aic-line bg-white hover:border-aic-blue transition-colors text-left flex flex-col overflow-hidden cursor-pointer group"
            >
              <div
                className={`h-[118px] w-full flex items-center justify-center overflow-hidden border-b border-aic-line p-2.5 ${
                  card.imageBgClass ?? 'bg-aic-surface'
                }`}
              >
                {card.isAicLogo ? (
                  <div className="scale-[0.58] origin-center">
                    <AicLogo variant="hero" />
                  </div>
                ) : card.imageUrl ? (
                  <img
                    src={card.imageUrl}
                    alt={card.label}
                    loading="lazy"
                    className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="h-full w-full bg-[#001744] text-white flex flex-col items-center justify-center px-2 text-center">
                    <span className="font-sans font-bold text-[15px] leading-tight">
                      {card.monogram ?? card.label}
                    </span>
                    {card.subLabel && (
                      <span className="mt-1 text-[10.5px] text-white/80 leading-tight">
                        {card.subLabel}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <span className="px-3 py-2.5 text-[13.5px] font-bold text-aic-blue group-hover:underline leading-snug">
                {card.label}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('fonti', { fontiTab: 'libri' })}
          className="mt-5 w-full border border-aic-line bg-white hover:bg-aic-surface px-4 py-3.5 flex items-center justify-between gap-3 text-left text-[15px] font-bold text-aic-blue transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <ChevronRight className="w-4 h-4 shrink-0" />
            <span>Elenco pubblicazioni dal 2005 ad oggi (data, ISBN, OPAC SBN)</span>
          </span>
          <InstitutionLogoBadge logo={INSTITUTION_LOGOS.opacSbn} size="sm" />
        </button>
      </section>

      {/* Indice cronologico */}
      <section
        aria-labelledby="indice-cronologico-title"
        className="mt-10 sm:mt-12 max-w-[760px]"
      >
        <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-aic-line">
            <h2
              id="indice-cronologico-title"
              className="font-sans font-bold text-[19px] sm:text-[21px] text-aic-blue leading-tight"
            >
              Indice cronologico
            </h2>
          </div>

          <ul role="list" className="divide-y divide-aic-line">
            {CHRONO_ERA_BUCKETS.map((period) => {
              const isAll = period.id === 'all';
              const isSelected = selectedPeriodId === period.id;
              return (
                <li key={period.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPeriod(period.id)}
                    className={`w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-aic-blue ${
                      isSelected
                        ? 'bg-aic-surface'
                        : 'bg-white hover:bg-aic-surface'
                    }`}
                  >
                    <span
                      className={`text-[15.5px] sm:text-[16px] leading-snug ${
                        isAll || isSelected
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
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
