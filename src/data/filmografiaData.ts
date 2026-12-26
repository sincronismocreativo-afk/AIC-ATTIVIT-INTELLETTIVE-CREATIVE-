export interface FilmografiaLinkItem {
  label: string;
  caption?: string;
  href?: string;
  internalSection?: 'galleria' | 'origini' | 'fonti';
  external?: boolean;
}

export interface FilmografiaVideoItem {
  num: number;
  title: string;
  mediaCaption: string;
  subtitle?: string;
  description?: string;
  primaryVideoUrl?: string;
  primaryVideoLabel?: string;
  youtubeId?: string;
  coverImage?: string;
  relatedLinks: FilmografiaLinkItem[];
}

export const FILMOGRAFIA_INTRO_TEXT =
  "Documentazione Video del Dott. Luca Falace, in ordine di importanza: primo il Premio Sviluppo Sostenibile Ecomondo 2014 con adesione del Presidente della Repubblica Italiana, poi Mediaset Italia 1 prima serata vincitore 250K, poi RAI 2 rete nazionale con Giancarlo Magalli, presentazione del meccanismo interno dell'invenzione GeniusOm compattatore. A seguire i video GeniusOm e Unione Industriali in ordine di datazione, l'Opera Omnia, la mostra personale, il brevetto donato al Movimento Europeo, l'Eco-Tuta Termodinamica, i 41 manoscritti e Lucio Falace a Cervelloni 1995. La prima intervista sul Sincronismo Creativo e la Pareidolia su rete nazionale in diretta televisiva RAI 2 è del 1997, a Uno Mattina: da qui la ricerca dal 1997 ad oggi.";

export const FILMOGRAFIA_INTRO_LINKS: FilmografiaLinkItem[] = [
  {
    label: 'Galleria fotografica Archivio Documentazione — pagina interna',
    internalSection: 'galleria',
    external: false,
  },
  {
    label: 'Foto principali di premi e media nazionali',
    href: 'https://photos.app.goo.gl/LxV1wkhKHcQp2qCU9',
    external: true,
  },
  {
    label: '1997 RAI 2 Uno Mattina — Prima intervista sul Sincronismo Creativo e la Pareidolia',
    href: 'https://photos.app.goo.gl/gRRqkyarr2oSniN56',
    external: true,
  },
  {
    label: 'Galleria fotografica foto di scena zio Paolo Falace — filmografia 1963–1994',
    href: 'https://photos.app.goo.gl/bQxrQ4CKMyvjfS8p8',
    external: true,
  },
  {
    label: 'Paolo Falace foto di scena — con Marlon Brando, filmografia 1963–1994',
    href: 'https://it.wikipedia.org/wiki/Paolo_Falace',
    external: true,
  },
  {
    label: 'Copertine album per genere — 40 composizioni musicali, editori USA americani',
    href: 'https://fondazione-falace-1090621905770.europe-west2.run.app/',
    external: true,
  },
  {
    label: 'Documentazione Video',
    href: 'https://lucafalace.altervista.org/documentazione-video/',
    external: true,
  },
  {
    label: 'Canale YouTube ufficiale — @lucafalace.official',
    href: 'https://www.youtube.com/@lucafalace.official',
    external: true,
  },
  {
    label: 'Playlist YouTube ufficiale — Documentari e Conferenze',
    href: 'https://youtube.com/playlist?list=PLOFb9C3MpC5jjWe1i6oDD-R8SjvXA4i0H',
    external: true,
  },
  {
    label: 'Canale YouTube PROKAIRE — Aeromassaggiatore',
    href: 'https://www.youtube.com/user/PROKAIREspa/',
    external: true,
  },
  {
    label: 'Canale Vimeo — worldnewspatent (GeniusOm)',
    href: 'https://vimeo.com/worldnewspatent',
    external: true,
  },
];

