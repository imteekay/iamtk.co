import rawSyllabi from './syllabi.json';

export type SyllabusItemKind =
  | 'post'
  | 'paper'
  | 'series'
  | 'note'
  | 'book'
  | 'commonplace'
  | 'external';

export type SyllabusStep = {
  title: string;
  href: string;
  kind: SyllabusItemKind;
  why: string;
};

export type Syllabus = {
  slug: string;
  part: string;
  title: string;
  thesis: string;
  scope: string;
  updated: string;
  steps: SyllabusStep[];
};

export const syllabiList: Syllabus[] = rawSyllabi as Syllabus[];
