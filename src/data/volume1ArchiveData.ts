// Dati integrativi mancanti estratti da:
// Archivio Integrale dei Portali 1, 2 e 4 — Volume 1 di 6 (Sezioni 1–14, 83 pp.)
// Nota: integra esclusivamente le voci non già presenti nel sito, senza sostituire i contenuti esistenti.

export interface Volume1Equation {
  num: number;
  category: string;
  name: string;
  formula: string;
  description: string;
  linkage: string;
}

export interface Volume1SyncBiometric {
  level: number;
  name: string;
  band: string;
  coherence: string;
  rmssd: string;
  formula: string;
  description: string;
}

export interface Volume1Outcome {
  num: number;
  title: string;
  formula?: string;
  description: string;
}

export interface Volume1CycleStage {
  num: number;
  stage: string;
  element: string;
}

export interface Volume1BioTransducer {
  title: string;
  description: string;
}

export interface Volume1ResonanceState {
  title: string;
  description: string;
}

export interface Volume1PatternNode {
  num: number;
  title: string;
  subtitle: string;
  description: string;
}

export interface Volume1ComparativeModel {
  author: string;
  theory: string;
  period: string;
  synthesis: string;
}

export interface Volume1FdlItem {
  group: string;
  code: string;
  title: string;
  status?: string;
}

export interface Volume1LicensingMode {
  title: string;
  description: string;
}

export interface Volume1BusinessEvent {
  date: string;
  title: string;
  venue: string;
  description: string;
}

