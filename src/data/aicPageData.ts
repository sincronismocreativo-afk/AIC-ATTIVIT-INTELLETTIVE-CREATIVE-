export interface AicGlossaryEntry {
  label: string;
  query: string;
  description: string;
}

export interface AicGlossaryGroup {
  id: string;
  title: string;
  items: AicGlossaryEntry[];
}

export interface ResearchPhase {
  num: string;
  title: string;
  description: string;
  range: string;
  count: string;
  eraId: '1880' | '1960' | '1980' | '1990' | '2000' | '2010' | '2020' | 'all';
}

export const CONNECTED_PORTALS = [
  {
    num: '1',
    title: 'Portale di Rappresentanza',
    description: 'Sito istituzionale di presentazione del Progetto AIC.',
    url: 'https://progetto-fondazione-falace-aic.lucafalace-official.workers.dev/',
  },
  {
    num: '2',
    title: 'Portale Archivio Storico',
    description: 'Conservazione e ricerca scientifica dal 1996 al 2026.',
    url: 'https://fondazione-falace-1090621905770.europe-west2.run.app/',
  },
  {
    num: '3',
    title: 'Enciclopedia della Fondazione',
    description: 'Indice del sapere AIC, in continua evoluzione verso 80.000 voci.',
    url: 'https://enciclopedia-fondazione-falace.vercel.app/',
  },
  {
    num: '4',
    title: 'Portale Simulativo Humana Hub',
    description: 'Social network culturale internazionale.',
    url: 'https://progetto-portale-fondazione-falace.vercel.app/',
  },
  {
    num: '5',
    title: 'Portale Unico con Flusso Continuo',
    description: 'Archivio digitale dinamico a consultazione interattiva.',
    url: 'https://archivio-fondazione-falace.vercel.app/',
  },
];

export const SIX_PILLARS = [
  {
    num: '01',
    entity: 'MiC / MiBAC (Ministero della Cultura)',
    detail: "Tutela Diritto d'Autore — 250 Opere d'Arte e Libri registrati.",
  },
  {
    num: '02',
    entity: 'UIBM (Ufficio Italiano Brevetti e Marchi)',
    detail: "3 Brevetti d'Invenzione Industriale.",
  },
  {
    num: '03',
    entity: 'OPAC SBN (ICCU Registro Bibliotecario Nazionale) e ISBN',
    detail: '49 Monografie catalogate.',
  },
  {
    num: '04',
    entity: 'CERN Zenodo',
    detail: "Archivio Digitale DOI dell'Unione Europea con indici permanenti.",
  },
  {
    num: '05',
    entity: "Discoteca di Stato — Dds Museo dell'audiovisivo",
    detail: 'Deposito Legale Sonore AIC dal 2007.',
  },
  {
    num: '06',
    entity: 'Museo MAXXI',
    detail: "Catalogazione Contemporanea e tutela dell'anteriorità.",
  },
];

