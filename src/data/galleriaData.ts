export type GalleriaCategoryId =
  | 'all'
  | 'premi-media'
  | 'mostre-museo'
  | 'documenti-ministeriali'
  | 'tavole-ricerca'
  | 'copertine-libri';

export interface GalleriaCategoryMeta {
  id: Exclude<GalleriaCategoryId, 'all'>;
  number: number;
  label: string;
  shortLabel: string;
  description: string;
}

export interface GalleriaPhotoItem {
  id: string;
  category: Exclude<GalleriaCategoryId, 'all'>;
  eyebrow: string;
  title: string;
  description: string;
  imageUrl?: string;
  flickrUrl?: string;
  alt: string;
}

export interface GalleriaAlbumItem {
  num: number;
  title: string;
  caption?: string;
  description?: string;
  linkLabel: string;
  href: string;
  coverUrl?: string;
}

export const FLICKR_PROFILE_URL = 'https://www.flickr.com/photos/lucafalacegeniusom/';

export const GALLERIA_CATEGORIES: GalleriaCategoryMeta[] = [
  {
    id: 'premi-media',
    number: 1,
    label: '1 · Premi e media nazionali',
    shortLabel: '1 · Premi e media nazionali',
    description:
      'Primo su tutti il Premio Sviluppo Sostenibile Ecomondo 2014, con adesione del Presidente della Repubblica Italiana. Poi Mediaset Italia 1 prima serata, vincitore 250K a Shark Tank, e RAI 2 rete nazionale con Giancarlo Magalli.',
  },
  {
    id: 'mostre-museo',
    number: 2,
    label: '2 · Mostre, opere e museo',
    shortLabel: '2 · Mostre, opere e museo',
    description:
      "Le mostre personali, le opere e i riconoscimenti: Cappella San Severo, Arte e Letteratura, le Origini dell'Arte a Città della Scienza, la creazione del Museo Internazionale della Pizza.",
  },
  {
    id: 'documenti-ministeriali',
    number: 3,
    label: '3 · Documenti ministeriali e presentazioni',
    shortLabel: '3 · Documenti ministeriali e presentazioni',
    description:
      'I documenti ufficiali: depositi legali al Ministero per i Beni e le Attività Culturali, presentazioni di libri, convegni e mostre.',
  },
  {
    id: 'tavole-ricerca',
    number: 4,
    label: '4 · Tavole della ricerca',
    shortLabel: '4 · Tavole della ricerca',
    description:
      'Le tavole del Sincronismo Creativo: evoluzione tra arte e scienza, scienza della sincronicità intenzionale, segreto delle frequenze, Nove Livelli di Sincronicità, brevetto AIC-Sync e tutela della proprietà intellettuale.',
  },
  {
    id: 'copertine-libri',
    number: 5,
    label: '5 · Copertine dei libri',
    shortLabel: '5 · Copertine dei libri',
    description:
      "Le copertine principali in ordine cronologico, dalla Prima Edizione 2005 alla trilogia del Campo Unificato AIC-EC-HZ: 50 libri pubblicati dal 2005 a oggi, 46 libri pubblicati prima dell'intelligenza artificiale.",
  },
];

