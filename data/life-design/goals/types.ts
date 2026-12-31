export type Eight<T> = [T, T, T, T, T, T, T, T];

export type TechniqueId =
  | 'diagnose'
  | 'worked-example'
  | 'retrieval'
  | 'spacing'
  | 'interleaving'
  | 'deliberate-practice'
  | 'mastery-rule'
  | 'habit-cue';

export type Technique = {
  id: TechniqueId;
  name: string;
  what: string;
  how: string;
};

export type Pillar = {
  id: string; // anchor on the goal page
  title: string; // short: it has to fit in one chart cell
  why: string;
  approach: string;
  actions: Eight<string>;
  example: string;
  technique: { id: TechniqueId; apply: string };
};

/** [pillar index, action index], both 0-based. */
export type ActionRef = [number, number];

export type HaradaGoal = {
  slug: string;
  name: string;
  tier: 1 | 2;
  short: string; // center cell of the chart
  goal: string; // yes/no question on the deadline
  weekly: string;
  minimum: string;
  startHere: [ActionRef, ActionRef, ActionRef];
  pillars: Eight<Pillar>;
  rhythm: { when: string; what: string }[];
  review: string[];
};
