import {
  ARTWORKS_CATALOG,
  BOOKS_CATALOG,
  INSTITUTIONAL_PLACES,
  INVENTIONS_CATALOG,
  LEGAL_PROTOCOLS,
  LUCIO_PATENTS_CATALOG,
  PAOLO_WORKS_CATALOG,
  TV_SHOWS_CATALOG,
  ZENODO_DEPOSITS,
} from './portalCatalogs';
import { TIMELINE_150 } from './unifiedTimeline';

export type SectionId =
  | 'inizio'
  | 'aic'
  | 'timeline'
  | 'mappa'
  | 'filmografia'
  | 'galleria'
  | 'origini'
  | 'fonti'
  | 'progetti'
  | 'enciclopedia';

export interface NavItem {
  id: SectionId;
  label: string;
  navLabel: string;
  description: string;
}

export interface ChronoPeriod {
  id: string;
  label: string;
  count: number;
  countLabel: string;
  note: string;
}

export interface LegalRegistry {
  id: string;
  entity: string;
  description: string;
  highlight?: string;
}

export interface FamilyRoot {
  period: string;
  figure: string;
  role: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'inizio',
    label: 'INIZIO',
    navLabel: 'Inizio',
    description: 'Pagina iniziale del sito personale del Dott. Luca Falace e indice cronologico.',
  },
  {
    id: 'aic',
    label: 'AIC',
    navLabel: 'AIC',
    description: 'Attività Intellettive Creative: ideazione, creazione, significato e fondamenti teorici.',
  },
  {
    id: 'timeline',
    label: 'TIMELINE',
    navLabel: 'Timeline',
    description:
      'Quando è successo, in ordine cronologico: dalle radici familiari del 1888 alla ricerca dal 1997 ad oggi, raggruppata per decennio e per anno. 150 schede.',
  },
  {
    id: 'mappa',
    label: 'MAPPA',
    navLabel: 'Mappa',
    description:
      'Come si collega la ricerca: ogni punto è una scheda, posizionato per anno e disciplina; ogni linea è un collegamento documentale. Tocca un punto per isolare i suoi legami, poi apri la scheda.',
  },
  {
    id: 'filmografia',
    label: 'FILMOGRAFIA',
    navLabel: 'Filmografia',
    description:
      'Documentazione Video del Dott. Luca Falace in ordine di importanza: 37 video ufficiali, 17 video Vimeo verificati, premi e media nazionali, ricerca scientifica e archivio familiare.',
  },
  {
    id: 'galleria',
    label: 'GALLERIA',
    navLabel: 'Galleria',
    description:
      'Archivio Documentazione: 42 fotografie, 65 album completi e fotostream Flickr da 1.014 foto.',
  },
  {
    id: 'origini',
    label: 'ORIGINI',
    navLabel: 'Origini',
    description:
      'Origini Arte & Scienza: Paolo Falace (Arte) & Lucio Falace (Scienza) — I Due Maestri di Famiglia.',
  },
  {
    id: 'fonti',
    label: 'FONTI',
    navLabel: 'Fonti',
    description:
      'Archivio delle fonti: collegamenti ufficiali, 50 pubblicazioni 2005–2027 (ISBN e OPAC SBN), depositi CERN Zenodo, brevetti e documenti istituzionali.',
  },
  {
    id: 'progetti',
    label: 'PROGETTI',
    navLabel: 'Progetti',
    description:
      'Progetto Fondazione Falace delle Attività Intellettive Creative AIC, Humana Hub AIC, Enciclopedia delle AIC, invenzioni e brevetti.',
  },
  {
    id: 'enciclopedia',
    label: 'ENCICLOPEDIA',
    navLabel: 'Enciclopedia',
    description:
      'Enciclopedia delle Attività Intellettive Creative AIC — Biblioteca, Bibliografia e Biografia del Dott. Luca Falace.',
  },
];

