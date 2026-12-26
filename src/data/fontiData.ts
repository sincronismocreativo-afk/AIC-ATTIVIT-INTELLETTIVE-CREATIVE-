export interface OfficialSourceLink {
  title: string;
  description?: string;
  url: string;
  group: 'key' | 'tv_premi_brevetti' | 'cataloghi_librerie' | 'siti_archivi' | 'social';
}

export interface ChronologicalPublication {
  year: string;
  era: 'pre_ai' | 'recent';
  dateLabel: string;
  title: string;
  isbn?: string;
  sbn?: string;
  note?: string;
}

export interface AmazonKdpEntry {
  title: string;
  format: string;
  asin: string;
  submittedDate: string;
}

export interface InstitutionalSourceItem {
  id: string;
  title: string;
  description: string;
}

export interface PatentCodeItem {
  title: string;
  code: string;
  details: string;
  url?: string;
}

export interface DocumentedFact {
  topic: string;
  detail: string;
  url?: string;
  urlLabel?: string;
}

export interface DocEpisodeSummary {
  num: number;
  title: string;
  subtitle: string;
}

export interface MathStation {
  num: number;
  title: string;
  formula: string;
  explanation: string;
}

export interface VerificationLevel {
  code: 'A' | 'B' | 'C';
  description: string;
}

export const FONTI_HUB_URLS = {
  hubBase44: 'https://fondazione-falace.base44.app/',
  altervistaHub:
    'https://lucafalace.altervista.org/home-2-2/https-lucafalace-altervista-org/',
  altervistaHome: 'https://lucafalace.altervista.org/',
  portal1:
    'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/',
  portal2: 'https://fondazione-falace-1090621905770.europe-west2.run.app/',
  enciclopedia: 'https://enciclopedia-fondazione-falace.vercel.app/',
  humanaHub: 'https://progetto-portale-fondazione-falace.vercel.app/',
  flussoContinuo: 'https://archivio-fondazione-falace.vercel.app/',
  fascicolo: 'https://fascicolo-progetto-fondazione-falace.netlify.app/',
  opacSearch:
    'https://opac.sbn.it/opacsbn/opaclib?db=solr_iccu&select_db=solr_iccu&nentries=10&from=1&searchForm=opac/iccu/error.jsp&resultForward=opac/iccu/full.jsp&do_cmd=search_show_cmd&rpnlabel=+Tutti+i+campi+=+FALACE+LUCA+(parole+in+AND)+&rpnquery=@attrset+bib-1++@attr+1=1016+@attr+4=6+%22FALACE+LUCA%22&totalResult=7&brief=brief&fname=none',
  flickr: 'https://www.flickr.com/photos/129565090@N05/',
  unoMattina1997: 'https://photos.app.goo.gl/gRRqkyarr2oSniN56',
  reelFamiglia: 'https://www.instagram.com/reel/DJPOHsqMJr8/',
};

export interface PortalPdfDossier {
  title: string;
  description: string;
  url: string;
}

export const PORTAL_PDF_DOSSIERS: PortalPdfDossier[] = [
  {
    title: 'Origini e Famiglia — Dinastia Falace (PDF)',
    description: 'Documentazione verbatime estratta dal Portale di Rappresentanza della nuova Fondazione Falace.',
    url: 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/PDF1_Origini_e_Famiglia_Dinastia_Falace_Verbatim.pdf',
  },
  {
    title: 'Patrimonio Brevettuale Falace (PDF)',
    description: 'Elenco e scheda documentale dei brevetti di famiglia dal Portale di Rappresentanza.',
    url: 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/PDF2_Patrimonio_Brevettuale_Falace_Verbatim.pdf',
  },
  {
    title: 'Scheda Invenzione — Aeromassaggiatore Prokaire (PDF)',
    description: 'Scheda tecnica e storica dell’invenzione Aeromassaggiatore.',
    url: 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/PDF3_Scheda_Invenzione_Aeromassaggiatore_Verbatim.pdf',
  },
  {
    title: 'Paolo Falace — Biografia Certificata (PDF)',
    description: 'Dossier biografico certificato di Paolo Falace (filmografia e opere).',
    url: 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/PDF_Paolo_Falace_Biografia_Certificata.pdf',
  },
  {
    title: 'Dossier Luca Falace 2005–2025 (PDF)',
    description: 'Dossier riepilogativo ventennale dal Portale di Rappresentanza della nuova Fondazione Falace.',
    url: 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/PDF_Dossier_Luca_Falace_2005_2025.pdf',
  },
];

export const ARCHIVE_PDF_DOCUMENTS: PortalPdfDossier[] = [
  {
    title: 'Archivio Integrale dei Portali 1, 2 e 4 — Volume 1 di 6 (PDF locale, 83 pp.)',
    description: 'Sezioni 1–14 del Portale 1 (edizione anonimizzata): identità, biografia, teoria Zenodo-CERN, 83 invarianti, 41 invenzioni FDL e impresa.',
    url: '/assets/aistudio/Archivio_Integrale_Volume_1_Anonimizzato_d27a8ac4.pdf',
  },
  {
    title: 'PDF Sezione AIC (PDF locale, 12 pp., ed. anonimizzata)',
    description: 'Sezione AIC completa in formato PDF locale: le due Fondazioni, 6 enti di tutela, fasi della ricerca, glossario, Registro Integrato Garanzie e indice cronologico.',
    url: '/assets/aistudio/PDF_Sezione_AIC_Anonimizzato_814cfdab.pdf',
  },
  {
    title: 'PDF Inizio e Presentazione (PDF locale, 204 pp., ed. anonimizzata)',
    description: 'Raccolta integrale di Inizio e Presentazione in formato PDF locale: nota di sospensione fiduciaria 15 marzo 2024, 3 valori di presidio, Studio Frequenze, Sintonizzatore Hertziano, Volumi II–IV, registro ex FAIC e serie documentaria in 3 parti.',
    url: '/assets/aistudio/PDF_Inizio_e_Presentazione_Anonimizzato_d3709dc3.pdf',
  },
  {
    title: 'La Legge di Attrazione — Comune di Pistoia, SanGiorgioRassegna (dicembre 2016, PDF)',
    description: 'Fonte ufficiale e autorevole (Biblioteca San Giorgio di Pistoia, dicembre 2016, a. 9 - n. 16): include «Il Sincronismo Creativo» (3ª edizione, iemme edizioni, 2013) al 13° posto in classifica mondiale dei libri propedeutici alla sincronicità.',
    url: 'https://www.sangiorgio.comune.pistoia.it/assets/NewSite/Attivita/Pubblicazioni/LeggeAttrazione.pdf',
  },
  {
    title: 'Arte, Scienza e Sincronicità — E-Book integrale (Google Drive)',
    description: 'Collegamento diretto verificato (28 gennaio 2024) estratto da Archivio Storico e Rappresentanza.',
    url: 'https://drive.google.com/file/d/1DbB3pyw60t3Q35rER2yCyXj-ZPzQzXTO/view?usp=drive_link',
  },
  {
    title: 'Corsi in Fondazione (PDF)',
    description: 'Programma didattico — Fondazione AIC (costituita nel 2024).',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2023/02/CORSI-IN-FONDAZIONE.pdf',
  },
  {
    title: 'Progetto Fondazione AIC 2023 (PDF)',
    description: 'Documento progettuale originario — distinto dalla futura nuova Fondazione Falace.',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2023/02/PROGETTO-FONDAZIONE-AIC-2023.pdf',
  },
  {
    title: 'Piano Business Fondazione AIC (PDF)',
    description: 'Modello economico e piano di sviluppo della Fondazione AIC (2023–2024).',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2023/04/PIANO-BUSINESS-FONDAZIONE-AIC.pdf',
  },
  {
    title: 'Progetto Sede Fondazione AIC (PDF)',
    description: 'Layout e specifiche progettuali della sede.',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2023/04/Progetto-Sede-Fondazione.pdf',
  },
  {
    title: 'Comunicazione Commissione UE — Enti Culturali e Fondazioni (PDF)',
    description: 'Documento di riferimento sulla promozione del ruolo delle associazioni e fondazioni.',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2023/04/Enti-Culturali-COMUNICAZIONE-DELLA-COMMISSIONE-SULLA-PROMOZIONE-DEL-RUOLO-DELLE-ASSOCIAZIONI-E-DELLE-FONDAZIONI.pdf',
  },
  {
    title: 'Genesi Fondazione AIC — Social Business 2005–2023, doc. tutelata dal notaio (PDF)',
    description: 'Documentazione pre-atto notarile — Fondazione AIC (costituita nel 2024).',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2024/12/GENESI-FONDAZIONE-AIC-PROGETTO-SOCIAL-BUSINESS-2005-2023-DOCUMENTAZIONE-LUCA-FALACE-TUTELATA-PRESSO-NOTAIO-1.pdf',
  },
  {
    title: 'Estratti originali Atto Notarile e Statuto Fondazione AIC (pp. 470–487, PDF)',
    description: 'Dal libro Sincronismo Creativo (2024) — Fondazione AIC (costituita nel 2024).',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2024/12/ESTRATTI-ORIGINALI-ATTO-NOTARILE-E-STATUTO-DELLA-FONDAZIONE-AIC-ATTIVITA-INTELETTIVE-CREATIVE-DAL-LIBRO-SINCRONISMO-CREATIVO-2024-Pag.-470-487.pdf',
  },
  {
    title: 'Perizia di stima opere d’arte — Luca Falace (PDF)',
    description: 'Perizia di stima patrimoniale (aprile 2023).',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2023/04/Luca-Falace-PERIZIA-DI-STIMA-DI-OPERE-DARTE_compressed.pdf',
  },
  {
    title: 'Perizia di stima opere d’arte — Cesare Molinaro (PDF)',
    description: 'Perizia di stima indipendente (aprile 2023).',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2023/04/Cesare-Molinaro-PERIZIA-DI-STIMA-OPERA-DARTR.pdf',
  },
  {
    title: 'Perizia di stima opere d’arte — Fabio Perricone (PDF)',
    description: 'Perizia di stima indipendente (aprile 2023).',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2023/04/Fabio-Perricone-PERIZIA-DI-STIMA-DI-OPERE-DARTE_compressed.pdf',
  },
  {
    title: 'Magazine Prokaire — Aeromassaggiatore (PDF)',
    description: 'Fascicolo illustrativo e tecnico Prokaire (gennaio 2018).',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2018/01/magazine-prokaire.pdf',
  },
  {
    title: 'Know-How GeniusOM LETSIS — ITA/EN (PDF)',
    description: 'Scheda know-how GeniusOM by Luca Falace (febbraio 2024).',
    url: 'https://lucafalace.altervista.org/wp-content/uploads/2024/02/03-KNOW-HOW-GENIUSOM-LETSIS-BY-LUCA-FALACE-ITA-EN1.pdf',
  },
  {
    title: 'Archivio Teatro Stabile di Torino — documento storico (PDF)',
    description: 'Documento d’archivio verificato richiamato dal Portale di Rappresentanza.',
    url: 'https://archivio.teatrostabiletorino.it/archivi/media/collectiveaccess/images/3/8/4/86343_ca_object_representations_media_38455_original.pdf',
  },
];

