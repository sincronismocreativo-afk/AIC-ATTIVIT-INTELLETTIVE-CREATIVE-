export interface HumanaPrinciple {
  id: number;
  title: string;
  text: string;
}

export interface HumanaDivisionItem {
  id: string;
  desc: string;
}

export interface HumanaDivision {
  code: string;
  title: string;
  items: HumanaDivisionItem[];
}

export interface HumanaCourse {
  id: number;
  name: string;
  desc: string;
  cat: string;
}

export const HUMANA_HUB_PRINCIPLES: HumanaPrinciple[] = [
  {
    id: 1,
    title: 'Natura e Rispetto',
    text: "L'amore ed il rispetto verso la natura e tutti gli esseri viventi.",
  },
  {
    id: 2,
    title: 'Libertà e Fratellanza',
    text: 'La libertà, il rispetto e la fratellanza tra gli uomini e le rispettive tradizioni popolari.',
  },
  {
    id: 3,
    title: 'Ricerca e Studio',
    text: 'La ricerca della conoscenza attraverso il continuo studio.',
  },
  {
    id: 4,
    title: 'Pensiero Creativo',
    text: 'Il pensiero creativo intellettuale in tutte le sue infinite forme e tradizioni culturali.',
  },
  {
    id: 5,
    title: 'Evoluzione Umana',
    text: "La valorizzazione del pensiero creativo a scopo benefico per l'evoluzione ed il benessere dell'uomo.",
  },
  {
    id: 6,
    title: 'Sostegno Unitario',
    text: "L'apporto ed il sostegno a tutti gli esseri che creano il bene e la felicità della comunità.",
  },
];

export const HUMANA_HUB_DIVISIONS: HumanaDivision[] = [
  {
    code: 'A',
    title: 'Sezione Arte figurativa bidimensionale',
    items: [
      { id: 'A1', desc: 'Disegno e Pittura manuali comprese le varie tecniche: olio, acquerello, tempera, affresco ecc.' },
      { id: 'A2', desc: 'Pittura Multimediale comprese le varie tecniche manuali e digitali ecc.' },
      { id: 'A3', desc: 'Fotografia manuale e digitale' },
    ],
  },
  {
    code: 'B',
    title: 'Sezione Arte figurativa tridimensionale',
    items: [
      { id: 'B1', desc: 'Scultura e tecniche incisorie manuali' },
      { id: 'B2', desc: 'Scultura Multimediale e installazioni contemporanee' },
    ],
  },
  {
    code: 'C',
    title: 'Sezione Design',
    items: [
      { id: 'C1', desc: 'Design di oggetti di uso comune. Immagine reale in plastico o virtuale' },
      { id: 'C2', desc: 'Design architettonico di città e strutture abitative di lavoro o di svago. Immagine reale in plastico o virtuale' },
      { id: 'C3', desc: 'Design dei mezzi di trasporto. Immagine reale in plastico o virtuale' },
      { id: 'C4', desc: 'Arte AI, intelligenza artificiale' },
    ],
  },
  {
    code: 'D',
    title: 'Lettura e Scrittura',
    items: [
      { id: 'D1', desc: 'Creazioni e interpretazioni nel settore letterario: romanzi, saggistica, racconti, poesie ecc.' },
      { id: 'D2', desc: 'Pubblicazione e lettura di interi libri di esordienti e scrittori affermati' },
      { id: 'D3', desc: 'Archivio storico e biblioteca della Fondazione' },
    ],
  },
  {
    code: 'E',
    title: 'Regia, Spettacolo e Danza',
    items: [
      { id: 'E1', desc: 'Testi di commedie teatrali e cinematografiche' },
      { id: 'E2', desc: 'Visione di video clip e corti cinematografici' },
      { id: 'E3', desc: 'Danza e coreografie' },
    ],
  },
  {
    code: 'F',
    title: 'Musica',
    items: [
      { id: 'F1', desc: 'Testi di canzoni, melodie, sinfonie e opere liriche e tutti gli altri tipi di musica' },
      { id: 'F2', desc: 'Ascolto di brani musicali e visione di video-musicali' },
      { id: 'F3', desc: 'Convegni, conferenze, premi della Fondazione' },
    ],
  },
  {
    code: 'G',
    title: 'Idee Innovative e Invenzioni',
    items: [
      { id: 'G1', desc: 'Invenzioni artistiche e scientifiche' },
      { id: 'G2', desc: 'Scoperte scientifiche e brevetti' },
      { id: 'G3', desc: 'Invenzioni su fonti di energia alternativa: solare, eolica, marina, magnetica, elettrica ecc.' },
      { id: 'G4', desc: 'Brevetti e Marchi in qualsiasi settore' },
    ],
  },
  {
    code: 'H',
    title: 'Benessere Materiale e Spirituale',
    items: [
      { id: 'H1', desc: 'Tecniche del Benessere – Discipline Filosofiche' },
      { id: 'H2', desc: 'Innovazioni Materiali per il Benessere: Macchinari e idee tecniche' },
      { id: 'H3', desc: 'Innovazioni Mentali per il Benessere: Musicoterapia, Cromoterapia, Yoga, ecc.' },
      { id: 'H4', desc: 'Arti mediche, medicine unite e Olistiche.' },
    ],
  },
];