export const VOLUME1_EQUATIONS: Volume1Equation[] = [
  {
    num: 1,
    category: 'Fisica Teorica',
    name: 'Legge di Potenza Sincronica',
    formula: 'S = k · L^α',
    description:
      'Prima formalizzazione quantitativa: la sincronicità manifesta S è proporzionale al potenziale del campo scalare indotto L elevato ad α.',
    linkage: 'Introduce la variabile L che muterà nel potenziale cosmico scalare φ nei Volumi II e III.',
  },
  {
    num: 2,
    category: 'Ingegneria dei Sistemi',
    name: 'Definizione Operativa della Coerenza',
    formula: 'L = Σ_i AIC_i',
    description:
      'La coerenza mentale totale L è determinata dalla somma scalare di tutte le Attività Intenzionali Coerenti (AIC) attivate.',
    linkage: 'Fornisce il fattore L per la soglia di sintonizzazione critica θ.',
  },
  {
    num: 3,
    category: 'Ingegneria dei Sistemi',
    name: 'Funzione di Soglia Critica',
    formula: 'f(L) = 1 / (1 + e^-γ(L-θ))',
    description:
      'Regola la barriera energetica critica θ: al di sotto di θ la sincronicità indotta rimane silente; superato θ, cresce esponenzialmente.',
    linkage: "Corrisponde al livello di riduzione della resistenza bioelettrica critica nell'emisfero sinistro.",
  },
  {
    num: 4,
    category: 'Biofisica',
    name: 'Allineamento Tripartito PEA',
    formula: 'S = k · (P · E · A)^α',
    description:
      'Formula demoltiplicativa: la sincronicità si azzera se uno solo dei vettori biologici — Pensiero (P), Emozione (E) o Azione (A) — è nullo.',
    linkage: "Anticipa il prodotto coerenza micro-elettroencefalografica (Im) per il campo cardiaco (Bc) del MAEE.",
  },
  {
    num: 5,
    category: 'Biofisica',
    name: 'Coerenza Quantistica Biologica',
    formula: 'Q = (C_card + C_EEG) / 2',
    description:
      "Calcola la media vettoriale normalizzata tra la coerenza armonica cardiaca (HRV) e l'allineamento cerebrale (EEG).",
    linkage: 'Fornisce il valore Q impiegato nel calcolo del Picco Creativo massimo nel Vol. III.',
  },
  {
    num: 6,
    category: 'Biofisica',
    name: 'Resistenza del Lobo Sinistro',
    formula: 'R = 1 - 1/L',
    description:
      'Modellizza la progressiva saturazione e il superamento del filtro logico-analitico cerebrale al crescere del potenziale coerente L.',
    linkage: 'Corrisponde alla diminuzione del 40% della barriera critica indotta dai stimoli sensoriali nel protocollo.',
  },
  {
    num: 7,
    category: 'Fisica Relativistica',
    name: 'Emergenza Temporale del Segnale',
    formula: 'Δt ≈ 1 / S',
    description:
      "Il tempo di manifestazione fisica Δt è inversamente proporzionale all'intensità del campo di risonanza coesivo.",
    linkage: 'Anticipa l’equazione temporale relativistica finale S(Δt) = φ(f, t0 ± Δt).',
  },
  {
    num: 12,
    category: 'Fisica Relativistica',
    name: 'Momento di Coerenza Integrale',
    formula: 'Mc = ∫ P(t) · E(t) dt',
    description:
      'Calcolo integrale del prodotto dinamico tra Pensiero (P) ed Emozione (E) esteso nel tempo.',
    linkage: 'Introduce la struttura matematica dell’integrale del Meccanismo di Amplificazione Energetica Endogena.',
  },
  {
    num: 14,
    category: 'Elettromagnetismo',
    name: 'Forza Sincronica Vettoriale',
    formula: 'Fs = -∇(AIC)',
    description:
      'La forza dinamica d’induzione è speculare al gradiente spaziale del campo di coerenza generato.',
    linkage: 'Connette il modello alle estensioni elettromagnetiche β∇φ e γ∇φ nelle equazioni di Maxwell.',
  },
  {
    num: 17,
    category: 'Elettromagnetismo',
    name: 'Il Quanto Sincronico (Vol. I)',
    formula: 'US_min = h_s',
    description:
      'Sancisce l’interazione minima fondamentale di fluttuazione al di sotto della quale gli eventi rimangono scollegati (analogia Planck).',
    linkage: 'Si evolve nello scalare relativistico misurato Tr(C)/Δt del Vol. II.',
  },
  {
    num: 18,
    category: 'Fisica Relativistica',
    name: "Tensore dell'Energia Creativa",
    formula: 'C_μν',
    description:
      "Matrice tensoriale 4×4 che mappa l'influenza della coscienza dell'operatore attraverso tutte le componenti dello spazio-tempo.",
    linkage: 'Alimenta il termine sorgente d’energia-impulso aggiuntivo T^φ_μν nelle formule di campo di Einstein.',
  },
  {
    num: 21,
    category: 'Fisica Relativistica',
    name: 'Fattore Temporale Lorentz-Falace',
    formula: 'γ_f = 1 / √(1 - Q²)',
    description:
      "Fattore di dilatazione relativistica: all'avvicinarsi della coerenza biologica Q al limite unitario (100%), la percezione temporale diverge.",
    linkage: 'Collega la coerenza cerebrale Q alle tutele spazio-temporali della firma hertziana f.',
  },
  {
    num: 22,
    category: 'Fisica Relativistica',
    name: 'Metrica Spazio-Temporale Modificata',
    formula: 'ds² = g_μν dx^μ dx^ν + φ(AIC)',
    description:
      "La metrica quadratica di Minkowski viene influenzata geometricamente dal contributo scalare dell'intenzione φ.",
    linkage: 'Viene esteso e formalizzato nel Tensore d’Energia Creativa relativistico completo.',
  },
  {
    num: 23,
    category: 'Elettromagnetismo',
    name: 'Definizione del Campo Scalare EC',
    formula: 'φ = ∫ AIC(t) dt',
    description:
      "Il campo scalare φ è definito come l'accumulo (integrale temporale) delle Attività Intellettive Creative (AIC) proiettate dall'operatore.",
    linkage: 'Funge da sorgente fondamentale nelle estensioni di Einstein, Dirac, Maxwell e S = φ(f).',
  },
  {
    num: 28,
    category: 'Fisica Relativistica',
    name: 'Equazioni di Campo di Einstein-Falace',
    formula: 'G_μν + Λg_μν = κ(T_μν + T^φ_μν)',
    description:
      "Integrazione del Tensore di Energia Creativa T^φ_μν nelle equazioni di campo d'Einstein.",
    linkage: 'Stazione 3 della Catena di Prova.',
  },
  {
    num: 29,
    category: 'Fisica Teorica',
    name: 'Equazione di Dirac-Falace',
    formula: '[iγ^μ ∂_μ - m - gφ]ψ = 0',
    description:
      "Introduzione del potenziale scalare φ come termine di accoppiamento diretto di massa nell'equazione relativistica dell'elettrone.",
    linkage: 'Stazione 1 della Catena di Prova Matematica: «Il Permesso Quantistico».',
  },
  {
    num: 33,
    category: 'Elettromagnetismo',
    name: 'Legge di Gauss-Falace (Elettrostatica)',
    formula: '∇ · E = ρ/ε_0 + αφ',
    description:
      "Modifica della prima equazione di Maxwell: il potenziale dell'intenzione φ agisce come densità di carica aggiuntiva.",
    linkage: 'Alimenta i parametri del segnale bio-EM in uscita dal corpo (Stazione 2).',
  },
  {
    num: 35,
    category: 'Elettromagnetismo',
    name: 'Induzione di Faraday-Falace',
    formula: '∇ × E = -∂B/∂t - β∇φ',
    description:
      "Il gradiente spaziale del campo di intenzione ∇φ agisce come forza elettromotrice rotazionale generando onde elettromagnetiche.",
    linkage: 'Stazione 2 della Catena di Prova: forma con la 36 il «Vettore di Uscita Hertziano».',
  },
  {
    num: 36,
    category: 'Elettromagnetismo',
    name: 'Legge di Ampère-Maxwell-Falace',
    formula: '∇ × B = μ_0 J + μ_0 ε_0 ∂E/∂t + γ∇φ',
    description:
      "Il termine correttivo γ∇φ descrive la perturbazione del campo magnetico locale determinata dall'intenzione calibrata.",
    linkage: 'Stazione 2 della Catena di Prova: definisce biologicamente la firma in coerenza con il sintonizzatore cardiaco.',
  },
  {
    num: 43,
    category: 'Fisica Teorica',
    name: 'La Legge di Risonanza Sincronica',
    formula: 'S = φ(f)',
    description:
      "La classe di sincronicità manifesta S è la risultante diretta della risonanza del campo φ alla frequenza oscillatoria f dell'operatore.",
    linkage: 'Equazione maestra del Volume III attraverso tutti i 9 Livelli hertziani.',
  },
  {
    num: 48,
    category: 'Biofisica',
    name: 'Risonanza Molecolare EHF-DNA',
    formula: 'f_DNA ≈ 51.625 GHz (±100 MHz)',
    description:
      'Stabilisce la frequenza millimetrica (EHF) di risonanza molecolare del DNA a 51.625 GHz (±100 MHz).',
    linkage: 'Target biologico primario della trasduzione energetica del Livello 9.',
  },
  {
    num: 52,
    category: 'Biofisica',
    name: "Velocità dell'Onda Spinale CSF",
    formula: 'vp = √(B / ρ) ≈ 300 m/s',
    description:
      "La velocità dell'onda di micro-pressione nel liquido cerebrospinale (CSF) spinale risonante viaggia a circa 300 m/s.",
    linkage: 'Alimenta il Meccanismo di Trasduzione Biomeccanica MAEE (Formula 62).',
  },
  {
    num: 53,
    category: 'Biofisica',
    name: 'Effetto Piezoelettrico Osseo Vertebrale',
    formula: 'P_piezo = d_ij · σ_j',
    description:
      'La pressione meccanica σ_j esercitata dai muscoli della colonna vertebrale viene tradotta in carica elettrica dal cristallo osseo piezoelettrico.',
    linkage: "Fornisce lo stimolo elettrico spinale per l'attivazione della bobina toroidale cardiaca.",
  },
  {
    num: 62,
    category: 'Ingegneria dei Sistemi',
    name: 'Equazione d’Uscita Energetica del MAEE',
    formula: 'E_out(t) = η ∫ [I_m(t) · B_c(t)] dt',
    description:
      "L'energia in uscita del Meccanismo di Amplificazione Energetica Endogena è il prodotto tra correnti EEG (Im) e campo toroidale cardiaco (Bc).",
    linkage: 'Accelera il rate dφ/dt del campo scalare d’intenzione localizzato.',
  },
  {
    num: 68,
    category: 'Biofisica',
    name: "Allineamento d'Onda Biometrico",
    formula: 'R_phase = ∫ [ECG(t) · EEG(t)] dt',
    description:
      "Mappatura matematica dell'allineamento di fase cardio-encefalografico nell'esperimento EEG 2014.",
    linkage: 'Collega i dati empirici alla coerenza emisferica sincronizzata.',
  },
  {
    num: 83,
    category: 'Fisica Teorica',
    name: 'Probabilità d’Induzione del Livello 9 (Boltzmann)',
    formula: 'P(L9) = e^(-E_c / kT)',
    description:
      "La probabilità di attingere alla non-dualità sincronicistica segue la distribuzione termodinamica d'attivazione in base all'energia di coerenza Ec.",
    linkage: "Chiusura finale dell'Appendice Tecnica del Volume III della Trilogia.",
  },
];