export const KEY_OFFICIAL_LINKS: OfficialSourceLink[] = [
  {
    title: 'Wikipedia — Shark Tank Italia: Luca Falace vincitore 2015, Italia 1 / Mediaset',
    description: 'La voce del programma: puntata del 4 giugno 2015 con GeniusOm.',
    url: 'https://it.wikipedia.org/wiki/Shark_Tank_Italia',
    group: 'key',
  },
  {
    title: 'Premio Sviluppo Sostenibile — Ecomondo 2014',
    description:
      'Luca Falace Geniusom Srls tra i premiati green economy, con adesione del Presidente della Repubblica Italiana Giorgio Napolitano.',
    url: 'https://premiosvilupposostenibile.org/edizione-2014/',
    group: 'key',
  },
  {
    title: 'Google Patents — inventore Luca Falace',
    description: 'I brevetti nei registri pubblici internazionali.',
    url: 'https://patents.google.com/?inventor=Luca+Falace',
    group: 'key',
  },
  {
    title: 'Google Patents — GeniusOm ITNA20130029A1',
    description: 'Domanda presentata il 22 maggio 2013, pubblicazione 23 novembre 2014.',
    url: 'https://patents.google.com/patent/ITNA20130029A1/it?inventor=Luca+Falace',
    group: 'key',
  },
  {
    title: 'RAI — documento ufficiale Rai Due (PDF)',
    description:
      'Il documento RAI collegato alla partecipazione a I Fatti Vostri con Giancarlo Magalli, Rai 2, 11 aprile 2017.',
    url: 'https://www.rai.it/dl/doc/1510073784834_2.%20Rai%20Due.pdf',
    group: 'key',
  },
  {
    title: 'Movimento Europeo Italia — donazione brevetto Eco-Tuta, 2020',
    description:
      'Newsletter n. 7/2020, 16–18 marzo 2020: invenzione per difendersi dal COVID-19 donata per fini umanitari.',
    url: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea',
    group: 'key',
  },
  {
    title: 'StartupItalia — i 40 protagonisti di Shark Tank',
    description: 'Testata online, 9 giugno 2015: tutti i progetti delle prime tre puntate.',
    url: 'https://startupitalia.eu/145894-20150609-tutte-le-40-idee-di-impresa-di-shark-tank',
    group: 'key',
  },
  {
    title: 'Amazon — pagina autore Luca Falace',
    description: 'Il catalogo autore ufficiale Amazon.',
    url: 'https://www.amazon.com/Luca-Falace/e/B008KI1BZC',
    group: 'key',
  },
];

