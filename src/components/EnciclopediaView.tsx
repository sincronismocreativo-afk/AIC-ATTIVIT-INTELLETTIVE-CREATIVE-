import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Download,
  ExternalLink,
  Search,
} from 'lucide-react';
import {
  BOOK_COVERS,
  BRAND_LOGOS,
  FAMILY_PORTRAITS,
  INSTITUTION_LOGOS,
  resolveBookCoverByTitle,
} from '../data/bookCovers';
import { InstitutionLogoRow } from './InstitutionLogo';
import {
  ARTWORKS_CATALOG,
  BOOKS_CATALOG,
  DOCUMENTARY_EPISODES,
  INVENTIONS_CATALOG,
  LUCIO_PATENTS_CATALOG,
  TV_SHOWS_CATALOG,
  ZENODO_DEPOSITS,
  type EncyclopediaArticle,
} from '../data/portalCatalogs';

interface EnciclopediaEntry {
  id: string;
  category: string;
  section: 'biblioteca' | 'bibliografia' | 'biografia' | 'archivio' | 'enciclopedia';
  title: string;
  date?: string;
  source: string;
  excerpt: string;
  paragraphs: string[];
  tags: string[];
  externalUrl?: string;
  coverImage?: string;
}

interface EnciclopediaViewProps {
  initialQuery?: string;
}

const ENCICLOPEDIA_PORTAL_URL = 'https://enciclopedia-fondazione-falace.vercel.app/';