export const VOLUME1_SYNC_BIOMETRICS: Volume1SyncBiometric[] = [
  {
    level: 1,
    name: 'Coincidenza Semplice',
    band: 'Delta: 0.5–4 Hz',
    coherence: 'Coerenza < 30%',
    rmssd: 'RMSSD < 20 ms',
    formula: 'Probabilità Casualità',
    description: 'Percezione iniziale di eventi paralleli non intenzionali.',
  },
  {
    level: 2,
    name: 'Risonanza Empatica',
    band: 'Theta: 4–8 Hz',
    coherence: 'EEG Theta > 50%',
    rmssd: 'RMSSD: 20–35 ms',
    formula: 'Coerenza Inter-personale',
    description:
      "Connessioni emotive, mentali o psichiche repentine tra soggetti. Rilevata nell'esperimento EEG 2014.",
  },
  {
    level: 3,
    name: 'Sincronismo Creativo',
    band: 'Alpha: 8–12 Hz',
    coherence: 'Alpha coerente',
    rmssd: 'RMSSD: 35–45 ms',
    formula: 'S = φ(f) artistica',
    description:
      "Convergenza intenzionale di accadimenti paralleli indotta o catalizzata mediante l'atto d'arte o scrittura.",
  },
  {
    level: 4,
    name: 'Campo Attivo',
    band: 'Beta Bassa: 12–20 Hz',
    coherence: 'EEG Coerenza > 50%',
    rmssd: 'RMSSD: 45–55 ms',
    formula: 'Propagazione d’attenzione',
    description:
      "Propagazione dell'influenza intenzionale generata tramite produzione intellettiva continuativa ad alta frequenza.",
  },
  {
    level: 5,
    name: 'Sincronicità Operativa (Brevettuale)',
    band: 'Beta Alta + cardiaco',
    coherence: 'LF / HF = 1:1 bilanciato',
    rmssd: 'RMSSD > 55 ms',
    formula: 'Invenzione GeniusOm',
    description:
      'Convergenza d’intuito utile a risolvere enigmi meccanici e funzionali (sviluppo brevetti e tutele legali).',
  },
  {
    level: 6,
    name: 'Sincronicità Generativa',
    band: 'Beta + Schumann 7.83 Hz',
    coherence: 'Interemisferica > 70%',
    rmssd: 'RMSSD > 60 ms',
    formula: 'Accoppiamento EEG/HRV',
    description:
      'Accoppiamento di risonanze biologiche (EEG, HRV) con riscontri pratici e invenzioni fisiche.',
  },
  {
    level: 7,
    name: 'Sincronicità Magnetica (Imprenditoriale)',
    band: 'Gamma + 7 Hz',
    coherence: 'Coerenza Gamma > 0.7',
    rmssd: 'RMSSD > 65 ms',
    formula: 'Shark Tank Attraction €250k',
    description:
      "Attrazione oggettiva e amplificata delle risorse di sostegno e d'investimento finanziario (es. Shark Tank €250k).",
  },
  {
    level: 8,
    name: 'Campo Unificato',
    band: 'Gamma + Schumann',
    coherence: 'Coerenza > 85%',
    rmssd: 'RMSSD > 70 ms',
    formula: 'Ibridazione Alte/Basse Hz',
    description:
      'Integrazione consapevole tra frequenze quantistiche (alte) e bio-frequenze umane (basse) nello stesso spettro Hz.',
  },
  {
    level: 9,
    name: 'Sincronicità Cosmica',
    band: 'Gamma + Schumann 7.83 Hz',
    coherence: 'Interemisferica > 90% stabile',
    rmssd: 'RMSSD > 75 ms stabile',
    formula: 'S = φ(f) cosmica',
    description:
      "Allineamento totale con dissoluzione del tempo lineare, risonanze coerenti di Schumann a 7.83 Hz con l'ordine implicito cosmico.",
  },
];

