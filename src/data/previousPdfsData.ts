export interface PresidioValueItem {
  num: string;
  title: string;
  description: string;
}

export interface StudioFrequenzeTrack {
  code: string;
  title: string;
  description: string;
  rights: string;
}

export interface SintonizzatoreCarrier {
  hz: string;
  label: string;
  binaural: boolean;
}

export interface VolumeIndexEntry {
  page: string;
  title: string;
}

export interface DocSeriesPart {
  part: string;
  status: string;
  live: boolean;
  title: string;
  description: string;
}

export const FONDAZIONE_AIC_SUSPENSION_NOTE = {
  date: '15 marzo 2024',
  title: 'Sospensione temporanea fiduciaria — Fondazione AIC',
  text: 'In data 15 Marzo 2024, con formale provvedimento ad efficacia immediata, il Fondatore Luca Falace ha decretato la totale sospensione temporanea fiduciaria degli organi amministrativi ordinari della Fondazione AIC.',
  rationale:
    '«Tale misura si è resa indispensabile per preservare l’integrità morale ed intellettuale delle opere da infiltrazioni di carattere speculativo-commerciale esterne, sbloccando la transizione notarile e istituzionale verso il nuovo asse fiduciario della Fondazione Falace.»',
  note: 'Nota relativa alla Fondazione AIC (costituita nel 2024 e inaugurata il 24 ottobre 2024 a Villa Scipione, Napoli), tenuta distinta dal progetto futuro della nuova seconda Fondazione Falace delle Attività Intellettive Creative AIC.',
};

export const PRESIDIO_VALUES_3: PresidioValueItem[] = [
  {
    num: '01',
    title: 'Autonomia Scientifica',
    description:
      'Libertà assoluta da condizionamenti mercantili, preservando la ricerca sul Campo Unificato nei canali puri accademici.',
  },
  {
    num: '02',
    title: 'Custodia dell’Ingegno',
    description:
      'Organizzazione permanente e archiviazione legale per certificare la paternità originaria del Dott. Luca Falace.',
  },
  {
    num: '03',
    title: 'Diffusione Democratica',
    description:
      'Distribuzione gratuita ed immediata delle pubblicazioni scientifiche per stimolare insight creativi globali.',
  },
];

export const STUDIO_FREQUENZE_TRACKS_4: StudioFrequenzeTrack[] = [
  {
    code: 'TRACK 01',
    title: 'Cosmic Carrier 432Hz',
    description:
      'Sinfonia ad alta coerenza con oscillatori accoppiati per lo stimolo della risonanza profonda.',
    rights: 'Pubblicazione & Copyright USA',
  },
  {
    code: 'TRACK 02',
    title: 'Solfeggio Harmonic Waves',
    description:
      'Emissione sintonizzata sui toni di risonanza universali del campo bio-fisiologico.',
    rights: 'Pubblicazione & Copyright USA',
  },
  {
    code: 'TRACK 03',
    title: 'Delta Brain Entrainment Synth',
    description:
      'Battimenti isocronici calibrati per il rilassamento profondo e il picco della sincronicità.',
    rights: 'Pubblicazione & Copyright USA',
  },
  {
    code: 'TRACK 04',
    title: 'Sympathetic Resonance Symphonies',
    description:
      'Arrangiamenti orchestrali matematici basati sul rapporto aureo φ e sintonizzazione 432 Hz.',
    rights: 'Pubblicazione & Copyright USA',
  },
];

export const SINTONIZZATORE_CARRIERS_5: SintonizzatoreCarrier[] = [
  { hz: '432 Hz', label: 'Coerenza Cosmica', binaural: false },
  { hz: '528 Hz', label: 'Frequenza Solfeggio', binaural: false },
  { hz: '396 Hz', label: 'Liberazione Campi', binaural: false },
  { hz: '7.83 Hz', label: 'Risonanza terrestre (Binaurale)', binaural: true },
  { hz: '1.5 Hz', label: 'Risonanza Delta Profonda (Binaurale)', binaural: true },
];