export const GROUPED_OFFICIAL_LINKS: {
  id: 'tv_premi_brevetti' | 'cataloghi_librerie' | 'siti_archivi' | 'social';
  label: string;
  totalNote: string;
  links: OfficialSourceLink[];
}[] = [
  {
    id: 'tv_premi_brevetti',
    label: 'Televisione, premi, brevetti e istituzioni',
    totalNote: '22 collegamenti verificati nell’hub Altervista',
    links: [
      {
        title: 'Wikipedia — Shark Tank Italia',
        url: 'https://it.wikipedia.org/wiki/Shark_Tank_Italia',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Wikiwand — Shark Tank Italia',
        url: 'https://www.wikiwand.com/it/Shark_Tank_Italia',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'StartupItalia — 40 protagonisti Shark Tank (9/6/2015)',
        url: 'https://startupitalia.eu/145894-20150609-tutte-le-40-idee-di-impresa-di-shark-tank',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Il Sussidiario — Shark Tank, puntata 4 giugno 2015',
        url: 'https://www.ilsussidiario.net/news/cinema-televisione-e-media/2015/6/4/shark-tank-anticipazioni-puntata-4-giugno-2015-tra-le-startup-shopper-ortocubo-e-helipure/614236/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'EconomyUp — bilancio finale Shark Tank',
        url: 'https://www.economyup.it/startup/bilancio-finale-per-shark-tank-43-milioni-di-euro-a-20-startup/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Facebook SharkTankIT — foto ufficiale 1',
        url: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948806345176956/?type=3',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Facebook SharkTankIT — foto ufficiale 2',
        url: 'https://www.facebook.com/SharkTankIT/photos/a.868448579879400/948800851844172/?type=3',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Twitter @SharkTank_IT — Luca Falace vincitore 250K',
        url: 'https://twitter.com/SharkTank_IT/status/608993361022713856/photo/1',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Premio Sviluppo Sostenibile — 6ª edizione 2014, Ecomondo',
        url: 'https://premiosvilupposostenibile.org/edizione-2014/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Google Patents — inventore Luca Falace',
        url: 'https://patents.google.com/?inventor=Luca+Falace',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Google Patents — GeniusOm ITNA20130029A1',
        url: 'https://patents.google.com/patent/ITNA20130029A1/it?inventor=Luca+Falace',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'RAI 2 I Fatti Vostri con Giancarlo Magalli — documento Rai Due (PDF)',
        url: 'https://www.rai.it/dl/doc/1510073784834_2.%20Rai%20Due.pdf',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Movimento Europeo Italia — Eco-Tuta, newsletter 7/2020',
        url: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Informazione.it — donazione brevetto anti-COVID, 18/3/2020',
        url: 'https://www.informazione.it/c/B9FB350F-140D-443D-BFB6-25CE69B7EF2F/MOVIMENTO-EUROPEO-ITALIA-INVENZIONE-DI-LUCA-FALACE-PER-DIFENDERSI-DAL-COVID19-DONAZIONE-BREVETTO-PER-FINI-UMANITARI',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Google Play Libri — Invenzione per difendersi dal Coronavirus COVID-19',
        url: 'https://play.google.com/store/books/details?id=S8LVDwAAQBAJ',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Agenzia Campania Innovazione — Creative Factory',
        url: 'http://www.agenziacampaniainnovazione.it/polo-tecnologico/preincubazione-eaccelerazione/i-progetti-della-creative-factory',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Campania Online — Creative Factory, 19 progetti vincenti',
        url: 'http://www.campaniaonline.it/al-via-creative-factory-parte-la-fabbricadei-neo-imprenditori-le-schede-dei-19-progetti-vincenti/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Comune di Napoli — mostra personale',
        url: 'https://www.comune.napoli.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/21376',
        group: 'tv_premi_brevetti',
      },
      {
        title: "Città della Scienza — Women's Party, 8 marzo",
        url: 'http://www.cittadellascienza.it/notizie/la-scienza-e-donna-womens-party-sabato-8-marzo/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Città della Scienza — Moon Party di San Valentino',
        url: 'http://www.cittadellascienza.it/notizie/moon-party-di-san-valentino-14-febbraio/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Papale-Papale — Napoli, settembre 2013',
        url: 'http://papale-papale.it/2013/settembre/16/napoli.html',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Google Patents — inventore Lucio Falace',
        url: 'https://patents.google.com/?inventor=Lucio+Falace',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'WIPO Patentscope — Lucio Falace',
        url: 'https://patentscope.wipo.int/search/en/result.jsf?query=FP:%22Lucio+Falace%22',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'RAI Teche — portale archivio storico',
        url: 'https://www.teche.rai.it/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'RAI Teche — Teatro 1966–1967',
        url: 'https://www.teche.rai.it/teatro-1966-1967/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'RAI Teche — Teatro 1968–1969',
        url: 'https://www.teche.rai.it/teatro-1968-1969/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'RAI Teche — Teatro 1978–1979',
        url: 'https://www.teche.rai.it/teatro-1978-1979/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'RAI Teche — Teatro 1981',
        url: 'https://www.teche.rai.it/teatro-1981-1981/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'RAI Teche — Teatro 1983–1984',
        url: 'https://www.teche.rai.it/teatro-1983-1984/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Wikipedia — Paolo Falace',
        url: 'https://it.wikipedia.org/wiki/Paolo_Falace',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'IMDb — Paolo Falace',
        url: 'https://www.imdb.com/it/name/nm0265827/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'MYmovies — filmografia Paolo Falace',
        url: 'https://www.mymovies.it/persone/paolo-falace/5722/filmografia/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Cinematografo.it — Paolo Falace',
        url: 'https://www.cinematografo.it/cast/paolo-falace-ja067v72',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Quinlan — Avventura di un fotografo',
        url: 'https://quinlan.it/2016/10/15/avventura-un-fotografo/',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Ristonews — Eventi e rassegna',
        url: 'https://www.ristonews.com/sezione.asp?IdPost=1781&M=Eventi&C=Eventi',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Google Patents — ricerca famiglia Falace',
        url: 'https://patents.google.com/?inventor=Falace',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Wayback Machine — Shark Tank Mediaset GeniusOm (novembre 2016)',
        url: 'https://web.archive.org/web/20161126093234/http://sharktank.mediaset.it/progetti/geniusom_45.shtml',
        group: 'tv_premi_brevetti',
      },
      {
        title: 'Wayback Machine — Shark Tank Mediaset GeniusOm (luglio 2017)',
        url: 'https://web.archive.org/web/20170704151927/http://sharktank.mediaset.it/progetti/geniusom_45.shtml',
        group: 'tv_premi_brevetti',
      },
    ],
  },
  {
    id: 'cataloghi_librerie',
    label: 'Cataloghi nazionali, editori e librerie',
    totalNote: 'Principali cataloghi SBN e librerie (34 collegamenti nell’hub)',
    links: [
      {
        title: 'OPAC SBN — ricerca autore Falace Luca',
        url: FONTI_HUB_URLS.opacSearch,
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0498186 (L’Arte Intellettuale Vol. I)',
        url: 'http://id.sbn.it/bid/NAP0498186',
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0426652 (L’Arte e il Simbolo)',
        url: 'http://id.sbn.it/bid/NAP0426652',
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0379182 (L’Arte Alchemica)',
        url: 'http://id.sbn.it/bid/NAP0379182',
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0339379 (L’Opera Celeste)',
        url: 'http://id.sbn.it/bid/NAP0339379',
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0379511 (CD-ROM L’Arte Intellettuale)',
        url: 'http://id.sbn.it/bid/NAP0379511',
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0378082 (CD-ROM L’Arte Intellettuale)',
        url: 'http://id.sbn.it/bid/NAP0378082',
        group: 'cataloghi_librerie',
      },
      {
        title: 'OPAC SBN — scheda NAP0517141 (Il Sincronismo Creativo)',
        url: 'http://id.sbn.it/bid/NAP0517141',
        group: 'cataloghi_librerie',
      },
      {
        title: 'La Feltrinelli — libri di Luca Falace',
        url: 'https://www.lafeltrinelli.it/libri/luca-falace/986235',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Mondadori Store — libri di Luca Falace',
        url: 'https://www.mondadoristore.it/libri/Luca-Falace/aut00474373/',
        group: 'cataloghi_librerie',
      },
      {
        title: 'IBS — libri di Luca Falace',
        url: 'https://www.ibs.it/libri/autori/Luca%20Falace',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Hoepli — autore Luca Falace',
        url: 'https://www.hoepli.it/autore/luca_falace.html',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Amazon — pagina autore Luca Falace',
        url: 'https://www.amazon.com/Luca-Falace/e/B008KI1BZC',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Trattato Volume Primo (2025) — Amazon (ASIN B0FLWHTZJL)',
        url: 'https://www.amazon.it/dp/B0FLWHTZJL',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Trattato Volume Secondo (2025) — Amazon (ASIN B0FN4QGBCK)',
        url: 'https://www.amazon.it/dp/B0FN4QGBCK',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Trattato Volume Terzo (2026) — Amazon (ASIN B0HM4Z69DH)',
        url: 'https://www.amazon.it/dp/B0HM4Z69DH',
        group: 'cataloghi_librerie',
      },
      {
        title: 'SINCRONISMO CREATIVO: IL METODO — cartaceo Amazon',
        url: 'https://amzn.eu/d/h0R2Arz',
        group: 'cataloghi_librerie',
      },
      {
        title: 'SINCRONISMO CREATIVO: IL METODO — ebook Payhip',
        url: 'https://payhip.com/b/5zMOE',
        group: 'cataloghi_librerie',
      },
      {
        title: 'TEORIA DEL CAMPO UNIFICATO AIC-EC-HZ Vol. III — ebook Payhip',
        url: 'https://payhip.com/b/uiAnj',
        group: 'cataloghi_librerie',
      },
      {
        title: 'TU SEI — Sincronismi, Coincidenze, Sincronicità (Amazon)',
        url: 'https://www.amazon.it/TU-SEI-Sincronismi-Coincidenze-Sincronicit%C3%A0/dp/8866181292',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Invenzioni e Brevetti: I Codici FDL — Amazon',
        url: 'https://www.amazon.it/INVENZIONI-BREVETTI-LUCA-FALACE-CODICI/dp/1731477066',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Start-Up Culturale Arte & Scienza — Amazon',
        url: 'https://www.amazon.it/B0774WCKJ9',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Google Books — ricerca autore Luca Falace',
        url: 'https://books.google.it/books?q=inauthor:%22Luca+Falace%22',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Google Play Libri — Fondazione delle Arti e delle Scienze',
        url: 'https://play.google.com/store/books/details/Luca_Falace_FONDAZIONE_DELLE_ARTI_E_DELLE_SCIENZE?id=JL9rEAAAQBAJ',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Google Play Libri — L’Arte Intellettuale',
        url: 'https://play.google.com/store/books/details/Luca_Falace_L_ARTE_INTELLETTUALE?id=fZv6DwAAQBAJ',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Payhip — Store ufficiale LucArtStudio',
        url: 'https://payhip.com/LucArtStudio',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Calameo — catalogo digitale Luca Falace',
        url: 'https://www.calameo.com/books/000057812c7376744643',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Sfogliami — pubblicazione digitale sfogliabile',
        url: 'https://www.sfogliami.it/fl/289154/5vyvxz4kddnj8rj49cz6vmj3vvuq1uct',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Esonet — André Breton e la scrittura automatica di Luca Falace',
        url: 'https://www.esonet.org/andre-breton-e-la-scrittura-automatica-di-luca-falace/',
        group: 'cataloghi_librerie',
      },
      {
        title: 'Symbols.com — Luca Falace',
        url: 'https://www.symbols.com/user/28671/Luca+Falace',
        group: 'cataloghi_librerie',
      },
    ],
  },
  {
    id: 'siti_archivi',
    label: "Siti e archivi dell'autore",
    totalNote: 'Principali portali e archivi digitali (23 collegamenti nell’hub)',
    links: [
      {
        title: 'Indice Generale — Hub Progetto Nuova Fondazione Falace',
        url: FONTI_HUB_URLS.hubBase44,
        group: 'siti_archivi',
      },
      {
        title: 'Portale di Rappresentanza — Nuova Fondazione Falace',
        url: FONTI_HUB_URLS.portal1,
        group: 'siti_archivi',
      },
      {
        title: 'Portale Archivio Storico (1996–2026) — Fondazione Falace',
        url: FONTI_HUB_URLS.portal2,
        group: 'siti_archivi',
      },
      {
        title: 'Enciclopedia della Fondazione Falace (323 voci avviate)',
        url: FONTI_HUB_URLS.enciclopedia,
        group: 'siti_archivi',
      },
      {
        title: 'Portale Simulativo Humana Hub — Social Network Culturale',
        url: FONTI_HUB_URLS.humanaHub,
        group: 'siti_archivi',
      },
      {
        title: 'Portale Unico con Flusso Continuo — Archivio Digitale Dinamico',
        url: FONTI_HUB_URLS.flussoContinuo,
        group: 'siti_archivi',
      },
      {
        title: 'Fascicolo Progetto Fondazione Falace',
        url: FONTI_HUB_URLS.fascicolo,
        group: 'siti_archivi',
      },
      {
        title: 'Archivio Storico Altervista (base storica 2005–2025)',
        url: FONTI_HUB_URLS.altervistaHome,
        group: 'siti_archivi',
      },
      {
        title: 'Hub ufficiale Altervista — documentazione 83 pagine',
        url: FONTI_HUB_URLS.altervistaHub,
        group: 'siti_archivi',
      },
      {
        title: 'Archivio Libri — Sequenza temporale delle pubblicazioni (Altervista)',
        url: 'https://lucafalace.altervista.org/libri-2/',
        group: 'siti_archivi',
      },
      {
        title: 'Academia.edu — Dott. Luca Falace',
        url: 'http://uibmbk.academia.edu/DottLucaFalace',
        group: 'siti_archivi',
      },
      {
        title: 'Artmajeur — Luca Falace',
        url: 'https://www.artmajeur.com/lucafalace',
        group: 'siti_archivi',
      },
      {
        title: 'Flickr — Archivio fotografico Luca Falace (1.014 foto, 11 pagine)',
        url: FONTI_HUB_URLS.flickr,
        group: 'siti_archivi',
      },
      {
        title: 'Fondazione Arte e Scienza — Altervista',
        url: 'https://fondazioneartescienza.altervista.org',
        group: 'siti_archivi',
      },
      {
        title: 'Fondazione Arti e Scienze — Altervista',
        url: 'https://fondazioneartiscienze.altervista.org',
        group: 'siti_archivi',
      },
      {
        title: 'Blog ufficiale — L’Opera Celeste',
        url: 'http://operaceleste.blogspot.it/',
        group: 'siti_archivi',
      },
      {
        title: 'Blog ufficiale — Celestial Opera Cultural Center',
        url: 'https://celestialoperaculturalcenter.blogspot.com/',
        group: 'siti_archivi',
      },
      {
        title: 'Blog ufficiale — L’Arte Intellettuale',
        url: 'http://arteintellettuale.blogspot.it/',
        group: 'siti_archivi',
      },
      {
        title: 'Blog ufficiale — Prokaire',
        url: 'http://prokaire.blogspot.it/',
        group: 'siti_archivi',
      },
      {
        title: 'Blog ufficiale — Eco-Suit Thermodynamic',
        url: 'https://eco-suit8thermodynamic.blogspot.com/',
        group: 'siti_archivi',
      },
      {
        title: 'Google Sites — L’Opera Celeste',
        url: 'https://sites.google.com/site/loperaceleste/',
        group: 'siti_archivi',
      },
      {
        title: 'Google Sites — Arts Star Club',
        url: 'https://sites.google.com/site/artsstarclub/',
        group: 'siti_archivi',
      },
      {
        title: 'Webnode — Cultural Center',
        url: 'https://lucafalacebooks.webnode.it/cultural-center/',
        group: 'siti_archivi',
      },
      {
        title: 'Community Zenodo — lucafalace-aic-unificato',
        url: 'https://zenodo.org/communities/lucafalace-aic-unificato',
        group: 'siti_archivi',
      },
      {
        title: 'Blog d’archivio — lucafalacefalaceluca.blogspot.it',
        url: 'http://www.lucafalacefalaceluca.blogspot.it',
        group: 'siti_archivi',
      },
      {
        title: 'PayPal — Sostieni la ricerca (paypal.me/lucafalace)',
        url: 'https://paypal.me/lucafalace',
        group: 'siti_archivi',
      },
    ],
  },
  {
    id: 'social',
    label: 'Social network e profili verificati',
    totalNote: 'Profili ufficiali verificati (27 collegamenti nell’hub)',
    links: [
      {
        title: 'Instagram — @luca.falace',
        url: 'https://www.instagram.com/luca.falace/',
        group: 'social',
      },
      {
        title: 'Facebook — Luca Falace',
        url: 'https://www.facebook.com/luca.falace/',
        group: 'social',
      },
      {
        title: 'Facebook — Sincronismo Creativo',
        url: 'https://www.facebook.com/sincronismocreativo',
        group: 'social',
      },
      {
        title: 'Twitter/X — @lucartstudio',
        url: 'https://twitter.com/lucartstudio',
        group: 'social',
      },
      {
        title: 'LinkedIn — Luca Falace',
        url: 'https://www.linkedin.com/in/lucafalace',
        group: 'social',
      },
      {
        title: 'Medium — @dottlucafalace',
        url: 'https://medium.com/@dottlucafalace',
        group: 'social',
      },
      {
        title: 'Pinterest — Luca Falace',
        url: 'https://www.pinterest.it/lucafalace/',
        group: 'social',
      },
      {
        title: 'YouTube — @lucafalace.official',
        url: 'https://www.youtube.com/@lucafalace.official',
        group: 'social',
      },
      {
        title: 'YouTube — Playlist Documentari e Conferenze',
        url: 'https://youtube.com/playlist?list=PLOFb9C3MpC5jjWe1i6oDD-R8SjvXA4i0H',
        group: 'social',
      },
      {
        title: 'YouTube — Canale PROKAIREspa',
        url: 'https://www.youtube.com/user/PROKAIREspa/',
        group: 'social',
      },
      {
        title: 'Vimeo — worldnewspatent (GeniusOm)',
        url: 'https://vimeo.com/worldnewspatent',
        group: 'social',
      },
      {
        title: 'Instagram — @lucafalace.official',
        url: 'https://www.instagram.com/lucafalace.official',
        group: 'social',
      },
      {
        title: 'Instagram — @lucafalacefondazioneaic',
        url: 'https://www.instagram.com/lucafalacefondazioneaic',
        group: 'social',
      },
      {
        title: 'Instagram — @sincronismocreativo',
        url: 'https://www.instagram.com/sincronismocreativo',
        group: 'social',
      },
      {
        title: 'Instagram — @fondazione_aic',
        url: 'https://www.instagram.com/fondazione_aic',
        group: 'social',
      },
      {
        title: 'Instagram — @artsstar_official',
        url: 'https://www.instagram.com/artsstar_official',
        group: 'social',
      },
      {
        title: 'Instagram — @montecarloarts',
        url: 'https://www.instagram.com/montecarloarts',
        group: 'social',
      },
      {
        title: 'Instagram — @lucartstudio',
        url: 'https://www.instagram.com/lucartstudio',
        group: 'social',
      },
      {
        title: 'Facebook — Pagina ufficiale Luca Falace',
        url: 'https://www.facebook.com/lucafalace.page/',
        group: 'social',
      },
      {
        title: 'Facebook — Monte Carlo Arts',
        url: 'https://www.facebook.com/montecarloarts/',
        group: 'social',
      },
      {
        title: 'Facebook — GeniusOM Letsis',
        url: 'https://www.facebook.com/geniusomletsis',
        group: 'social',
      },
      {
        title: 'Medium — dottlucafalace.medium.com',
        url: 'https://dottlucafalace.medium.com/',
        group: 'social',
      },
    ],
  },
];