export const VOLUME1_OUTCOMES_10: Volume1Outcome[] = [
  {
    num: 1,
    title: "Formalizzazione dell'Intento (AIC)",
    description:
      "Modellizzazione dell'attività cognitiva non come epifenomeno, ma come flusso informativo quantificabile e sorgente di campo energetico.",
  },
  {
    num: 2,
    title: "Derivazione dell'Unità Sincronica (US)",
    formula: 'US = Tr(C) / Δt',
    description:
      'Definizione matematica della sincronicità vissuta come grandezza fisica misurabile in base alla traccia del tensore creativo diviso il fattore tempo.',
  },
  {
    num: 3,
    title: 'Postulazione del Potenziale Scalare (φ)',
    formula: 'φ = ∫ AIC(t) dt [Formule 23, 41–42]',
    description:
      "Potenziale non-elettromagnetico generato dall'integrazione temporale continuativa delle intenzioni focalizzate.",
  },
  {
    num: 4,
    title: 'Estensione della Metrica di Einstein',
    description:
      "Integrazione del Tensore di Energia Creativa T^φ_μν all'interno del tensore energia-impulso delle equazioni d'Einstein.",
  },
  {
    num: 5,
    title: 'Riformulazione Maxwell (Estensione di Maxwell)',
    description:
      'Introduzione dei gradienti β∇φ e γ∇φ che descrivono l’induzione di correnti elettromagnetiche a partire dal potenziale psicofisico φ.',
  },
  {
    num: 6,
    title: 'Meccanismo di Trasduzione Bio-Meccanica (MAEE)',
    description:
      'Spiegazione della piezoelettricità della colonna vertebrale e della risonanza del liquido cerebrospinale come antenna di proiezione.',
  },
  {
    num: 7,
    title: 'Mappatura della Risonanza EHF-DNA',
    description:
      'Puntualizzazione dello spettro a 51.625 GHz (±100 MHz) come punto di aggancio fisico molecolare con le cellule.',
  },
  {
    num: 8,
    title: 'Modellizzazione della Quantizzazione della Realtà',
    formula: 'ΔS = φ(f2) - φ(f1) [Formule 79–83]',
    description:
      'La sincronicità evolve per salti discreti di frequenza — i 9 Livelli della scala — analogamente agli orbitali atomici di Bohr.',
  },
  {
    num: 9,
    title: 'Algoritmo d’Induzione Coerente AIC-Sync©',
    formula: 'S(t) = L / (1 + e^-k(t-t0))',
    description:
      'Funzione logistica ricorsiva che calcola il Picco Creativo e attiva la risonanza biostatistica coerente degli operatori.',
  },
  {
    num: 10,
    title: "L'Unificazione del Campo S = φ(f)",
    description:
      'Legge unificata: coincidenze e risonanze fisiche rispondono deterministicamente alle sintonizzazioni hertziane biologiche.',
  },
];

export const VOLUME1_CYCLE_7_STAGES: Volume1CycleStage[] = [
  { num: 1, stage: 'Segnale', element: 'Sincronicità Percepita' },
  { num: 2, stage: 'Algoritmo', element: 'Attivazione Intenzionale AIC' },
  { num: 3, stage: 'Puntamento', element: 'Allineamento Mente-Cuore' },
  { num: 4, stage: 'Mappa', element: 'Campo Informazionale φ' },
  { num: 5, stage: 'Potenza', element: 'Spinta EM Spinale MAEE' },
  { num: 6, stage: 'Vettore', element: 'Risonanza 51.625 GHz DNA' },
  { num: 7, stage: 'Output', element: 'Manifestazione Indotta Classe S (Ciclo chiuso)' },
];