export const SITE_IDENTITY = {
  headerTop: 'ATTIVITÀ INTELLETTIVE CREATIVE',
  headerAcronym: 'AIC',
  headerSub: 'DI LUCA FALACE · FILMOGRAFIA SCIENTIFICA INTERATTIVA',
  kicker:
    "ATTIVITÀ INTELLETTIVE CREATIVE AIC DI LUCA FALACE · SITO PERSONALE · FILMOGRAFIA SCIENTIFICA INTERATTIVA · CRONOLOGIA COMPIUTA DELLO STUDIOSO · RADICI FAMILIARI: IL BISNONNO INVENTORE, BREVETTO 1888 · LUCIO LA SCIENZA, ANNI OTTANTA–2008 · PAOLO L'ARTE, FILMOGRAFIA 1963–1994 · LUCA, NATO NEL 1970: RICERCA DAL 1997 AD OGGI",
  name: 'Dott. Luca Falace',
  roleTitle: 'Ricercatore Indipendente – ATECO 72.2',
  roleSubtitle: 'Ricerca e Sviluppo nelle Scienze Sociali e Umanistiche',
  disciplines: "Storico dell'Arte · Docente · Inventore · Imprenditore",
  logoOwnership:
    'ACRONIMO E LOGO DI PROPRIETÀ DI LUCA FALACE — IDEAZIONE, CREAZIONE E SIGNIFICATO',
  footerOwnership:
    'ACRONIMO E LOGO AIC DI PROPRIETÀ DI LUCA FALACE — IDEAZIONE, CREAZIONE E SIGNIFICATO',
  copyright:
    '© 2005–2027 Luca Falace · Premio Ecomondo 2014 · Zenodo-CERN · Brevetti UIBM',
  footerTagline:
    'Sito personale di studio, ricerca e consultazione della cronologia compiuta dello studioso.',
};

export const CHRONO_PERIODS: ChronoPeriod[] = [
  {
    id: 'all',
    label: 'Tutta la cronologia (1888–2026)',
    count: 150,
    countLabel: '150 schede',
    note: 'Percorso integrale dello studioso in ordine cronologico e d’importanza (inclusa 1 scheda 2027 in preparazione).',
  },
  {
    id: '1880',
    label: '1880 · Le radici familiari',
    count: 1,
    countLabel: '1 scheda',
    note: 'Il bisnonno inventore e il brevetto del 1888.',
  },
  {
    id: '1960',
    label: 'Anni 1960',
    count: 1,
    countLabel: '1 scheda',
    note: "Avvio della filmografia artistica di Paolo (1963–1994).",
  },
  {
    id: '1980',
    label: 'Anni 1980',
    count: 2,
    countLabel: '2 schede',
    note: 'Attività scientifica di Lucio (anni Ottanta–2008).',
  },
  {
    id: '1990',
    label: 'Anni 1990',
    count: 7,
    countLabel: '7 schede',
    note: 'Avvio della ricerca personale di Luca nel 1997.',
  },
  {
    id: '2000',
    label: 'Anni 2000',
    count: 31,
    countLabel: '31 schede',
    note: 'Depositi MIC / MiBAC, UIBM, OPAC SBN dal 2005; Discoteca di Stato / Dds e Museo MAXXI dal 2007.',
  },
  {
    id: '2010',
    label: 'Anni 2010',
    count: 68,
    countLabel: '68 schede',
    note: 'Premio Sviluppo Sostenibile Ecomondo 2014 — Migliore invenzione e brevetto.',
  },
  {
    id: '2020',
    label: 'Anni 2020 (2020–2025)',
    count: 31,
    countLabel: '31 schede',
    note: 'Eco-Tuta 2020, Il Metodo 2024, Fondazione AIC 2024, primi depositi CERN Zenodo 2025.',
  },
  {
    id: '2026',
    label: 'Anno 2026',
    count: 8,
    countLabel: '8 schede',
    note: 'Legge S = φ(f) DOI 10.5281/zenodo.20414984, Volume Terzo (730 pp.), Il Campo di Hertz e aggiornamento CERN.',
  },
  {
    id: '2027',
    label: 'In preparazione (2027)',
    count: 1,
    countLabel: '1 scheda',
    note: 'Volume in preparazione: Sincronismo Creativo Il Metodo AIC & Il Campo Unificato Hertziano S = φ(f).',
  },
];