export const AIC_GLOSSARY_GROUPS: AicGlossaryGroup[] = [
  {
    id: 'nome-teoria',
    title: 'Il nome e la teoria',
    items: [
      {
        label: 'AIC',
        query: 'AIC',
        description:
          'Attività Intellettive Creative di Luca Falace: acronimo e logo di sua proprietà — ideazione, creazione e significato.',
      },
      {
        label: 'Attività Intellettive Creative',
        query: 'Attività Intellettive Creative',
        description: "Il nome completo dell'acronimo AIC, la ricerca dal 1997 ad oggi.",
      },
      {
        label: 'Sincronismo Creativo',
        query: 'Sincronismo Creativo',
        description:
          'La teoria degli eventi paralleli e delle sincronicità, dai primi libri al Campo Unificato.',
      },
      {
        label: 'Metodo AIC',
        query: 'Metodo AIC',
        description: 'Sincronismo Creativo: Il Metodo, il volume divulgativo di 488 pagine.',
      },
      {
        label: 'Campo Unificato AIC-EC-HZ',
        query: 'Campo Unificato',
        description:
          'La Teoria del Campo Unificato AIC-EC-HZ, la trilogia e i depositi Zenodo-CERN.',
      },
      {
        label: 'S = φ(f)',
        query: 'S =',
        description: 'La Legge di Risonanza Sincronica del Campo Unificato Hertziano.',
      },
      {
        label: 'AIC-Sync©',
        query: 'AIC-Sync',
        description:
          'Il brevetto AIC-Sync© 2024, deposito Zenodo DOI 10.5281/zenodo.17041593.',
      },
      {
        label: 'Sincronicità',
        query: 'Sincronicità',
        description: 'Le sincronicità studiate, indotte e monitorate nella ricerca AIC.',
      },
      {
        label: 'Archetipi, Simboli, Sincronicità',
        query: 'Archetipi',
        description: 'Archetipi e simboli nei volumi della ricerca, blu, verde e rosso.',
      },
      {
        label: 'Legge di Attrazione',
        query: 'Attrazione',
        description:
          'Nel Sincronismo Creativo la Legge di Attrazione esiste attraverso le sincronicità.',
      },
      {
        label: "L'Opera Celeste",
        query: 'Opera Celeste',
        description: "L'Opera Celeste, il primo volume pubblicato, 2005.",
      },
    ],
  },
  {
    id: 'premi-brevetti',
    title: 'Premi, brevetti e invenzioni',
    items: [
      {
        label: 'Premio Ecomondo 2014',
        query: 'Ecomondo',
        description:
          'Premio Sviluppo Sostenibile a GeniusOm, con adesione del Presidente della Repubblica Italiana: primo su tutti.',
      },
      {
        label: 'Zenodo-CERN',
        query: 'Zenodo',
        description:
          'I quattro depositi Zenodo-CERN con DOI, sullo stesso piano dei brevetti.',
      },
      {
        label: 'Brevetti',
        query: 'Brevetto',
        description: 'I brevetti depositati, tutti con il loro codice.',
      },
      {
        label: 'GeniusOm',
        query: 'GeniusOm',
        description: 'Il compattatore di rifiuti, brevetto NA2013A000029.',
      },
      {
        label: 'Eco-Tuta Termodinamica',
        query: 'Eco-Tuta',
        description:
          'Eco-Tuta Termodinamica Climatizzata, 202018000003616, donata al Movimento Europeo Italia.',
      },
      {
        label: 'Aero-Massaggiatore',
        query: 'Massaggiatore',
        description:
          'Ideazione di Luca Falace, ingegnerizzazione di Lucio Falace, deposito internazionale WO2006051414A1.',
      },
      {
        label: 'Shark Tank Italia',
        query: 'Shark Tank',
        description:
          'Italia 1 e Mediaset, 2015: affare concluso, 250.000 € per il 70% di GeniusOm.',
      },
      {
        label: 'Città della Scienza',
        query: 'Città della Scienza',
        description:
          'Gli esperimenti EEG di Connection e le mostre a Città della Scienza, Napoli.',
      },
      {
        label: 'EEG',
        query: 'EEG',
        description:
          'Gli esperimenti sul sincronismo cerebrale con EEG, empatia di coppia e pubblico partecipante.',
      },
    ],
  },
  {
    id: 'istituzioni-tutela',
    title: 'Istituzioni, depositi e tutela',
    items: [
      {
        label: 'Fondazione AIC',
        query: 'Fondazione AIC',
        description:
          "Fondazione costituita nel 2024 in omaggio a Lucio e Paolo Falace, per promuovere il Metodo AIC attraverso le Attività Intellettive Creative. Tutto blindato allo studio del Dott. Luca Falace, creatore del Metodo AIC.",
      },
      {
        label: 'Fondazione Falace',
        query: 'Fondazione Falace',
        description:
          'Nuovo progetto futuro con il nome di famiglia, sulla base identica della Fondazione AIC: valorizzazione di Lucio Falace e Paolo Falace e promozione del Metodo AIC.',
      },
      {
        label: 'MiC',
        query: 'MiC',
        description:
          'Ministero della Cultura: 250 opere registrate ed esposizioni MAXXI e Capodimonte.',
      },
      {
        label: 'MiBAC',
        query: 'MiBAC',
        description:
          'Ministero per i Beni e le Attività Culturali: i depositi delle opere e dei libri.',
      },
      {
        label: 'DDS — Discoteca di Stato',
        query: 'Discoteca di Stato',
        description:
          "DDS Discoteca di Stato e Museo dell'Audiovisivo: deposito del 18 maggio 2007.",
      },
      {
        label: 'OPAC SBN',
        query: 'SBN',
        description:
          'Il catalogo bibliotecario nazionale italiano: i libri di Luca Falace con date e ISBN.',
      },
      {
        label: 'UIBM',
        query: 'UIBM',
        description: 'Ufficio Italiano Brevetti e Marchi: i brevetti registrati.',
      },
      {
        label: 'SIAE — Sezione OLAF',
        query: 'OLAF',
        description: 'Il deposito della teoria alla SIAE, Sezione OLAF, nel 2004.',
      },
      {
        label: 'MAXXI',
        query: 'MAXXI',
        description:
          'Museo nazionale delle arti del XXI secolo, Roma: esposizioni delle opere registrate MiBAC.',
      },
      {
        label: 'Capodimonte',
        query: 'Capodimonte',
        description:
          'Museo di Capodimonte, Napoli: arte sincronica, scrittura e pittura automatica.',
      },
      {
        label: 'PAN — Palazzo delle Arti',
        query: 'PAN',
        description:
          'PAN Palazzo delle Arti, Napoli: opere esposte in mostre personali e depositate.',
      },
      {
        label: 'ATECO 72.2',
        query: 'ATECO',
        description:
          'Ricercatore Indipendente ATECO 72.2: ricerca e sviluppo sperimentale nelle scienze sociali e umanistiche.',
      },
    ],
  },
  {
    id: 'persone-radici',
    title: 'Persone e radici',
    items: [
      {
        label: 'Dott. Luca Falace',
        query: 'Luca Falace',
        description:
          "Ricercatore Indipendente ATECO 72.2, Storico dell'Arte, Docente, Inventore, Imprenditore, Presidente Onorario Fondazione AIC.",
      },
      {
        label: 'Lucio Falace',
        query: 'Lucio Falace',
        description:
          "Il padre Lucio, la radice della scienza: inventore progettista elettronico e dirigente team Sip e Siemens. Prima lampada al mondo sul risparmio energetico, Maurizio Costanzo su Canale 5, Rai 1 Cervelloni 1995 con Paolo Bonolis e Antonella Clerici.",
      },
      {
        label: 'Paolo Falace',
        query: 'Paolo Falace',
        description: "Lo zio Paolo, la radice dell'arte e della scena, maestro di Luca.",
      },
    ],
  },
];

