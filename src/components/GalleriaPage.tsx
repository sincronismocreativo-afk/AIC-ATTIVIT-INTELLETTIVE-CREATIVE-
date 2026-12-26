import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Image as ImageIcon,
  Search,
  X,
} from 'lucide-react';
import { INTEGRATED_GUARANTEE_REGISTER } from '../data/aicPageData';
import { resolvePrimaryInstitutionLogo } from '../data/bookCovers';
import { InstitutionLogoBadge } from './InstitutionLogo';
import {
  FLICKR_PROFILE_URL,
  GALLERIA_ALBUMS,
  GALLERIA_CATEGORIES,
  GALLERIA_PHOTOS,
  type GalleriaCategoryId,
  type GalleriaPhotoItem,
} from '../data/galleriaData';
import type { SectionId } from '../data/siteContent';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';

interface GalleriaPageProps {
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
  onNavigate: (section: SectionId) => void;
}

function PhotoFrame({
  photo,
  aspectClass = 'aspect-[4/3]',
}: {
  photo: GalleriaPhotoItem;
  aspectClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (photo.imageUrl && !failed) {
    const isBookCover = photo.category === 'copertine-libri';
    return (
      <div
        className={`w-full overflow-hidden ${isBookCover ? 'bg-white' : 'bg-aic-surface'} ${aspectClass}`}
      >
        <img
          src={photo.imageUrl}
          alt={photo.alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.02] ${
            isBookCover ? 'object-contain p-1.5' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex w-full flex-col justify-between bg-[#f3f6fb] p-4 border-b border-aic-line ${aspectClass}`}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
        <ImageIcon className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{photo.eyebrow}</span>
      </div>
      <p className="font-sans font-bold text-[15px] leading-snug text-aic-ink line-clamp-3">
        {photo.title}
      </p>
      <span className="text-[11.5px] text-aic-muted">
        Archivio fotografico Luca Falace
      </span>
    </div>
  );
}

export function GalleriaPage({ onSelectPeriod, onNavigate }: GalleriaPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleriaCategoryId>('all');
  const [localQuery, setLocalQuery] = useState('');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filteredPhotos = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    return GALLERIA_PHOTOS.filter((photo) => {
      if (selectedCategory !== 'all' && photo.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        photo.title.toLowerCase().includes(q) ||
        photo.eyebrow.toLowerCase().includes(q) ||
        photo.description.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, localQuery]);

  const lightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredPhotos.findIndex((p) => p.id === lightboxId);
  }, [filteredPhotos, lightboxId]);

  const activePhoto =
    lightboxIndex >= 0 ? filteredPhotos[lightboxIndex] : null;

  useEffect(() => {
    if (!lightboxId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowRight' && filteredPhotos.length > 1) {
        setLightboxId(filteredPhotos[(lightboxIndex + 1) % filteredPhotos.length].id);
      } else if (e.key === 'ArrowLeft' && filteredPhotos.length > 1) {
        setLightboxId(
          filteredPhotos[
            (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
          ].id
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxId, lightboxIndex, filteredPhotos]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mt-8 space-y-12">
      {/* Introduzione & link principali */}
      <section aria-label="Introduzione Galleria fotografica" className="max-w-[920px] space-y-5">
        <p className="text-[16.5px] leading-[1.68] text-aic-body">
          La documentazione fotografica del Dott. Luca Falace dentro questo sito, con la
          struttura delle presentazioni dei Portali Fondazione Falace e i collegamenti
          alla galleria dell&apos;autore. Lucio Falace e Paolo Falace hanno la pagina
          separata Origini Arte &amp; Scienza, come sul Portale di Rappresentanza, con
          presentazioni, schede, album, video e documentazione PDF loro. In ordine di
          importanza: primo il Premio Sviluppo Sostenibile Ecomondo 2014 con adesione del
          Presidente della Repubblica Italiana, poi Mediaset Italia 1 prima serata
          vincitore 250K, poi RAI 2 rete nazionale con Giancarlo Magalli. Tocca una
          fotografia per ingrandirla qui, senza uscire dal sito.
        </p>

        <p className="text-[14.5px] font-bold text-aic-ink tabular-nums">
          42 fotografie · {GALLERIA_ALBUMS.length} album completi · fotostream Flickr 1.014 foto
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="https://fondazione-falace-1090621905770.europe-west2.run.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-surface transition-colors"
          >
            Portale Fondazione Falace — schede per ogni nome
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('origini')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors cursor-pointer"
          >
            Origini Arte &amp; Scienza — pagina separata
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Evidenza 1: Premi e media nazionali */}
      <section
        aria-labelledby="galleria-premi-hero"
        className="border border-aic-line rounded-lg bg-white overflow-hidden grid grid-cols-1 md:grid-cols-12"
      >
        <div className="md:col-span-5 bg-aic-surface flex items-center justify-center overflow-hidden">
          <img
            src="https://lucafalace.altervista.org/wp-content/uploads/2017/11/000.jpg"
            alt="Premiazione Ecomondo 2014: Luca Falace con la targa del Premio Sviluppo Sostenibile, scritta ECOMONDO"
            className="h-full w-full object-cover min-h-[240px]"
          />
        </div>
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Premio Sviluppo Sostenibile · Ecomondo 2014
          </p>
          <h2
            id="galleria-premi-hero"
            className="mt-2 font-sans font-bold text-[26px] sm:text-[30px] leading-[1.15] text-aic-ink"
          >
            Luca Falace · Premi e media nazionali
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-aic-body">
            Primo su tutti il Premio Sviluppo Sostenibile Ecomondo 2014, con adesione del
            Presidente della Repubblica Italiana, all&apos;invenzione e brevetto
            GeniusOm. Poi Mediaset Italia 1 prima serata, vincitore 250K a Shark Tank, e
            RAI 2 rete nazionale con Giancarlo Magalli, presentazione del meccanismo
            interno del compattatore GeniusOm.
          </p>
          <p className="mt-4 text-[12.5px] font-bold tracking-[0.05em] text-aic-muted uppercase">
            ECOMONDO 2014 · SHARK TANK ITALIA 1 · RAI 2 · GENIUSOM NA2013A000029
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('premi-media');
                scrollToSection('galleria-catalogo');
              }}
              className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-aic-blue hover:underline cursor-pointer"
            >
              Consulta premi e media nazionali
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Evidenza 2: Archivio Flickr 1.014 foto */}
      <section
        aria-labelledby="galleria-flickr-hero"
        className="border border-aic-line rounded-lg bg-[#f6f8fc] p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
      >
        <div className="max-w-[68ch]">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Archivio fotografico integrato · FLICKR · 1.014 FOTO · 11 PAGINE
          </p>
          <h2
            id="galleria-flickr-hero"
            className="mt-1.5 font-sans font-bold text-[22px] text-aic-ink"
          >
            Archivio Flickr — 1.014 fotografie in 11 pagine
          </h2>
          <p className="mt-2 text-[15px] leading-[1.6] text-aic-body">
            L&apos;intero archivio fotografico pubblico del Dott. Luca Falace, profilo
            Luca Falace (lucafalacegeniusom), iscritto dal 2014: mostre e quadri
            personali, eventi e creazione del museo, documenti ministeriali, GeniusOm e
            Shark Tank 2015, RAI 2, Confindustria 2013–2014, rassegna stampa, Test sul
            Sincronismo Cerebrale, Città della Scienza, esperimenti musicali.
          </p>
        </div>
        <button
          type="button"
          onClick={() => scrollToSection('galleria-album-completi')}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors cursor-pointer"
        >
          Consulta album completi e fotostream
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Catalogo delle 42 fotografie */}
      <section id="galleria-catalogo" className="scroll-mt-28 space-y-6">
        <div className="border-b border-aic-line pb-4">
          <h2 className="font-sans font-bold text-[24px] text-aic-blue">
            Archivio Luca Falace — Premi, Media, Mostre, Documenti, Libri
          </h2>
          <p className="mt-1.5 text-[15.5px] text-aic-muted max-w-[70ch]">
            La galleria fotografica del Dott. Luca Falace: premi e media nazionali, mostre
            e museo, documenti ministeriali, tavole della ricerca e copertine dei libri.
            Ogni fotografia si ingrandisce qui, senza uscire dal sito.
          </p>
        </div>

        {/* Filtri categoria + ricerca locale */}
        <div className="space-y-4">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filtra fotografie per categoria"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                selectedCategory === 'all'
                  ? 'bg-aic-blue text-white border-aic-blue'
                  : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
              }`}
            >
              Tutte ({GALLERIA_PHOTOS.length})
            </button>
            {GALLERIA_CATEGORIES.map((cat) => {
              const count = GALLERIA_PHOTOS.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    selectedCategory === cat.id
                      ? 'bg-aic-blue text-white border-aic-blue'
                      : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
                  }`}
                >
                  {cat.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative max-w-[460px]">
            <label htmlFor="galleria-search" className="sr-only">
              Cerca nella galleria
            </label>
            <Search className="w-4 h-4 text-aic-muted absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="galleria-search"
              type="search"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Cerca nella galleria: Ecomondo, Shark Tank, San Severo…"
              className="w-full pl-6 pr-2 py-2 text-[15px] text-aic-ink bg-transparent border-0 border-b border-aic-line focus:border-aic-blue focus:outline-none"
            />
          </div>
        </div>

        {/* Griglia raggruppata per categoria */}
        {filteredPhotos.length === 0 ? (
          <p className="py-10 text-[15.5px] text-aic-muted">
            Nessuna fotografia corrisponde ai filtri selezionati.
          </p>
        ) : (
          <div className="space-y-10">
            {GALLERIA_CATEGORIES.filter(
              (cat) => selectedCategory === 'all' || selectedCategory === cat.id
            ).map((cat) => {
              const items = filteredPhotos.filter((p) => p.category === cat.id);
              if (items.length === 0) return null;
              return (
                <div key={cat.id} className="space-y-4">
                  <div className="border-b border-aic-line pb-2">
                    <h3 className="font-sans font-bold text-[20px] text-aic-blue">
                      {cat.label}
                    </h3>
                    <p className="mt-1 text-[14.5px] text-aic-muted max-w-[74ch]">
                      {cat.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((photo) => (
                      <article
                        key={photo.id}
                        className="group border border-aic-line rounded-lg bg-white overflow-hidden flex flex-col"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxId(photo.id)}
                          className="text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-aic-blue"
                          aria-label={`Ingrandisci: ${photo.title}`}
                        >
                          <PhotoFrame
                            photo={photo}
                            aspectClass={
                              cat.id === 'copertine-libri'
                                ? 'aspect-[3/4]'
                                : 'aspect-[4/3]'
                            }
                          />
                        </button>
                        <div className="p-4 flex-1 flex flex-col">
                          <p className="text-[12px] font-semibold text-aic-blue leading-snug">
                            {photo.eyebrow}
                          </p>
                          <h4 className="mt-1 font-sans font-bold text-[16px] leading-snug text-aic-ink">
                            {photo.title}
                          </h4>
                          <p className="mt-1.5 text-[14px] leading-[1.55] text-aic-body flex-1">
                            {photo.description}
                          </p>
                          <div className="mt-3 pt-2.5 border-t border-aic-line flex flex-wrap items-center justify-between gap-2 text-[13.5px] font-semibold">
                            <button
                              type="button"
                              onClick={() => setLightboxId(photo.id)}
                              className="text-aic-blue hover:underline cursor-pointer"
                            >
                              Ingrandisci qui →
                            </button>
                            {photo.flickrUrl && (
                              <a
                                href={photo.flickrUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-aic-muted hover:text-aic-blue hover:underline"
                              >
                                Originale su Flickr
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Testimonianza storica 1997: Prima intervista RAI 2 Uno Mattina */}
      <section
        aria-labelledby="galleria-1997-rai2"
        className="border border-aic-line rounded-lg bg-white p-5 sm:p-6 space-y-4"
      >
        <div className="border-b border-aic-line pb-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              1997 · RAI 2 · Diretta televisiva nazionale
            </p>
            <h2
              id="galleria-1997-rai2"
              className="mt-1 font-sans font-bold text-[22px] text-aic-ink"
            >
              Prima intervista: Pareidolia e Sincronismo Creativo (1997)
            </h2>
            <p className="mt-1 text-[14.5px] text-aic-muted max-w-[70ch]">
              Fotogrammi originali della prima apparizione televisiva nazionale su RAI 2
              (Uno Mattina, 1997) con l&apos;opera <em>Amate</em> (1997) e le tavole di
              studio su Pareidolia e Sincronismo Creativo.
            </p>
          </div>
          <a
            href="https://photos.app.goo.gl/gRRqkyarr2oSniN56"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-aic-blue hover:underline shrink-0"
          >
            Album completo 1997
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              src: '/assets/rai-1997/r97_21.jpg',
              alt: 'Tavola dei fotogrammi della diretta RAI 2 Uno Mattina 1997 — Luca Falace con l’opera Amate',
              caption: 'Diretta RAI 2 (7:44) — Luca Falace con l’opera Amate (1997)',
            },
            {
              src: '/assets/rai-1997/r97_01.jpg',
              alt: 'Luca Falace durante l’intervista televisiva su rete nazionale RAI 2 nel 1997',
              caption: 'Prima intervista nazionale su rete RAI 2 (1997)',
            },
            {
              src: '/assets/rai-1997/r97_13.jpg',
              alt: 'Particolare dell’opera Amate 1997 mostrata a RAI 2',
              caption: 'Amate (1997) — dettaglio dell’opera pittorica presentata in TV',
            },
            {
              src: '/assets/rai-1997/r97_16.jpg',
              alt: 'Tavola di studio sull’opera Amate del 1997',
              caption: 'Tavola d’archivio: Amate (1997), Collezione privata',
            },
            {
              src: '/assets/rai-1997/r97_18.jpg',
              alt: 'Dettaglio cromatico dell’opera pittorica del 1997',
              caption: 'Dettaglio pittorico dell’opera presentata nella diretta 1997',
            },
            {
              src: '/assets/rai-1997/r97_04.jpg',
              alt: 'Tavola Novecento: dadaismo, surrealismo e metafisica — Amate 1997',
              caption: 'Scheda storico-artistica: Amate (1997)',
            },
          ].map((item) => (
            <figure
              key={item.src}
              className="border border-aic-line rounded-lg overflow-hidden bg-white flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#f4f6f9] overflow-hidden flex items-center justify-center">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="px-3 py-2 text-[12.5px] font-medium text-aic-body border-t border-aic-line">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Testimonianza storica 2012: Museo di Capodimonte */}
      <section
        aria-labelledby="galleria-capodimonte-2012"
        className="border border-aic-line rounded-lg bg-white p-5 sm:p-6 space-y-4"
      >
        <div className="border-b border-aic-line pb-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              2012 · Museo di Capodimonte · Performance dal vivo
            </p>
            <h2
              id="galleria-capodimonte-2012"
              className="mt-1 font-sans font-bold text-[22px] text-aic-ink"
            >
              Sincronismo Creativo: scrittura automatica e archetipi grafici (2012)
            </h2>
            <p className="mt-1 text-[14.5px] text-aic-muted max-w-[72ch]">
              Fotografie originali della performance ed esperimento dal vivo al Museo di
              Capodimonte (28 settembre 2012): scrittura automatica e simbologia degli
              archetipi grafici.
            </p>
          </div>
          <a
            href="https://photos.app.goo.gl/uN9UEE1FsrqrPQgdA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-aic-blue hover:underline shrink-0"
          >
            Album completo Capodimonte 2012
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              src: '/assets/capodimonte/capo_02.jpg',
              alt: 'Luca Falace esegue la performance di scrittura automatica al Museo di Capodimonte nel 2012',
              caption: 'Esecuzione dal vivo di scrittura automatica sulla tela',
            },
            {
              src: '/assets/capodimonte/capo_05.jpg',
              alt: 'Dettaglio del gesto di scrittura automatica e degli archetipi grafici a Capodimonte',
              caption: 'Tracciamento in tempo reale degli archetipi grafici',
            },
            {
              src: '/assets/capodimonte/capo_06.jpg',
              alt: 'La tavola completata con la simbologia degli archetipi grafici al Museo di Capodimonte',
              caption: 'La tela degli archetipi grafici al termine della fase di scrittura',
            },
            {
              src: '/assets/capodimonte/capo_12.jpg',
              alt: 'Esposizione completa delle tele realizzate al Museo di Capodimonte nel 2012',
              caption: 'Esposizione delle opere realizzate durante l’esperimento',
            },
            {
              src: '/assets/capodimonte/capo_15.jpg',
              alt: 'Luca Falace presenta l’opera conclusiva al Museo di Capodimonte nel 2012',
              caption: 'Presentazione dell’opera al Museo di Capodimonte',
            },
            {
              src: '/assets/capodimonte/capo_04.jpg',
              alt: 'Dettaglio cromatico e simbolico di una delle opere di Capodimonte 2012',
              caption: 'Dettaglio dell’opera con simbologia grafica policroma',
            },
          ].map((item) => (
            <figure
              key={item.src}
              className="border border-aic-line rounded-lg overflow-hidden bg-white flex flex-col"
            >
              <div className="aspect-[3/2] bg-[#141414] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-3 py-2 text-[12.5px] font-medium text-aic-body border-t border-aic-line">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Album completi dell'archivio documentazione */}
      <section id="galleria-album-completi" className="scroll-mt-28 pt-4 space-y-5">
        <div className="border-b border-aic-line pb-3">
          <h2 className="font-sans font-bold text-[24px] text-aic-blue">
            Album di Luca Falace · {GALLERIA_ALBUMS.length} album
          </h2>
          <p className="mt-1.5 text-[15.5px] text-aic-muted max-w-[74ch]">
            Premi e media nazionali, stampa e quotidiani, foto di scena televisive, mostre
            e, per ultime, le copertine dei 40 album musicali. Gli album di Lucio Falace e
            Paolo Falace stanno nella pagina separata Origini Arte &amp; Scienza.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y divide-aic-line md:divide-y-0">
          {GALLERIA_ALBUMS.map((album) => (
            <li
              key={album.num}
              className="py-3.5 md:border-b md:border-aic-line flex items-baseline gap-3"
            >
              <span className="font-sans font-bold text-[14px] text-aic-blue tabular-nums shrink-0 w-7">
                {album.num}.
              </span>
              <div className="min-w-0">
                <a
                  href={album.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1 text-[15px] font-bold text-aic-blue hover:underline leading-snug"
                >
                  <span>{album.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 mt-1 shrink-0" />
                </a>
                {album.description && (
                  <p className="mt-0.5 text-[13.5px] leading-[1.5] text-aic-muted">
                    {album.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Fotostream Flickr — 11 pagine */}
      <section aria-labelledby="flickr-pages-title" className="max-w-[920px] space-y-4">
        <div className="border-t border-aic-line pt-6">
          <h2
            id="flickr-pages-title"
            className="font-sans font-bold text-[22px] text-aic-blue"
          >
            Fotostream Flickr — 1.014 fotografie
          </h2>
          <p className="mt-2 text-[15.5px] leading-[1.6] text-aic-body">
            L&apos;intero archivio fotografico pubblico del Dott. Luca Falace è su Flickr,
            profilo Luca Falace (lucafalacegeniusom), iscritto dal 2014: 1.014 fotografie
            in 11 pagine.
          </p>
          <div className="mt-4">
            <a
              href={FLICKR_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
            >
              Apri il profilo Flickr — 1.014 foto
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {Array.from({ length: 11 }, (_, i) => i + 1).map((page) => (
              <a
                key={page}
                href={`${FLICKR_PROFILE_URL}page${page}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-[13.5px] font-semibold border border-aic-line bg-white text-aic-blue rounded hover:border-aic-blue hover:bg-aic-surface transition-colors tabular-nums"
              >
                Pagina {page}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Registro Integrato Garanzie */}
      <section aria-labelledby="gal-garanzie-title" className="pt-4 max-w-[820px]">
        <h2
          id="gal-garanzie-title"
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
      </section>

      {/* Indice cronologico */}
      <section aria-labelledby="gal-indice-title" className="max-w-[760px]">
        <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-aic-line">
            <h2
              id="gal-indice-title"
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
                  onClick={() => onSelectPeriod(period.id, 'all')}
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

      {/* Lightbox modale interno */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxId(null)}
        >
          <div
            className="relative w-full max-w-[880px] max-h-[92vh] overflow-y-auto rounded-lg bg-white p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-aic-line pb-3">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  {activePhoto.eyebrow} · {lightboxIndex + 1} di {filteredPhotos.length}
                </p>
                <h3 className="mt-1 font-sans font-bold text-[20px] leading-snug text-aic-ink">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Chiudi anteprima"
                className="p-2 rounded border border-aic-line text-aic-ink hover:bg-aic-surface cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded border border-aic-line bg-aic-surface">
              {activePhoto.imageUrl ? (
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.alt}
                  className="mx-auto max-h-[58vh] w-auto object-contain"
                />
              ) : (
                <div className="p-10 text-center space-y-2">
                  <ImageIcon className="w-10 h-10 text-aic-blue mx-auto" />
                  <p className="text-[15px] font-semibold text-aic-ink">
                    {activePhoto.title}
                  </p>
                  <p className="text-[13.5px] text-aic-muted">{activePhoto.eyebrow}</p>
                </div>
              )}
            </div>

            <p className="mt-4 text-[15.5px] leading-[1.65] text-aic-body">
              {activePhoto.description}
            </p>

            <div className="mt-5 pt-4 border-t border-aic-line flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxId(
                      filteredPhotos[
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      ].id
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-[13.5px] font-semibold border border-aic-line rounded hover:border-aic-blue cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Precedente
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxId(
                      filteredPhotos[(lightboxIndex + 1) % filteredPhotos.length].id
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-[13.5px] font-semibold border border-aic-line rounded hover:border-aic-blue cursor-pointer"
                >
                  Successiva
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              {activePhoto.flickrUrl && (
                <a
                  href={activePhoto.flickrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-aic-blue hover:underline"
                >
                  Originale su Flickr
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