export const CHRONOLOGICAL_PUBLICATIONS: ChronologicalPublication[] = [
  // 2005–2023 · Prima dell'intelligenza artificiale (46 libri)
  {
    year: '2005',
    era: 'pre_ai',
    dateLabel: '30/09/2005',
    title: "L'Opera Celeste — Romanzo Alchemico Filosofico, O.R.O. Edizioni",
    isbn: '88-901926-0-7',
    sbn: 'NAP0339379',
    note: 'Primo volume pubblicato; priorità alle pp. 372–373.',
  },
  {
    year: '2005',
    era: 'pre_ai',
    dateLabel: '2005',
    title: 'SINCRONISMO CREATIVO — Prima Edizione 2005, Studio degli Eventi Paralleli',
    note: 'Depositato presso SIAE sezione O.L.A.F e Ministero per i Beni Culturali.',
  },
  {
    year: '2005',
    era: 'pre_ai',
    dateLabel: '2005',
    title: 'The Celestial Opera — Alchemical Philosophical Novel',
    note: "Edizione inglese de L'Opera Celeste, catalogo dei portali n. 2.",
  },
  {
    year: '2006',
    era: 'pre_ai',
    dateLabel: '2006',
    title: 'Antropologia Culturale delle Divinazioni Popolari',
    note: 'Nell’elenco delle pubblicazioni della biografia 2026.',
  },
  {
    year: '2007',
    era: 'pre_ai',
    dateLabel: '2007',
    title: "L'Arte Alchemica — Introduzione all'Opera Celeste",
    sbn: 'NAP0379182 (CD-ROM 2007)',
    note: 'Opera multimediale CD-ROM 2007, SBN IT\\ICCU\\NAP\\0379182.',
  },
  {
    year: '2007',
    era: 'pre_ai',
    dateLabel: '2007',
    title: "L'Arte Intellettuale Volume Primo — Opere Artistiche e Letterarie",
    sbn: 'NAP0498186 · CD-ROM NAP0379511, NAP0378082, NAP0379182',
  },
  {
    year: '2007',
    era: 'pre_ai',
    dateLabel: '2007',
    title: "L'Arte Intellettuale Volume Secondo — Corpus dei Disegni",
    sbn: 'NAP0498186 (Volume 1° & 2°)',
  },
  {
    year: '2008',
    era: 'pre_ai',
    dateLabel: '2008 (Boopen 2007, Photocity 2008)',
    title: 'Il Sincronismo Creativo: Studio degli Eventi Paralleli — Boopen',
    isbn: '978-88-6223-564-8',
    sbn: 'NAP0517141',
  },
  {
    year: '2008',
    era: 'pre_ai',
    dateLabel: '2008 (prima ed. Boopen 2007)',
    title: "L'Arte e il Simbolo — Coincidenze Mitologiche, Boopen",
    isbn: '978-88-6223-314-9',
    sbn: 'NAP0426652',
  },
  {
    year: '2008',
    era: 'pre_ai',
    dateLabel: '2008',
    title: 'SOLDI, SUCCESSO, SALUTE — Bruno Editore (eBook con audio, videocorso)',
    note: 'Catalogo n. 8; edizione cartacea con ISBN nel 2021.',
  },
  {
    year: '2008',
    era: 'pre_ai',
    dateLabel: '2008',
    title: "Simbologia Mitologica e Archetipi d'Origin — O.R.O. Edizioni",
  },
  {
    year: '2009',
    era: 'pre_ai',
    dateLabel: '2009',
    title: 'Estetica e Risonanza — catalogo delle prime 100 opere MiBAC 1997–2009, Boopen',
  },
  {
    year: '2010',
    era: 'pre_ai',
    dateLabel: '2010',
    title: 'AMORE ALCHEMICO — Mysterium Coniunctionis, Poesie Alchemiche',
    note: 'Catalogo n. 9; eBook Kindle nel 2012.',
  },
  {
    year: '2010',
    era: 'pre_ai',
    dateLabel: '2010 (seconda ristampa)',
    title: "L'Opera Celeste — Seconda Ristampa, Gruppo Editoriale L'Espresso",
    isbn: '88-901926-0-7',
  },
  {
    year: '2010',
    era: 'pre_ai',
    dateLabel: '2010',
    title: 'La Fisica di Sympathetic Vibrations',
  },
  {
    year: '2011',
    era: 'pre_ai',
    dateLabel: '2011',
    title: 'TU SEI — Manuale Sincronismi, Coincidenze, Sincronicità, Youcanprint',
    isbn: '978-88-6618-129-9',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '12/07/2012',
    title: "L'Opera Celeste — eBook Kindle",
    note: 'ASIN B008KA6R0O.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '12/07/2012',
    title: 'The Celestial Opera — eBook Kindle English Edition',
    note: 'ASIN B008KA6PPQ.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '13/07/2012',
    title: 'Amore Alchemico — eBook Kindle',
    note: 'ASIN B008L4141Q.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '14/07/2012',
    title: "La Terapia dell'Aria. La Macchina del Benessere. Brevetto — eBook Kindle",
    note: 'ASIN B008L69132.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '20/07/2012',
    title: 'Il Segreto Mitologico — eBook Kindle',
    note: 'ASIN B008NAGT2M; catalogo n. 14.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '07–08/08/2012',
    title: "L'Arte Intellettuale & L'Arte Intellettuale II — eBook Kindle",
    note: 'ASIN B008UFIACC e B008UR3KHK.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '09/08/2012',
    title: "L'Arte Alchemica — eBook Kindle",
    sbn: 'NAP0379182',
    note: 'ASIN B008V1YTT8.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '12/08/2012',
    title: "L'ANTICA Legge di Attrazione & TEORIA DEGLI EVENTI PARALLELI — eBook Kindle",
    note: 'ASIN B008WLP5ZO e B008WK5V5Y.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '2012',
    title: 'ASTROLOGIA UMANISTICA — Bruno Editore (videocorso)',
    isbn: '978-88-6174-450-9',
    note: 'Catalogo n. 13.',
  },
  {
    year: '2012',
    era: 'pre_ai',
    dateLabel: '2012',
    title: "Diacronia Figurativa: Studio sull'Evoluzione Segnica",
  },
  {
    year: '2013',
    era: 'pre_ai',
    dateLabel: '06/02/2013',
    title: 'Sincronismo Creativo — Catalogo Opere 2013, eBook Kindle',
    note: 'ASIN B00BBMGOD8; catalogo n. 24.',
  },
  {
    year: '2013',
    era: 'pre_ai',
    dateLabel: '2013',
    title:
      'Il Sincronismo Creativo: La Legge di Attrazione e il Fenomeno delle Coincidenze Significative — Iemme Edizioni',
    isbn: '978-88-97776-33-8',
    note: '3ª edizione (2013), collana rebis (copertina verde); catalogo n. 23. N.B. Nella rassegna «SanGiorgioRassegna» (dicembre 2016, a. 9 - n. 16) della Biblioteca San Giorgio di Pistoia, al 13° posto in classifica mondiale dei libri propedeutici alla sincronicità (PDF LeggeAttrazione.pdf).',
  },
  {
    year: '2013',
    era: 'pre_ai',
    dateLabel: '2013 (terza edizione)',
    title: "L'Opera Celeste — Terza Edizione, Iemme Edizioni",
    isbn: '978-88-97776-08-6 (cartaceo) · 978-88-97776-36-9 (eBook)',
    note: 'Distribuzione nelle librerie LaFeltrinelli. Sequenza temporale su lucafalace.altervista.org/libri-2/.',
  },
  {
    year: '2014',
    era: 'pre_ai',
    dateLabel: '2014 (terza edizione)',
    title: 'Il Segreto Mitologico — Terza Edizione, Iemme Edizioni',
    isbn: '978-88-97776-59-8 (cartaceo) · 978-88-97776-60-4 (eBook)',
  },
  {
    year: '2014',
    era: 'pre_ai',
    dateLabel: '2014',
    title: 'Ingegneria Sostenibile Domestica: Brevetto GeniusOm',
  },
  {
    year: '2015',
    era: 'pre_ai',
    dateLabel: '2015',
    title: "L'Esperimento EEG e l'Empatia Collettiva",
  },
  {
    year: '2017',
    era: 'pre_ai',
    dateLabel: '27–28/03/2017',
    title: 'GENIUSOM ZERO WASTE: Global Business',
    isbn: '978-1-5209-3893-3',
    note: 'Kindle ASIN B06XVXSFLY, cartaceo ASIN 1520938934.',
  },
  {
    year: '2017',
    era: 'pre_ai',
    dateLabel: '31/07/2017',
    title: 'THE SECRET ALIEN: Lighting Secret — eBook Kindle',
    isbn: '978-1-5495-2134-2',
    note: 'ASIN B074DPW6WB; catalogo n. 30.',
  },
  {
    year: '2017',
    era: 'pre_ai',
    dateLabel: '30/10/2017',
    title: 'Arte e Scienza dal 1997 al 2017 — RICOSTRUZIONE di CARRIERA, eBook Kindle',
    note: 'ASIN B076ZVJ1M4; catalogo n. 26.',
  },
  {
    year: '2017',
    era: 'pre_ai',
    dateLabel: '03/11/2017',
    title: 'START-UP CULTURALE ARTE & SCIENZA — eBook Kindle',
    note: 'ASIN B0774WCKJ9; registrato 2005 in copertina.',
  },
  {
    year: '2018',
    era: 'pre_ai',
    dateLabel: '24/01/2018',
    title: 'THE SECRET OF KNOWLEDGE: Lighting Secret — eBook Kindle',
    note: 'ASIN B07992V813; catalogo n. 34.',
  },
  {
    year: '2018',
    era: 'pre_ai',
    dateLabel: '2018',
    title: "ARTE E LOGOS — Significato e Concetto dell'Arte, Mondadori / Rakuten Kobo",
    note: 'Catalogo n. 31.',
  },
  {
    year: '2018',
    era: 'pre_ai',
    dateLabel: '2018',
    title: 'Mythos, Spazio e Tempo — La Conoscenza Evolutiva',
    isbn: '978-88-278-0524-2',
    note: 'Catalogo n. 33.',
  },
  {
    year: '2018',
    era: 'pre_ai',
    dateLabel: '13–18/11/2018',
    title: 'INVENZIONI E BREVETTI DI LUCA FALACE: I CODICI FDL DELLE INVENZIONI',
    isbn: '978-1-7314-7706-3',
    note: 'Kindle B07KGLKHTV, cartaceo 1731477066; registrazione MiBACT 07/02/2020, Bollettino riga A124665.',
  },
  {
    year: '2019',
    era: 'pre_ai',
    dateLabel: '21–24/01/2019',
    title: "MANOSCRITTO DI STORIA DELL'ARTE DAL 1400 AL 1700 (406 pagine)",
    note: 'Kindle B07MZB5FKN, cartaceo 1794598014.',
  },
  {
    year: '2019',
    era: 'pre_ai',
    dateLabel: '02/12/2019',
    title: 'SINCREATIVITÀ: IL POTERE DI ATTRAZIONE — The Syncreativity',
    isbn: '978-1-67041-935-3',
    note: 'Kindle B0827691WT, cartaceo 1670419355.',
  },
  {
    year: '2019',
    era: 'pre_ai',
    dateLabel: '2019',
    title: "Geometrie d'Attrazione e Calcolo Sincronico",
  },
  {
    year: '2020',
    era: 'pre_ai',
    dateLabel: 'maggio–ottobre 2020',
    title: "L'ARTE INTELLETTUALE — Artes Liberales, Anno XXI N. 2 (rivista) e Vol. 1–2 Google Play",
    note: 'Registrazione 2007 presso il Ministero.',
  },
  {
    year: '2021',
    era: 'pre_ai',
    dateLabel: '06–08/04/2021',
    title: 'COLUI CHE OSSERVA CAMBIA LE COSE: Il Potere Magnetico e Alchemico della Consapevolezza',
    isbn: '979-8-7351-4127-6',
    note: 'Kindle B091V7794C, cartaceo B091WJ55S1.',
  },
  {
    year: '2021',
    era: 'pre_ai',
    dateLabel: '16/05–03/06/2021',
    title: "ANTROPOLOGIA DELLA STORIA DELL'ARTE: Storia dell'Arte e Conoscenza Evolutiva",
    isbn: '979-8-5178-9337-4',
    note: 'Kindle B09527BHVC, cartaceo B096HWJZDH.',
  },
  {
    year: '2021',
    era: 'pre_ai',
    dateLabel: '2021',
    title: 'Soldi, Successo e Salute — edizione cartacea Bruno Editore',
    isbn: '978-88-6174-179-9',
  },
  {
    year: '2021',
    era: 'pre_ai',
    dateLabel: '2021',
    title: 'Il Suono della Coscienza: Studi a 432 Hertz',
  },
  {
    year: '2022',
    era: 'pre_ai',
    dateLabel: '09/11/2022',
    title: 'SINCRONISMO CREATIVO E ASTROLOGIA UMANISTICA',
    note: 'Cartaceo ASIN B0BLTS5S4S; catalogo n. 41.',
  },
  {
    year: '2023',
    era: 'pre_ai',
    dateLabel: '21/01/2023',
    title: "L'Arte Alchemica: L'Anima Gemella e la Pietra Filosofale",
    isbn: '979-8-3748-0249-0',
    note: 'Cartaceo ASIN B0BSJD9XJN.',
  },
  {
    year: '2023',
    era: 'pre_ai',
    dateLabel: '20–22/08/2023',
    title: 'Enoch e la Terra Infinita / ENOCH AND THE INFINITE EARTH',
    isbn: '979-8-8579-2244-8 (IT) · 979-8-8583-3006-2 (EN)',
    note: 'ASIN B0CFZ5F3WC (IT), B0CG85F3HX (EN copertina rigida).',
  },
  {
    year: '2023',
    era: 'pre_ai',
    dateLabel: '2023',
    title: 'La Mente Estesa e il Campo Unificato',
  },

  // 2024–2027 · Pubblicazioni più recenti
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024',
    title: 'ARCHETIPI SIMBOLI SINCRONICITÀ — Vol. I (blu, 133 pp.), Vol. II (verde, 125 pp.), Vol. III Lapis Philosophorum (rosso, 242 pp.)',
    note: '© 2005–2024 in copertina; deposito SIAE OLAF e Ministero.',
  },
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024 (con Il Metodo)',
    title: "FREQUENZE HERTZIANE — Il linguaggio segreto dell'universo, 121 pagine",
    note: 'Manuale tecnico propedeutico, omaggio con Il Metodo.',
  },
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024 · invio 05/12/2024',
    title: 'SINCRONISMO CREATIVO: IL METODO DEL SINCRONISMO CREATIVO (488 pp. eBook, 487 cartaceo)',
    isbn: '979-8-30254-793-4',
    note: 'Cartaceo ASIN B0DPMYTB72; catalogo n. 45.',
  },
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024',
    title: 'Arte, Scienza, Sincronicità — Edizione Monumentale, Enciclopedia 1.128 pagine',
    note: 'Centro Studi Editoriali.',
  },
  {
    year: '2024',
    era: 'recent',
    dateLabel: '2024',
    title: 'Oltre il Velo di Copenaghen: Quaderni di Ricerca',
    note: 'Trascrizione commentata dei primi 12 dei 41 episodi storici.',
  },
  {
    year: '2025',
    era: 'recent',
    dateLabel: '2025',
    title: 'TEORIA GENERALE DEL SINCRONISMO CREATIVO — Volume Primo (blu), 482 pagine',
    isbn: '979-8-29727-798-4',
    note: 'ASIN B0FLWHTZJL; catalogo n. 46.',
  },
  {
    year: '2025',
    era: 'recent',
    dateLabel: '2025',
    title: 'TEORIA DEL CAMPO UNIFICATO — Volume Secondo (verde), 295 pagine',
    isbn: '979-8-29890-304-2',
    note: 'ASIN B0FN4QGBCK; catalogo n. 47.',
  },
  {
    year: '2026',
    era: 'recent',
    dateLabel: '2026',
    title: 'Edizione aggiornata 2026 del Metodo con Parte IV Zenodo',
    note: '4ª edizione con aggiornamento (2025–2026): mantiene le 488 pagine del 2024 e aggiunge la Parte IV con i quattro paper Zenodo.',
  },
  {
    year: '2026',
    era: 'recent',
    dateLabel: '2026',
    title: 'Il Campo di Hertz e il Cervello Sintonizzato',
    note: 'Cinquantesimo titolo del catalogo dei portali.',
  },
  {
    year: '2026',
    era: 'recent',
    dateLabel: '06/10/2026 (cartaceo Amazon)',
    title: 'TEORIA DEL CAMPO UNIFICATO AIC-EC-HZ — Volume Terzo, 730 pagine',
    isbn: '979-8160591612',
    note: 'ASIN B0HM4Z69DH; catalogo n. 48.',
  },
];