export const HUMANA_HUB_COURSES: HumanaCourse[] = [
  { id: 1, name: 'Corsi di lingua straniera', desc: 'Inglese, francese, spagnolo, tedesco, cinese, giapponese, ecc.', cat: 'Lingue' },
  { id: 2, name: 'Corsi di informatica e tecnologia', desc: 'Programmazione, sviluppo web, data science, sicurezza informatica, ecc.', cat: 'Scienze & Tech' },
  { id: 3, name: 'Corsi di marketing e business', desc: 'Marketing digitale, gestione aziendale, finanza, leadership, ecc.', cat: 'Business & Management' },
  { id: 4, name: 'Corsi di fotografia e videografia', desc: 'Fotografia digitale, post-produzione, riprese video, ecc.', cat: 'Arti Visive' },
  { id: 5, name: 'Corsi di cucina e pasticceria', desc: 'Cucina italiana, cucina internazionale, pasticceria, ecc.', cat: 'Enogastronomia' },
  { id: 6, name: 'Corsi di yoga e benessere', desc: 'Yoga, meditazione, mindfulness, ecc.', cat: 'Benessere' },
  { id: 7, name: 'Corsi di arte e design', desc: 'Disegno, pittura, grafica, architettura, ecc.', cat: 'Arti Visive' },
  { id: 8, name: 'Corsi di sport e fitness', desc: 'Fitness, danza, arti marziali, ecc.', cat: 'Benessere' },
  { id: 9, name: 'Corsi di coaching e sviluppo personale', desc: 'Autostima, comunicazione, gestione dello stress, ecc.', cat: 'Benessere' },
  { id: 10, name: 'Corsi di scrittura e narrazione', desc: 'Scrittura creativa, giornalismo, copywriting, ecc.', cat: 'Scrittura & Umanistica' },
  { id: 11, name: 'Corsi di psicologia e counseling', desc: 'Psicologia clinica, psicoterapia, counseling, ecc.', cat: 'Scienze & Tech' },
  { id: 12, name: 'Corsi di giurisprudenza e diritto', desc: 'Diritto penale, diritto civile, diritto commerciale, ecc.', cat: 'Scienze & Tech' },
  { id: 13, name: 'Corsi di scienze e ingegneria', desc: 'Fisica, chimica, ingegneria meccanica, ingegneria elettronica, ecc.', cat: 'Scienze & Tech' },
  { id: 14, name: 'Corsi di lingue straniere per scopi specifici', desc: 'Inglese commerciale, inglese medico, francese giuridico, ecc.', cat: 'Lingue' },
  { id: 15, name: 'Corsi di educazione e insegnamento', desc: 'Pedagogia, didattica, educazione degli adulti, ecc.', cat: 'Scienze & Tech' },
  { id: 16, name: 'Corsi di musica e teatro', desc: 'Musica classica, jazz, teatro, recitazione, ecc.', cat: 'Arti Visive' },
  { id: 17, name: 'Corsi di storia e archeologia', desc: "Storia dell'arte, archeologia, storia antica, ecc.", cat: 'Scrittura & Umanistica' },
  { id: 18, name: 'Corsi di ecologia e ambiente', desc: 'Ecologia, gestione ambientale, energia rinnovabile, ecc.', cat: 'Scienze & Tech' },
  { id: 19, name: 'Corsi di turismo e ospitalità', desc: 'Gestione turistica, ospitalità, enogastronomia, ecc.', cat: 'Business & Management' },
  { id: 20, name: 'Corsi di moda e design di moda', desc: 'Design di moda, styling, visual merchandising, ecc.', cat: 'Arti Visive' },
  { id: 21, name: 'Corsi di leadership e gestione del tempo', desc: 'Leadership efficace, gestione del tempo, pianificazione strategica, ecc.', cat: 'Business & Management' },
  { id: 22, name: 'Corsi di comunicazione e relazioni interpersonali', desc: 'Comunicazione efficace, negoziazione, gestione dei conflitti, ecc.', cat: 'Business & Management' },
  { id: 23, name: 'Corsi di salute e benessere', desc: 'Nutrizione, fitness, gestione dello stress, etc.', cat: 'Benessere' },
  { id: 24, name: "Corsi di design e architettura d'interni", desc: "Design d'interni, decorazione, architettura sostenibile, ecc.", cat: 'Arti Visive' },
  { id: 25, name: 'Corsi di gestione del progetto e del team', desc: 'Gestione del progetto, gestione del team, teamwork, ecc.', cat: 'Business & Management' },
  { id: 26, name: 'Corsi di lingua dei segni', desc: 'LIS americana, LIS britannica, LIS internazionale, ecc.', cat: 'Lingue' },
  { id: 27, name: 'Corsi di scrittura tecnica e scientifica', desc: 'Scrittura tecnica, scrittura scientifica, editing, ecc.', cat: 'Scrittura & Umanistica' },
  { id: 28, name: 'Corsi di storytelling e narrazione per il marketing', desc: 'Storytelling, marketing narrativo, copywriting, ecc.', cat: 'Business & Management' },
  { id: 29, name: 'Corsi di leadership femminile', desc: 'Empowerment femminile, leadership al femminile, mentoring, ecc.', cat: 'Business & Management' },
  { id: 30, name: 'Corsi di sviluppo di app e giochi', desc: 'Sviluppo di app, sviluppo di giochi, programmazione, ecc.', cat: 'Scienze & Tech' },
  { id: 31, name: 'Corsi di fotografia specifica', desc: 'Fotografia digitale, fotografia di ritratto, fotografia di paesaggio, ecc.', cat: 'Arti Visive' },
  { id: 32, name: 'Corsi di marketing digitale', desc: 'SEO, social media marketing, email marketing, ecc.', cat: 'Business & Management' },
  { id: 33, name: 'Corsi di programmazione e sviluppo web', desc: 'HTML, CSS, JavaScript, PHP, Python, ecc.', cat: 'Scienze & Tech' },
  { id: 34, name: 'Corsi di e-commerce', desc: 'Creazione e gestione di un negozio online, marketing online, ecc.', cat: 'Business & Management' },
  { id: 35, name: 'Corsi di management e organizzazione aziendale', desc: 'Gestione aziendale, finanza aziendale, risorse umane, ecc.', cat: 'Business & Management' },
  { id: 36, name: 'Corsi di cucina e pasticceria italiana ed estera', desc: 'Cucina italiana, internazionale, pasticceria, ecc.', cat: 'Enogastronomia' },
  { id: 37, name: 'Corsi di fitness e sport per tutti', desc: 'Yoga, pilates, allenamento funzionale, arti marziali, ecc.', cat: 'Benessere' },
  { id: 38, name: 'Corsi di creatività e arte libera', desc: 'Pittura, disegno, scultura, artigianato, ecc.', cat: 'Arti Visive' },
  { id: 39, name: 'Corsi di psicologia positiva e benessere mentale', desc: 'Meditazione, mindfulness, auto-miglioramento, ecc.', cat: 'Benessere' },
  { id: 40, name: 'Corsi di blockchain e criptovalute', desc: 'Bitcoin, Ethereum, criptovalute, ecc.', cat: 'Scienze & Tech' },
];