const CORE_ENCYCLOPEDIA_ENTRIES: EnciclopediaEntry[] = [
  {
    id: 'core-ff',
    category: 'Istituzione',
    section: 'biografia',
    title: 'Fondazione Falace delle Attività Intellettive Creative',
    date: '2005–2026',
    source: 'Enciclopedia AIC',
    coverImage: BRAND_LOGOS.fondazioneFalace.src,
    excerpt:
      'Progetto futuro della nuova seconda Fondazione con il nome di famiglia, distinto dalla Fondazione AIC costituita nel 2024.',
    paragraphs: [
      'Il Progetto Fondazione Falace delle Attività Intellettive Creative AIC nasce sulla base identica della precedente Fondazione AIC (costituita nel 2024 e inaugurata il 24 ottobre 2024 a Villa Scipione, Napoli), come progetto futuro con il nome di famiglia.',
      'Tutela, validazione e promozione delle Attività Intellettive Creative AIC nel mondo, valorizzando l’archivio scientifico di Lucio Falace, il patrimonio artistico e cinematografico di Paolo Falace e la ricerca del Dott. Luca Falace dal 1997 ad oggi.',
    ],
    tags: ['Fondazione Falace', 'AIC', 'Istituzione'],
  },
  {
    id: 'core-aic-fondazione',
    category: 'Istituzione',
    section: 'biografia',
    title: 'Fondazione AIC (costituita nel 2024)',
    date: '24/10/2024',
    source: 'Enciclopedia AIC',
    coverImage: BRAND_LOGOS.aic.src,
    excerpt:
      'Fondazione costituita nel 2024 e inaugurata il 24 ottobre 2024 a Villa Scipione, Napoli; realtà distinta dal futuro Progetto Fondazione Falace.',
    paragraphs: [
      'La Fondazione AIC è stata costituita nel 2024 e inaugurata il 24 ottobre 2024 a Villa Scipione, Napoli. Il Dott. Luca Falace è Presidente Onorario, ideatore e proprietario dei diritti d’autore.',
    ],
    tags: ['Fondazione AIC', '2024', 'Villa Scipione'],
  },
  {
    id: 'core-medium',
    category: 'Istituzione',
    section: 'archivio',
    title: 'Medium (piattaforma)',
    date: '2012',
    source: 'Archivio integrato Medium',
    excerpt:
      'Portale editoriale e di social journalism fondato nel 2012 da Evan Williams, dove sono stati pubblicati i saggi del Dott. Luca Falace migrati nell’Enciclopedia.',
    paragraphs: [
      'Medium è un portale editoriale e di social journalism internazionale fondato nel 2012 da Evan Williams (co-fondatore di Twitter e Blogger), nato a San Francisco per ospitare testi lunghi e approfondimenti curati.',
      'L’archivio saggistico e scientifico pubblicato dal Dott. Luca Falace su Medium è stato migrato e reso consultabile localmente in questa Enciclopedia per assicurarne la conservazione e l’accesso diretto.',
    ],
    tags: ['Medium', 'Saggi', 'Archivio'],
    externalUrl: 'https://medium.com/@dottlucafalace',
  },
  {
    id: 'core-luca',
    category: 'Biografia',
    section: 'biografia',
    title: 'Luca Falace',
    date: '1970–2026',
    source: 'Enciclopedia AIC',
    excerpt:
      'Ricercatore indipendente (ATECO 72.2), storico dell’arte, docente, inventore e imprenditore. Premio Sviluppo Sostenibile Ecomondo 2014.',
    paragraphs: [
      'Nato nel 1970, il Dott. Luca Falace porta avanti dal 1997 la ricerca sul Sincronismo Creativo e sul Metodo AIC, con prima intervista televisiva nazionale su RAI 2 (Uno Mattina, 1997).',
      'Autore di 50 libri pubblicati dal 2005 (46 prima dell’intelligenza artificiale), titolare di brevetti UIBM tra cui GeniusOm (Premio Sviluppo Sostenibile Ecomondo 2014, Shark Tank Italia 2015) ed Eco-Tuta Termodinamica (donata al Movimento Europeo Italia nel marzo 2020), e autore dei quattro depositi scientifici su CERN Zenodo con DOI permanente.',
    ],
    tags: ['Luca Falace', 'Biografia', 'Ecomondo 2014', 'Sincronismo Creativo'],
  },
  {
    id: 'core-paolo',
    category: 'Biografia',
    section: 'biografia',
    title: 'Paolo Falace',
    date: '1963–1994',
    source: 'Enciclopedia AIC',
    coverImage: FAMILY_PORTRAITS.paolo.src,
    excerpt:
      'Zio di Luca Falace, attore di teatro classico, erudito shakespeariano e interprete cinematografico e televisivo (filmografia 1963–1994).',
    paragraphs: [
      'Paolo Falace rappresenta la radice umanistica, teatrale e cinematografica nella genealogia artistica del Dott. Luca Falace. Ha lavorato in teatro classico, sceneggiati RAI e cinema tra il 1963 e il 1994.',
    ],
    tags: ['Paolo Falace', 'Arte', 'Cinema', 'Teatro'],
  },
  {
    id: 'core-lucio',
    category: 'Biografia',
    section: 'biografia',
    title: 'Lucio Falace',
    date: 'Anni 1980–2008',
    source: 'Enciclopedia AIC',
    coverImage: FAMILY_PORTRAITS.lucio.src,
    excerpt:
      'Padre di Luca Falace, inventore progettista elettronico, autore della prima lampada a risparmio energetico al mondo (RAI 1 Cervelloni 1995, Canale 5 Costanzo 1995).',
    paragraphs: [
      'Lucio Falace incarna la radice scientifica e brevettuale della famiglia. Autore di oltre 46 brevetti nazionali e internazionali, fu protagonista nel 1995 a RAI 1 (Cervelloni) e Canale 5 (Maurizio Costanzo Show) con la prima lampada a risparmio energetico al mondo.',
    ],
    tags: ['Lucio Falace', 'Scienza', 'Brevetti'],
  },
  {
    id: 'core-sync',
    category: 'Teoria',
    section: 'enciclopedia',
    title: 'Sincronismo Creativo',
    date: '1997–2026',
    source: 'Enciclopedia AIC',
    excerpt:
      'Teoria degli eventi paralleli sviluppata dal Dott. Luca Falace dal 2005 e formalizzata tra il 2025 e il 2026 nei depositi CERN Zenodo.',
    paragraphs: [
      'Il Sincronismo Creativo è una teoria degli eventi paralleli e della sincronicità intenzionale sviluppata dal Dott. Luca Falace a partire dagli studi del 1997 e pubblicata dal 2005.',
      'Nel 2025–2026 è stata formalizzata nella Trilogia del Campo Unificato AIC-EC-HZ e nei quattro depositi scientifici presso CERN Zenodo, fino alla Legge S = φ(f) (DOI 10.5281/zenodo.20414984).',
    ],
    tags: ['Sincronismo Creativo', 'Campo Unificato', 'S = φ(f)'],
  },
  {
    id: 'core-opera-celeste',
    category: 'Concetto',
    section: 'biblioteca',
    title: "L'Opera Celeste",
    date: '30/09/2005',
    source: 'Enciclopedia AIC',
    coverImage: BOOK_COVERS.operaCeleste1,
    excerpt:
      'Romanzo alchemico-filosofico (O.R.O. Edizioni, ISBN 88-901926-0-7, OPAC SBN NAP0339379), prima pubblicazione organica dell’autore (3 edizioni: 2005, 2010, 2013).',
    paragraphs: [
      "Pubblicato in prima edizione nel 2005 con O.R.O. Edizioni (ISBN 88-901926-0-7, OPAC SBN NAP0339379), in seconda edizione/ristampa nel 2010 con il Gruppo Editoriale L'Espresso (Il Mio Libro) e in terza edizione nel 2013 con Iemme Edizioni (ISBN cartaceo 978-88-97776-08-6 · eBook 978-88-97776-36-9), L'Opera Celeste introduce il lessico simbolico e progettuale della ricerca AIC; alle pp. 372–373 espone l’anteriorità della Terapia dell’Aria.",
    ],
    tags: ["L'Opera Celeste", 'ISBN 88-901926-0-7', 'OPAC SBN', 'Iemme Edizioni'],
    externalUrl: 'https://lucafalace.altervista.org/libri-2/',
  },
  {
    id: 'core-keely',
    category: 'Teoria',
    section: 'enciclopedia',
    title: 'Sympathetic Vibratory Physics (John Keely)',
    date: 'Storiografia',
    source: 'Enciclopedia AIC',
    excerpt:
      'Uno dei tre pilastri storiografici comparati a posteriori nell’episodio 29 dei documentari del Sincronismo Creativo.',
    paragraphs: [
      'Nell’analisi storiografica comparata del Dott. Luca Falace, le ricerche di John Keely sulle vibrazioni simpatiche vengono poste in dialogo con la risonanza elettromagnetica estesa di Tesla e con gli studi di sincronizzazione emisferica.',
    ],
    tags: ['Keely', 'Risonanza', 'Teoria'],
  },
  {
    id: 'core-tesla',
    category: 'Teoria',
    section: 'enciclopedia',
    title: 'Risonanza Elettromagnetica Estesa (Nikola Tesla)',
    date: 'Storiografia',
    source: 'Enciclopedia AIC',
    excerpt:
      'Confronto storico tra le ricerche sulle risonanze elettromagnetiche e il modello AIC-EC-HZ.',
    paragraphs: [
      'Analizzata nei documentari e nei quaderni di ricerca del Dott. Luca Falace come antecedente storico delle riflessioni sui campi risonanti.',
    ],
    tags: ['Tesla', 'Risonanza', 'Teoria'],
  },
  {
    id: 'core-monroe',
    category: 'Teoria',
    section: 'enciclopedia',
    title: 'Gateway Process / Hemi-Sync (CIA / Monroe Institute)',
    date: 'Storiografia',
    source: 'Enciclopedia AIC',
    excerpt:
      'Riferimento storico alla sincronizzazione binaurale e agli stati di coerenza cerebrale analizzato nella serie documentaria.',
    paragraphs: [
      'Esplorato nel confronto sui protocolli audio-binaurali e sulla coerenza interemisferica nell’ambito del Ciclo Operativo AIC-EC-HZ.',
    ],
    tags: ['Monroe', 'Hemi-Sync', 'EEG'],
  },
  {
    id: 'core-aic-ec-hz',
    category: 'Teoria',
    section: 'enciclopedia',
    title: 'Modello AIC-EC-HZ (Dott. Luca Falace)',
    date: '2026',
    source: 'Enciclopedia AIC',
    excerpt:
      'Formalizzazione del Campo Unificato Esteso e della Legge S = φ(f), depositata su CERN Zenodo il 27 maggio 2026.',
    paragraphs: [
      'Il Modello AIC-EC-HZ riunisce il campo creativo, l’interazione psicofisica e le frequenze hertziane biologiche nella Legge S = φ(f), documentata nel Volume Terzo e nel deposito Zenodo DOI 10.5281/zenodo.20414984.',
    ],
    tags: ['AIC-EC-HZ', 'Zenodo', 'S = φ(f)'],
    externalUrl: 'https://zenodo.org/records/20414984',
  },
];