export const AMAZON_KDP_LIST: AmazonKdpEntry[] = [
  {
    title: 'SINCRONISMO CREATIVO: IL METODO DEL SINCRONISMO CREATIVO',
    format: 'Cartaceo',
    asin: 'B0DPMYTB72',
    submittedDate: '5 dicembre 2024',
  },
  {
    title: 'ENOCH AND THE INFINITE EARTH',
    format: 'Copertina rigida',
    asin: 'B0CG85F3HX',
    submittedDate: '22 agosto 2023',
  },
  {
    title: 'Enoch e la Terra Infinita',
    format: 'Cartaceo',
    asin: 'B0CFZ5F3WC',
    submittedDate: '20 agosto 2023',
  },
  {
    title: "L'Arte Alchemica: L'Anima Gemella e la Pietra Filosofale",
    format: 'Cartaceo',
    asin: 'B0BSJD9XJN',
    submittedDate: '21 gennaio 2023',
  },
  {
    title: 'SINCRONISMO CREATIVO E ASTROLOGIA UMANISTICA',
    format: 'Cartaceo',
    asin: 'B0BLTS5S4S',
    submittedDate: '9 novembre 2022',
  },
  {
    title: "ANTROPOLOGIA DELLA STORIA DELL'ARTE",
    format: 'Kindle / Cartaceo',
    asin: 'B09527BHVC / B096HWJZDH',
    submittedDate: '16 maggio / 3 giugno 2021',
  },
  {
    title: 'COLUI CHE OSSERVA CAMBIA LE COSE',
    format: 'Kindle / Cartaceo',
    asin: 'B091V7794C / B091WJ55S1',
    submittedDate: '6 / 8 aprile 2021',
  },
  {
    title: 'SINCREATIVITÀ: IL POTERE DI ATTRAZIONE',
    format: 'Kindle / Cartaceo',
    asin: 'B0827691WT / 1670419355',
    submittedDate: '2 dicembre 2019',
  },
  {
    title: "MANOSCRITTO DI STORIA DELL'ARTE DAL 1400 AL 1700",
    format: 'Kindle / Cartaceo',
    asin: 'B07MZB5FKN / 1794598014',
    submittedDate: '21 / 24 gennaio 2019',
  },
  {
    title: 'INVENZIONI E BREVETTI DI LUCA FALACE: I CODICI FDL DELLE INVENZIONI',
    format: 'Kindle / Cartaceo',
    asin: 'B07KGLKHTV / 1731477066',
    submittedDate: '13 / 18 novembre 2018',
  },
  {
    title: 'THE SECRET OF KNOWLEDGE: LIGHTING SECRET',
    format: 'Kindle',
    asin: 'B07992V813',
    submittedDate: '24 gennaio 2018',
  },
  {
    title: 'START-UP CULTURALE ARTE & SCIENZA',
    format: 'Kindle',
    asin: 'B0774WCKJ9',
    submittedDate: '3 novembre 2017',
  },
  {
    title: 'Arte e Scienza dal 1997 al 2017',
    format: 'Kindle',
    asin: 'B076ZVJ1M4',
    submittedDate: '30 ottobre 2017',
  },
  {
    title: 'THE SECRET ALIEN: LIGHTING SECRET',
    format: 'Kindle',
    asin: 'B074DPW6WB',
    submittedDate: '31 luglio 2017',
  },
  {
    title: 'GENIUSOM ZERO WASTE: GLOBAL BUSINESS',
    format: 'Kindle / Cartaceo',
    asin: 'B06XVXSFLY / 1520938934',
    submittedDate: '27 / 28 marzo 2017',
  },
  {
    title: 'Sincronismo Creativo Catalogo Opere 2013',
    format: 'Kindle',
    asin: 'B00BBMGOD8',
    submittedDate: '6 febbraio 2013',
  },
  {
    title: "L'ANTICA LEGGE DI ATTRAZIONE",
    format: 'Kindle',
    asin: 'B008WLP5ZO',
    submittedDate: '12 agosto 2012',
  },
  {
    title: 'TEORIA DEGLI EVENTI PARALLELI',
    format: 'Kindle',
    asin: 'B008WK5V5Y',
    submittedDate: '12 agosto 2012',
  },
  {
    title: "L'Arte Alchemica",
    format: 'Kindle',
    asin: 'B008V1YTT8',
    submittedDate: '9 agosto 2012',
  },
  {
    title: "L'Arte Intellettuale II",
    format: 'Kindle',
    asin: 'B008UR3KHK',
    submittedDate: '8 agosto 2012',
  },
  {
    title: "L'Arte Intellettuale",
    format: 'Kindle',
    asin: 'B008UFIACC',
    submittedDate: '7 agosto 2012',
  },
  {
    title: 'Il Segreto Mitologico',
    format: 'Kindle',
    asin: 'B008NAGT2M',
    submittedDate: '20 luglio 2012',
  },
  {
    title: "La Terapia dell'Aria",
    format: 'Kindle',
    asin: 'B008L69132',
    submittedDate: '14 luglio 2012',
  },
  {
    title: 'Amore Alchemico',
    format: 'Kindle',
    asin: 'B008L4141Q',
    submittedDate: '13 luglio 2012',
  },
  {
    title: "L'Opera Celeste",
    format: 'Kindle',
    asin: 'B008KA6R0O',
    submittedDate: '12 luglio 2012',
  },
  {
    title: 'The Celestial Opera',
    format: 'Kindle',
    asin: 'B008KA6PPQ',
    submittedDate: '12 luglio 2012',
  },
];

