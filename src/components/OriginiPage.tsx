import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Film,
  FlaskConical,
  Theater,
  X,
} from 'lucide-react';
import { INTEGRATED_GUARANTEE_REGISTER } from '../data/aicPageData';
import {
  FAMILY_PORTRAITS,
  resolvePrimaryInstitutionLogo,
} from '../data/bookCovers';
import { InstitutionLogoBadge } from './InstitutionLogo';
import { LUCIO_PATENTS_CATALOG, PAOLO_WORKS_CATALOG } from '../data/portalCatalogs';
import { CHRONO_ERA_BUCKETS, type EraId } from '../data/unifiedTimeline';

interface OriginiPageProps {
  onSelectPeriod: (periodId: EraId, phaseFilter?: string) => void;
}

const PORTAL1_URL = 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/';
const PORTAL2_URL = 'https://fondazione-falace-1090621905770.europe-west2.run.app/';

const PAOLO_LINKS = {
  wikipedia: 'https://it.wikipedia.org/wiki/Paolo_Falace',
  imdb: 'https://www.imdb.com/it/name/nm0265827/',
  mymovies: 'https://www.mymovies.it/persone/paolo-falace/5722/filmografia/',
  cinematografo: 'https://www.cinematografo.it/cast/paolo-falace-ja067v72',
  bioPdf:
    'https://archivio.teatrostabiletorino.it/archivi/media/collectiveaccess/images/3/8/4/86343_ca_object_representations_media_38455_original.pdf',
  album: 'https://photos.app.goo.gl/bQxrQ4CKMyvjfS8p8',
};

const LUCIO_LINKS = {
  googlePatents: 'https://patents.google.com/?inventor=Lucio+Falace',
  wipo: 'https://patentscope.wipo.int/search/en/result.jsf?query=FP:%22Lucio+Falace%22',
  rai1Video: 'https://photos.app.goo.gl/JRggC8jMV85k2vTy5',
  canale5Video: 'https://photos.app.goo.gl/iLXAYKStjY1z978s9',
  album1995: 'https://photos.app.goo.gl/sMsSynoJ1RS7DMHA8',
  prokairePdf:
    'https://lucafalace.altervista.org/wp-content/uploads/2018/01/magazine-prokaire.pdf',
};

const PAOLO_GALLERY_PHOTOS = [
  {
    src: '/assets/paolo/paolo_13.jpg',
    eyebrow: 'Paolo Falace · Ritratto d’archivio',
    title: 'Ritratto fotografico di Paolo Falace',
    caption:
      'Ritratto d’archivio di Paolo Falace, attore di teatro classico e cinema, fratello maggiore di Lucio Falace.',
  },
  {
    src: '/assets/paolo/paolo_12.jpg',
    eyebrow: 'Paolo Falace · Ritratto in studio',
    title: 'Primo piano in bianco e nero',
    caption:
      'Ritratto fotografico d’epoca di Paolo Falace conservato nell’archivio di famiglia.',
  },
  {
    src: '/assets/paolo/paolo_17.jpg',
    eyebrow: 'Paolo Falace · Archivio fotografico',
    title: 'Ritratto artistico in bianco e nero',
    caption:
      'Scatto d’archivio di Paolo Falace dedicato alla sua stagione artistica e teatrale.',
  },
  {
    src: '/assets/paolo/paolo_07.jpg',
    eyebrow: 'Teatro classico · Foto di scena',
    title: 'Paolo Falace in costume d’epoca',
    caption:
      'Foto di scena di Paolo Falace sul palcoscenico in abito di tradizione classica.',
  },
  {
    src: '/assets/paolo/paolo_10.jpg',
    eyebrow: 'Teatro classico · Foto di scena',
    title: 'Scena teatrale in costume',
    caption:
      'Fotogramma d’archivio di una rappresentazione teatrale in costume storico.',
  },
  {
    src: '/assets/paolo/paolo_08.jpg',
    eyebrow: 'Filmografia 1963–1994 · Foto di scena',
    title: 'Scena dialogata d’archivio',
    caption:
      'Fotografia di scena conservata nella raccolta originale dedicata a Paolo Falace.',
  },
  {
    src: '/assets/paolo/paolo_01.jpg',
    eyebrow: 'Paolo Falace · Archivio eventi',
    title: 'Fotografia d’archivio di scena e gala',
    caption:
      'Immagine storica di Paolo Falace dalla raccolta fotografica familiare.',
  },
  {
    src: '/assets/paolo/paolo_03.jpg',
    eyebrow: 'Teatro e cinema · Foto di scena',
    title: 'Scena teatrale in bianco e nero',
    caption:
      'Foto di scena d’archivio dalla carriera di Paolo Falace (1963–1994).',
  },
  {
    src: '/assets/paolo/paolo_06.jpg',
    eyebrow: 'Teatro e cinema · Foto di scena',
    title: 'Scena drammatica al tavolo',
    caption:
      'Fotogramma d’epoca in bianco e nero tratto dall’album fotografico di Paolo Falace.',
  },
  {
    src: '/assets/paolo/paolo_11.jpg',
    eyebrow: 'Archivio storico · Scena corale',
    title: 'Fotografia di scena corale',
    caption:
      'Immagine d’archivio di gruppo proveniente dall’album originale di Paolo Falace.',
  },
  {
    src: '/assets/paolo/paolo_14.jpg',
    eyebrow: 'Filmografia 1963–1994 · Archivio set',
    title: 'Foto di scena con Marlon Brando',
    caption:
      'Immagine d’archivio della raccolta di Paolo Falace dedicata ai set cinematografici con Marlon Brando.',
  },
  {
    src: '/assets/paolo/paolo_16.jpg',
    eyebrow: 'Filmografia 1963–1994 · Archivio set',
    title: 'Scena d’archivio dal set con Marlon Brando',
    caption:
      'Seconda immagine d’archivio conservata nell’album fotografico di Paolo Falace.',
  },
] as const;

