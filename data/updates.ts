import rawUpdates from './updates.json';

export type UpdateKind =
  | 'study'
  | 'paper-reading'
  | 'experiment'
  | 'writing'
  | 'code'
  | 'milestone';

export type UpdateKindFilter = 'all' | UpdateKind;

export const UPDATE_KINDS: { id: UpdateKindFilter; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'paper-reading', label: 'paper reading' },
  { id: 'experiment', label: 'experiment' },
  { id: 'study', label: 'study' },
  { id: 'code', label: 'code' },
  { id: 'writing', label: 'writing' },
  { id: 'milestone', label: 'milestone' },
];

export type UpdateEntry = {
  id: string;
  date: string;
  kind: UpdateKind;
  text: string;
  href?: string;
  linkLabel?: string;
};

export const updatesList: UpdateEntry[] = rawUpdates as UpdateEntry[];