function classifyArticle(art: EncyclopediaArticle): {
  category: string;
  section: EnciclopediaEntry['section'];
} {
  const hay = `${art.title} ${art.tags.join(' ')}`.toLowerCase();
  const isMedium = art.source === 'Medium';
  const prefix = isMedium ? 'Archivio Medium — ' : 'Archivio Storico — ';

  if (/shark tank|rai|tv|televisione|uno mattina|mediaset|magalli|intervista|media/.test(hay)) {
    return { category: `${prefix}Televisione & Media`, section: 'archivio' };
  }
  if (/ecomondo|premio|riconosciment|vincitor/.test(hay)) {
    return { category: `${prefix}Premi & Riconoscimenti`, section: 'archivio' };
  }
  if (/brevett|geniusom|invenzion|eco-tuta|aero-massaggi|aic-sync/.test(hay)) {
    return { category: `${prefix}Brevetti & Invenzioni`, section: 'bibliografia' };
  }
  if (/libro|libri|isbn|opac|volume|trattato|opera celeste|metodo|pubblicazion/.test(hay)) {
    return { category: `${prefix}Libri & Pubblicazioni`, section: 'biblioteca' };
  }
  if (/mostra|quadr|pittura|museo|capodimonte|maxxi|pan/.test(hay)) {
    return { category: `${prefix}Mostre & Opere`, section: 'archivio' };
  }
  if (/biografia|luca falace|paolo falace|lucio falace|famiglia/.test(hay)) {
    return { category: `${prefix}Biografia`, section: 'biografia' };
  }
  if (/sincronism|campo unificato|quantist|pauli|einstein|zenodo|hertz|teoria|s = /.test(hay)) {
    return { category: `${prefix}Teoria & Scienza`, section: 'enciclopedia' };
  }
  return {
    category: isMedium ? 'Archivio Medium — Articoli & Saggi' : 'Archivio Storico — Documenti',
    section: 'archivio',
  };
}

