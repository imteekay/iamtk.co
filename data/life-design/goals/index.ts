import { cinematography } from './cinematography';
import { coreHabits } from './core-habits';
import { exercise } from './exercise';
import { family } from './family';
import { finance } from './finance';
import { girlfriend } from './girlfriend';
import { mlResearch } from './ml-research';
import { nutrition } from './nutrition';
import type { HaradaGoal } from './types';
import { work } from './work';
import { writing } from './writing';

export const haradaGoals: HaradaGoal[] = [
  mlResearch,
  work,
  coreHabits,
  exercise,
  writing,
  girlfriend,
  family,
  nutrition,
  finance,
  cinematography,
];

export { techniqueById, techniques } from './techniques';