export const VOLUME1_BIO_TRANSDUCERS: Volume1BioTransducer[] = [
  {
    title: 'Il Cuore Toroidale',
    description:
      'Generatore elettromagnetico più potente del corpo umano (campo toroidale > 5.000× quello cerebrale; J.A. Armour 1991: circa 40.000 neuroni autonomi). La stabilizzazione cardiaca-aortica a 7 Hz ± 0.1 Hz aggancia la risonanza Schumann terrestre (7.83 Hz). Raggio d’emissione indicato: 2.5–3.0 m.',
  },
  {
    title: 'Il Cristallo Spinale',
    description:
      "La colonna vertebrale si comporta come un sensore piezoelettrico risonante: i muscoli paravertebrali esercitano pressioni sulle ossa spinali generando micro-tensioni (P_piezo = d_ij · σ_j) che modulano l'onda nel liquido cerebrospinale (CSF ≈ 300 m/s).",
  },
  {
    title: "L'Antenna del DNA",
    description:
      'Il DNA molecolare funge da risuonatore elettromagnetico a frequenza millimetrica (EHF) attorno a 51.625 GHz (±100 MHz), interfacciando i segnali neurali coerenti con la scala cellulare.',
  },
];

export const VOLUME1_TECH_PARAMS = [
  { label: 'EEG Coherence (Fp1-Fp2 Phase Alignment)', value: '92.4% (Target >90%)' },
  { label: 'Cardiac HRV Harmonic Index (LF/HF Ratio)', value: '1.02 Balanced (Optimal 1:1)' },
  { label: 'DNA Helix resonant feedback', value: '51.625 GHz' },
  { label: 'Left-Hemisphere analytical bypass', value: '40.2% (Target -40%)' },
];

export const VOLUME1_RESONANCE_STATES: Volume1ResonanceState[] = [
  {
    title: 'Risonanza Coerente Estesa',
    description:
      "Onde biologiche alpha cerebrali (8–12 Hz) risuonano in fase geometrica con la portante acustica 432 Hz (riferimento esperimento EEG 2014).",
  },
  {
    title: 'Sincronizzazione Delta Quantistica',
    description:
      'Frequenza biologica profonda (Delta 1.5 Hz) abbinata a portante MHz elevata, dedicata alla fase di elaborazione onirica del campo attivo.',
  },
  {
    title: 'Picco Gamma Attivo (Risoluzione Ingegno)',
    description:
      'Stato cognitivo ad alta elaborazione (Gamma 30–40 Hz) unito alla frequenza solfeggio 528 Hz per lo sblocco operativo e inventivo.',
  },
  {
    title: 'Campo Disperso Standard (Onda Disordinata)',
    description:
      'Fluttuazione ordinaria in bande non coordinate, prima della sintonizzazione tra bande biologiche e portanti.',
  },
];

export const VOLUME1_PATTERNS_6: Volume1PatternNode[] = [
  {
    num: 1,
    title: 'La Legge di Risonanza Biologica: S = φ(f)',
    subtitle: 'S = φ(f) · AIC-EC-HZ',
    description:
      'Connette gli studi sulle risonanze biologiche a bassa frequenza con il Campo Unificato, il Vol. III, l’esperimento EEG 2014 e il brevetto della cuffia portatile.',
  },
  {
    num: 2,
    title: 'Brevetto AIC-SYNC© & I 9 Livelli di Sincronicità',
    subtitle: '9 Levels · Induced Insight Engine',
    description:
      'Esamina il nesso tra il Metodo del Sincronismo Creativo e lo sviluppo industriale del brevetto registrato AIC-SYNC©.',
  },
  {
    num: 3,
    title: 'Ingegneria di Famiglia: GeniusOm & Eco-Tuta',
    subtitle: 'Il padre e Luca Falace · Generational Lineage',
    description:
      'Collega l’eredità scientifica paterna (lampada a risparmio energetico, 1995) con il compattatore GeniusOm e la Eco-Tuta donata per l’emergenza COVID-19.',
  },
  {
    num: 4,
    title: "L'Opera Celeste: Alchimia, Ermetismo e Segno",
    subtitle: 'Alchemical Code · Inner Metamorphosis',
    description:
      "Unisce il romanzo L'Opera Celeste (2005) all'installazione scultorea multi-glifo e ai saggi antropologici sulle divinazioni popolari.",
  },
  {
    num: 5,
    title: 'La Rottura di Copenaghen e il Paradosso Solvay',
    subtitle: 'Anti-Copenhagen · Observer Active Role',
    description:
      'Unisce il Vol. II del Campo Unificato ai quaderni di ricerca del documentario e agli studi sul paradosso EPR e sulla non-località.',
  },
  {
    num: 6,
    title: 'Il Campo Vibrazionale Simpatico dei 432 Hz',
    subtitle: 'Isocronic Wave Emittance · 432 Hz',
    description:
      'Raccorda il saggio «Frequenze Hertziane» alle installazioni quadrifoniche di Capodimonte e San Severo e alle 40 tracce a 432 Hz.',
  },
];