const LUCIO_GALLERY_PHOTOS = [
  {
    src: '/assets/lucio/lucio_22.jpg',
    eyebrow: 'RAI 1 · I Cervelloni · 1995',
    title: 'Lucio Falace — «Super Lampadina 1»',
    caption:
      'Presentazione televisiva con Paolo Bonolis e Antonella Clerici su RAI 1, con la sovrimpressione «LUCIO FALACE — SUPER LAMPADINA 1».',
  },
  {
    src: '/assets/lucio/lucio_23.jpg',
    eyebrow: 'RAI 1 · I Cervelloni · 1995',
    title: 'Classifica finale: 1° posto',
    caption:
      'Tabellone ufficiale della finale di RAI 1 I Cervelloni 1995: Lucio Falace al 1° posto con «Super Lampadina».',
  },
  {
    src: '/assets/lucio/lucio_24.jpg',
    eyebrow: 'RAI 1 · I Cervelloni · 1995',
    title: 'Lucio Falace sul podio del 1° posto',
    caption:
      'Vittoria della trasmissione nazionale I Cervelloni su RAI 1 con la prima lampada a risparmio energetico al mondo.',
  },
  {
    src: '/assets/lucio/lucio_25.jpg',
    eyebrow: 'RAI 1 · I Cervelloni · 1995',
    title: 'Premiazione sul podio',
    caption:
      'Momento della premiazione di Lucio Falace sul gradino più alto del podio a RAI 1 I Cervelloni 1995.',
  },
  {
    src: '/assets/lucio/lucio_16.jpg',
    eyebrow: 'RAI 1 · I Cervelloni · 1995',
    title: 'In dialogo con Paolo Bonolis',
    caption:
      'Lucio Falace accanto a Paolo Bonolis durante la presentazione dell’invenzione a I Cervelloni.',
  },
  {
    src: '/assets/lucio/lucio_18.jpg',
    eyebrow: 'RAI 1 · I Cervelloni · 1995',
    title: 'Dimostrazione in studio della lampada',
    caption:
      'Paolo Bonolis mostra la lampada accesa tra Lucio Falace e Antonella Clerici nello studio di RAI 1.',
  },
  {
    src: '/assets/lucio/lucio_17.jpg',
    eyebrow: 'RAI 1 · I Cervelloni · 1995',
    title: 'Primo piano di Lucio Falace',
    caption:
      'Ritratto televisivo dell’inventore e progettista elettronico Lucio Falace durante la diretta RAI 1.',
  },
  {
    src: '/assets/lucio/lucio_01.jpg',
    eyebrow: 'Mediaset Canale 5 · 1995',
    title: 'Maurizio Costanzo Show — le lampade',
    caption:
      'Lucio Falace mostra le due lampade in piedi accanto a Maurizio Costanzo sul palco di Canale 5.',
  },
  {
    src: '/assets/lucio/lucio_10.jpg',
    eyebrow: 'Mediaset Canale 5 · 1995',
    title: 'Stretta di mano con Maurizio Costanzo',
    caption:
      'Lucio Falace stringe la mano a Maurizio Costanzo durante la puntata del Maurizio Costanzo Show del 1995.',
  },
  {
    src: '/assets/lucio/lucio_12.jpg',
    eyebrow: 'Mediaset Canale 5 · 1995',
    title: 'Dimostrazione al Maurizio Costanzo Show',
    caption:
      'Confronto dal vivo tra la lampada tradizionale e la lampada a risparmio energetico di Lucio Falace.',
  },
  {
    src: '/assets/lucio/lucio_11.jpg',
    eyebrow: 'Mediaset Canale 5 · 1995',
    title: 'In studio al Maurizio Costanzo Show',
    caption:
      'Lucio Falace in trasmissione a Mediaset Canale 5 con la presentazione della sua invenzione.',
  },
  {
    src: '/assets/lucio/lucio_15.jpg',
    eyebrow: 'Mediaset Canale 5 · 1995',
    title: 'Primo piano a Canale 5',
    caption:
      'Lucio Falace durante il suo intervento al Maurizio Costanzo Show su Mediaset Canale 5 (1995).',
  },
] as const;