export const SINTONIZZATORE_NOTE =
  'Si consiglia l’uso di cuffie stereo per le frequenze contrassegnate come BINAURALI, al fine di udire correttamente i battimenti neuronali differenziali (Symphonic Brainwave Entrainment).';

export const SEDE_AIC_VOLUME2_INDEX_10: VolumeIndexEntry[] = [
  { page: 'p. 1', title: 'Copertina Volume Sede' },
  { page: 'p. 2', title: 'Ingresso & Reception' },
  { page: 'p. 3', title: 'Sala Esposizione Opere' },
  { page: 'p. 4', title: 'Segreteria ed Archivi' },
  { page: 'p. 5', title: 'Aule Corsi Formativi' },
  { page: 'p. 6', title: 'Spazi CDC & Riunioni' },
  { page: 'p. 7', title: 'Uffici Direzionali' },
  { page: 'p. 8', title: 'Metratura e Dettaglio Locali' },
  { page: 'p. 9', title: 'Aree Servizio e Comfort' },
  { page: 'p. 10', title: 'Stile Interni e Illuminazione' },
];

export const RELATED_NOTARIAL_VOLUMES = [
  {
    title: 'Volume II: Layout 3D Sede Fondazione',
    detail: 'Planimetrie dei locali d’accoglienza, CdA, aule e gallerie d’arte (Progetto Metrico & Architettonico Sede AIC, 10 pagine).',
  },
  {
    title: 'Volume III: Manifesto dei 40 Corsi',
    detail: 'Centro d’ascolto prevenzione e catalogazione matematica aule.',
  },
  {
    title: 'Volume IV: Carteggio Storico & Ning',
    detail: 'Archivio digitale originario indicato nel volume con 142.000 iscritti attivi dal 2005 (si conserva invariato anche il dato di oltre 152.000 persone sulla mailing list già presente in pagina).',
  },
];

export const EX_FAIC_CHAPTERS_11: string[] = [
  '1. Proprietà Intellettuale & Copyright AIC',
  '2. Uso Non Autorizzato e Violazioni',
  '3. Atto, Statuto e Nome "AIC"',
  '4. Prove Legali e Registrazioni',
  '5. Collegamenti Pubblici e Anteriorità',
  '6. Metodo & Specifiche dell’Opera',
  '7. Cronologia dello Studio (1997–2024)',
  '8. Conclusioni, Video e Vincoli',
  '9. Biografia & Rivoluzione Operativa',
  '10. Valore, Impatto & Bibliografia',
  '11. Approfondimenti Dettagliati',
];

export const DOC_SERIES_SUMMARY = {
  totalEpisodes: 40,
  uploadedEpisodes: 30,
  uploadingEpisodes: 10,
  note: 'Raccolta degli episodi del documentario «Dietro le quinte della meccanica quantistica» e della «Teoria del Campo Unificato» (40 capitoli storiografici complessivi: 30 episodi attualmente caricati e 10 in corso di caricamento).',
};

export const DOC_SERIES_3_PARTS: DocSeriesPart[] = [
  {
    part: 'PUNTATA 1 / 3',
    status: 'Puntata Live',
    live: true,
    title: 'Puntata 1: Il Dietro le Quinte della Meccanica Quantistica',
    description:
      'La prima parte ufficiale del documentario storiografico. Un viaggio approfondito che indaga le basi, le controversie e la rottura epistemologica delle origini della meccanica quantistica.',
  },
  {
    part: 'PUNTATA 2 / 3',
    status: 'Puntata Live',
    live: true,
    title: 'Puntata 2: Il Velo svelato: il Congresso Solvay 1927',
    description:
      'La seconda parte che ripercorre lo sviluppo storico dal Congresso Solvay del 1927, svelando il dibattito epistemologico e preparando le basi storiche per la Teoria del Campo Unificato.',
  },
  {
    part: 'PUNTATA 3 / 3',
    status: 'In corso di caricamento',
    live: false,
    title: 'Puntata 3: Teoria del Campo Unificato',
    description:
      'Il compimento teorico ed empirico del documentario. Spiegazione dei protocolli biologici e del modello di risonanza armonica dell’operatore umano all’interno del Campo Scalare.',
  },
];