export const GALLERIA_PHOTOS: GalleriaPhotoItem[] = [
  // 1 · Premi e media nazionali (11)
  {
    id: 'g-01',
    category: 'premi-media',
    eyebrow: 'Ecomondo 2014 · Premio Sviluppo Sostenibile · 7news.it',
    title: 'Premio Ecomondo 2014 — adesione del Presidente della Repubblica Italiana',
    description:
      'Premio Sviluppo Sostenibile a GeniusOm, con adesione del Presidente della Repubblica Italiana. Intervista televisiva a Ecomondo, sottopancia: LUCA FALACE — Geniusom; «Premiate ad Ecomondo le aziende green economy — Grande successo per Geniusom». Ecomondo Rimini, 5–8 novembre 2014.',
    imageUrl: '/assets/covers/cover_05.jpg',
    alt: 'Premio Ecomondo 2014 — adesione del Presidente della Repubblica Italiana — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-02',
    category: 'premi-media',
    eyebrow: 'Ecomondo · 2014',
    title: 'Premio Presidente della Repubblica Italiana — GeniusOm',
    description:
      'Intervista a Ecomondo per il Premio del Presidente della Repubblica a GeniusOm, 2014.',
    imageUrl: '/assets/covers/cover_09.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: 'Premio Presidente della Repubblica Italiana — GeniusOm — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-03',
    category: 'premi-media',
    eyebrow: 'Italia 1 · Mediaset · Shark Tank Italia',
    title: 'Dossier Shark Tank APPROVED — affare concluso: 250.000 € per il 70%',
    description:
      'Il dossier della trasmissione con la scritta APPROVED: GeniusOm, il compattatore di rifiuti ideato dal Dott. Luca Falace, puntata del 4 giugno 2015.',
    imageUrl: '/assets/covers/cover_10.jpg',
    alt: 'Dossier Shark Tank APPROVED — affare concluso: 250.000 € per il 70% — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-04',
    category: 'premi-media',
    eyebrow: 'Italia 1 · Shark Tank',
    title: 'Shark Tank Italia — affare concluso 250.000 € per il 70%',
    description:
      'Grafica in onda a Shark Tank Italia, Mediaset Italia 1, 4 giugno 2015: affare concluso, 250.000 € per il 70% di GeniusOm con Fabio Cannavale.',
    imageUrl: '/assets/shark-tank/st_10.jpg',
    alt: 'Shark Tank Italia — affare concluso 250.000 € per il 70% — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-05',
    category: 'premi-media',
    eyebrow: 'Mediaset · Shark Tank',
    title: 'Shark Tank Mediaset Italia 1 — GeniusOm in prima serata',
    description:
      'Il Dott. Luca Falace presenta GeniusOm in studio a Shark Tank Italia, Mediaset Italia 1, prima serata 4 giugno 2015, vincitore 250K.',
    imageUrl: '/assets/covers/cover_01.jpg',
    alt: 'Shark Tank Mediaset Italia 1 — GeniusOm in prima serata — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-06',
    category: 'premi-media',
    eyebrow: 'Shark Tank · dossier ufficiale',
    title: 'Dossier APPROVED — GeniusOm, Luca Falace',
    description:
      'Il fascicolo ufficiale della puntata, timbro APPROVED, N° 0220150528: GeniusOm, Luca Falace, affare concluso 250.000 € per il 70%.',
    imageUrl:
      'https://lucafalace.altervista.org/wp-content/uploads/2017/11/00312BAPPROVED2BGENIUSOM2BLUCA2BFALACE2BSHARK2BTANK-1.jpg',
    alt: 'Dossier APPROVED — GeniusOm, Luca Falace — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-07',
    category: 'premi-media',
    eyebrow: 'GeniusOm · Shark Tank',
    title: 'Collage GeniusOm — Luca Falace a Shark Tank',
    description:
      'Tavola con il sottopancia «Luca Falace — GeniusOm», il compattatore e le sue applicazioni.',
    imageUrl: 'https://lucafalace.altervista.org/wp-content/uploads/2017/11/001.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: 'Collage GeniusOm — Luca Falace a Shark Tank — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-08',
    category: 'premi-media',
    eyebrow: 'GeniusOm',
    title: 'GeniusOm — il compattatore in dettaglio',
    description:
      'Tavola con il sottopancia «Luca Falace — GeniusOm» e i dettagli del compattatore di rifiuti.',
    imageUrl: '/assets/covers/cover_08.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: 'GeniusOm — il compattatore in dettaglio — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-09',
    category: 'premi-media',
    eyebrow: 'Shark Tank · Museo Internazionale della Pizza',
    title: 'Collage: affare concluso e Museo della Pizza',
    description:
      'Tavola con «Affare concluso 250.000 € per il 70%» a Shark Tank e la creazione del Museo Internazionale della Pizza.',
    imageUrl: 'https://lucafalace.altervista.org/wp-content/uploads/2017/11/003.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: 'Collage: affare concluso e Museo della Pizza — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-10',
    category: 'premi-media',
    eyebrow: 'Rai 2 HD',
    title: 'Rai 2 — I Fatti Vostri con Giancarlo Magalli',
    description:
      'Il Dott. Luca Falace in studio a RAI 2, I Fatti Vostri con Giancarlo Magalli, 11 aprile 2017: presentazione del meccanismo interno di GeniusOm.',
    imageUrl: '/assets/covers/cover_07.jpg',
    alt: 'Rai 2 — I Fatti Vostri con Giancarlo Magalli — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-11',
    category: 'premi-media',
    eyebrow: 'Shark Tank · Mediaset Italia 1 · 2015',
    title: "010 New Foto Shark Tank — lo studio dall'alto",
    description:
      "Lo studio di Shark Tank Italia dall'alto: il Dott. Luca Falace presenta GeniusOm, Mediaset Italia 1, prima serata 4 giugno 2015.",
    imageUrl: '/assets/shark-tank/st_05.jpg',
    alt: "010 New Foto Shark Tank — lo studio dall'alto — archivio fotografico di Luca Falace",
  },

  // 2 · Mostre, opere e museo (7)
  {
    id: 'g-12',
    category: 'mostre-museo',
    eyebrow: 'Comune di Napoli · Cappella San Severo · 2013',
    title: 'Mostra Personale Arte e Letteratura 2013',
    description:
      'Scattata il 20 aprile 2013: il Dott. Luca Falace davanti a una sua opera alla Cappella San Severo.',
    imageUrl: 'https://lucafalace.altervista.org/wp-content/uploads/2017/11/004.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: 'Mostra Personale Arte e Letteratura 2013 — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-13',
    category: 'mostre-museo',
    eyebrow: 'Complesso Monumentale S. Severo al Pendino',
    title: 'Personale di Luca Falace — Arte & Letteratura',
    description:
      'Il drappo del Comune di Napoli per la mostra personale: opere e libri del Sincronismo Creativo.',
    imageUrl: 'https://lucafalace.altervista.org/wp-content/uploads/2017/11/006.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: 'Personale di Luca Falace — Arte & Letteratura — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-14',
    category: 'mostre-museo',
    eyebrow: 'Città della Scienza',
    title: "Mostra «Sulle Origini dell'Arte»",
    description:
      "Mostra sulle Origini dell'Arte e Teoria del Sincronismo Creativo di Luca Falace.",
    imageUrl:
      'https://lucafalace.altervista.org/wp-content/uploads/2017/11/02-LUCA-FALACE-MOSTRA-INTERATTIVA-SUL-SINCRONISMO-CREATIVO-768x245.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: "Mostra «Sulle Origini dell'Arte» — archivio fotografico di Luca Falace",
  },
  {
    id: 'g-15',
    category: 'mostre-museo',
    eyebrow: '17–30 aprile 2013',
    title: '01 Mostra Personale — Diacronia Figurativa e Sincronismo Creativo',
    description:
      "La locandina della personale: 17–30 aprile 2013, aperitivo con l'autore sabato 20 aprile.",
    imageUrl: 'https://lucafalace.altervista.org/wp-content/uploads/2017/11/008.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: '01 Mostra Personale — Diacronia Figurativa e Sincronismo Creativo — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-16',
    category: 'mostre-museo',
    eyebrow: 'MIP · Museo Internazionale della Pizza',
    title: 'Creazione del Museo Internazionale della Pizza',
    description:
      "Dalla serie di 43 fotografie sulla creazione del museo: antropologia dell'alimentazione e invenzione della pizza.",
    imageUrl: 'https://lucafalace.altervista.org/wp-content/uploads/2017/11/011.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: 'Creazione del Museo Internazionale della Pizza — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-17',
    category: 'mostre-museo',
    eyebrow: 'MIP · Museo Internazionale della Pizza · Napoli, settembre 2013',
    title: 'Museo Internazionale della Pizza con il sindaco de Magistris',
    description:
      "Il Dott. Luca Falace presenta il Museo Internazionale della Pizza al sindaco de Magistris, Napoli, settembre 2013: antropologia dell'alimentazione e invenzione della pizza, 22 gigantografie espositive.",
    imageUrl: 'https://lucafalace.altervista.org/wp-content/uploads/2017/11/012.jpg',
    alt: 'Museo Internazionale della Pizza con il sindaco de Magistris — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-18',
    category: 'mostre-museo',
    eyebrow: 'Città della Scienza · Test sul Sincronismo Cerebrale',
    title: "Test sul Sincronismo Cerebrale — il pubblico dell'esperimento",
    description:
      'Il pubblico del Test sul Sincronismo Cerebrale a Città della Scienza, esperimento interattivo del Sincronismo Creativo con caschetti EEG.',
    imageUrl:
      'https://lucafalace.altervista.org/wp-content/uploads/2017/11/02festacittascienza.jpg',
    alt: "Test sul Sincronismo Cerebrale — il pubblico dell'esperimento — archivio fotografico di Luca Falace",
  },

  // 3 · Documenti ministeriali e presentazioni (5)
  {
    id: 'g-20',
    category: 'documenti-ministeriali',
    eyebrow: 'Presentazione · 2006 · primo libro pubblicato 2005',
    title:
      "3. Presentazione del Romanzo Alchemico Filosofico dal titolo L'Opera Celeste (2006)",
    description:
      "Primo libro pubblicato nel 2005 (O.R.O. Edizioni, ISBN 88-901926-0-7), presentato nel 2006: il Dott. Luca Falace al tavolo dei relatori in libreria, con il volume in mano. Album completo collegato.",
    imageUrl: '/assets/opera-celeste/opera_01.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: "3. Presentazione del Romanzo Alchemico Filosofico dal titolo L'Opera Celeste (2006) — archivio fotografico di Luca Falace",
  },
  {
    id: 'g-21',
    category: 'documenti-ministeriali',
    eyebrow: "Presentazione L'Opera Celeste · 2006",
    title: 'Il volume aperto mostrato al pubblico',
    description:
      "Il Dott. Luca Falace mostra L'Opera Celeste aperto durante la presentazione del 2006.",
    imageUrl: '/assets/opera-celeste/opera_05.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: 'Il volume aperto mostrato al pubblico — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-22',
    category: 'documenti-ministeriali',
    eyebrow: 'PAN Palazzo delle Arti Napoli · 27 maggio 2007',
    title: 'Presentazioni libri pubblicati — donazione al PAN',
    description:
      'Presentazioni dei libri pubblicati e donazione e acquisizione alla biblioteca e mediateca del PAN Palazzo delle Arti Napoli, lettera del 27 maggio 2007.',
    imageUrl:
      'https://lucafalace.altervista.org/wp-content/uploads/2017/11/PAN2_L2527ARTE2BINTELLETTUALE_L2527ARTE2BALCHEMICA_L2527OPERA2BCELESTE-1.jpg',
    alt: 'Presentazioni libri pubblicati — donazione al PAN — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-19',
    category: 'documenti-ministeriali',
    eyebrow: 'Ministero per i Beni e le Attività Culturali · Roma, 7 giugno 2007',
    title: "Deposito legale CD-Rom «L'arte alchemica»",
    description:
      "La lettera ministeriale del 7 giugno 2007: le due copie in CD-Rom del video «L'arte alchemica» acquisite dalla Discoteca di Stato / Museo dell'Audiovisivo.",
    imageUrl:
      'https://lucafalace.altervista.org/wp-content/uploads/2017/11/MINISTERO2BDEI2BBENI2BCULTURALI_L2527ARTE2BALCHEMICA-1.jpg',
    flickrUrl: FLICKR_PROFILE_URL,
    alt: "Deposito legale CD-Rom «L'arte alchemica» — archivio fotografico di Luca Falace",
  },
  {
    id: 'g-22b',
    category: 'documenti-ministeriali',
    eyebrow: 'Biblioteca San Giorgio di Pistoia · dicembre 2016 (a. 9 - n. 16)',
    title: 'SanGiorgioRassegna — «La Legge dell’Attrazione — Può davvero cambiarci la vita?»',
    description:
      'Pubblicazione originale del Comune di Pistoia (dicembre 2016, pp. 1–4) che include «Il sincronismo creativo: la Legge di Attrazione e il fenomeno delle coincidenze significative» (3ª edizione, Iemme Edizioni, 2013, copertina verde), segnalato al 13° posto in classifica mondiale dei libri propedeutici alla sincronicità.',
    imageUrl:
      '/assets/aistudio/Screenshot_20261226_141453_Chrome_ac87e517.jpg',
    alt: 'SanGiorgioRassegna dicembre 2016 (a. 9 - n. 16) — Biblioteca San Giorgio di Pistoia — PDF originale',
  },

  // 4 · Tavole della ricerca (6)
  {
    id: 'g-23',
    category: 'tavole-ricerca',
    eyebrow: 'Sincronismo Creativo',
    title: "L'Evoluzione tra Arte e Scienza",
    description:
      'Tavola con 41 invenzioni e 39 libri pubblicati, indicati nella tavola stessa.',
    alt: "L'Evoluzione tra Arte e Scienza — archivio fotografico di Luca Falace",
  },
  {
    id: 'g-24',
    category: 'tavole-ricerca',
    eyebrow: 'Sincronismo Creativo',
    title: 'La Scienza della Sincronicità Intenzionale',
    description: 'Le tre sfere blu, verde e rosso del Campo Unificato AIC.',
    alt: 'La Scienza della Sincronicità Intenzionale — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-25',
    category: 'tavole-ricerca',
    eyebrow: 'Sincronismo Creativo',
    title: 'Il Segreto delle Frequenze',
    description: 'Il linguaggio universale delle frequenze e il Metodo.',
    alt: 'Il Segreto delle Frequenze — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-26',
    category: 'tavole-ricerca',
    eyebrow: 'Zenodo / CERN · 2 dicembre 2025',
    title: 'I 9 Livelli di Sincronicità',
    description:
      'La prima classificazione al mondo dei 9 Livelli di Sincronicità — pubblicazione Zenodo/CERN, 2 dicembre 2025.',
    alt: 'I 9 Livelli di Sincronicità — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-27',
    category: 'tavole-ricerca',
    eyebrow: 'Brevetto AIC-Sync© · 2024',
    title: 'AIC-Sync, Invenzione e Brevetto di Luca Falace',
    description: "Tavola dell'invenzione AIC-Sync©, DOI 10.5281/zenodo.17041593.",
    alt: 'AIC-Sync, Invenzione e Brevetto di Luca Falace — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-28',
    category: 'tavole-ricerca',
    eyebrow: "Diritto d'autore e brevetti",
    title: 'Proprietà intellettuale e tutela delle AIC',
    description: "Diritto d'autore e brevetti di Luca Falace.",
    alt: 'Proprietà intellettuale e tutela delle AIC — archivio fotografico di Luca Falace',
  },

  // 5 · Copertine dei libri (17)
  {
    id: 'g-28a',
    category: 'copertine-libri',
    eyebrow: '2005 · 1ª edizione · O.R.O. Edizioni',
    title: "L'OPERA CELESTE — Prima Edizione 2005",
    description:
      "Copertina integrale (piatto, dorso, quarta e alette) della prima edizione di L'Opera Celeste — Romanzo, O.R.O. Edizioni (luglio 2005), ISBN 88-901926-0-7, scheda OPAC SBN NAP0339379.",
    imageUrl:
      '/assets/aistudio/COPERTINA-PRIMA-EDIZIONE-LOPERACELESTE_fbc4187c.jpg',
    alt: "L'OPERA CELESTE — Prima Edizione 2005 (O.R.O. Edizioni, copertina integrale) — archivio fotografico di Luca Falace",
  },
  {
    id: 'g-29',
    category: 'copertine-libri',
    eyebrow: '2005 · 1ª edizione',
    title: 'SINCRONISMO CREATIVO — Prima Edizione 2005',
    description: 'Prima Edizione 2005 (Leonardo da Vinci in copertina).',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_o_1holc2nrfijo19m8vjjn95mil10_3551f1f2_3551f1f2.png',
    alt: 'SINCRONISMO CREATIVO — Prima Edizione 2005 (Leonardo da Vinci) — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-30',
    category: 'copertine-libri',
    eyebrow: '2007–2008 · 2ª edizione',
    title: 'SINCRONISMO CREATIVO — Seconda Edizione (Teoria degli Eventi Paralleli)',
    description:
      'Seconda edizione con Albert Einstein, Carl Gustav Jung e Mircea Eliade in copertina (Boopen 2007 / Photocity 2008 · studio 1997–2005).',
    imageUrl:
      '/assets/aistudio/20261116_Copertine_libri_20_121ea226_121ea226.jpeg',
    alt: 'SINCRONISMO CREATIVO — Seconda Edizione (Einstein, Jung, Eliade) — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-30b',
    category: 'copertine-libri',
    eyebrow: "2010 · 2ª edizione / Ristampa · L'Espresso",
    title: "L'OPERA CELESTE — Seconda Edizione (La Grande Opera Alchemica)",
    description:
      "Seconda edizione / ristampa del Romanzo Alchemico Filosofico L'Opera Celeste (O.R.O. Edizioni / Gruppo Editoriale L'Espresso — Il Mio Libro, 2010), ISBN 88-901926-0-7.",
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_41b5m_JnTOL._UF1000_1000_QL80_FMwebp__c4155998.webp',
    alt: "L'OPERA CELESTE — Seconda Edizione (sole azzurro) — archivio fotografico di Luca Falace",
  },
  {
    id: 'g-31',
    category: 'copertine-libri',
    eyebrow: '2011',
    title: 'TU SEI — Manuale Sincronismi, Coincidenze, Sincronicità',
    description: 'Edizione 2011.',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_51RipbJLtsL._UF1000_1000_QL80_FMwebp__99b21141.webp',
    alt: 'TU SEI — Manuale Sincronismi, Coincidenze, Sincronicità — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-32',
    category: 'copertine-libri',
    eyebrow: '2013 · 3ª edizione · Iemme Edizioni',
    title: 'Il Sincronismo Creativo — La Legge di Attrazione (copertina verde)',
    description:
      'Terza edizione iemme edizioni (2013), collana rebis: la legge di attrazione e il fenomeno delle coincidenze significative. N.B. Nella rassegna «SanGiorgioRassegna» (dicembre 2016, a. 9 - n. 16) della Biblioteca San Giorgio di Pistoia, al 13° posto in classifica mondiale dei libri propedeutici alla sincronicità (PDF LeggeAttrazione.pdf).',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_91NYGsFiFxL._UF1000_1000_QL80_FMwebp__54155980.webp',
    alt: 'Il Sincronismo Creativo — Terza Edizione iemme edizioni (verde) — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-32b',
    category: 'copertine-libri',
    eyebrow: '2013 · 3ª edizione · Iemme Edizioni',
    title: "L'OPERA CELESTE — Terza Edizione (Iemme Edizioni)",
    description:
      "Terza edizione del Romanzo Alchemico Filosofico L'Opera Celeste, Iemme Edizioni (2013), collana rebis — ISBN cartaceo 978-88-97776-08-6 · ISBN eBook 978-88-97776-36-9.",
    imageUrl: '/assets/aistudio/9788897776369_0_0_200_0_0_59f7053f.jpg',
    alt: "L'OPERA CELESTE — Terza Edizione (Iemme Edizioni, lampada e mani) — archivio fotografico di Luca Falace",
  },
  {
    id: 'g-33',
    category: 'copertine-libri',
    eyebrow: '2013',
    title: 'SINCRONISMO CREATIVO — Catalogo Opere 2013',
    description: 'Catalogo delle opere, anno in copertina.',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_61aNFvtmA5L._UF1000_1000_QL80_FMwebp__471edaa0.webp',
    alt: 'SINCRONISMO CREATIVO — Catalogo Opere 2013 — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-34',
    category: 'copertine-libri',
    eyebrow: '2017',
    title: 'GENIUSOM ZERO WASTE — Global Business',
    description: 'Il compattatore GeniusOm, brevetto NA2013A000029.',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_81F0xHG8FzL._UF1000_1000_QL80_FMwebp__30d9cbb8.webp',
    alt: 'GENIUSOM ZERO WASTE — Global Business — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-35',
    category: 'copertine-libri',
    eyebrow: '2024 · 4ª edizione · 488 pagine',
    title: 'SINCRONISMO CREATIVO IL METODO AIC (copertina blu scuro)',
    description: 'Quarta edizione 2024 — Teoria del Campo Unificato AIC-EC-HZ, S = φ(f).',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_o_1jrjtqf8l1j1ualbbsd93cr4e1a_3505f001.jpg',
    alt: 'SINCRONISMO CREATIVO IL METODO AIC — 4ª edizione 2024 — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-36',
    category: 'copertine-libri',
    eyebrow: '2024 · Volume I blu',
    title: 'ARCHETIPI SIMBOLI SINCRONICITÀ — Volume I',
    description: '© 2005–2024 in copertina.',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_o_1hs34fk6nkfa1icn1b2i1ds5121j10_ce39e93e.png',
    alt: 'ARCHETIPI SIMBOLI SINCRONICITÀ — Volume I — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-37',
    category: 'copertine-libri',
    eyebrow: '2024 · Volume II verde',
    title: 'ARCHETIPI SIMBOLI SINCRONICITÀ — Volume II',
    description: '© 2005–2024 in copertina.',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_o_1i3fjcebh4ordou18rc1g081dg7t_f66b096d.jpg',
    alt: 'ARCHETIPI SIMBOLI SINCRONICITÀ — Volume II — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-38',
    category: 'copertine-libri',
    eyebrow: '2024 · Volume III rosso',
    title: 'ARCHETIPI SIMBOLI SINCRONICITÀ — Lapis Philosophorum, Volume III',
    description: '© 2005–2024 in copertina.',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_o_1ic0uqttb6t71gff12t41j8kkklr_8c5b1640.jpg',
    alt: 'ARCHETIPI SIMBOLI SINCRONICITÀ — Lapis Philosophorum, Volume III — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-42',
    category: 'copertine-libri',
    eyebrow: '2024',
    title: "FREQUENZE HERTZIANE — Il linguaggio segreto dell'universo",
    description: 'Con Il Metodo, 2024.',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_o_1jkrflfq9ga9iuv62a1vba14915_6ae3d409.jpg',
    alt: "FREQUENZE HERTZIANE — Il linguaggio segreto dell'universo — archivio fotografico di Luca Falace",
  },
  {
    id: 'g-39',
    category: 'copertine-libri',
    eyebrow: '2025 · Volume Primo',
    title:
      'TEORIA GENERALE DEL SINCRONISMO CREATIVO — TEORIA DEL CAMPO UNIFICATO AIC',
    description: '© 2005–2025 in copertina.',
    imageUrl: '/assets/aistudio/20261116_Copertine_libri_21_3ef0e009.jpeg',
    alt: 'TEORIA GENERALE DEL SINCRONISMO CREATIVO — TEORIA DEL CAMPO UNIFICATO AIC — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-40',
    category: 'copertine-libri',
    eyebrow: '2025 · Volume Secondo',
    title: 'TEORIA DEL CAMPO UNIFICATO, VOLUME SECONDO',
    description: 'Secondo i Fondamenti della Fisica Classica e Contemporanea.',
    imageUrl: '/assets/aistudio/20261116_Copertine_libri_28_cba13d01.jpeg',
    alt: 'TEORIA DEL CAMPO UNIFICATO, VOLUME SECONDO — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-35c',
    category: 'copertine-libri',
    eyebrow: '2025–2026 · Ultima ristampa aggiornata',
    title: 'SINCRONISMO CREATIVO — IL METODO AIC · TEORIA DEL CAMPO UNIFICATO AIC-EC-HZ',
    description:
      'Dal Sincronismo Creativo alla Teoria del Campo Unificato — S = φ(f) · Zenodo-CERN (2026) · MiC-MiBAC, UIBM, CERN-Zenodo, OPAC-SBN, DDS, MAXXI, SIAE-OLAF.',
    imageUrl: '/assets/aistudio/20261116_Copertine_libri_12_3505f001.jpg',
    alt: 'SINCRONISMO CREATIVO — IL METODO AIC · TEORIA DEL CAMPO UNIFICATO AIC-EC-HZ (ultima ristampa aggiornata 2025–2026)',
  },
  {
    id: 'g-35b',
    category: 'copertine-libri',
    eyebrow: '2026–2027 · Edizione aggiornata',
    title: 'SINCRONISMO CREATIVO IL METODO AIC & IL CAMPO UNIFICATO HERTZIANO AIC-EC-HZ',
    description:
      'S = φ(f), La Legge della Sincronicità — Conoscenza Infinita.',
    imageUrl:
      '/assets/aistudio/Copertina_nuovo_libro_2027_originale_48f9d43c_48f9d43c.webp',
    alt: 'SINCRONISMO CREATIVO IL METODO AIC & IL CAMPO UNIFICATO HERTZIANO AIC-EC-HZ — archivio fotografico di Luca Falace',
  },
  {
    id: 'g-41',
    category: 'copertine-libri',
    eyebrow: '2026 · Volume Terzo, 730 pagine',
    title: 'TEORIA DEL CAMPO UNIFICATO AIC-EC-HZ — VOLUME TERZO',
    description: 'Il volume scientifico conclusivo della trilogia.',
    imageUrl:
      '/assets/aistudio/Copertine_libri_Luca_Falace_o_1k4bbcm3aopnp4h1ump1qsjqpg15_00259c2a.jpg',
    alt: 'TEORIA DEL CAMPO UNIFICATO AIC-EC-HZ — VOLUME TERZO — archivio fotografico di Luca Falace',
  },
];