export function EnciclopediaView({ initialQuery = '' }: EnciclopediaViewProps) {
  const [rawArticles, setRawArticles] = useState<EncyclopediaArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<'home' | 'list' | 'article'>(
    initialQuery ? 'list' : 'home'
  );
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeSection, setActiveSection] = useState<
    'all' | EnciclopediaEntry['section']
  >('all');
  const [localQuery, setLocalQuery] = useState(initialQuery);
  const [selectedEntry, setSelectedEntry] = useState<EnciclopediaEntry | null>(
    null
  );
  const [visibleCount, setVisibleCount] = useState(30);

  useEffect(() => {
    if (initialQuery) {
      setLocalQuery(initialQuery);
      setActiveCategory('all');
      setActiveSection('all');
      setSelectedEntry(null);
      setViewMode('list');
      setVisibleCount(30);
    }
  }, [initialQuery]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([
      fetch('/data/enciclopedia-medium.json').then((r) => {
        if (!r.ok) throw new Error('Errore nel caricamento archivio Medium');
        return r.json() as Promise<EncyclopediaArticle[]>;
      }),
      fetch('/data/enciclopedia-wp.json').then((r) => {
        if (!r.ok) throw new Error('Errore nel caricamento archivio Web');
        return r.json() as Promise<EncyclopediaArticle[]>;
      }),
    ])
      .then(([med, wp]) => {
        if (!active) return;
        setRawArticles([...med, ...wp]);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : 'Impossibile caricare gli articoli dell’Enciclopedia.'
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const allEntries = useMemo<EnciclopediaEntry[]>(() => {
    const bookEntries: EnciclopediaEntry[] = BOOKS_CATALOG.map((b) => ({
      id: `book-${b.id}`,
      category: 'Libro',
      section: 'biblioteca',
      title: b.title,
      date: String(b.year),
      source: 'Biblioteca AIC',
      excerpt: `${b.publisher}${b.isbn ? ` · ISBN ${b.isbn}` : ''}${b.sbnCode ? ` · SBN ${b.sbnCode}` : ''}`,
      paragraphs: [
        b.description || `${b.title}, pubblicato da ${b.publisher} nel ${b.year}.`,
        ...(b.libraryLocations?.length
          ? [`Biblioteche OPAC SBN: ${b.libraryLocations.join(', ')}.`]
          : []),
      ],
      tags: ['Libro', b.publisher, String(b.year)],
      externalUrl: b.sbnPermalink || b.link,
      coverImage: resolveBookCoverByTitle(b.title, b.year),
    }));

    const inventionEntries: EnciclopediaEntry[] = INVENTIONS_CATALOG.map((inv) => ({
      id: `inv-${inv.id}`,
      category: 'Invenzione',
      section: 'bibliografia',
      title: inv.title,
      date: String(inv.year),
      source: 'Catalogo Invenzioni',
      excerpt: `${inv.patentNum ? `${inv.patentNum} · ` : ''}${inv.description}`,
      paragraphs: [inv.description, ...(inv.details ? [inv.details] : [])],
      tags: ['Invenzione', String(inv.year), ...(inv.patentNum ? [inv.patentNum] : [])],
    }));

    const zenodoEntries: EnciclopediaEntry[] = ZENODO_DEPOSITS.map((dep) => ({
      id: `zen-${dep.id}`,
      category: 'Teoria',
      section: 'bibliografia',
      title: dep.title,
      date: dep.published,
      source: 'CERN Zenodo',
      coverImage: INSTITUTION_LOGOS.zenodoCern.src,
      excerpt: `DOI ${dep.doi} · ${dep.type}`,
      paragraphs: [dep.abstract, `Citazione APA: ${dep.citation}`],
      tags: ['CERN Zenodo', dep.doi, ...dep.keywords],
      externalUrl: dep.link,
    }));

    const lucioPatentEntries: EnciclopediaEntry[] = LUCIO_PATENTS_CATALOG.map((p) => ({
      id: `pat-lucio-${p.code}`,
      category: 'Brevetto',
      section: 'bibliografia',
      title: `${p.title} (${p.code})`,
      date: String(p.year),
      source: 'Brevetti Lucio Falace',
      coverImage: FAMILY_PORTRAITS.lucio.src,
      excerpt: `Codice ${p.code} · Ufficio ${p.office} · ${p.year}`,
      paragraphs: [
        `Brevetto storico di Lucio Falace registrato presso l’ufficio ${p.office} nel ${p.year}, codice ${p.code}.`,
      ],
      tags: ['Brevetto', 'Lucio Falace', p.office],
    }));

    const artworkEntries: EnciclopediaEntry[] = ARTWORKS_CATALOG.map((a) => ({
      id: `art-${a.id}`,
      category: "Opera d'arte",
      section: 'biblioteca',
      title: a.title,
      date: String(a.year),
      source: 'Opere MiC/MiBAC',
      excerpt: `${a.category} · ${a.venue}`,
      paragraphs: [a.description],
      tags: ["Opera d'arte", a.category],
    }));

    const tvEntries: EnciclopediaEntry[] = TV_SHOWS_CATALOG.map((t) => ({
      id: `tv-${t.num}`,
      category: 'Documentario',
      section: 'archivio',
      title: t.title,
      date: String(t.year),
      source: 'Filmografia & TV',
      excerpt: `${t.topics} — ${t.description}`,
      paragraphs: [t.description],
      tags: ['Televisione', String(t.year)],
      externalUrl: t.youtubeUrl,
    }));

    const docEpEntries: EnciclopediaEntry[] = DOCUMENTARY_EPISODES.map((ep) => ({
      id: `docep-${ep.num}`,
      category: 'Documentario',
      section: 'archivio',
      title: `Ep. ${ep.num} — ${ep.title}`,
      source: 'Serie Scientifica',
      excerpt: ep.description,
      paragraphs: [ep.description],
      tags: ['Documentario', 'Meccanica Quantistica'],
    }));

    const articleEntries: EnciclopediaEntry[] = rawArticles.map((art) => {
      const { category, section } = classifyArticle(art);
      return {
        id: art.id,
        category,
        section,
        title: art.title,
        date: art.date,
        source: art.source,
        excerpt: art.excerpt,
        paragraphs: art.paragraphs,
        tags: art.tags,
      };
    });

    return [
      ...CORE_ENCYCLOPEDIA_ENTRIES,
      ...zenodoEntries,
      ...inventionEntries,
      ...bookEntries,
      ...lucioPatentEntries,
      ...artworkEntries,
      ...tvEntries,
      ...docEpEntries,
      ...articleEntries,
    ];
  }, [rawArticles]);

  const categoriesWithCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of allEntries) {
      map.set(e.category, (map.get(e.category) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], 'it'));
  }, [allEntries]);

  const filtered = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    return allEntries.filter((entry) => {
      if (activeCategory !== 'all' && entry.category !== activeCategory) return false;
      if (activeSection !== 'all' && entry.section !== activeSection) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.excerpt.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allEntries, activeCategory, activeSection, localQuery]);

  const openEntry = (entry: EnciclopediaEntry) => {
    setSelectedEntry(entry);
    setViewMode('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openById = (id: string) => {
    const found = allEntries.find((e) => e.id === id);
    if (found) openEntry(found);
  };

  const showCategory = (cat: string) => {
    setActiveCategory(cat);
    setActiveSection('all');
    setSelectedEntry(null);
    setViewMode('list');
    setVisibleCount(30);
  };

  const showSection = (sec: EnciclopediaEntry['section']) => {
    setActiveSection(sec);
    setActiveCategory('all');
    setSelectedEntry(null);
    setViewMode('list');
    setVisibleCount(30);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(allEntries, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'enciclopedia-aic-luca-falace.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const mediumCount = rawArticles.filter((a) => a.source === 'Medium').length;

  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sidebar stile enciclopedia */}
      <aside
        aria-label="Indice Enciclopedia AIC"
        className="lg:col-span-3 space-y-6 border border-aic-line rounded-lg bg-aic-surface p-5"
      >
        <div className="space-y-2.5">
          <div className="w-full aspect-[16/9] rounded border border-aic-line bg-[#b08d72] overflow-hidden">
            <img
              src={BRAND_LOGOS.fondazioneFalace.src}
              alt={BRAND_LOGOS.fondazioneFalace.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="font-sans font-bold text-[12px] uppercase tracking-[0.06em] text-aic-blue">
            FF · Enciclopedia AIC
          </p>
          <p className="mt-1 text-[13.5px] text-aic-muted tabular-nums">
            Voci disponibili: <strong className="text-aic-ink">{allEntries.length}</strong>
          </p>
        </div>

        {/* Ricerca locale */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setActiveCategory('all');
            setActiveSection('all');
            setViewMode('list');
            setSelectedEntry(null);
          }}
          className="relative"
        >
          <input
            type="search"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Cerca nell'enciclopedia..."
            aria-label="Cerca nell'enciclopedia"
            className="w-full bg-white border border-aic-line rounded px-3 py-2 pr-9 text-[13.5px] text-aic-ink placeholder:text-gray-500 focus:outline-none focus:border-aic-blue"
          />
          <button
            type="submit"
            aria-label="Avvia ricerca nell'enciclopedia"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-aic-blue cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Navigazione */}
        <div>
          <h2 className="font-sans font-bold text-[12px] uppercase tracking-[0.05em] text-aic-ink mb-2">
            Navigazione
          </h2>
          <ul className="space-y-1 text-[13.5px]">
            <li>
              <button
                type="button"
                onClick={() => {
                  setViewMode('home');
                  setSelectedEntry(null);
                  setLocalQuery('');
                  setActiveCategory('all');
                  setActiveSection('all');
                }}
                className={`text-left hover:underline cursor-pointer ${
                  viewMode === 'home' ? 'font-bold text-aic-blue' : 'text-aic-body'
                }`}
              >
                Pagina principale
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => showCategory('all')}
                className={`text-left hover:underline cursor-pointer ${
                  viewMode === 'list' && activeCategory === 'all' && activeSection === 'all'
                    ? 'font-bold text-aic-blue'
                    : 'text-aic-body'
                }`}
              >
                Tutte le voci ({allEntries.length})
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openById('core-ff')}
                className="text-left text-aic-body hover:text-aic-blue hover:underline cursor-pointer"
              >
                La Fondazione
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openById('core-luca')}
                className="text-left text-aic-body hover:text-aic-blue hover:underline cursor-pointer"
              >
                Biografia di Luca Falace
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openById('core-paolo')}
                className="text-left text-aic-body hover:text-aic-blue hover:underline cursor-pointer"
              >
                Biografia di Paolo Falace
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openById('core-lucio')}
                className="text-left text-aic-body hover:text-aic-blue hover:underline cursor-pointer"
              >
                Biografia di Lucio Falace
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openById('core-sync')}
                className="text-left text-aic-body hover:text-aic-blue hover:underline cursor-pointer"
              >
                Sincronismo Creativo
              </button>
            </li>
          </ul>
        </div>

        {/* Le tre sezioni */}
        <div>
          <h2 className="font-sans font-bold text-[12px] uppercase tracking-[0.05em] text-aic-ink mb-2">
            Le tre sezioni
          </h2>
          <ul className="space-y-1 text-[13.5px]">
            <li>
              <button
                type="button"
                onClick={() => showSection('biblioteca')}
                className="text-left text-aic-body hover:text-aic-blue hover:underline cursor-pointer"
              >
                Biblioteca (Libri)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => showSection('bibliografia')}
                className="text-left text-aic-body hover:text-aic-blue hover:underline cursor-pointer"
              >
                Bibliografia (Brevetti & DOI)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => showSection('biografia')}
                className="text-left text-aic-body hover:text-aic-blue hover:underline cursor-pointer"
              >
                Biografia
              </button>
            </li>
          </ul>
        </div>

        {/* Categorie */}
        <div>
          <h2 className="font-sans font-bold text-[12px] uppercase tracking-[0.05em] text-aic-ink mb-2">
            Categorie ({categoriesWithCounts.length})
          </h2>
          <ul className="space-y-1 text-[13px] max-h-[260px] overflow-y-auto pr-1">
            {categoriesWithCounts.map(([cat, count]) => (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => showCategory(cat)}
                  className={`w-full text-left flex items-baseline justify-between gap-2 py-0.5 hover:text-aic-blue hover:underline cursor-pointer ${
                    activeCategory === cat && viewMode === 'list'
                      ? 'font-bold text-aic-blue'
                      : 'text-aic-body'
                  }`}
                >
                  <span className="truncate">{cat}</span>
                  <span className="text-[12px] text-aic-muted tabular-nums shrink-0">
                    {count}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Strumenti */}
        <div className="pt-3 border-t border-aic-line space-y-2">
          <h2 className="font-sans font-bold text-[12px] uppercase tracking-[0.05em] text-aic-ink">
            Strumenti
          </h2>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-aic-blue hover:underline cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Scarica dati JSON
          </button>
          <div>
            <a
              href={ENCICLOPEDIA_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-aic-blue hover:underline"
            >
              Portale Enciclopedia completo
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:col-span-9 space-y-8 min-w-0">
        {loading && (
          <p className="text-[15.5px] text-aic-muted">
            Caricamento dell&apos;archivio enciclopedico in corso…
          </p>
        )}

        {error && <p className="text-[15.5px] text-aic-accent-red">{error}</p>}

        {!loading && !error && viewMode === 'article' && selectedEntry && (
          <article className="border border-aic-line rounded-lg bg-white p-6 sm:p-8 max-w-[820px]">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-aic-blue hover:underline cursor-pointer mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Torna alle voci dell&apos;Enciclopedia
            </button>

            <p className="text-[12.5px] font-bold uppercase tracking-[0.05em] text-aic-blue">
              {selectedEntry.category}
              {selectedEntry.date ? ` · ${selectedEntry.date}` : ''}
            </p>
            <h2
              className="mt-2 font-sans font-bold text-[26px] sm:text-[32px] leading-[1.2] text-aic-ink"
              style={{ textWrap: 'balance' }}
            >
              {selectedEntry.title}
            </h2>
            <p className="mt-1.5 text-[13px] text-aic-muted">
              Fonte: {selectedEntry.source}
              {selectedEntry.tags.length > 0
                ? ` · ${selectedEntry.tags.join(' · ')}`
                : ''}
            </p>
            <InstitutionLogoRow
              text={`${selectedEntry.source} ${selectedEntry.title} ${selectedEntry.excerpt} ${selectedEntry.tags.join(' ')}`}
              size="sm"
              className="mt-3"
            />

            <div className="mt-6 pt-6 border-t border-aic-line flex flex-col sm:flex-row gap-6 items-start">
              {selectedEntry.coverImage && (
                <img
                  src={selectedEntry.coverImage}
                  alt={`Copertina: ${selectedEntry.title}`}
                  className="w-[150px] sm:w-[175px] shrink-0 rounded border border-aic-line bg-aic-surface object-contain"
                />
              )}
              <div className="space-y-4 text-[16px] leading-[1.72] text-aic-body min-w-0 flex-1">
                {selectedEntry.paragraphs.length > 0 ? (
                  selectedEntry.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))
                ) : (
                  <p className="text-aic-muted italic">
                    Voce catalogata senza testo esteso nell&apos;archivio sorgente.
                  </p>
                )}
              </div>
            </div>

            {selectedEntry.externalUrl && (
              <div className="mt-6 pt-4 border-t border-aic-line">
                <a
                  href={selectedEntry.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  Apri documento o scheda esterna
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </article>
        )}

        {!loading && !error && viewMode === 'home' && (
          <div className="space-y-8">
            {/* Welcome box */}
            <section className="border border-aic-line rounded-lg bg-white p-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                Enciclopedia delle Attività Intellettive Creative AIC · di Luca Falace
              </p>
              <h2 className="mt-1.5 font-sans font-bold text-[24px] sm:text-[28px] text-aic-ink leading-tight">
                Benvenuti nella Enciclopedia delle Attività Intellettive Creative AIC
              </h2>
              <p className="mt-2 text-[15.5px] text-aic-body leading-[1.62]">
                Il progetto enciclopedico dedicato alle Attività Intellettive Creative
                del Dott. Luca Falace — Biblioteca, Bibliografia, Biografia. Voci
                attualmente consultabili qui:{' '}
                <strong className="tabular-nums">{allEntries.length}</strong> ·
                Categorie:{' '}
                <strong className="tabular-nums">{categoriesWithCounts.length}</strong>{' '}
                · Aggiornata al 2026 (portale esteso: 321 voci in 27 categorie).
              </p>
            </section>

            {/* In evidenza & Biografia */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="border border-aic-line rounded-lg bg-white p-6 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                    In evidenza — Sincronismo Creativo
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.62] text-aic-body">
                    Il Sincronismo Creativo è una teoria degli eventi paralleli
                    sviluppata dal Dott. Luca Falace a partire dal 2005 e formalizzata
                    scientificamente tra il 2025 e il 2026 nella Trilogia Scientifica
                    depositata presso CERN Zenodo con DOI permanente.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openById('core-sync')}
                  className="text-[14px] font-bold text-aic-blue hover:underline text-left cursor-pointer"
                >
                  Continua a leggere ›
                </button>
              </article>

              <article className="border border-aic-line rounded-lg bg-white p-6 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                    Biografia — Luca Falace
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.62] text-aic-body">
                    Ricercatore indipendente (ATECO 72.2), storico dell&apos;arte,
                    docente, inventore e imprenditore. Premio Sviluppo Sostenibile
                    Ecomondo 2014 con adesione del Presidente della Repubblica Italiana.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openById('core-luca')}
                  className="text-[14px] font-bold text-aic-blue hover:underline text-left cursor-pointer"
                >
                  Leggi la biografia completa ›
                </button>
              </article>
            </div>

            {/* Voci principali */}
            <section>
              <h3 className="font-sans font-bold text-[20px] text-aic-ink mb-3">
                Voci principali
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {CORE_ENCYCLOPEDIA_ENTRIES.slice(0, 9).map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => openEntry(entry)}
                    className="border border-aic-line rounded-lg bg-white p-4 text-left hover:border-aic-blue transition-colors cursor-pointer"
                  >
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-aic-blue">
                      {entry.category}
                    </p>
                    <h4 className="mt-1 font-sans font-bold text-[15.5px] text-aic-ink leading-snug">
                      {entry.title}
                    </h4>
                  </button>
                ))}
              </div>
            </section>

            {/* Categorie */}
            <section>
              <h3 className="font-sans font-bold text-[20px] text-aic-ink mb-3">
                Categorie dell&apos;Enciclopedia
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {categoriesWithCounts.map(([cat, count]) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => showCategory(cat)}
                    className="border border-aic-line rounded px-4 py-2.5 bg-white hover:border-aic-blue flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                  >
                    <span className="text-[14.5px] font-semibold text-aic-ink truncate">
                      {cat}
                    </span>
                    <span className="text-[13px] text-aic-muted tabular-nums shrink-0">
                      {count} {count === 1 ? 'voce' : 'voci'}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Archivio integrato Medium */}
            <section className="border border-aic-line rounded-lg bg-aic-surface p-6 space-y-3">
              <div className="flex items-center gap-2 text-aic-blue">
                <BookOpen className="w-5 h-5 shrink-0" />
                <h3 className="font-sans font-bold text-[19px] text-aic-ink">
                  Archivio integrato Medium
                </h3>
              </div>
              <p className="text-[15px] leading-[1.65] text-aic-body">
                Il corpus saggistico e scientifico pubblicato dal Dott. Luca Falace su
                Medium ({mediumCount} saggi integrali presenti nell&apos;archivio locale)
                è conservato e consultabile direttamente qui. Medium è il portale
                editoriale fondato nel 2012 da Evan Williams (co-fondatore di Twitter e
                Blogger).
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => openById('core-medium')}
                  className="text-[14px] font-bold text-aic-blue hover:underline cursor-pointer"
                >
                  Leggi la voce enciclopedica: Medium (piattaforma) ›
                </button>
                <a
                  href={ENCICLOPEDIA_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  Apri portale Enciclopedia completo
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </section>
          </div>
        )}

        {!loading && !error && viewMode === 'list' && (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-aic-line">
              <div>
                <h2 className="font-sans font-bold text-[22px] text-aic-blue">
                  {activeCategory !== 'all'
                    ? activeCategory
                    : activeSection !== 'all'
                    ? `Sezione: ${activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}`
                    : localQuery
                    ? `Risultati per «${localQuery}»`
                    : "Tutte le voci dell'Enciclopedia"}
                </h2>
                <p className="text-[13.5px] text-aic-muted tabular-nums mt-0.5">
                  {filtered.length === 1
                    ? '1 voce trovata'
                    : `${filtered.length} voci trovate`}
                </p>
              </div>
              {(activeCategory !== 'all' || activeSection !== 'all' || localQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setActiveSection('all');
                    setLocalQuery('');
                  }}
                  className="text-[13.5px] font-semibold text-aic-blue hover:underline cursor-pointer"
                >
                  Mostra tutte le voci
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <p className="mt-8 text-[15.5px] text-aic-muted">
                Nessuna voce corrisponde ai criteri selezionati.
              </p>
            ) : (
              <>
                <ul role="list" className="divide-y divide-aic-line border-b border-aic-line">
                  {filtered.slice(0, visibleCount).map((entry) => (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => openEntry(entry)}
                        className="w-full py-4 text-left group cursor-pointer hover:bg-aic-surface px-2 -mx-2 transition-colors"
                      >
                        <p className="text-[12px] font-bold uppercase tracking-[0.04em] text-aic-blue tabular-nums">
                          {entry.category}
                          {entry.date ? ` · ${entry.date}` : ''}
                        </p>
                        <h3 className="mt-1 font-sans font-bold text-[17.5px] text-aic-ink group-hover:text-aic-blue transition-colors leading-snug">
                          {entry.title}
                        </h3>
                        {entry.excerpt && (
                          <p className="mt-1 text-[14.5px] leading-[1.58] text-aic-body line-clamp-2">
                            {entry.excerpt}
                          </p>
                        )}
                        <InstitutionLogoRow
                          text={`${entry.source} ${entry.title} ${entry.excerpt}`}
                          size="xs"
                          className="mt-2"
                        />
                      </button>
                    </li>
                  ))}
                </ul>

                {filtered.length > visibleCount && (
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + 30)}
                      className="px-5 py-2.5 text-[14px] font-bold text-aic-blue border border-aic-blue hover:bg-aic-blue hover:text-white transition-colors cursor-pointer"
                    >
                      Mostra altre voci ({filtered.length - visibleCount} rimanenti)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