export const VOLUME1_COMPARATIVE_MODELS: Volume1ComparativeModel[] = [
  {
    author: 'John Keely',
    theory: 'Sympathetic Vibratory Physics',
    period: 'XIX Secolo',
    synthesis:
      'Formalizzazione delle risonanze simpatiche strutturali della materia: basi teoriche per la relazione tra vibrazione acustica e materia densa.',
  },
  {
    author: 'Nikola Tesla',
    theory: 'Risonanza Elettromagnetica Estesa',
    period: 'XX Secolo (Inizio)',
    synthesis:
      'Concezione del globo terrestre e della ionosfera come condensatore risonante per la trasmissione coerente di energia.',
  },
  {
    author: 'CIA / Monroe Institute',
    theory: 'Gateway Process / Hemi-Sync',
    period: '1983 (file declassificati)',
    synthesis:
      'Studi declassificati sulla sintonizzazione degli emisferi cerebrali mediante frequenze sonore differenziali (battimenti binaurali).',
  },
  {
    author: 'Dott. Luca Falace',
    theory: 'Modello AIC-EC-HZ',
    period: '2005–2026',
    synthesis:
      'Unificazione strutturata dei campi elettromagnetici quantistici microscopici con le risonanze biologiche (EEG, HRV) nell’asse hertziano continuo, con depositi Zenodo-CERN DOI.',
  },
];

export const VOLUME1_LHCB_RESPONSE_2026 = {
  title: 'Risposta scientifica all’esperimento LHCb sul Barione Ξcc⁺ (Doppiamente Charmato)',
  code: 'Falace_Xicc_v3_2026',
  year: '2026',
  context:
    'La collaborazione scientifica internazionale LHCb presso il CERN di Ginevra ha annunciato la scoperta del barione doppiamente charmato Ξcc⁺. Luca Falace ha elaborato una risposta analitica secondo cui interazione e spin dei quark risponderebbero a relazioni geometriche di risonanza armonica hertziana compatibili con il modello AIC-EC-HZ.',
};

export const VOLUME1_BIBLIOGRAPHY_14: string[] = [
  'Armour, J.A. (1991). Anatomy and function of the intrathoracic neurons regulating the mammalian heart. Neurocardiology.',
  'Aspect, A., Grangier, P., Roger, G. (1982). Experimental Realization of Einstein-Podolsky-Rosen-Bohm Gedankenexperiment. Physical Review Letters, 49(2), 91–94.',
  'Adey, W.R. (1981). Tissue interactions with nonionizing electromagnetic fields. Physiological Reviews.',
  'Bell, J.S. (1964). On the Einstein Podolsky Rosen Paradox. Physics Physique Fizika, 1(3), 195–200.',
  'Bentov, I. (1977). Stalking the Wild Pendulum. Dutton.',
  'Devyatkov, N.D. (1974). Influence of millimeter-band electromagnetic radiation on biological objects. Soviet Physics Uspekhi.',
  'Dirac, P.A.M. (1928). The Quantum Theory of the Electron. Proceedings of the Royal Society A, 117(778), 610–624.',
  'Falace, L. (2005–2026). Trilogia del Campo Unificato AIC-EC: Volumi I, II, III. Brevetto AIC-Sync©. SIAE OLAF / Deposito Legale / DDS Discoteca di Stato.',
  'Oster, G. (1973). Auditory beats in the brain. Scientific American, 229(4), 94–102.',
  'Pribram, K.H. (1991). Brain and Perception: Holonomy and Structure in Figural Processing. Lawrence Erlbaum Associates.',
  'Wheeler, J.A., Feynman, R.P. (1945). Interaction with the Absorber as the Mechanism of Radiation. Reviews of Modern Physics, 17(2–3), 157–181.',
  'Falace, L. (2025). La Teoria del Sincronismo Creativo: Formalizzazione del Campo Unificato Esteso. Zenodo-CERN. DOI: 10.5281/zenodo.17080308.',
  'Falace, L. (2025). Brevetto AIC-Sync© — Un Nuovo Paradigma per la Misurazione e l’Attivazione del Picco Creativo. Zenodo-CERN. DOI: 10.5281/zenodo.17041593.',
  'Falace, L. (2025). I Livelli della Sincronicità: un modello originale per la Teoria del Sincronismo Creativo. Zenodo-CERN. DOI: 10.5281/zenodo.17793651.',
];

export const VOLUME1_REPRESENTATIVE_TRACKS_8: string[] = [
  'Risonanza Isocronica Sincronica — Tono Cardine 432 Hz',
  'Fluttuazione di Fase Alfa 8 Hz — Bio-Sintonizzazione',
  'Il Silenzio del Campo Solvay — Onde Sferiche Coerenti',
  "Oltre Copenaghen — Spettroscopia d'Onda Bianca",
  'Anima Fluida Pt. 1 — Strutturazione Segmentale',
  'Risonanza Schumann 7.83 Hz — Accoppiamento Quantistico',
  'Sincronicità Operativa — Modulazioni Euristiche Delta 3 Hz',
  "L'Equazione dello Specchio di Dirac — Armonizzazione Hertziana",
];