export const FILMOGRAFIA_VIDEOS: FilmografiaVideoItem[] = [
  {
    num: 1,
    title:
      'Luca Falace GeniusOm | Premio Sviluppo Sostenibile 2014 | Adesione del Presidente della Repubblica Italiana',
    mediaCaption:
      'Premiazione Ecomondo 2014: Luca Falace con la targa del Premio Sviluppo Sostenibile, scritta ECOMONDO',
    subtitle: 'ECOMONDO',
    description:
      'Premiazione Ecomondo 2014: Luca Falace con la targa del Premio Sviluppo Sostenibile, scritta ECOMONDO.',
    youtubeId: '852zPCe80lA',
    coverImage: '/assets/covers/cover_09.jpg',
    primaryVideoUrl: 'https://youtu.be/852zPCe80lA',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        caption: 'Foto del premio — Ecomondo 2014',
        label:
          'Luca Falace | GeniusOm | Premio Presidente della Repubblica Italiana | Ecomondo | 2014',
        href: 'https://photos.app.goo.gl/LxV1wkhKHcQp2qCU9',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label: 'Invenzione e brevetto GeniusOm di Luca Falace — stampa e quotidiani',
        href: 'https://photos.app.goo.gl/vSAZhV2zQCw5C5Hx6',
        external: true,
      },
      {
        caption: 'Premio Ecomondo 2014: Luca Falace premiato per GeniusOm',
        label: 'Intervista TV dopo la premiazione Ecomondo 2014',
        href: 'https://youtu.be/852zPCe80lA',
        external: true,
      },
      {
        caption:
          'Il Giornale dei Misteri, copertina della rivista: stampa, articoli e quotidiani 2014',
        label: 'Stampa articoli quotidiani 2014 — Premi Stampa Interviste & Quotidiani',
        href: 'https://photos.app.goo.gl/vSAZhV2zQCw5C5Hx6',
        external: true,
      },
    ],
  },
  {
    num: 2,
    title: 'Luca Falace GeniusOm | Shark Tank | Italia1 Mediaset | 04 Giugno 2015',
    mediaCaption:
      'Shark Tank Italia: affare concluso, 250.000 euro per il 70%, grafica in onda',
    subtitle: 'Mediaset Italia 1 prima serata vincitore 250K',
    description:
      'Shark Tank Italia: affare concluso, 250.000 euro per il 70%, grafica in onda.',
    coverImage: '/assets/covers/cover_10.jpg',
    primaryVideoUrl: 'https://vimeo.com/142657692',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label:
          'Wikipedia — Shark Tank Italia, terza puntata: Luca Falace, GeniusOm, 250.000€ per il 70% con Fabio Cannavale',
        href: 'https://it.wikipedia.org/wiki/Shark_Tank_Italia',
        external: true,
      },
      {
        caption:
          'Trasmissione Shark Tank, Luca Falace vincitore 250K, prima serata Italia 1 Mediaset, 4 giugno 2015',
        label:
          'Galleria fotografica trasmissione Shark Tank 250K — Luca Falace vincitore prima serata Italia 1 Mediaset',
        href: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
        external: true,
      },
      {
        caption:
          'Foto di scena Shark Tank, Mediaset Italia 1, 4 giugno 2015: Luca Falace presenta GeniusOm',
        label: 'Galleria fotografica foto di scena trasmissione Shark Tank',
        href: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948800851844172/?type=3',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label: 'Foto di scena Shark Tank Mediaset',
        href: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948806345176956/?type=3',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label:
          'Galleria dettagliata Shark Tank — Mediaset Italia 1, prima serata, vincitore 250K, 2015',
        href: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label:
          'Foto — Mediaset Italia 1 Shark Tank 2015 · Luca Falace | GeniusOm | Mediaset Italia 1 | Shark Tank | 2015',
        href: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
        external: true,
      },
    ],
  },
  {
    num: 3,
    title:
      'LUCA FALACE E IL CONDUTTORE DI I FATTI VOSTRI, GENIUSOM, UFFICIO BREVETTI RAI 2, 11 Aprile 2017',
    mediaCaption:
      "RAI 2, I Fatti Vostri con Giancarlo Magalli, 11 aprile 2017: Luca Falace in studio con GeniusOm, scritta dell'evento sotto la foto",
    subtitle:
      '«I FATTI VOSTRI» RAI 2, 2017 · Rete nazionale, presentazione meccanismo interno invenzione GeniusOm compattatore, Giancarlo Magalli',
    description:
      'RAI 2, Luca Falace, GeniusOm. Television program "The Facts Your" Giancarlo Magalli RAI 2, Tuesday, April 11, 2017. Luca Falace and Giancarlo Magalli, GeniusOm, Patent Office Rai 2. Global Solution to the origin of the urban waste problem. GeniusOm: mechanism of the machine Prototype for Simulation Invention | Patent Luca Falace — TRASMISSIONE.',
    youtubeId: '5I6XjX6t96g',
    coverImage: '/assets/covers/cover_07.jpg',
    primaryVideoUrl: 'https://youtu.be/5I6XjX6t96g',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        caption: "Foto di copertina dell'album",
        label: 'Foto di scena RAI 2',
        href: 'https://photos.app.goo.gl/TG2F9VzxKwyU9ZMk9',
        external: true,
      },
      {
        caption:
          'Luca Falace RAI 2 GeniusOm, foto in studio a I Fatti Vostri con Giancarlo Magalli, 11 aprile 2017',
        label: 'Foto in studio RAI 2 GeniusOm · Luca Falace RAI 2 GeniusOm — foto in studio',
        href: 'https://photos.app.goo.gl/JAV7cfGYw83RpvGG8',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label:
          'Foto trasmissione RAI 2 — 11 aprile 2017 · RAI 2 — Luca Falace, GeniusOm, Giancarlo Magalli, I Fatti Vostri, 11 aprile 2017',
        href: 'https://photos.app.goo.gl/26fEASFjDBBtGLJx5',
        external: true,
      },
      {
        caption:
          "RAI 2, I Fatti Vostri con Giancarlo Magalli, 11 aprile 2017: Luca Falace in studio con GeniusOm, scritta dell'evento sotto la foto",
        label:
          'Video trasmissione RAI 2 — Luca Falace e Giancarlo Magalli, GeniusOm, Ufficio Brevetti RAI 2',
        href: 'https://youtu.be/5I6XjX6t96g',
        external: true,
      },
    ],
  },
  {
    num: 4,
    title: 'Luca Falace Geniusom Unione Industriali, Capri per Napoli, 18 Ottobre 2013',
    mediaCaption: 'Unione Industriali, Capri 2013: Luca Falace relatore',
    youtubeId: 'S7sdoQ3s_is',
    coverImage: '/assets/covers/cover_06.jpg',
    primaryVideoUrl: 'https://youtu.be/S7sdoQ3s_is',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label: 'Intervista istituzionale Unione Industriali — archivio fotografico',
        href: 'https://photos.app.goo.gl/Vt5mJctaZbYGTQaYA',
        external: true,
      },
    ],
  },
  {
    num: 5,
    title: 'Luca Falace Geniusom Radio CRC, Intervista Radiofonica, 2013',
    mediaCaption:
      "Radio CRC Targato Italia, 2013: intervista radiofonica, Luca Falace spiega l'invenzione GeniusOm",
    description:
      "2013 — Intervista radiofonica invenzione Radio CRC Targato Italia, Luca Falace spiega l'invenzione.",
    youtubeId: 'bynsDcKX67w',
    primaryVideoUrl: 'https://youtu.be/bynsDcKX67w',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        caption: "Foto di copertina dell'album",
        label:
          "Intervista radiofonica invenzione Radio CRC Targato Italia — Luca Falace spiega l'invenzione, 2013",
        href: 'https://youtu.be/bynsDcKX67w',
        external: true,
      },
    ],
  },
  {
    num: 6,
    title:
      'Luca Falace Geniusom Confindustria, Ottavo Premio Best Practices, 12 Giugno 2014',
    mediaCaption: 'Premio Best Practices Confindustria 2014, Luca Falace relatore',
    youtubeId: '2UI1tqpVlb0',
    coverImage: '/assets/covers/cover_03.jpg',
    primaryVideoUrl: 'https://youtu.be/2UI1tqpVlb0',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 7,
    title:
      'LUCA FALACE MEDIASET — Luca Falace, GeniusOm, SHARK TANK ITALIA 1, 2015 — VIDEO TELEVISIVO',
    mediaCaption:
      "Shark Tank Mediaset Italia 1, 4 giugno 2015: Luca Falace presenta GeniusOm, scritta dell'evento sotto la foto",
    subtitle: 'Altri Video',
    coverImage: '/assets/covers/cover_01.jpg',
    primaryVideoUrl: 'https://vimeo.com/142657692',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 8,
    title: 'Documentario su GeniusOm',
    mediaCaption:
      'GeniusOm, il compattatore in dettaglio: tavola con il sottopancia Luca Falace GeniusOm',
    coverImage: '/assets/covers/cover_04.jpg',
    primaryVideoUrl: 'https://vimeo.com/286688428',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 9,
    title:
      'GeniusOm: prototype for Simulation. Invention and Patent by Luca Falace 2017',
    mediaCaption:
      'GeniusOm, il compattatore in dettaglio: tavola con il sottopancia Luca Falace GeniusOm',
    youtubeId: '5GL5KUtK8tY',
    primaryVideoUrl: 'https://youtu.be/5GL5KUtK8tY',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label: 'Mechanism of the Machine — video tecnico YouTube',
        href: 'https://youtu.be/70oX2drjXOM',
        external: true,
      },
    ],
  },
  {
    num: 10,
    title: 'Luca Falace OperaOmnia 1997-2013',
    mediaCaption: 'Copertina: Ricostruzione di Carriera, Arte e Scienza dal 1997 al 2017',
    subtitle: 'Opera Omnia 2013',
    youtubeId: 'xw8U0jplruo',
    primaryVideoUrl: 'https://youtu.be/xw8U0jplruo',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 11,
    title: 'Mostra personale Sincronismo Creativo Arte e Letteratura',
    mediaCaption: 'Mostra personale a San Severo al Pendino, Napoli, 2013: Luca Falace',
    description:
      '4 maggio 2014 — Mostra sul Sincronismo Creativo interattiva, arte scienza e sincronicità.',
    primaryVideoUrl: 'https://photos.app.goo.gl/6g5imkSWHcBqQGtr9',
    primaryVideoLabel: 'Apri il video / galleria',
    relatedLinks: [
      {
        caption: "Foto di copertina dell'album",
        label:
          'Mostra sul Sincronismo Creativo interattiva arte scienza e sincronicità — 4 maggio 2014',
        href: 'https://photos.app.goo.gl/1a337o2F3HvyPHdk6',
        external: true,
      },
      {
        caption: 'San Severo al Pendino, Napoli 2013 — 828 fotografie documentate',
        label: 'Archivio fotografico completo San Severo al Pendino',
        href: 'https://photos.app.goo.gl/6g5imkSWHcBqQGtr9',
        external: true,
      },
      {
        caption: 'Panoramiche dell’architettura sacra e dettagli delle opere (185 foto)',
        label: 'Album panoramico San Severo al Pendino',
        href: 'https://photos.app.goo.gl/PDD7AERXQfHVwzkZ6',
        external: true,
      },
    ],
  },
  {
    num: 12,
    title: 'Luca Falace OperaOmnia 2005-2015',
    mediaCaption: 'Copertina: Ricostruzione di Carriera, Arte e Scienza dal 1997 al 2017',
    subtitle: 'Opera Omnia 2016',
    youtubeId: 'DXVj_5ikos4',
    primaryVideoUrl: 'https://youtu.be/DXVj_5ikos4',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 13,
    title: 'Video brevetto donato al Movimento Europeo',
    mediaCaption:
      'Copertina: I Codici FDL delle Invenzioni, Invenzioni e Brevetti, 41 invenzioni dal 1998 al 2018',
    youtubeId: 'yk8HTx_A0t8',
    primaryVideoUrl: 'https://youtu.be/yk8HTx_A0t8',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 14,
    title: 'Eco-Tuta Termodinamica — brevetto donato al Movimento Europeo',
    mediaCaption:
      "Copertina: Luca Falace, Invenzione per difendersi dal Coronavirus COVID-19, donazione brevetto per fini umanitari — Eco-Tuta Termodinamica donata al Movimento Europeo Italia, marzo 2020",
    youtubeId: 'yk8HTx_A0t8',
    primaryVideoUrl: 'https://youtu.be/yk8HTx_A0t8',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label: 'Blog ufficiale Eco-Tuta Termodinamica',
        href: 'https://eco-suit8thermodynamic.blogspot.com/',
        external: true,
      },
    ],
  },
  {
    num: 15,
    title: 'I miei 41 manoscritti — Manoscritti di Luca Falace',
    mediaCaption:
      "Copertina: Manoscritto di Storia dell'Arte dal 1400 al 1700, volume scritto a mano, 406 pagine",
    subtitle: 'Oltre 10.000 Diecimila pagine scritte a mano',
    description:
      "Dei 41 manoscritti — estratti dei codici: 1. Codice invenzioni, 2. Codice scientifico, 3. Codice mitologico, 4. Codice esoterico e 5. Codice dell'arte, album fotografici del 25 marzo 2009.",
    youtubeId: 'Uev9TsM7dV4',
    primaryVideoUrl: 'https://youtu.be/Uev9TsM7dV4',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        caption: "Foto di copertina dell'album",
        label: 'Estratti dei codici — 1. Codice invenzioni',
        href: 'https://lucafalace.altervista.org/documentazione-video/audio-book-video-ebook/',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label: 'Estratti dei codici — 2. Codice scientifico',
        href: 'https://lucafalace.altervista.org/documentazione-video/audio-book-video-ebook/',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label: 'Estratti dei codici — 3. Codice mitologico',
        href: 'https://lucafalace.altervista.org/documentazione-video/audio-book-video-ebook/',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label: 'Estratti dei codici — 4. Codice esoterico',
        href: 'https://lucafalace.altervista.org/documentazione-video/audio-book-video-ebook/',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label: "Estratti dei codici — 5. Codice dell'arte",
        href: 'https://lucafalace.altervista.org/documentazione-video/audio-book-video-ebook/',
        external: true,
      },
    ],
  },
  {
    num: 16,
    title: 'Lucio Falace — prima lampada a risparmio energetico al mondo',
    mediaCaption:
      'Lucio Falace, RAI 1 e Mediaset Canale 5, 1995: prima lampada a risparmio energetico al mondo',
    description:
      'Invenzione internazionale mondiale · plauso di Galilei e Ferrari · Maurizio Costanzo, Mediaset Canale 5 · Rai 1 Cervelloni 1995, vincita del programma, Paolo Bonolis e Antonella Clerici · vendita brevetto multinazionale · Luca al suo fianco in tutte le trattative e nei programmi TV, consigliandolo.',
    primaryVideoUrl: 'https://photos.app.goo.gl/JRggC8jMV85k2vTy5',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        caption:
          'Lucio Falace, video RAI 1 Cervelloni 1995, vincita del programma con Paolo Bonolis e Antonella Clerici',
        label: 'Video papà Lucio Falace RAI 1 — altra opzione',
        href: 'https://photos.app.goo.gl/JRggC8jMV85k2vTy5',
        external: true,
      },
      {
        caption: 'Lucio Falace, video Canale 5, Maurizio Costanzo Show 1995',
        label: 'Video papà Lucio Falace Canale 5',
        href: 'https://photos.app.goo.gl/iLXAYKStjY1z978s9',
        external: true,
      },
      {
        caption: "Foto di copertina dell'album",
        label:
          'Galleria fotografica di papà Lucio Falace — Maurizio Costanzo Mediaset Canale 5 e Paolo Bonolis Rai 1',
        href: 'https://photos.app.goo.gl/sMsSynoJ1RS7DMHA8',
        external: true,
      },
      {
        caption: 'Lucio Falace, Rai 1 e Canale 5, 1995, con Luca Falace al suo fianco',
        label: 'Galleria fotografica papà Rai 1 e Canale 5',
        href: 'https://photos.app.goo.gl/sMsSynoJ1RS7DMHA8',
        external: true,
      },
      {
        caption: 'Paolo Falace, foto inedite e foto di scena, filmografia 1963-1994',
        label: 'Documentazione PDF Lucio e Paolo Falace sul Portale Fondazione Falace',
        href: 'https://fondazione-falace-1090621905770.europe-west2.run.app/',
        external: true,
      },
    ],
  },
  {
    num: 17,
    title: 'Puntata 1: Il Dietro le Quinte della Meccanica Quantistica',
    mediaCaption: 'Documentario storiografico — estratto dal Portale di Rappresentanza',
    description:
      'Prima parte ufficiale del documentario storiografico sulle origini, le controversie e la svolta epistemologica della meccanica quantistica.',
    youtubeId: 'wve7SVzBd9o',
    primaryVideoUrl: 'https://youtu.be/wve7SVzBd9o',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 18,
    title: 'Puntata 2: Il Velo svelato — il Congresso Solvay 1927',
    mediaCaption: 'Documentario storiografico — estratto dal Portale di Rappresentanza',
    description:
      'Seconda parte dedicata al Congresso Solvay del 1927 e alle basi storiche verso la Teoria del Campo Unificato.',
    youtubeId: 'Pv7Z0LK-bX4',
    primaryVideoUrl: 'https://youtu.be/Pv7Z0LK-bX4',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 19,
    title: 'Sincronismo Creativo — Video Documentario Ufficiale',
    mediaCaption: 'Canale ufficiale YouTube — estratto dal Portale di Rappresentanza',
    description:
      'Video documentario sul Sincronismo Creativo registrato presso il Ministero per i Beni Culturali nel 2005.',
    youtubeId: 'S7f3Ucwpcj4',
    primaryVideoUrl: 'https://www.youtube.com/watch?v=S7f3Ucwpcj4',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 20,
    title: 'The Air Therapy (Luca Falace, 2010)',
    mediaCaption: 'Video ufficiale — estratto dal Portale di Rappresentanza',
    description:
      "Documentazione video dedicata a La Terapia dell'Aria e al brevetto della macchina del benessere.",
    youtubeId: 'nxJERPh7pds',
    primaryVideoUrl: 'https://youtu.be/nxJERPh7pds',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 21,
    title: 'Soldi, Successo e Salute — Videocorso',
    mediaCaption: 'Videocorso Bruno Editore — estratto dal Portale Archivio Storico',
    description:
      'Presentazione video del corso Soldi, Successo e Salute pubblicato con Bruno Editore.',
    youtubeId: '7ru7nRzTxyw',
    primaryVideoUrl: 'https://youtu.be/7ru7nRzTxyw',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 22,
    title: 'Astrologia Umanistica — Videocorso',
    mediaCaption: 'Videocorso Bruno Editore — estratto dal Portale Archivio Storico',
    description:
      'Presentazione video del corso Astrologia Umanistica pubblicato con Bruno Editore.',
    youtubeId: 'RMZJVfLrc0c',
    primaryVideoUrl: 'https://youtu.be/RMZJVfLrc0c',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 23,
    title: 'Presentazione Video Integrale e Gruppo Fondazione AIC (2023)',
    mediaCaption: 'Archivio Storico — 26 aprile 2023 (Fondazione AIC costituita nel 2024)',
    description:
      'Presentazione video integrale del gruppo e progetto originario Fondazione AIC, distinto dal progetto futuro della nuova Fondazione Falace.',
    youtubeId: 'jcgncntXZz0',
    primaryVideoUrl: 'https://youtu.be/jcgncntXZz0',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 24,
    title: 'Manoscritti di Luca Falace — 8.000 pagine scritte a mano',
    mediaCaption: 'Archivio Storico — manoscritti originali',
    description:
      "Storia dell'arte antica, moderna e contemporanea, storia, esoterismo orientale e occidentale, antropologia.",
    youtubeId: 'EtoMmFiytFw',
    primaryVideoUrl: 'https://youtu.be/EtoMmFiytFw',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 25,
    title: 'Documentari Fondazione AIC (2023)',
    mediaCaption: 'Archivio Storico — 26 aprile 2023 (Fondazione AIC costituita nel 2024)',
    description:
      'Raccolta video dedicata ai documentari e alle attività originarie della Fondazione AIC.',
    youtubeId: 'LgIMh9uBq6M',
    primaryVideoUrl: 'https://youtu.be/LgIMh9uBq6M',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 26,
    title: 'Film AIC — 2023 (IT)',
    mediaCaption: 'Archivio Storico — settore Medicina e Scienze Unite',
    description:
      'Film documentario del progetto originario Fondazione AIC dedicato alle idee innovative in Medicina e Scienze Unite.',
    youtubeId: 'A2c21-Dkb74',
    primaryVideoUrl: 'https://youtu.be/A2c21-Dkb74',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 27,
    title: 'Aeromassaggiatore Prokaire — Video dimostrativo in commercio',
    mediaCaption: 'Archivio Storico — brevetto WO2006051414A1',
    description:
      "Video dimostrativo dell'aeromassaggiatore Prokaire commercializzato, nato dall'ideazione di Luca Falace e dall'ingegnerizzazione di Lucio Falace.",
    youtubeId: 'i8PEEtoZ1sg',
    primaryVideoUrl: 'https://youtu.be/i8PEEtoZ1sg',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label: 'Magazine Prokaire (PDF verificato)',
        href: 'https://lucafalace.altervista.org/wp-content/uploads/2018/01/magazine-prokaire.pdf',
        external: true,
      },
    ],
  },
  {
    num: 28,
    title: 'Aeromassaggiatore Prokaire — Video del Magazine',
    mediaCaption: 'Archivio Storico — comunicazione commerciale Prokaire',
    description:
      "Presentazione video del magazine dedicato all'aeromassaggiatore Prokaire.",
    youtubeId: '-ykVLlLwBkA',
    primaryVideoUrl: 'https://youtu.be/-ykVLlLwBkA',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 29,
    title: 'The FDL Codes of the Inventions — Luca Falace',
    mediaCaption: 'Archivio Storico — video collegato al volume Amazon',
    description:
      'Video ufficiale collegato al volume «Invenzioni e Brevetti di Luca Falace: The FDL Codes of the Inventions».',
    youtubeId: 'QkuTJcP2hqQ',
    primaryVideoUrl: 'https://youtu.be/QkuTJcP2hqQ',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [
      {
        label: 'Edizione su Amazon',
        href: 'http://amzn.eu/d/cHbBiT3',
        external: true,
      },
    ],
  },
  {
    num: 30,
    title: 'Sincronismo Creativo ed Eventi Paralleli — approfondimento',
    mediaCaption: 'Archivio Storico — ricerca teorica',
    description:
      "Approfondimento video sul rapporto sincronico tra creatività dell'individuo ed eventi paralleli naturali.",
    youtubeId: 'jhlBWe2lR5c',
    primaryVideoUrl: 'https://youtu.be/jhlBWe2lR5c',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 31,
    title: 'GeniusOM | Compactor | ZERO WASTE (0:50)',
    mediaCaption: 'Archivio Storico — presentazione breve',
    description:
      'Video breve (0:50) sul sistema di compattazione dei rifiuti domestici GeniusOM.',
    youtubeId: '67gFfWMI2i4',
    primaryVideoUrl: 'https://youtu.be/67gFfWMI2i4',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 32,
    title: 'GeniusOM | Compactor | ZERO WASTE (1:26)',
    mediaCaption: 'Archivio Storico — dimostrazione Zero Waste',
    description:
      'Video dimostrativo (1:26) dedicato alla soluzione Zero Waste del compattatore GeniusOM.',
    youtubeId: '_7KfRhM33UY',
    primaryVideoUrl: 'https://youtu.be/_7KfRhM33UY',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 33,
    title: 'GeniusOM | Compactor | Mechanism of the Machine (2:10)',
    mediaCaption: 'Archivio Storico — meccanismo interno',
    description:
      'Approfondimento tecnico (2:10) sul meccanismo interno di compattazione di GeniusOM.',
    youtubeId: 'Hf6zwtpfRv0',
    primaryVideoUrl: 'https://youtu.be/Hf6zwtpfRv0',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 34,
    title: 'GeniusOM | Compactor | Full Video (4:44)',
    mediaCaption: 'Archivio Storico — presentazione estesa',
    description:
      'Video integrale (4:44) sulla tecnologia e sul progetto imprenditoriale GeniusOM.',
    youtubeId: 'Y4cu8es1WxY',
    primaryVideoUrl: 'https://youtu.be/Y4cu8es1WxY',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 35,
    title: 'Patent and Invention Anti-COVID-19 by Luca Falace',
    mediaCaption: 'Archivio Storico — Eco-Tuta Termodinamica (2020)',
    description:
      "Video ufficiale in inglese dell'invenzione anti-COVID-19 donata per fini umanitari al Movimento Europeo Italia.",
    youtubeId: '7SDA8kPUQAo',
    primaryVideoUrl: 'https://www.youtube.com/watch?v=7SDA8kPUQAo',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 36,
    title: 'Fondazione AIC: Presentazione video integrale (20 marzo 2023)',
    mediaCaption: 'Archivio Storico — 20 marzo 2023 (Fondazione AIC costituita nel 2024)',
    description:
      'Presentazione integrale pubblicata nell’archivio storico relativa al percorso costitutivo della Fondazione AIC.',
    youtubeId: 'NpBjojfR5Cw',
    primaryVideoUrl: 'https://youtu.be/NpBjojfR5Cw',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
  {
    num: 37,
    title: 'Lucio Falace — profilo video familiare e inventivo',
    mediaCaption: 'Archivio Storico — richiamato in «Genesi della Fondazione Arte e Scienza»',
    description:
      "Video dedicato a Lucio Falace, inventore e imprenditore, padre di Luca Falace.",
    youtubeId: '4tMqhKUk9CY',
    primaryVideoUrl: 'https://youtu.be/4tMqhKUk9CY',
    primaryVideoLabel: 'Apri il video',
    relatedLinks: [],
  },
];