export const RESEARCH_PHASES: ResearchPhase[] = [
  {
    num: '01',
    title: 'Radici e formazione',
    description:
      'Quattro generazioni di invenzione e tutela: dal bisnonno dei fari marini a Lucio la scienza e Paolo l’arte e la scena; la formazione tecnica e umanistica, le prime apparizioni pubbliche. La storia della famiglia è raccontata nel reel Instagram del 4 maggio 2025, collegato alla scheda del bisnonno.',
    range: '1888–2018',
    count: '10 schede',
    eraId: '1880',
  },
  {
    num: '02',
    title: 'Il mito e il simbolo',
    description:
      "Gli Eventi Paralleli, l'antropologia della divinazione, i primi libri: L'Opera Celeste e Il sincronismo creativo.",
    range: '2004–2023',
    count: '35 schede',
    eraId: '2000',
  },
  {
    num: '03',
    title: 'Depositi e nascita del Sincronismo Creativo',
    description:
      'SIAE OLAF, Ministero, Centro Culturale Arte e Scienza: la tutela documentale e la comunità ARTS STAR.',
    range: '2004–2019',
    count: '9 schede',
    eraId: '2000',
  },
  {
    num: '04',
    title: "L'arte come esperimento",
    description:
      'Capodimonte, San Severo al Pendino, Città della Scienza: le opere come strumenti di verifica.',
    range: '2012–2024',
    count: '8 schede',
    eraId: '2010',
  },
  {
    num: '05',
    title: 'Invenzione e impresa',
    description:
      "Aero-Massaggiatore, GeniusOm, Eco-Tuta: dall'aria compressa a Ecomondo e alla televisione.",
    range: '1998–2025',
    count: '48 schede',
    eraId: '2010',
  },
  {
    num: '06',
    title: 'Connection: il cervello in laboratorio',
    description:
      'Gli esperimenti EEG a Città della Scienza: empatia di coppia e pubblico partecipante.',
    range: '2014–2014',
    count: '3 schede',
    eraId: '2010',
  },
  {
    num: '07',
    title: 'Il Metodo e la Fondazione',
    description:
      'Il Metodo AIC in 488 pagine, AIC-Sync, la Fondazione AIC e il Progetto Fondazione Falace.',
    range: '2017–2026',
    count: '25 schede',
    eraId: '2020',
  },
  {
    num: '08',
    title: 'Il Campo Unificato AIC-EC-HZ',
    description: 'I quattro depositi Zenodo/CERN, la trilogia e la Legge S = φ(f).',
    range: '2018–2027',
    count: '12 schede',
    eraId: '2020',
  },
];

export const INTEGRATED_GUARANTEE_REGISTER = [
  {
    num: '1',
    entity: 'MiC / MiBAC (Tutela & Diritto d’Autore)',
    value: '250 Opere',
  },
  {
    num: '2',
    entity: 'UIBM (Brevetti Ministeriali)',
    value: '3 Brevetti',
  },
  {
    num: '3',
    entity: 'OPAC SBN-ISBN (Catalogazione Libri)',
    value: '50 Libri · 49 Monografie OPAC',
  },
  {
    num: '4',
    entity: 'CERN Zenodo (Archivio Digitale DOI)',
    value: '4 Pubblicazioni',
  },
  {
    num: '5',
    entity: 'Dds Discoteca di Stato (Registrazioni)',
    value: 'Audio & Video',
  },
  {
    num: '6',
    entity: 'Museo MAXXI (Deposito Contemporaneo)',
    value: 'Opere Catalogate',
  },
];