export const VOLUME1_FDL_INVENTIONS_41: Volume1FdlItem[] = [
  { group: 'Tecnologie Magnetiche', code: 'INV-IND-LF-15-12-70-0008-DC1998-DB2005', title: 'Motore Magnetico' },
  { group: 'Tecnologie Magnetiche', code: 'INV-IND-LF-15-12-70-0009-DC1999-DB2005', title: 'Ammortizzatore Magnetico' },
  { group: 'Tecnologie Sferiche', code: 'INV-IND-LF-15-12-70-0010-DC2000-DB2005', title: 'Telesfera' },
  { group: 'Tecnologie Sferiche', code: 'INV-IND-LF-15-12-70-0011-DC2000-DB2005', title: 'Cinesfera' },
  { group: 'Tecnologie Sferiche', code: 'INV-IND-LF-15-12-70-0012-DC2002-DB2005', title: 'Amisfera' },
  { group: 'Tecnologie Sferiche', code: 'INV-IND-LF-15-12-70-0013-DC2002-DB2005', title: 'Temposfera (Campo Magnetico)' },
  { group: 'Tecnologie per il Benessere', code: 'INV-IND-LF-15-12-70-0014-DC2003-DB2005', title: 'Aeromassaggiatore', status: 'BREVETTATO' },
  { group: 'Tecnologie per il Benessere', code: 'INV-IND-LF-15-12-70-0015-DC2003-DB2005', title: 'Guanto Massaggiatore' },
  { group: 'Tecnologie per il Benessere', code: 'INV-IND-LF-15-12-70-0016-DC2003-DB2005', title: 'Aspiromassaggiatore' },
  { group: 'Mobilità Avanzata', code: 'INV-IND-LF-15-12-70-0017-DC1999-DB2007', title: 'Aereo-veicolo a Propulsione Magnetica' },
  { group: 'Mobilità Avanzata', code: 'INV-IND-LF-15-12-70-0018-DC1999-DB2007', title: 'Veicoli Terrestri-Marini a Propulsione Magnetica' },
  { group: 'Nuova Generazione (2018 · GS-AZ8)', code: 'Cod. 0019', title: 'Veicoli Terrestri di Nuova Gen.', status: 'TOP SECRET' },
  { group: 'Nuova Generazione (2018 · GS-AZ8)', code: 'Cod. 0020', title: 'Veicoli Marini di Nuova Gen.', status: 'TOP SECRET' },
  { group: 'Nuova Generazione (2018 · GS-AZ8)', code: 'Cod. 0021', title: 'Abbigliamento di Nuova Gen.' },
  { group: 'Nuova Generazione (2018 · GS-AZ8)', code: 'Cod. 0022', title: 'Calzature di Nuova Gen.' },
  { group: 'Estetica e Benessere', code: 'Cod. 0023', title: 'Soluzione Capelli (usa e getta, varie linee)', status: 'TOP SECRET' },
  { group: 'Estetica e Benessere', code: 'Cod. 0024', title: 'Soluzione Tattoo (usa e getta, varie linee)' },
  { group: 'Estetica e Benessere', code: 'Cod. 0025', title: 'Crema Anti-age' },
  { group: 'Gadget Innovativi', code: 'Cod. 0026', title: 'Penna di Nuova Generazione', status: 'RESERVED' },
  { group: 'Gadget Innovativi', code: 'Cod. 0027', title: 'Ombrello di Nuova Gen. v.1', status: 'TOP SECRET' },
  { group: 'Gadget Innovativi', code: 'Cod. 0028', title: 'Ombrello di Nuova Gen. v.2', status: 'TOP SECRET' },
  { group: 'Gadget Innovativi', code: 'Cod. 0029', title: 'Orologio di Nuova Generazione' },
  { group: 'Tecnologie Avanzate', code: 'Cod. 0030', title: 'Cibernetica — Ingegneria Artificiale' },
  { group: 'Tecnologie Avanzate', code: 'Cod. 0031', title: 'Genetica — Rigenerazione Cellule Umane', status: 'TOP SECRET' },
  { group: 'Brevetto GeniusOm', code: 'INV-IND-LF-15-12-70-0032-DC2010-DBREV2013', title: 'GeniusOm — Macchinario Compattatore Multiplo (ITNA20130029A1)', status: 'BREVETTATO' },
  { group: 'Connessione e Protezione', code: 'Cod. 0033-DC2010', title: 'Macchina Indicatrice di Connessione Sincronica Cerebrale (base AIC-SYNC)' },
  { group: 'Connessione e Protezione', code: 'Cod. 0034', title: 'Eco-Tuta Termodinamica Climatizzata (IT201800003616U1)', status: 'BREVETTATO' },
  { group: 'Abbigliamento Tecnico', code: 'Cod. 0035', title: 'Tuta per Clima Freddo' },
  { group: 'Abbigliamento Tecnico', code: 'Cod. 0036', title: 'Tuta per Clima Caldo' },
  { group: 'Abbigliamento Tecnico', code: 'Cod. 0037', title: 'Caschetto con Maschera Aria Calda' },
  { group: 'Abbigliamento Tecnico', code: 'Cod. 0038', title: 'Guanti con Specchietti' },
  { group: 'Abbigliamento Tecnico', code: 'Cod. 0039', title: 'Scarpe con Ammortizzatori Magnetici' },
  { group: 'Abbigliamento Tecnico', code: 'Cod. 0040', title: 'Tuta per Postura' },
  { group: 'Abbigliamento Tecnico', code: 'Cod. 0041', title: 'Tuta per Potenziamento Forza e Movimenti' },
];