export function OriginiPage({ onSelectPeriod }: OriginiPageProps) {
  const [showCatalog, setShowCatalog] = useState<'none' | 'paolo' | 'lucio'>('none');
  const [lightbox, setLightbox] = useState<{
    gallery: 'paolo' | 'lucio';
    index: number;
  } | null>(null);

  const activePhotos = lightbox
    ? lightbox.gallery === 'paolo'
      ? PAOLO_GALLERY_PHOTOS
      : LUCIO_GALLERY_PHOTOS
    : null;
  const activeAlbumUrl = lightbox
    ? lightbox.gallery === 'paolo'
      ? PAOLO_LINKS.album
      : LUCIO_LINKS.album1995
    : '';

  useEffect(() => {
    if (!lightbox) return;
    const list =
      lightbox.gallery === 'paolo' ? PAOLO_GALLERY_PHOTOS : LUCIO_GALLERY_PHOTOS;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % list.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + list.length) % list.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <div className="mt-8 space-y-12">
      {/* Introduzione */}
      <section aria-label="Introduzione Origini Arte e Scienza" className="max-w-[920px] space-y-5">
        <p className="text-[16.5px] leading-[1.68] text-aic-body">
          Le radici del Dott. Luca Falace: Paolo Falace, lo zio (fratello maggiore di
          Lucio), tradizione umanistica e cinema, e Lucio Falace, il padre, tradizione
          scientifica e brevetti. I Due Maestri di Famiglia, le Radici d&apos;Arte e
          Scienza da cui nasce la ricerca del Sincronismo Creativo e del Metodo AIC.
          Presentazioni, schede, album fotografici, video e archivio PDF di ciascuno
          stanno in questa pagina; sul Portale Fondazione Falace ogni nome ha la propria
          scheda completa.
        </p>

        <a
          href={PORTAL2_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-surface transition-colors"
        >
          Portale Fondazione Falace — schede per ogni nome
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      {/* I Due Maestri di Famiglia — Due schede affiancate */}
      <section aria-label="I Due Maestri di Famiglia" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Paolo Falace */}
        <article className="border border-aic-line rounded-lg bg-white p-6 flex flex-col">
          <button
            type="button"
            onClick={() => setLightbox({ gallery: 'paolo', index: 0 })}
            className="mb-4 block w-full overflow-hidden rounded border border-aic-line bg-[#141414] aspect-[4/3] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aic-blue"
            aria-label="Ingrandisci il ritratto di Paolo Falace"
          >
            <img
              src="/assets/paolo/paolo_13.jpg"
              alt="Ritratto fotografico d'archivio di Paolo Falace"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </button>
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            <Theater className="w-4 h-4 shrink-0" />
            <span>Paolo Falace (zio, fratello maggiore di Lucio) · Arte</span>
          </div>
          <h2 className="mt-2 font-sans font-bold text-[26px] text-aic-ink leading-tight">
            Paolo Falace
          </h2>
          <p className="mt-1 text-[15px] font-semibold text-aic-blue">
            Tradizione umanistica e cinema
          </p>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-aic-body">
            Grande attore di teatro classico, erudito shakespeariano e ultimo
            intellettuale del fervore storico anni Settanta. Per Luca Falace il canale di
            svelamento della potenza dello spirito, l&apos;estetica teatrale, la critica
            ermetica dei testi letterari e la sacralità filosofica del gesto creativo.
            Filmografia 1963–1994, foto di scena anche con Marlon Brando.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {(
              [
                { label: 'WIKIPEDIA IT', href: PAOLO_LINKS.wikipedia },
                { label: 'IMDB', href: PAOLO_LINKS.imdb },
                { label: 'MYMOVIES', href: PAOLO_LINKS.mymovies },
                { label: 'CINEMATOGRAFO', href: PAOLO_LINKS.cinematografo },
              ] as const
            ).map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[12px] font-bold tracking-[0.04em] border border-aic-line text-aic-blue rounded hover:border-aic-blue hover:bg-aic-surface transition-colors"
              >
                {l.label}
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-aic-line space-y-2">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.05em] text-aic-muted">
              Eredità umanistica di famiglia · Scheda Paolo Falace
            </p>
            <ul role="list" className="divide-y divide-aic-line">
              {[
                {
                  label: 'Album fotografico originale Paolo Falace — filmografia 1963–1994',
                  href: PAOLO_LINKS.album,
                },
                { label: 'Scheda Paolo Falace sul Portale', href: PORTAL2_URL },
                {
                  label: 'Documentazione PDF Paolo Falace sul Portale',
                  href: PORTAL1_URL,
                },
                {
                  label: 'Biografia certificata Paolo Falace — PDF originale',
                  href: PAOLO_LINKS.bioPdf,
                },
              ].map((link) => (
                <li key={link.label} className="py-2">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-aic-blue hover:underline"
                  >
                    {link.label}
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Lucio Falace */}
        <article className="border border-aic-line rounded-lg bg-white p-6 flex flex-col">
          <button
            type="button"
            onClick={() => setLightbox({ gallery: 'lucio', index: 0 })}
            className="mb-4 block w-full overflow-hidden rounded border border-aic-line bg-[#0f172a] aspect-[4/3] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aic-blue"
            aria-label="Ingrandisci la foto di Lucio Falace a RAI 1 I Cervelloni 1995"
          >
            <img
              src="/assets/lucio/lucio_22.jpg"
              alt="Lucio Falace a RAI 1 I Cervelloni 1995 con Paolo Bonolis e Antonella Clerici — Super Lampadina 1"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </button>
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            <FlaskConical className="w-4 h-4 shrink-0" />
            <span>Lucio Falace (padre) · Scienza</span>
          </div>
          <h2 className="mt-2 font-sans font-bold text-[26px] text-aic-ink leading-tight">
            Lucio Falace
          </h2>
          <p className="mt-1 text-[15px] font-semibold text-aic-blue">
            Tradizione scientifica e brevetti
          </p>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-aic-body">
            Inventore progettista elettronico e dirigente team Sip e Siemens progetto
            centrale telefonica. Prima lampada a risparmio energetico al mondo, plauso di
            Galilei e Ferrari: Maurizio Costanzo, Mediaset Canale 5, e Rai 1 Cervelloni
            1995, vincita del programma con Paolo Bonolis e Antonella Clerici. Luca al suo
            fianco in tutte le trattative e nei programmi TV, consigliandolo.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={LUCIO_LINKS.googlePatents}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[12px] font-bold tracking-[0.04em] border border-aic-line text-aic-blue rounded hover:border-aic-blue hover:bg-aic-surface transition-colors"
            >
              GOOGLE PATENTS
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={LUCIO_LINKS.wipo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[12px] font-bold tracking-[0.04em] border border-aic-line text-aic-blue rounded hover:border-aic-blue hover:bg-aic-surface transition-colors"
            >
              WIPO PATENTSCOPE
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="mt-5 pt-4 border-t border-aic-line space-y-2">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.05em] text-aic-muted">
              Tradizione brevettistica di famiglia · Scheda Lucio Falace
            </p>
            <ul role="list" className="divide-y divide-aic-line">
              {[
                {
                  label: 'Video Lucio Falace — RAI 1 Cervelloni 1995',
                  href: LUCIO_LINKS.rai1Video,
                },
                {
                  label: 'Video Lucio Falace — Canale 5 Maurizio Costanzo 1995',
                  href: LUCIO_LINKS.canale5Video,
                },
                {
                  label: 'Album fotografico Lucio Falace — RAI 1 & Mediaset Canale 5 (1995)',
                  href: LUCIO_LINKS.album1995,
                },
                { label: 'Scheda Lucio Falace sul Portale', href: PORTAL2_URL },
                {
                  label: 'PDF1 — Origini e Famiglia: Dinastia Falace',
                  href: PORTAL2_URL,
                },
                { label: 'PDF2 — Patrimonio Brevettuale Falace', href: PORTAL2_URL },
                {
                  label: 'PDF3 — Scheda Invenzione Aero-Massaggiatore',
                  href: LUCIO_LINKS.prokairePdf,
                },
              ].map((link) => (
                <li key={link.label} className="py-2">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-aic-blue hover:underline"
                  >
                    {link.label}
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>

      {/* Paolo Falace — biografia e foto di scena */}
      <section aria-labelledby="paolo-archivio-title" className="max-w-[920px] space-y-5">
        <div className="border-b border-aic-line pb-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Paolo Falace · Arte
          </p>
          <h2
            id="paolo-archivio-title"
            className="mt-1 font-sans font-bold text-[24px] text-aic-ink"
          >
            Paolo Falace — biografia e foto di scena
          </h2>
          <p className="mt-1.5 text-[15.5px] text-aic-muted">
            Tradizione umanistica e cinema: biografia certificata, filmografia 1963–1994 e
            foto di scena, anche con Marlon Brando. Wikipedia, IMDb, MyMovies e
            Cinematografo raccolgono la filmografia completa.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={PORTAL1_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-semibold border border-aic-line rounded text-aic-blue hover:border-aic-blue hover:bg-aic-surface"
          >
            <FileText className="w-4 h-4" />
            Documentazione PDF Paolo Falace sul Portale
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={PAOLO_LINKS.bioPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-semibold border border-aic-line rounded text-aic-blue hover:border-aic-blue hover:bg-aic-surface"
          >
            <FileText className="w-4 h-4" />
            Biografia certificata Paolo Falace — PDF originale
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Galleria fotografica originale di Paolo Falace in pagina */}
        <div className="space-y-3">
          <p className="text-[13.5px] font-semibold text-aic-muted">
            Fotografie originali dall&apos;album di Paolo Falace — tocca una fotografia
            per ingrandirla qui.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {PAOLO_GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightbox({ gallery: 'paolo', index: idx })}
                className="border border-aic-line rounded-lg overflow-hidden bg-white hover:border-aic-blue transition-colors text-left flex flex-col cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aic-blue"
              >
                <div className="w-full aspect-[4/3] bg-[#141414] overflow-hidden flex items-center justify-center">
                  <img
                    src={photo.src}
                    alt={`${photo.title} — ${photo.eyebrow}`}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-2.5 sm:p-3">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                    {photo.eyebrow}
                  </p>
                  <p className="mt-0.5 text-[13px] font-bold text-aic-ink leading-snug">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <ol className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
          {[
            {
              num: 1,
              title: 'Album fotografico originale di Paolo Falace',
              note: 'Foto inedite di Paolo Falace · filmografia 1963–1994, foto di scena',
              href: PAOLO_LINKS.album,
            },
            {
              num: 2,
              title: 'Galleria fotografica foto di scena Paolo Falace',
              note: 'Filmografia 1963–1994',
              href: PAOLO_LINKS.album,
            },
            {
              num: 3,
              title: 'Paolo Falace foto di scena — con Marlon Brando',
              note: 'Paolo Falace, foto di scena anche con Marlon Brando, filmografia 1963-1994',
              href: PAOLO_LINKS.wikipedia,
            },
          ].map((item) => (
            <li key={item.num} className="px-5 py-4 flex items-baseline gap-3">
              <span className="font-bold text-[14px] text-aic-blue tabular-nums shrink-0 w-6">
                {item.num}.
              </span>
              <div>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15.5px] font-bold text-aic-blue hover:underline"
                >
                  {item.title}
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <p className="mt-0.5 text-[14px] text-aic-muted">{item.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Lucio Falace — archivio e video */}
      <section aria-labelledby="lucio-archivio-title" className="max-w-[920px] space-y-5">
        <div className="border-b border-aic-line pb-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Lucio Falace · Scienza
          </p>
          <h2
            id="lucio-archivio-title"
            className="mt-1 font-sans font-bold text-[24px] text-aic-ink"
          >
            Lucio Falace — archivio e video
          </h2>
          <p className="mt-1.5 text-[15.5px] text-aic-muted">
            Tradizione scientifica e brevetti, registri Google Patents e WIPO PatentScope:
            i due video nazionali del 1995, RAI 1 Cervelloni con Paolo Bonolis e Antonella
            Clerici e Canale 5 con Maurizio Costanzo, per la prima lampada a risparmio
            energetico al mondo.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={LUCIO_LINKS.rai1Video}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[14px] font-bold bg-aic-blue text-white rounded hover:bg-[#003366] transition-colors"
          >
            <Film className="w-4 h-4" />
            Video RAI 1 Cervelloni 1995
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={LUCIO_LINKS.canale5Video}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[14px] font-bold border border-aic-blue text-aic-blue bg-white rounded hover:bg-aic-surface transition-colors"
          >
            <Film className="w-4 h-4" />
            Video Canale 5 Maurizio Costanzo 1995
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Galleria fotografica originale in pagina */}
        <div className="space-y-3">
          <p className="text-[13.5px] font-semibold text-aic-muted">
            Fotogrammi originali dall&apos;album RAI 1 &amp; Mediaset Canale 5 (1995) —
            tocca una fotografia per ingrandirla qui.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {LUCIO_GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightbox({ gallery: 'lucio', index: idx })}
                className="border border-aic-line rounded-lg overflow-hidden bg-white hover:border-aic-blue transition-colors text-left flex flex-col cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aic-blue"
              >
                <div className="w-full aspect-[4/3] bg-[#0f172a] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={`${photo.title} — ${photo.eyebrow}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-2.5 sm:p-3">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-aic-blue">
                    {photo.eyebrow}
                  </p>
                  <p className="mt-0.5 text-[13px] font-bold text-aic-ink leading-snug">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <ol className="divide-y divide-aic-line border border-aic-line rounded-lg bg-white overflow-hidden">
          {[
            {
              num: 1,
              title: 'Album originale Lucio Falace — RAI 1 & Mediaset Canale 5 (1995)',
              note: 'Album fotografico originale, prima lampada a risparmio energetico al mondo',
              href: LUCIO_LINKS.album1995,
            },
            {
              num: 2,
              title: 'Galleria fotografica di Lucio Falace — Maurizio Costanzo e Paolo Bonolis',
              note: 'Mediaset Canale 5 e Rai 1 Cervelloni 1995',
              href: LUCIO_LINKS.album1995,
            },
            {
              num: 3,
              title: 'Galleria fotografica Lucio Falace Rai 1 e Canale 5',
              note: 'Lucio Falace, Rai 1 e Canale 5, 1995, con Luca Falace al suo fianco · Prima lampada a risparmio energetico al mondo',
              href: LUCIO_LINKS.album1995,
            },
          ].map((item) => (
            <li key={item.num} className="px-5 py-4 flex items-baseline gap-3">
              <span className="font-bold text-[14px] text-aic-blue tabular-nums shrink-0 w-6">
                {item.num}.
              </span>
              <div>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15.5px] font-bold text-aic-blue hover:underline"
                >
                  {item.title}
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <p className="mt-0.5 text-[14px] text-aic-muted">{item.note}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap gap-3">
          <a
            href={PORTAL2_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-semibold border border-aic-line rounded text-aic-blue hover:border-aic-blue hover:bg-aic-surface"
          >
            <FileText className="w-4 h-4" />
            PDF1 — Origini e Famiglia: Dinastia Falace
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={PORTAL2_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-semibold border border-aic-line rounded text-aic-blue hover:border-aic-blue hover:bg-aic-surface"
          >
            <FileText className="w-4 h-4" />
            PDF2 — Patrimonio Brevettuale Falace
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={LUCIO_LINKS.prokairePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-semibold border border-aic-line rounded text-aic-blue hover:border-aic-blue hover:bg-aic-surface"
          >
            <FileText className="w-4 h-4" />
            PDF3 — Scheda Invenzione Aero-Massaggiatore
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Cataloghi completi in archivio (Paolo 30 opere, Lucio 46 brevetti) */}
      <section aria-labelledby="cataloghi-famiglia-title" className="max-w-[960px] pt-2">
        <h2
          id="cataloghi-famiglia-title"
          className="font-sans font-bold text-[22px] text-aic-blue"
        >
          Elenchi analitici estratti dagli archivi
        </h2>
        <div
          className="mt-4 flex flex-wrap gap-2 pb-4 border-b border-aic-line"
          role="tablist"
          aria-label="Elenchi analitici Paolo e Lucio Falace"
        >
          <button
            type="button"
            role="tab"
            aria-selected={showCatalog === 'paolo'}
            onClick={() => setShowCatalog(showCatalog === 'paolo' ? 'none' : 'paolo')}
            className={`px-3.5 py-2 text-[13.5px] font-semibold border transition-colors cursor-pointer tabular-nums ${
              showCatalog === 'paolo'
                ? 'bg-aic-blue text-white border-aic-blue'
                : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
            }`}
          >
            Filmografia Paolo Falace ({PAOLO_WORKS_CATALOG.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={showCatalog === 'lucio'}
            onClick={() => setShowCatalog(showCatalog === 'lucio' ? 'none' : 'lucio')}
            className={`px-3.5 py-2 text-[13.5px] font-semibold border transition-colors cursor-pointer tabular-nums ${
              showCatalog === 'lucio'
                ? 'bg-aic-blue text-white border-aic-blue'
                : 'bg-white text-aic-ink border-aic-line hover:border-aic-blue'
            }`}
          >
            Brevetti Lucio Falace ({LUCIO_PATENTS_CATALOG.length})
          </button>
        </div>

        {showCatalog === 'paolo' && (
          <ul role="list" className="divide-y divide-aic-line">
            {PAOLO_WORKS_CATALOG.map((w, idx) => (
              <li
                key={`${w.title}-${idx}`}
                className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-2 text-[14px] font-bold text-aic-blue tabular-nums">
                  {w.year ?? '—'}
                </div>
                <div className="sm:col-span-10">
                  <p className="font-sans font-bold text-[16px] text-aic-ink">{w.title}</p>
                  <p className="text-[12.5px] text-aic-muted capitalize mt-0.5">
                    {w.type}
                  </p>
                  <p className="mt-1 text-[14.5px] leading-[1.55] text-aic-body">
                    {w.details}
                  </p>
                  {w.link && (
                    <a
                      href={w.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-[13.5px] font-semibold text-aic-blue hover:underline"
                    >
                      Scheda esterna
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {showCatalog === 'lucio' && (
          <ul role="list" className="divide-y divide-aic-line">
            {LUCIO_PATENTS_CATALOG.map((pat) => (
              <li
                key={`${pat.code}-${pat.num}`}
                className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-3 text-[13.5px] font-bold text-aic-blue tabular-nums">
                  {pat.code}
                  {pat.year ? ` · ${pat.year}` : ''}
                </div>
                <div className="sm:col-span-9">
                  <p className="text-[15px] font-medium text-aic-ink">{pat.title}</p>
                  <p className="text-[12.5px] text-aic-muted">Ufficio: {pat.office}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Portale Fondazione Falace — Schede per ogni nome */}
      <section aria-labelledby="portale-schede-title" className="space-y-5">
        <div className="border-b border-aic-line pb-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
            Portale Fondazione Falace
          </p>
          <h2
            id="portale-schede-title"
            className="mt-1 font-sans font-bold text-[24px] text-aic-ink"
          >
            Schede per ogni nome sul Portale
          </h2>
          <p className="mt-1.5 text-[15.5px] text-aic-muted max-w-[74ch]">
            Sul Portale Fondazione Falace ogni nome ha la propria scheda, con galleria e
            documentazione complete, documentazione PDF compresa. Da qui si entra sul
            Portale, alla scheda di ciascun nome, nell&apos;album fotografico originale
            oppure nei video di Lucio Falace su RAI 1 e su Canale 5.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="border border-aic-line rounded-lg bg-[#f6f8fc] p-5 space-y-2.5">
            <img
              src={FAMILY_PORTRAITS.paolo.src}
              alt={FAMILY_PORTRAITS.paolo.alt}
              loading="lazy"
              className="w-full h-[180px] object-cover object-top rounded border border-aic-line bg-white"
            />
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              Paolo Falace (zio) · Arte · Tradizione umanistica e cinema
            </p>
            <h3 className="font-sans font-bold text-[20px] text-aic-ink">Paolo Falace</h3>
            <p className="text-[14.5px] leading-[1.6] text-aic-body">
              Grande attore di teatro classico, erudito shakespeariano. Filmografia
              1963–1994, foto di scena anche con Marlon Brando.
            </p>
            <div className="pt-2 flex flex-col gap-1.5">
              <a
                href={PORTAL2_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14.5px] font-semibold text-aic-blue hover:underline"
              >
                Scheda Paolo Falace sul Portale
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={PORTAL2_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14.5px] font-semibold text-aic-blue hover:underline"
              >
                Foto inedite di Paolo Falace — filmografia 1963–1994
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          <article className="border border-aic-line rounded-lg bg-[#f6f8fc] p-5 space-y-2.5">
            <img
              src={FAMILY_PORTRAITS.lucio.src}
              alt={FAMILY_PORTRAITS.lucio.alt}
              loading="lazy"
              className="w-full h-[180px] object-cover object-top rounded border border-aic-line bg-white"
            />
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-aic-blue">
              Lucio Falace (padre) · Scienza · Tradizione scientifica e brevetti
            </p>
            <h3 className="font-sans font-bold text-[20px] text-aic-ink">Lucio Falace</h3>
            <p className="text-[14.5px] leading-[1.6] text-aic-body">
              Inventore progettista elettronico e dirigente team Sip e Siemens progetto
              centrale telefonica. Prima lampada a risparmio energetico al mondo: Maurizio
              Costanzo, Mediaset Canale 5, e Rai 1 Cervelloni 1995 con Paolo Bonolis e
              Antonella Clerici.
            </p>
            <div className="pt-2 flex flex-col gap-1.5">
              <a
                href={PORTAL2_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14.5px] font-semibold text-aic-blue hover:underline"
              >
                Scheda Lucio Falace sul Portale
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={LUCIO_LINKS.rai1Video}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14.5px] font-semibold text-aic-blue hover:underline"
              >
                Video Lucio Falace — RAI 1 Cervelloni 1995
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={LUCIO_LINKS.canale5Video}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14.5px] font-semibold text-aic-blue hover:underline"
              >
                Video Lucio Falace — Canale 5 Maurizio Costanzo 1995
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={LUCIO_LINKS.album1995}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14.5px] font-semibold text-aic-blue hover:underline"
              >
                Album fotografico Lucio Falace — RAI 1 &amp; Mediaset Canale 5 (1995)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Registro Integrato Garanzie */}
      <section aria-labelledby="ori-garanzie-title" className="pt-4 max-w-[820px]">
        <h2
          id="ori-garanzie-title"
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
      <section aria-labelledby="ori-indice-title" className="max-w-[760px]">
        <div className="border border-aic-line rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-aic-line">
            <h2
              id="ori-indice-title"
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

      {/* Lightbox in pagina per le fotografie storiche di Paolo e Lucio Falace */}
      {lightbox !== null && activePhotos !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhotos[lightbox.index].title}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-[880px] bg-white rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-aic-line">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-aic-blue">
                  {activePhotos[lightbox.index].eyebrow} · {lightbox.index + 1}/
                  {activePhotos.length}
                </p>
                <p className="text-[15.5px] font-bold text-aic-ink truncate">
                  {activePhotos[lightbox.index].title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Chiudi immagine"
                className="p-1.5 rounded border border-aic-line text-aic-ink hover:bg-aic-surface cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#0b1220] flex items-center justify-center">
              <img
                src={activePhotos[lightbox.index].src}
                alt={activePhotos[lightbox.index].title}
                className="max-h-[68vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    ...lightbox,
                    index:
                      (lightbox.index - 1 + activePhotos.length) % activePhotos.length,
                  })
                }
                aria-label="Fotografia precedente"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-aic-navy hover:bg-white cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index + 1) % activePhotos.length,
                  })
                }
                aria-label="Fotografia successiva"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-aic-navy hover:bg-white cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-4 py-3.5 bg-white border-t border-aic-line flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14px] text-aic-body leading-snug max-w-[65ch]">
                {activePhotos[lightbox.index].caption}
              </p>
              <a
                href={activeAlbumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[13.5px] font-bold text-aic-blue hover:underline shrink-0"
              >
                Album completo
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