export interface VimeoArchiveEntry {
  id: string;
  title: string;
  context: string;
  url: string;
}

export const VIMEO_ARCHIVE_VIDEOS: VimeoArchiveEntry[] = [
  {
    id: '204267004',
    title: 'GeniusOM Compactor — Zero Waste Story',
    context: 'Brevetto GeniusOM · Luca Falace',
    url: 'https://vimeo.com/204267004',
  },
  {
    id: '303730299',
    title: 'Eco-Tuta Termodinamica — Video Vimeo',
    context: 'Invenzione anti-COVID-19 (versione Vimeo)',
    url: 'https://vimeo.com/303730299',
  },
  {
    id: '806489815',
    title: 'Fondazione Culturale AIC (22 febbraio 2023)',
    context: 'Archivio Storico · Fondazione AIC (costituita 2024)',
    url: 'https://vimeo.com/806489815',
  },
  {
    id: '805475342',
    title: 'Fondazione AIC (7 marzo 2023)',
    context: 'Archivio Storico · Fondazione AIC (costituita 2024)',
    url: 'https://vimeo.com/805475342',
  },
  {
    id: '1042151964',
    title: 'Il Sincronismo Creativo — divulgazione scientifica e istituzionale',
    context: 'Archivio Storico · dicembre 2024',
    url: 'https://vimeo.com/1042151964',
  },
  {
    id: '1042152582',
    title: 'Sincronismo Creativo e realizzazione Fondazione AIC',
    context: 'Estratti da Atto Costitutivo e Statuto · 22 dicembre 2024',
    url: 'https://vimeo.com/1042152582',
  },
  {
    id: '1042153282',
    title: 'Riepilogo — Sincronismo Creativo: Il Metodo',
    context: 'Archivio Storico · dicembre 2024',
    url: 'https://vimeo.com/1042153282',
  },
  {
    id: '1042154767',
    title: 'Riepilogo — Valore aggiunto alla Fondazione AIC',
    context: 'Contributo e sviluppo · dicembre 2024',
    url: 'https://vimeo.com/1042154767',
  },
  {
    id: '1042164519',
    title: 'Storia della Fondazione AIC — sviluppo e percorso',
    context: 'Archivio Storico · dicembre 2024',
    url: 'https://vimeo.com/1042164519',
  },
  {
    id: '1042165735',
    title: 'Valore aggiunto e finanziamento personale (Fondazione AIC)',
    context: 'Archivio Storico · dicembre 2024',
    url: 'https://vimeo.com/1042165735',
  },
  {
    id: '1046236376',
    title: 'Genesi della Fondazione AIC (12 gennaio 2025)',
    context: 'Archivio Storico · gennaio 2025',
    url: 'https://vimeo.com/1046236376',
  },
  {
    id: '1046239550',
    title: 'Scelta dei Ruoli e Organi della Fondazione AIC',
    context: 'Archivio Storico · Genesi della Fondazione',
    url: 'https://vimeo.com/1046239550',
  },
  {
    id: '1046247587',
    title: 'Le Radici di un Sogno: Famiglia e Formazione',
    context: 'Archivio Storico · Genesi della Fondazione',
    url: 'https://vimeo.com/1046247587',
  },
  {
    id: '1046783460',
    title: 'Il Libro — Sincronismo Creativo (presentazione video)',
    context: 'Archivio Storico · post-758',
    url: 'https://vimeo.com/1046783460',
  },
  {
    id: '1047147447/24b48a93f6',
    title: 'Luca Falace — RAI 2, Ufficio Brevetti, I Fatti Vostri',
    context: 'Archivio Storico · con Giancarlo Magalli',
    url: 'https://vimeo.com/1047147447/24b48a93f6',
  },
  {
    id: '1047156350',
    title: 'Luca Falace — Shark Tank 2015, Italia 1 Mediaset',
    context: 'Archivio Storico · prima serata',
    url: 'https://vimeo.com/1047156350',
  },
  {
    id: '1053963079/c01d1f14b9',
    title: 'Fondazione AIC — Proprietà Intellettuale e Copyright (1° febbraio 2025)',
    context: 'Archivio Storico · tutela d’autore',
    url: 'https://vimeo.com/1053963079/c01d1f14b9',
  },
];