export const VOLUME1_PATENT_LICENSING_3: Volume1LicensingMode[] = [
  {
    title: 'Licenza Commerciale Esclusiva',
    description:
      'Riservata a partner industriali accreditati per la manifattura di massa di GeniusOm Zero Waste o del circuito bio-sensoriale AIC-SYNC©, soggetti ad accordi di riservatezza e royalty.',
  },
  {
    title: 'Uso Scientifico Lab Privato',
    description:
      'Licenze gratuite finalizzate alla ricerca scientifica pura e a sperimentazioni mediche parallele presso laboratori universitari o istituti clinici.',
  },
  {
    title: 'Donazione Morale Umanitaria',
    description:
      "Possibilità di esenzione totale da royalty e donazione volontaria del diritto d'uso a enti governativi o associazioni d'emergenza, sul modello della Eco-Tuta (2020).",
  },
];

export const VOLUME1_ACADEMIC_DETAILS = {
  cfu24: [
    'Pedagogia Speciale e Didattica per l’Inclusione (M-PED/03) — Valutazione: 30/30 con lode',
    'Fondamenti di Didattica per l’Insegnamento nella Scuola Secondaria (M-PED/03)',
    'Antropologia Culturale (M-DEA/01) — Valutazione: 28/30',
  ],
  subjects: [
    'Storia Medievale, Moderna e Contemporanea',
    "Storia dell'Arte Medievale, Moderna e Contemporanea",
    "Metodologia della Storia dell'Arte — Analisi delle forme e metodi di attribuzione",
    'Storia delle tecniche artistiche',
    "Storia dell'Arte nei paesi europei ed extraeuropei",
    "Storia dell'Architettura Contemporanea",
    'Archeologia Industriale',
    'Storia della Musica & Etnologia delle Culture Mediterranee',
  ],
  extraBusinessRoles: [
    'Rappresentanza nel settore dolciario industriale per Concessionaria Bauli (1992–1998)',
    'Fondatore di O.R.O. Edizioni — settore editoriale (2005)',
    'Mediatore in negoziazioni nazionali e internazionali nel settore dei brevetti industriali',
    'Progettazione di supporti espositivi multimediali per Città della Scienza',
  ],
};

export const VOLUME1_BUSINESS_EVENTS_7: Volume1BusinessEvent[] = [
  {
    date: '18–19 ottobre 2013',
    title: 'Convegno Nazionale Capri Confindustria',
    venue: 'Terminal Stazione Marittima, Isola di Capri',
    description: "18° Convegno dei Giovani Imprenditori del Sud di Confindustria («Capri — Diamoci un Taglio»).",
  },
  {
    date: '28–29 novembre 2013',
    title: 'Technologybiz TBIZ 2013',
    venue: 'Stazione Marittima, Napoli',
    description: 'Esposizione e presentazione commerciale di GeniusOm agli operatori della green economy.',
  },
  {
    date: '12–13 maggio 2014',
    title: 'Go Global Now — Innovation Meeting',
    venue: 'Hotel Royal Continental, Napoli',
    description: 'Vertice sul trasferimento tecnologico e sullo sviluppo di startup innovative.',
  },
  {
    date: '12–13 giugno 2014',
    title: 'Confindustria Salerno — 8° Premio Best Practices',
    venue: 'Sede Confindustria Salerno',
    description: "Presentazione tecnica all'8° Premio Best Practices per l'Innovazione.",
  },
  {
    date: '24 giugno 2014',
    title: 'Italian Scouts in the Silicon Valley',
    venue: 'Unione Industriali, Napoli',
    description: 'Esposizione del piano di industrializzazione e scalabilità internazionale di GeniusOm.',
  },
  {
    date: '6–7 novembre 2014',
    title: 'Ecomondo — Premio Sviluppo Sostenibile',
    venue: 'Fiera di Rimini',
    description: 'Conferimento del Premio con formale adesione del Presidente della Repubblica Italiana.',
  },
  {
    date: '04 giugno 2015',
    title: 'Mediaset Italia 1 — Shark Tank Italia',
    venue: 'Studi Televisivi Nazionali Mediaset',
    description: 'Prima serata: offerta conclusa in onda di €250.000 per il 70% delle quote GeniusOm.',
  },
  {
    date: '11 aprile 2017',
    title: 'RAI 2 — I Fatti Vostri (Ufficio Brevetti)',
    venue: 'Studi RAI Via Teulada, Roma',
    description: 'Dimostrazione in diretta nazionale del meccanismo interno di compattazione di GeniusOm.',
  },
];