const PORTAL2_URL = 'https://fondazione-falace-1090621905770.europe-west2.run.app/';

export const GALLERIA_ALBUMS: GalleriaAlbumItem[] = [
  {
    num: 1,
    title: 'CERTIFICAZIONI PREMI — oltre 30 documenti importanti',
    description:
      '34 documenti importanti di certificazioni e premi · Premio Ecomondo 2014 primo, MiC/MiBAC, UIBM, OPAC SBN, CERN Zenodo, Discoteca di Stato, MAXXI',
    linkLabel: 'CERTIFICAZIONI PREMI — oltre 30 documenti importanti',
    href: 'https://photos.app.goo.gl/FioFV46JyXs2weyr8',
  },
  {
    num: 2,
    title: 'Luca Falace | GeniusOm | Premio Presidente della Repubblica Italiana | Ecomondo | 2014',
    description:
      'Foto del premio · Premio Sviluppo Sostenibile Ecomondo 2014, adesione del Presidente della Repubblica Italiana · Rimini, 5–8 novembre 2014',
    linkLabel: 'Foto del premio — Ecomondo 2014',
    href: 'https://photos.app.goo.gl/LxV1wkhKHcQp2qCU9',
  },
  {
    num: 3,
    title: 'Foto principali di premi e media nazionali',
    description: 'Premio Ecomondo 2014, Mediaset Italia 1, RAI 2',
    linkLabel: 'Foto principali di premi e media nazionali',
    href: 'https://photos.app.goo.gl/LxV1wkhKHcQp2qCU9',
  },
  {
    num: 4,
    title: 'Invenzione e brevetto GeniusOm — stampa e quotidiani',
    description: 'Premio Sviluppo Sostenibile Ecomondo 2014',
    linkLabel: 'Invenzione e brevetto GeniusOm — stampa e quotidiani',
    href: 'https://photos.app.goo.gl/vSAZhV2zQCw5C5Hx6',
  },
  {
    num: 5,
    title: 'Intervista TV dopo la premiazione Ecomondo 2014',
    description: 'Ecomondo 2014',
    linkLabel: 'Intervista TV dopo la premiazione Ecomondo 2014',
    href: 'https://youtu.be/852zPCe80lA',
  },
  {
    num: 6,
    title: 'Galleria fotografica trasmissione Shark Tank 250K',
    description: 'Luca Falace vincitore prima serata Italia 1 Mediaset, 4 giugno 2015',
    linkLabel: 'Galleria fotografica trasmissione Shark Tank 250K',
    href: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
  },
  {
    num: 7,
    title: 'Galleria fotografica foto di scena trasmissione Shark Tank',
    description: 'Shark Tank Italia 1 Mediaset',
    linkLabel: 'Galleria fotografica foto di scena trasmissione Shark Tank',
    href: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948800851844172/?type=3',
  },
  {
    num: 8,
    title: 'Foto di scena Shark Tank Mediaset',
    description: 'Shark Tank Mediaset',
    linkLabel: 'Foto di scena Shark Tank Mediaset',
    href: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948806345176956/?type=3',
  },
  {
    num: 9,
    title: 'Galleria dettagliata Shark Tank — Mediaset Italia 1, prima serata, vincitore 250K, 2015',
    description: 'Shark Tank Mediaset Italia 1 · prima serata · vincitore 250K · 2015',
    linkLabel: 'Galleria dettagliata Shark Tank — Mediaset Italia 1, prima serata, vincitore 250K, 2015',
    href: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
  },
  {
    num: 10,
    title: 'Foto di scena Shark Tank',
    description: 'Shark Tank Italia 1',
    linkLabel: 'Foto di scena Shark Tank',
    href: 'https://photos.app.goo.gl/sqYuAuEjVBasPG436',
  },
  {
    num: 11,
    title: 'Luca Falace | GeniusOm | Mediaset Italia 1 | Shark Tank | 2015',
    description: 'Mediaset Italia 1, Shark Tank · 2015 · prima serata, vincitore 250K',
    linkLabel: 'Foto — Mediaset Italia 1 Shark Tank 2015',
    href: 'https://photos.app.goo.gl/PzwsL1352Go6PJeG3',
  },
  {
    num: 12,
    title: 'Foto di scena RAI 2',
    description: 'I Fatti Vostri, RAI 2, 11 aprile 2017, con Giancarlo Magalli',
    linkLabel: 'Foto di scena RAI 2',
    href: 'https://photos.app.goo.gl/TG2F9VzxKwyU9ZMk9',
  },
  {
    num: 13,
    title: 'Luca Falace RAI 2 GeniusOm — foto in studio',
    description:
      "Foto in studio RAI 2 · I Fatti Vostri con Giancarlo Magalli · 11 aprile 2017 · presentazione del funzionamento interno dell'invenzione GeniusOm",
    linkLabel: 'Foto in studio RAI 2 GeniusOm',
    href: 'https://photos.app.goo.gl/JAV7cfGYw83RpvGG8',
  },
  {
    num: 14,
    title: 'RAI 2 — Luca Falace, GeniusOm, I Fatti Vostri, 11 aprile 2017',
    description:
      'Foto trasmissione RAI 2 · 11 aprile 2017 · video: youtu.be/5I6XjX6t96g · Global Solution to the origin of the urban waste problem.',
    linkLabel: 'Foto trasmissione RAI 2 — 11 aprile 2017',
    href: 'https://photos.app.goo.gl/26fEASFjDBBtGLJx5',
  },
  {
    num: 15,
    title:
      '1997 — Prima intervista sul Sincronismo Creativo e la Pareidolia su rete nazionale in diretta televisiva RAI 2, Uno Mattina',
    description:
      'RAI 2 Uno mattina 1997 · prima apparizione pubblica del concetto AIC, ricerca dal 1997 ad oggi',
    linkLabel: 'Foto — 1997 RAI 2 Uno Mattina, prima intervista Sincronismo Creativo e Pareidolia',
    href: 'https://photos.app.goo.gl/gRRqkyarr2oSniN56',
  },
  {
    num: 16,
    title: 'Intervista radiofonica Radio CRC Targato Italia, 2013',
    description: "Luca Falace spiega l'invenzione GeniusOm",
    linkLabel: 'Intervista radiofonica Radio CRC Targato Italia, 2013',
    href: 'https://youtu.be/bynsDcKX67w',
  },
  {
    num: 17,
    title: 'Luca Falace | GeniusOm | Premio Confindustria | 2014',
    description:
      'Premio Confindustria 2014 per GeniusOm · Ottavo Premio Best Practices, Salerno · 12–13 giugno 2014',
    linkLabel: 'Foto — Premio Confindustria 2014',
    href: 'https://youtu.be/2UI1tqpVlb0',
  },
  {
    num: 18,
    title: 'Luca Falace | GeniusOm | Unione Industriali | 2014',
    description:
      'Unione Industriali · 2014 · presentazione GeniusOm documentata a Capri per Napoli, 18 ottobre 2013',
    linkLabel: 'Foto — Unione Industriali 2014',
    href: 'https://photos.app.goo.gl/Vt5mJctaZbYGTQaYA',
  },
  {
    num: 19,
    title: 'Luca Falace | GeniusOm Prototipo Simulativo | Dettagli del Funzionamento',
    description:
      'Album fotografico — Prototipo simulativo GeniusOm, dettagli del funzionamento · brevetto NA2013A000029 (video in Filmografia)',
    linkLabel: 'Foto — Prototipo Simulativo, dettagli del funzionamento',
    href: 'https://goo.gl/photos/MGLJi1nzXXQ5RSSv9',
  },
  {
    num: 20,
    title: 'SINCRONISMO CREATIVO PERFORMANCE',
    description: 'Album fotografico SINCRONISMO PERFORMANCE · 25–29 settembre 2012 · 30 fotografie',
    linkLabel: 'SINCRONISMO CREATIVO PERFORMANCE',
    href: 'https://photos.app.goo.gl/67QE5qQ9r6TNPh458',
  },
  {
    num: 21,
    title: 'SINCRONISMO CREATIVO — MUSEO DI CAPODIMONTE, PERFORMANCE ED ESPERIMENTO',
    description:
      '2012 · Museo di Capodimonte, 28 settembre 2012 · performance ed esperimento di scrittura e pittura automatica, arte sincronica',
    linkLabel: 'Foto — Capodimonte, performance ed esperimento 2012',
    href: 'https://photos.app.goo.gl/uN9UEE1FsrqrPQgdA',
  },
  {
    num: 22,
    title: 'INVENZIONE LUCA FALACE SUL SINCRONISMO CREATIVO — ESPERIMENTO Caschetti EEG',
    description: 'Esperimento sul Sincronismo Creativo di coppia con caschetti EEG · 14 febbraio 2014',
    linkLabel: 'INVENZIONE LUCA FALACE SUL SINCRONISMO CREATIVO — ESPERIMENTO Caschetti EEG',
    href: 'https://photos.app.goo.gl/1a337o2F3HvyPHdk6',
  },
  {
    num: 23,
    title: 'ESPERIMENTO SINCRONISMO CREATIVO',
    description: 'Esperimento Sincronismo Creativo · 17 febbraio 2014 · accanto agli esperimenti EEG e Città della Scienza',
    linkLabel: 'Foto — Esperimento Sincronismo Creativo',
    href: 'https://photos.app.goo.gl/1a337o2F3HvyPHdk6',
  },
  {
    num: 24,
    title: 'Mostra sul Sincronismo Creativo interattiva — 4 maggio 2014',
    description: 'Arte, scienza e sincronicità',
    linkLabel: 'Mostra sul Sincronismo Creativo interattiva — 4 maggio 2014',
    href: 'https://photos.app.goo.gl/1a337o2F3HvyPHdk6',
  },
  {
    num: 25,
    title: 'Luca Falace | Creazione Museo Internazionale | 2013',
    description: 'Creazione del Museo Internazionale della Pizza, Napoli · settembre 2013 · 22 gigantografie espositive',
    linkLabel: 'Foto — Creazione Museo Internazionale 2013',
    href: FLICKR_PROFILE_URL,
  },
  {
    num: 26,
    title: 'MUSEO DELLE TRADIZIONI POPOLARI — STORIOGRAFIA DOTT. LUCA FALACE',
    description:
      'Museo delle Tradizioni Popolari · storiografia del Dott. Luca Falace · 2–4 settembre 2013 · tesi in Antropologia Culturale, divinazione e tradizioni popolari',
    linkLabel: 'Foto — Museo delle Tradizioni Popolari',
    href: 'https://photos.app.goo.gl/NUAxC45HUXk31Q2W8',
  },
  {
    num: 27,
    title: 'Mostra personale sul Sincronismo Creativo',
    description: 'Mostra personale sul Sincronismo Creativo · arte, scienza e sincronicità',
    linkLabel: 'Foto — Mostra personale sul Sincronismo Creativo',
    href: 'https://photos.app.goo.gl/6g5imkSWHcBqQGtr9',
  },
  {
    num: 28,
    title: 'FONDAZIONE AIC INAUGURAZIONE 2024',
    description:
      "Inaugurazione Fondazione AIC · secondo album fotografico · 24 ottobre 2024 · Villa Scipione, Napoli · costituzione 20 settembre 2024 · Dott. Luca Falace, Presidente Onorario, ideatore e proprietario dei diritti d'autore",
    linkLabel: 'Foto — Fondazione AIC Inaugurazione 2024',
    href: 'https://photos.app.goo.gl/v2pYA5TsS2DGCUU9A',
  },
  {
    num: 29,
    title: "FONDAZIONE AIC INAUGURAZIONE 2024 — LUCA FALACE, PROPRIETÀ E DIRITTO D'AUTORE",
    description:
      "Proprietà intellettuale di Luca Falace su atto, statuto, acronimo AIC, significato, logo e metodo del Sincronismo Creativo · inaugurazione 24 ottobre 2024, Villa Scipione, Napoli",
    linkLabel: "Foto — Fondazione AIC Inaugurazione 2024, proprietà e diritto d'autore di Luca Falace",
    href: 'https://photos.app.goo.gl/CDWNU3P6gfXD4F7g7',
  },
  {
    num: 30,
    title: 'Stampa, radio e quotidiani',
    description: 'Stampa, radio, articoli e quotidiani 2014 · rassegna GeniusOm e Premio Ecomondo 2014',
    linkLabel: 'Stampa, radio e quotidiani',
    href: 'https://photos.app.goo.gl/jEp2v6n4B3HuGgh18',
  },
  {
    num: 31,
    title: 'Confindustria Conferenze Luca Falace',
    description: 'Album fotografico — Conferenze Confindustria · presentazione GeniusOm',
    linkLabel: 'Confindustria Conferenze Luca Falace',
    href: 'https://goo.gl/photos/cZFBLfec16F8Lyjp9',
  },
  {
    num: 32,
    title: 'Unione Industriali Napoli — GeniusOM Italian Scouts in the Silicon Valley',
    description:
      'Unione Industriali Napoli, 24 giugno 2014 · presentazione GeniusOM Italian Scouts in the Silicon Valley del Dott. Luca Falace',
    linkLabel: 'Unione Industriali Napoli — GeniusOM Italian Scouts in the Silicon Valley',
    href: 'https://photos.app.goo.gl/Vt5mJctaZbYGTQaYA',
  },
  {
    num: 33,
    title: 'Luca Falace | GeniusOm | Premi | Eventi | Interviste | Conferenze | Stampa',
    description:
      'Conferenze stampa, TV, premi, certificazioni, eventi e interviste · rassegna 2013–2016',
    linkLabel: 'Luca Falace | GeniusOm | Premi | Eventi | Interviste | Conferenze | Stampa',
    href: 'https://goo.gl/photos/15suYVaQSC7oriEE6',
  },
  {
    num: 34,
    title: 'Allestimento mostra personale',
    description:
      'Allestimento della Mostra Personale Diacronia Figurativa e Sincronismo Creativo · San Severo al Pendino, Napoli, 17–30 aprile 2013',
    linkLabel: 'Allestimento mostra personale',
    href: 'https://photos.app.goo.gl/eXFc195fezg8NN85A',
  },
  {
    num: 35,
    title: 'Mostra sul Sincronismo Creativo — Città della Scienza, 4 marzo 2014',
    description:
      'Presentazione e dimostrazione scientifica pubblica del Sincronismo Creativo a Città della Scienza · 4 marzo 2014',
    linkLabel: 'Mostra sul Sincronismo Creativo — Città della Scienza, 4 marzo 2014',
    href: 'https://photos.app.goo.gl/1a337o2F3HvyPHdk6',
  },
  {
    num: 36,
    title: 'Esperimento su oltre 200 persone — Caschi EEG Sincronismo Creativo',
    description:
      "Invenzione e verifica con caschetti EEG su oltre 200 persone · esperimento sul Sincronismo Creativo · 14 febbraio 2014",
    linkLabel: 'Esperimento su oltre 200 persone — Caschi EEG Sincronismo Creativo',
    href: 'https://photos.app.goo.gl/tuAQHAEwMwxheVYQA',
  },
  {
    num: 37,
    title:
      'Luca Falace CITTÀ DELLA SCIENZA — Esperimento Connessione Cerebrale & Teoria Sincronismo Creativo',
    description:
      'Città della Scienza, 4 marzo 2014 · esperimento di connessione cerebrale e Teoria del Sincronismo Creativo',
    linkLabel:
      'Luca Falace CITTÀ DELLA SCIENZA — Esperimento Connessione Cerebrale & Teoria Sincronismo Creativo',
    href: 'https://photos.app.goo.gl/1a337o2F3HvyPHdk6',
  },
  {
    num: 38,
    title: 'ESPERIMENTO SINCRONISMO CREATIVO — altre foto',
    description:
      "Continuazione dell'Esperimento sul Sincronismo Creativo con caschetti EEG, Esperimento Connection · 14 febbraio 2014",
    linkLabel: 'ESPERIMENTO SINCRONISMO CREATIVO — altre foto',
    href: 'https://photos.app.goo.gl/miYDKG3p32Ri2LRa7',
  },
  {
    num: 39,
    title: 'MUSEO DELLE TRADIZIONI POPOLARI — altre foto',
    description: 'Altre foto del Museo delle Tradizioni Popolari · 2 settembre–8 ottobre 2013',
    linkLabel: 'MUSEO DELLE TRADIZIONI POPOLARI — altre foto',
    href: 'https://photos.app.goo.gl/1S8yraaMHWD3CPFG7',
  },
  {
    num: 40,
    title: 'MUSEO DELLE TRADIZIONI POPOLARI — altre foto, 3 settembre 2013',
    description:
      'Altre foto del Museo delle Tradizioni Popolari, Museo delle Tradizioni Culturali Dott. Luca Falace · 3 settembre 2013',
    linkLabel: 'MUSEO DELLE TRADIZIONI POPOLARI — altre foto, 3 settembre 2013',
    href: 'https://photos.app.goo.gl/nUcWqZN6FJFvytpV6',
  },
  {
    num: 41,
    title: 'Mostra personale sul Sincronismo Creativo e la scrittura automatica simbolica',
    description:
      'Altra mostra personale sul Sincronismo Creativo e la scrittura automatica simbolica del Dott. Luca Falace',
    linkLabel: 'Mostra personale sul Sincronismo Creativo e la scrittura automatica simbolica',
    href: 'https://photos.app.goo.gl/ePNW3gMtFdXqZ2bNA',
  },
  {
    num: 42,
    title: 'Il libro 3ª edizione e gli esperimenti artistici di Sincronismo',
    description:
      'Continuazione della Mostra personale sul Sincronismo Creativo · il libro in 3ª edizione e gli esperimenti artistici',
    linkLabel: 'Il libro 3ª edizione e gli esperimenti artistici di Sincronismo',
    href: 'https://photos.app.goo.gl/HVbeF4TxViCpczV77',
  },
  {
    num: 43,
    title: 'MOSTRA PERSONALE 2013 Sul Sincronismo Creativo',
    description:
      'Mostra personale 2013 sul Sincronismo Creativo · 838 fotografie, opere, libri pubblicati e manoscritti',
    linkLabel: 'MOSTRA PERSONALE 2013 Sul Sincronismo Creativo',
    href: 'https://photos.app.goo.gl/6g5imkSWHcBqQGtr9',
  },
  {
    num: 44,
    title: 'SINCRONISMO CREATIVO — MOSTRA PERSONALE ARTE SCIENZA SINCRONICITÀ',
    description:
      'Continuazione — Mostra personale Arte Scienza Sincronicità del Dott. Luca Falace',
    linkLabel: 'SINCRONISMO CREATIVO — MOSTRA PERSONALE ARTE SCIENZA SINCRONICITÀ',
    href: 'https://photos.app.goo.gl/PDD7AERXQfHVwzkZ6',
  },
  {
    num: 45,
    title: 'MOSTRA PERSONALE SUL SINCRONISMO CREATIVO: ARTE SCIENZA SINCRONICITÀ',
    description:
      'Album principale — Mostra personale sul Sincronismo Creativo, Arte Scienza Sincronicità',
    linkLabel: 'MOSTRA PERSONALE SUL SINCRONISMO CREATIVO: ARTE SCIENZA SINCRONICITÀ',
    href: 'https://photos.app.goo.gl/HVbeF4TxViCpczV77',
  },
  {
    num: 46,
    title: 'MOSTRA PERSONALE SUL SINCRONISMO CREATIVO: ARTE SCIENZA SINCRONICITÀ — altre foto',
    description: 'Altre foto della Mostra personale sul Sincronismo Creativo, Arte Scienza Sincronicità',
    linkLabel: 'MOSTRA PERSONALE SUL SINCRONISMO CREATIVO: ARTE SCIENZA SINCRONICITÀ — altre foto',
    href: 'https://photos.app.goo.gl/gLDpAhDg3EvvfFjy9',
  },
  {
    num: 47,
    title: 'Insegnamento',
    description: "Insegnamento di Disegno e Storia dell'Arte al Liceo Classico e Scientifico · 2005–2016",
    linkLabel: 'Insegnamento',
    href: 'https://photos.app.goo.gl/gLDpAhDg3EvvfFjy9',
  },
  {
    num: 48,
    title: 'Copertine album per genere — 40 composizioni musicali',
    description: 'Editori USA americani',
    linkLabel: 'Copertine album per genere — 40 composizioni musicali',
    href: PORTAL2_URL,
  },
  {
    num: 49,
    title: 'MUSEO DELLE TRADIZIONI POPOLARI — Album 4',
    description:
      'Quarto album della documentazione fotografica del Museo delle Tradizioni Popolari · 2013',
    linkLabel: 'MUSEO DELLE TRADIZIONI POPOLARI — Album 4',
    href: 'https://goo.gl/photos/PQtrCitZ1B7Q5GQK6',
  },
  {
    num: 50,
    title: 'Personale Arte e Letteratura — teoria e automatismi sul Sincronismo Creativo (Album principale)',
    description:
      'Album principale della mostra personale Arte e Letteratura: teoria, automatismi e scrittura automatica simbolica sul Sincronismo Creativo (collegato alla voce n. 41)',
    linkLabel: 'Personale Arte e Letteratura — Album principale',
    href: 'https://photos.app.goo.gl/kqmyQCgLGfy9JjPP8',
  },
  {
    num: 51,
    title: 'Esperimento caschetti EEG Sincronismo Creativo — Album 3',
    description:
      "Terzo album dell'esperimento sul Sincronismo Creativo con caschetti EEG (in seguito alle voci n. 36 e n. 38) · 2014",
    linkLabel: 'Esperimento caschetti EEG Sincronismo Creativo — Album 3',
    href: 'https://photos.app.goo.gl/SHG2SijT333UTXnU7',
  },
  {
    num: 52,
    title: 'Invenzione di Luca Falace — Esperimento caschetti EEG Sincronismo Creativo (Album 4)',
    description:
      "Continuazione della documentazione sull'invenzione e sull'esperimento con caschetti EEG (in seguito alle voci n. 36, n. 38 e n. 51) · 2014",
    linkLabel: 'Invenzione di Luca Falace — Album 4',
    href: 'https://photos.app.goo.gl/Q8wztgcwdDTBVTEL9',
  },
  {
    num: 53,
    title: 'Certificazioni — Documentazione ufficiale',
    description:
      'Album dedicato alle certificazioni ufficiali del Dott. Luca Falace (in abbinamento alla voce n. 1)',
    linkLabel: 'Certificazioni — Documentazione ufficiale',
    href: 'https://photos.app.goo.gl/d5TzFn2dUKan2Fyq8',
  },
  {
    num: 54,
    title: 'Mediaset Italia 1 · GeniusOm — Altra documentazione fotografica',
    description:
      'Ulteriore album fotografico Mediaset / Shark Tank dedicato a GeniusOm (in abbinamento alle voci n. 6, n. 9, n. 10 e n. 11) · 2015',
    linkLabel: 'Mediaset · GeniusOm — Album fotografico',
    href: 'https://goo.gl/photos/FqQRHBfCk4UNENFX6',
  },
  {
    num: 55,
    title: 'Premiazione Ecomondo 2014 — Adesione del Presidente della Repubblica · Luca Falace GeniusOm',
    description:
      'Ulteriore album fotografico della premiazione Ecomondo 2014 con adesione del Presidente della Repubblica Italiana per GeniusOm (in abbinamento alle voci n. 2 e n. 3) · Rimini, 5–8 novembre 2014',
    linkLabel: 'Premiazione Ecomondo 2014 — Luca Falace GeniusOm',
    href: 'https://goo.gl/photos/RpfzwhdW9KHoaLrq8',
  },
  {
    num: 56,
    title: 'Unione Industriali — Ulteriore documentazione fotografica',
    description:
      'Ulteriore album fotografico dedicato agli incontri presso Unione Industriali (in abbinamento alle voci n. 18 e n. 32)',
    linkLabel: 'Unione Industriali — Album fotografico',
    href: 'https://goo.gl/photos/DLg1EvwDFSZyKvMf9',
  },
  {
    num: 57,
    title: 'Unione Industriali — Ulteriore documentazione fotografica (Album 3)',
    description:
      'Terzo album fotografico dedicato agli incontri presso Unione Industriali (in abbinamento alle voci n. 18, n. 32 e n. 56)',
    linkLabel: 'Unione Industriali — Album fotografico 3',
    href: 'https://photos.app.goo.gl/sC7VYayQE18mCpGp8',
  },
  {
    num: 58,
    title: 'FONDAZIONE AIC INAUGURAZIONE 2024 — Altre foto (Album 3)',
    description:
      "Terzo album fotografico dell'inaugurazione Fondazione AIC · 24 ottobre 2024 · Villa Scipione, Napoli (in abbinamento alle voci n. 28 e n. 29)",
    linkLabel: 'Fondazione AIC Inaugurazione 2024 — Album 3',
    href: 'https://photos.app.goo.gl/6dBiRnpG6JNUCqv58',
  },
  {
    num: 59,
    title: 'Copertine eventi GeniusOm',
    description:
      'Album dedicato alle copertine degli eventi e delle presentazioni GeniusOm del Dott. Luca Falace',
    linkLabel: 'Copertine eventi GeniusOm',
    href: 'https://photos.app.goo.gl/KpwLXLWLBcTSKVEG3',
  },
  {
    num: 60,
    title: 'Copertine dei libri — Album 1',
    description:
      'Raccolta fotografica delle copertine di alcuni volumi pubblicati dal Dott. Luca Falace (primo album in attesa delle singole immagini per ciascun volume)',
    linkLabel: 'Copertine dei libri — Album 1',
    href: 'https://photos.app.goo.gl/8HtJPprBbRsEu9YR9',
  },
  {
    num: 61,
    title: 'RAI 2 — Presentazione invenzione e brevetto GeniusOm (Altre foto)',
    description:
      'Ulteriori fotografie della presentazione su RAI 2 (I Fatti Vostri, 11 aprile 2017) dell’invenzione e brevetto GeniusOm (in abbinamento alle voci n. 12, n. 13 e n. 14)',
    linkLabel: 'RAI 2 — GeniusOm (Altre foto)',
    href: 'https://photos.app.goo.gl/3erCLBG6xTKX5y6t9',
  },
  {
    num: 62,
    title: 'Copertine libri pubblicati — Album 2',
    description:
      'Ulteriore raccolta fotografica delle copertine dei libri pubblicati dal Dott. Luca Falace (in abbinamento alla voce n. 60)',
    linkLabel: 'Copertine libri pubblicati — Album 2',
    href: 'https://photos.app.goo.gl/FQqKiMVqoAJPA4Kt7',
  },
  {
    num: 63,
    title: 'Sintesi e Mosaici Fotografici (45 foto)',
    description:
      'Composizioni grafiche multi-immagine tra dettagli delle opere e sequenze delle mostre (estratto dal Portale di Rappresentanza)',
    linkLabel: 'Sintesi e Mosaici Fotografici — Album 6',
    href: 'https://goo.gl/photos/qDzS8gEfQa6YGPzJ7',
  },
  {
    num: 64,
    title: 'Album fotografico lezioni e formazione',
    description:
      'Raccolta fotografica delle lezioni e dell’attività didattica (estratto dal Portale di Rappresentanza)',
    linkLabel: 'Lezioni e formazione — Album fotografico',
    href: 'https://photos.app.goo.gl/9jbzzVrCdzCbgcBx7',
  },
  {
    num: 65,
    title: 'Album fotografico presentazioni dei libri',
    description:
      'Raccolta fotografica delle presentazioni dei volumi pubblicati (estratto dal Portale di Rappresentanza)',
    linkLabel: 'Presentazioni dei libri — Album fotografico',
    href: 'https://photos.app.goo.gl/9mTzCeznEAmuFEGs6',
  },
];