export const LEGAL_REGISTRIES: LegalRegistry[] = [
  {
    id: 'mic',
    entity: 'MIC / MiBAC',
    description: "Ministero della Cultura, Tutela Diritto d'Autore dal 2005",
  },
  {
    id: 'uibm',
    entity: 'UIBM',
    description: "Ufficio Italiano Brevetti e Marchi, Brevetti d'Invenzione Industriale dal 2005",
  },
  {
    id: 'zenodo',
    entity: 'CERN Zenodo',
    description: "Archivio Digitale DOI dell'Unione Europea dal 2025 · DOI 10.5281/zenodo.20414984",
  },
  {
    id: 'opac',
    entity: 'OPAC SBN',
    description: 'ICCU Registro Bibliotecario Nazionale dal 2005',
  },
  {
    id: 'dds',
    entity: 'Discoteca di Stato / Dds',
    description: "Museo dell'audiovisivo, Deposito Legale dal 2007",
  },
  {
    id: 'maxxi',
    entity: 'Museo MAXXI',
    description: 'Catalogazione Arte Contemporanea dal 2007',
  },
  {
    id: 'usdcr',
    entity: 'US Digital Copyright Registry',
    description: "Certificazione internazionale di deposito e tutela d'anteriorità digitale",
  },
];

export const GENERAL_INFO_LINES: Array<{ text: string; strongPrefix?: string }> = [
  {
    text: 'Filmografia Scientifica Interattiva · cronologia compiuta dello studioso',
  },
  {
    text: "Dott. Luca Falace · Ricercatore Indipendente · Storico dell'Arte · Docente · Inventore · Imprenditore",
  },
  {
    text: "Presidente Onorario e proprietario dei diritti d'autore della Fondazione AIC",
  },
  {
    text: "Radici familiari: bisnonno inventore, brevetto 1888 · Lucio la scienza, anni Ottanta–2008 · Paolo l'arte, filmografia 1963–1994 · Luca, nato nel 1970: ricerca dal 1997 ad oggi",
  },
  {
    strongPrefix: 'Codice ATECO 72.20.00',
    text: ' — Ricerca e Sviluppo Sperimentale nel campo delle Scienze Sociali e Umanistiche',
  },
];

export const FAMILY_ROOTS: FamilyRoot[] = [
  {
    period: '1888',
    figure: 'Il bisnonno inventore',
    role: 'Brevetto 1888 · le radici familiari dell’invenzione e della ricerca applicata.',
  },
  {
    period: '1963–1994',
    figure: 'Paolo',
    role: "L'arte e la filmografia storica (1963–1994).",
  },
  {
    period: 'Anni Ottanta–2008',
    figure: 'Lucio',
    role: 'La scienza (anni Ottanta–2008).',
  },
  {
    period: 'Dal 1997 ad oggi',
    figure: 'Luca (nato nel 1970)',
    role: "Ricercatore Indipendente, Storico dell'Arte, Docente, Inventore, Imprenditore. Ideatore delle Attività Intellettive Creative AIC.",
  },
];

export interface SearchableEntry {
  id: string;
  section: SectionId;
  sectionLabel: string;
  title: string;
  excerpt: string;
}