export const INSTITUTIONAL_SOURCES: InstitutionalSourceItem[] = [
  {
    id: 'mibac',
    title: 'MiBAC — 250 Opere Visive',
    description: '250 opere visive registrate MiBAC. Esposizioni MAXXI & Capodimonte.',
  },
  {
    id: 'maxxi',
    title: 'MAXXI — Museo nazionale delle arti del XXI secolo, Roma',
    description:
      'Esposizioni delle opere visive registrate MiBAC; opere esposte in mostre personali collegate all’indagine teorica e depositate.',
  },
  {
    id: 'capodimonte',
    title: 'Museo di Capodimonte, Napoli',
    description:
      'Esposizioni delle opere visive registrate MiBAC. Il 28/09/2012 al Museo di Capodimonte: arte sincronica, scrittura e pittura automatica (scheda in Timeline).',
  },
  {
    id: 'dds',
    title: "DDS — Discoteca di Stato e Museo dell'Audiovisivo",
    description:
      "Deposito presso la Discoteca di Stato / MAV Museo dell'Audiovisivo il 18/05/2007. Lettera ministeriale del 7 giugno 2007: le due copie in CD-Rom del video «L'arte alchemica» acquisite dalla Discoteca di Stato.",
  },
  {
    id: 'deposito',
    title: 'Deposito Legale — Ministero',
    description:
      'Ministero per i Beni e le Attività Culturali, Servizio II, il 10/11/2005; MiBAC, Direzione Generale Biblioteche e Istituti Culturali, il 04/02/2020. Libri catalogati in OPAC SBN e depositati MiC.',
  },
  {
    id: 'pan',
    title: 'PAN — Palazzo delle Arti, Napoli',
    description:
      'Opere esposte in mostre personali collegate all’indagine teorica al PAN Napoli e depositate.',
  },
];

