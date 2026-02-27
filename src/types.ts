export type RunType = 'Easy' | 'Long Run' | 'Tempo' | 'Intervals' | 'Other';

export interface RunEntry {
  id: string;
  dateISO: string;
  type: RunType;
  title: string;
  notes: string;
  distanceMiles?: number;
}

export const runTypes: RunType[] = ['Easy', 'Long Run', 'Tempo', 'Intervals', 'Other'];

export const runTypeColor: Record<RunType, string> = {
  Easy: '#16A34A',
  'Long Run': '#2563EB',
  Tempo: '#EA580C',
  Intervals: '#DC2626',
  Other: '#6B7280'
};