export const SEARCHABLE_CONTENT: SearchableEntry[] = [
  {
    id: 'bio-main',
    section: 'inizio',
    sectionLabel: 'Inizio',
    title: 'Dott. Luca Falace — Ricercatore Indipendente (ATECO 72.2)',
    excerpt:
      "Storico dell'Arte, Docente, Inventore, Imprenditore. Ricerca e Sviluppo nelle Scienze Sociali e Umanistiche.",
  },
  {
    id: 'award-ecomondo',
    section: 'inizio',
    sectionLabel: 'Inizio',
    title: 'Premio Sviluppo Sostenibile Ecomondo 2014',
    excerpt:
      'Migliore invenzione e brevetto, con adesione del Presidente della Repubblica Italiana. Primo tra i riconoscimenti della cronologia.',
  },
  {
    id: 'aic-ownership',
    section: 'aic',
    sectionLabel: 'AIC',
    title: 'Acronimo e logo AIC — Attività Intellettive Creative',
    excerpt:
      "Ideazione, creazione e significato di proprietà di Luca Falace. Presidente Onorario e proprietario dei diritti d'autore della Fondazione AIC.",
  },
  {
    id: 'theory-unified',
    section: 'aic',
    sectionLabel: 'AIC',
    title: 'Teoria del Campo Unificato AIC-EC-HZ e Legge S = φ(f)',
    excerpt:
      'Dal primo studio sugli Eventi Paralleli al Sincronismo Creativo (AIC), fino alla Teoria del Campo Unificato AIC-EC-HZ e alla Legge S = φ(f).',
  },
  ...CHRONO_PERIODS.map((p) => ({
    id: `chrono-${p.id}`,
    section: 'timeline' as SectionId,
    sectionLabel: 'Timeline',
    title: `${p.label} — ${p.countLabel}`,
    excerpt: p.note,
  })),
  ...TIMELINE_150.map((t) => ({
    id: `tl150-${t.id}`,
    section: 'timeline' as SectionId,
    sectionLabel: `Timeline · ${t.displayDate}`,
    title: t.title,
    excerpt: t.description,
  })),
  ...LEGAL_REGISTRIES.map((r) => ({
    id: `reg-${r.id}`,
    section: 'fonti' as SectionId,
    sectionLabel: 'Fonti',
    title: r.entity,
    excerpt: r.description,
  })),
  ...LEGAL_PROTOCOLS.map((p) => ({
    id: `prot-${p.id}`,
    section: 'fonti' as SectionId,
    sectionLabel: 'Fonti',
    title: p.title,
    excerpt: `${p.protocol} · ${p.object}`,
  })),
  ...ZENODO_DEPOSITS.map((d) => ({
    id: `zen-${d.id}`,
    section: 'fonti' as SectionId,
    sectionLabel: 'Fonti',
    title: d.title,
    excerpt: `DOI ${d.doi} · ${d.abstract}`,
  })),
  ...BOOKS_CATALOG.map((b) => ({
    id: `book-${b.id}`,
    section: 'fonti' as SectionId,
    sectionLabel: 'Fonti · Libri',
    title: `${b.title} (${b.year})`,
    excerpt: `${b.publisher}${b.isbn ? ' · ISBN ' + b.isbn : ''} · ${b.description}`,
  })),
  ...INVENTIONS_CATALOG.map((i) => ({
    id: `inv-${i.id}`,
    section: 'progetti' as SectionId,
    sectionLabel: 'Progetti · Brevetti',
    title: i.title,
    excerpt: `${i.patentNum ? i.patentNum + ' · ' : ''}${i.description}`,
  })),
  ...LUCIO_PATENTS_CATALOG.map((p) => ({
    id: `lucio-${p.code}`,
    section: 'progetti' as SectionId,
    sectionLabel: 'Progetti · Lucio Falace',
    title: `${p.code} — ${p.title}`,
    excerpt: `Brevetto ${p.office} (${p.year})`,
  })),
  ...ARTWORKS_CATALOG.map((a) => ({
    id: `art-${a.id}`,
    section: 'galleria' as SectionId,
    sectionLabel: 'Galleria',
    title: `${a.title} (${a.year})`,
    excerpt: `${a.category} · ${a.venue} · ${a.description}`,
  })),
  ...TV_SHOWS_CATALOG.map((t) => ({
    id: `tv-${t.num}`,
    section: 'filmografia' as SectionId,
    sectionLabel: 'Filmografia · TV',
    title: t.title,
    excerpt: t.description,
  })),
  ...PAOLO_WORKS_CATALOG.map((w, idx) => ({
    id: `paolo-${idx}`,
    section: 'filmografia' as SectionId,
    sectionLabel: 'Filmografia · Paolo Falace',
    title: `${w.title} (${w.year})`,
    excerpt: `${w.type} · ${w.details}`,
  })),
  ...INSTITUTIONAL_PLACES.map((pl) => ({
    id: `place-${pl.id}`,
    section: 'mappa' as SectionId,
    sectionLabel: 'Mappa',
    title: `${pl.city} — ${pl.institution}`,
    excerpt: pl.detail,
  })),
  ...FAMILY_ROOTS.map((f) => ({
    id: `root-${f.period}`,
    section: 'origini' as SectionId,
    sectionLabel: 'Origini',
    title: `${f.period} · ${f.figure}`,
    excerpt: f.role,
  })),
];
