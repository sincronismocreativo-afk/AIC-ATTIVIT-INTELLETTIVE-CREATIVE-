import timeline150Raw from './timeline150.json';

export type EraId =
  | 'all'
  | '1880'
  | '1960'
  | '1980'
  | '1990'
  | '2000'
  | '2010'
  | '2020'
  | '2026'
  | '2027';

export interface TimelineRecord {
  id: string;
  num: number;
  era: Exclude<EraId, 'all'>;
  year: number;
  displayDate: string;
  phase: string;
  type: string;
  discipline: string;
  verification: 'Verifica A' | 'Verifica B' | 'Verifica C';
  caption: string;
  title: string;
  description: string;
  url: string | null;
}

export const TIMELINE_150: TimelineRecord[] = (
  timeline150Raw as TimelineRecord[]
).map((record) => ({
  ...record,
  era:
    record.year === 2026
      ? '2026'
      : record.year === 2027
      ? '2027'
      : record.era,
}));

export interface EraBucket {
  id: EraId;
  label: string;
  shortLabel: string;
  headingLabel: string;
  count: number;
  countLabel: string;
}

const ERA_CONFIG: Array<{
  id: EraId;
  label: string;
  shortLabel: string;
  headingLabel: string;
}> = [
  {
    id: 'all',
    label: 'Tutta la cronologia (1888–2026)',
    shortLabel: 'Tutti (1888–2026)',
    headingLabel: 'Tutta la cronologia (1888–2026)',
  },
  {
    id: '1880',
    label: '1880 · Le radici familiari',
    shortLabel: '1880 radici',
    headingLabel: '1888 · Le radici familiari',
  },
  {
    id: '1960',
    label: 'Anni 1960',
    shortLabel: 'Anni 1960',
    headingLabel: 'Anni 1960',
  },
  {
    id: '1980',
    label: 'Anni 1980',
    shortLabel: 'Anni 1980',
    headingLabel: 'Anni 1980',
  },
  {
    id: '1990',
    label: 'Anni 1990',
    shortLabel: 'Anni 1990',
    headingLabel: 'Anni 1990',
  },
  {
    id: '2000',
    label: 'Anni 2000',
    shortLabel: 'Anni 2000',
    headingLabel: 'Anni 2000',
  },
  {
    id: '2010',
    label: 'Anni 2010',
    shortLabel: 'Anni 2010',
    headingLabel: 'Anni 2010',
  },
  {
    id: '2020',
    label: 'Anni 2020 (2020–2025)',
    shortLabel: '2020–2025',
    headingLabel: 'Anni 2020 (2020–2025)',
  },
  {
    id: '2026',
    label: 'Anno 2026',
    shortLabel: '2026',
    headingLabel: 'Anno 2026',
  },
  {
    id: '2027',
    label: 'In preparazione (2027)',
    shortLabel: '2027 (in prep.)',
    headingLabel: 'In preparazione (2027)',
  },
];

export const CHRONO_ERA_BUCKETS: EraBucket[] = ERA_CONFIG.map((item) => {
  const count =
    item.id === 'all'
      ? TIMELINE_150.length
      : TIMELINE_150.filter((r) => r.era === item.id).length;
  return {
    ...item,
    count,
    countLabel: count === 1 ? '1 scheda' : `${count} schede`,
  };
});

export const TIMELINE_PHASES = [
  { id: 'Fase 01', label: '01 Radici e formazione' },
  { id: 'Fase 02', label: '02 Il mito e il simbolo' },
  { id: 'Fase 03', label: '03 Depositi e nascita del Sincronismo Creativo' },
  { id: 'Fase 04', label: "04 L'arte come esperimento" },
  { id: 'Fase 05', label: '05 Invenzione e impresa' },
  { id: 'Fase 06', label: '06 Connection: il cervello in laboratorio' },
  { id: 'Fase 07', label: '07 Il Metodo e la Fondazione' },
  { id: 'Fase 08', label: '08 Il Campo Unificato AIC-EC-HZ' },
] as const;

export const TIMELINE_DISCIPLINES = [
  'Arte',
  'Antropologia',
  'Scienza',
  'Tecnologia',
  'Filosofia',
  'Ricerca sperimentale',
] as const;