export const PATENT_CODES: PatentCodeItem[] = [
  {
    title: 'GeniusOm',
    code: 'NA2013A000029 (ITNA20130029A1)',
    details: 'Deposito 22/05/2013, pubblicazione 23/11/2014.',
    url: 'https://patents.google.com/patent/ITNA20130029A1/it?inventor=Luca+Falace',
  },
  {
    title: 'Eco-Tuta Termodinamica',
    code: '202018000003616 (IT201800003616U1)',
    details:
      '24/10/2018; modello di utilità, donazione umanitaria al Movimento Europeo Italia nel marzo 2020.',
    url: 'https://movimentoeuropeo.it/component/content/article/9-uncategorised/948-newsletter-n-7-2020-coronavirus-necessaria-e-urgente-una-risposta-europea',
  },
  {
    title: 'AIC-Sync©',
    code: 'DOI 10.5281/zenodo.17041593',
    details: '2024, deposito Zenodo/CERN (1° settembre 2025).',
    url: 'https://zenodo.org/records/17041593',
  },
  {
    title: 'Aero-Massaggiatore Prokaire',
    code: 'WO2006051414A1',
    details:
      'Deposito internazionale a nome di Viviana Falace e AnnaMaria De Martino; ideazione di Luca Falace, ingegnerizzazione di Lucio Falace.',
  },
  {
    title: 'Raffiche pneumatiche',
    code: 'WO2007/141636',
    details:
      'Deposito internazionale a nome di Viviana Falace e AnnaMaria De Martino.',
  },
  {
    title: 'Aeromassaggiatore — Brevetto UIBM 2004',
    code: 'ITNA20040063A1 (Cod. FDL 0014)',
    details:
      'Deposito 26 marzo 2004, pubblicazione ufficiale 26 settembre 2006. Pannello con micro-ugelli ad aria compressa prodotto in 30 esemplari commerciali.',
    url: 'https://patents.google.com/?inventor=Falace',
  },
];

export const DOCUMENTED_FACTS: DocumentedFact[] = [
  {
    topic: 'Libri',
    detail:
      "50 libri pubblicati dal 2005 a oggi, 46 libri pubblicati prima dell'intelligenza artificiale; 49 monografie OPAC SBN (Biografia 2026).",
  },
  {
    topic: 'Opere',
    detail:
      '250 opere registrate MiC/MiBAC; 150 opere nel fondo fisico, incluse 3 tele giganti; 151 opere pubblicate, archivio storico Altervista.',
  },
  {
    topic: 'Depositi Zenodo/CERN',
    detail:
      '4 depositi con DOI perenni: 17041593 (AIC-Sync©), 17080308 (Campo Unificato Esteso), 17793651 (9 Livelli), 20414984 (Legge S = φ(f), 27 maggio 2026).',
  },
  {
    topic: 'Shark Tank Italia 1 (4 giugno 2015)',
    detail:
      'Luca Falace vincitore della puntata con GeniusOm, affare concluso in onda: 250.000€ per il 70% in prima serata; dossier del programma APPROVED N° 0220150528.',
    url: 'https://it.wikipedia.org/wiki/Shark_Tank_Italia',
    urlLabel: 'Wikipedia — Shark Tank Italia',
  },
  {
    topic: 'Premio Sviluppo Sostenibile Ecomondo 2014',
    detail:
      '6ª edizione, con adesione del Presidente della Repubblica Italiana Giorgio Napolitano.',
    url: 'https://premiosvilupposostenibile.org/edizione-2014/',
    urlLabel: 'Sito Premio Ecomondo 2014',
  },
  {
    topic: 'Tutela della teoria',
    detail:
      'Deposito SIAE Sezione OLAF nel 2004, Ministero Servizio II il 10/11/2005, Discoteca di Stato / MAV il 18/05/2007, MiBAC Osservatorio dello Spettacolo il 27/11/2007, MiBAC DG Biblioteche il 04/02/2020; © dal 2005.',
  },
  {
    topic: '1997 — RAI 2 Uno Mattina',
    detail:
      "Prima intervista sul Sincronismo Creativo e la Pareidolia su rete nazionale in diretta televisiva RAI 2, Uno Mattina: inizio della ricerca dal 1997 ad oggi.",
    url: FONTI_HUB_URLS.unoMattina1997,
    urlLabel: 'Album fotografico RAI 2 Uno Mattina 1997',
  },
  {
    topic: 'Radici familiari (quattro generazioni)',
    detail:
      'Bisnonno inventore (brevetto faro marino 1888); padre Lucio Falace (anni Ottanta–2008, prima lampada a risparmio energetico, Cervelloni 1995, Costanzo 1995); zio Paolo Falace (filmografia 1963–1994); Luca Falace (ricerca dal 1997 ad oggi).',
    url: FONTI_HUB_URLS.reelFamiglia,
    urlLabel: 'Reel storia della famiglia (4 maggio 2025)',
  },
  {
    topic: 'Composizioni musicali',
    detail:
      '40 composizioni pubblicate da editori USA americani. Restano distinti i depositi SIAE Sezione OLAF di libri e teoria.',
  },
  {
    topic: 'Fondazione AIC (2024)',
    detail:
      'Inaugurata il 24 ottobre 2024 a Villa Scipione, Napoli. La Fondazione AIC è distinta dal futuro Progetto Fondazione Falace delle Attività Intellettive Creative AIC.',
  },
];

export const DOC_EPISODES_30: DocEpisodeSummary[] = [
  { num: 1, title: 'Meccanica Quantistica: Il Sincronismo Creativo', subtitle: 'Monologo di Wolfgang Pauli sul Sincronismo Creativo di Luca Falace' },
  { num: 2, title: 'Crisi e Conflitti', subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 3, title: "L'Effetto Pauli", subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 4, title: 'Mandala e Scarabei', subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 5, title: 'I Livelli', subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 6, title: 'Sistema e Campo', subtitle: 'Sistema, Campo e Coscienza: I limiti del Riduzionismo Elettrostatico' },
  { num: 7, title: 'Pauli: Introduzione alla seconda parte', subtitle: 'La Soglia del Campo Unificato. Il Paradosso del Campo Cosciente' },
  { num: 8, title: "Il Premio Nobel: Il Principio di Esclusione e l'Invisibile", subtitle: 'La Soglia del Campo Unificato' },
  { num: 9, title: 'Il Principio di Inclusione: Lo Scambio di Favori', subtitle: 'La Soglia del Campo Unificato' },
  { num: 10, title: 'Il Principio di Esclusione: La Stabilità della Materia', subtitle: 'La legge costitutiva che impedisce il collasso degli atomi' },
  { num: 11, title: 'Sintesi Contemplativa', subtitle: "Sintesi essenziale dell'arco storiografico e introduzione di W. Pauli" },
  { num: 12, title: 'Due elettroni, stesso orbitale', subtitle: 'La dicotomia spin-opposizione come legge di inclusione relazionale' },
  { num: 13, title: 'Pauli presenta la storia di Satyendra Nath Bose', subtitle: 'Il genio di Calcutta riconosciuto da Albert Einstein' },
  { num: 14, title: 'Introduzione alla Teoria del Campo Unificato di Luca Falace', subtitle: 'Nel quasi centenario di Copenaghen' },
  { num: 15, title: 'Il Dibattito di Copenaghen', subtitle: "Il Quinto Congresso Solvay del 1927 e l'imposizione di Bohr" },
  { num: 16, title: 'La Verità di Einstein e la Forzatura di Copenaghen', subtitle: 'Perché Albert non riuscì a completare la Teoria del Campo Unificato' },
  { num: 17, title: 'La Meccanica Quantistica esiste grazie a Einstein', subtitle: 'Planck, Einstein e le origini della Meccanica Quantistica' },
  { num: 18, title: "L'evoluzione dei blocchi: Copenaghen vs. Realisti", subtitle: 'La frattura epistemologica del Novecento' },
  { num: 19, title: 'Sintesi Storica', subtitle: 'EPR, Gatto di Schrödinger, De Broglie-Bohm e John Bell' },
  { num: 20, title: 'La Soluzione Sepolta e la Verità di Bell', subtitle: "L'entanglement reale confuta Copenaghen e corrobora Einstein" },
  { num: 21, title: 'Il Gatto di Schrödinger', subtitle: 'La satira farsesca e la verità storica' },
  { num: 22, title: "Dirac: L'uomo senza tempo", subtitle: "Il problema delle energie negative e la nascita dell'antimateria" },
  { num: 23, title: 'De Broglie-Bohm: La Soluzione Realista Sepolta', subtitle: "L'onda pilota, la dissidenza e la riscoperta deterministica" },
  { num: 24, title: 'Bell e gli Esperimenti: La Prova Empirica', subtitle: 'Il teorema di John Bell e la confutazione della località isolata' },
  { num: 25, title: 'Il confine della Meccanica Quantistica nello Spazio Umano', subtitle: 'Cosa la fisica atomica non può spiegare della Coscienza' },
  { num: 26, title: 'Il Campo Unificato di Coscienza Herziano (AIC-EC-HZ)', subtitle: 'La Teoria Completa ed i biosensori democratici' },
  { num: 27, title: 'Il paradosso Solvay-Manhattan: Einstein e Bohr', subtitle: 'Dal duello del 1927 al Progetto Atomico del 1945' },
  { num: 28, title: 'Il Sincronismo Creativo diventa Misurabile', subtitle: "14 Febbraio 2014 – L'esperimento di coppia con caschetti EEG" },
  { num: 29, title: 'Keely, Tesla, Monroe e il Sincronismo Creativo', subtitle: 'La convergenza storiografica dei tre pilastri indipendenti' },
  { num: 30, title: 'Genesi, Metodologia e Regia del Documentario', subtitle: 'Il connubio tra AI, Storia, Scienza e Scrittura' },
];

export const MATH_STATIONS_5: MathStation[] = [
  {
    num: 1,
    title: "Estensione dell'Equazione di Dirac (Il Permesso Quantistico)",
    formula: '[iγμ ∂μ - m - gφ - fφγ5 - hφσμνFμν] ψ = 0',
    explanation:
      "L'osservatore è parte integrante della dinamica della particella; modula massa, fase e spin tramite accoppiamento scalare, pseudoscalare e tensoriale.",
  },
  {
    num: 2,
    title: 'Estensione delle Equazioni di Maxwell (Il Vettore di Uscita)',
    formula: '∇ × E = -∂B/∂t - β∇φ  ·  ∇ × B = μ0J + μ0ε0 ∂E/∂t + γ∇φ',
    explanation:
      'I gradienti del campo creativo φ introducono correnti di sfasamento (β∇φ, γ∇φ) che propagano la coerenza psicofisica come segnale elettromagnetico reale.',
  },
  {
    num: 3,
    title: "Tensore di Estensione di Einstein (Il Peso dell'Intenzione)",
    formula: 'Gμν + Λgμν = κ(Tμν + Tφμν)',
    explanation:
      'Il campo scalare φ è integrato nel tensore energia-impulso dello spaziotempo, modellando l’intenzione focalizzata come contributo fisico locale.',
  },
  {
    num: 4,
    title: "La Funzione di Risonanza φ(f) (La Firma dell'Operatore)",
    formula: 'φ(f) = Σi [αi · sin(2π f ti + θi) + βi · e^-γi ti]',
    explanation:
      'Firma frequenziale composita delle oscillazioni cardiache (fc ≈ 7 Hz), beta (fb ≈ 12–30 Hz) e gamma (fγ > 40 Hz): f = √(fc² + fb² + fγ²).',
  },
  {
    num: 5,
    title: 'La Legge di Risonanza Sincronica (Il Sigillo Operativo)',
    formula: 'S = φ(f)  ·  S(Δt) = φ(f, t0 ± Δt)',
    explanation:
      'La sincronicità manifesta (scala 1–9) converge con l’attivazione della risonanza biologica secondo l’elettrodinamica simmetrica di Wheeler-Feynman.',
  },
];

export const FONDAZIONE_AIC_ORIGIN_SECTIONS = [
  'Documenti Atto e Statuto — Business Model',
  'Sintesi Progetto Originario (Volume III)',
  'Il Libro Depositato dal Notaio (Pre-Atto, 127 pp.)',
  'Progetto Sede & Layout Interni 3D',
  'Le Origini e il Sincronismo Creativo',
  'Estratti Atto Notarile & Statuto (settembre 2024)',
  'Le Attività Didattiche e Accademiche (40 Corsi)',
  'Cineteca Privata & Documentari (13 video)',
  'Il Registro dei Membri della Fondazione (2023–2024)',
  'Il Patrimonio Fondativo & Perizie di stima',
  'Il Libro — Sincronismo Creativo (487 pp.)',
  'Il Club Genius (Gardner & Torrance)',
  'Proprietà Intellettuale & Copyright',
  'Genesi della Fondazione & Le Radici di un Sogno',
  'Ripartizione Arte, Scienza e 8 Divisioni Editoriali',
  'Museo Virtuale & Modalità Economiche (2022)',
  'Etica del Portale & Statuto Originario 2005',
  'Il Polo Museale & C.S.E.P. (Centro Studi)',
  'Donazione & Canali di Supporto Artistico (2022)',
];

export const VERIFICATION_LEVELS: VerificationLevel[] = [
  {
    code: 'A',
    description:
      'Documento primario o registro ufficiale citato (OPAC SBN, registri brevettuali, record Zenodo).',
  },
  {
    code: 'B',
    description:
      "Fonte documentale interna o archivio dell'autore (archivio storico, schede documentali, cataloghi interni).",
  },
  {
    code: 'C',
    description:
      "Tradizione familiare e archivio dell'autore (tradizione familiare e archivio).",
  },
];
