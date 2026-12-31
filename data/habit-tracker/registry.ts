import absWorkout from 'data/habit-tracker/abs-workout';
import backWorkout from 'data/habit-tracker/back-workout';
import drinkWater from 'data/habit-tracker/drink-water';
import filmLearning from 'data/habit-tracker/film-learning';
import financeLearning from 'data/habit-tracker/finance-learning';
import haraHachiBu from 'data/habit-tracker/hara-hachi-bu';
import intermittentFasting from 'data/habit-tracker/intermittent-fasting';
import meditation from 'data/habit-tracker/meditation';
import moisturizer from 'data/habit-tracker/moisturizer';
import plyometrics from 'data/habit-tracker/plyometrics';
import practiceGuitar from 'data/habit-tracker/practice-guitar';
import readBook from 'data/habit-tracker/read-book';
import running from 'data/habit-tracker/running';
import spacedRepetition from 'data/habit-tracker/spaced-repetition';
import studyMl from 'data/habit-tracker/study-ml';
import sunscreen from 'data/habit-tracker/sunscreen';
import writing from 'data/habit-tracker/writing';
import type { HabitDefinition } from 'src/lib/habits';

export const habitRegistry: HabitDefinition[] = [
  {
    id: 'sunscreen',
    label: 'sunscreen',
    category: 'health',
    status: 'active',
    entries: sunscreen,
  },
  {
    id: 'study-ml',
    label: 'study ml',
    category: 'learning',
    status: 'active',
    entries: studyMl,
  },
  {
    id: 'read-book',
    label: 'read book',
    category: 'learning',
    status: 'active',
    entries: readBook,
  },
  {
    id: 'drink-water',
    label: 'drink water',
    category: 'health',
    status: 'active',
    entries: drinkWater,
  },
  {
    id: 'moisturizer',
    label: 'moisturizer',
    category: 'health',
    status: 'active',
    entries: moisturizer,
  },
  {
    id: 'running',
    label: 'running',
    category: 'fitness',
    status: 'active',
    entries: running,
  },
  {
    id: 'back-workout',
    label: 'back workout',
    category: 'fitness',
    status: 'active',
    entries: backWorkout,
  },
  {
    id: 'abs-workout',
    label: 'abs workout',
    category: 'fitness',
    status: 'active',
    entries: absWorkout,
  },
  {
    id: 'plyometrics',
    label: 'plyometrics',
    category: 'fitness',
    status: 'active',
    entries: plyometrics,
  },
  {
    id: 'meditation',
    label: 'meditation',
    category: 'mindfulness',
    status: 'active',
    entries: meditation,
  },
  {
    id: 'practice-guitar',
    label: 'practice guitar',
    category: 'learning',
    status: 'paused',
    entries: practiceGuitar,
  },
  {
    id: 'intermittent-fasting',
    label: 'intermittent fasting',
    category: 'health',
    status: 'archived',
    entries: intermittentFasting,
  },
  {
    id: 'hara-hachi-bu',
    label: 'hara hachi bu',
    category: 'health',
    status: 'active',
    entries: haraHachiBu,
  },
  {
    id: 'writing',
    label: 'writing',
    category: 'learning',
    status: 'active',
    entries: writing,
  },
  {
    id: 'spaced-repetition',
    label: 'spaced repetition',
    category: 'learning',
    status: 'active',
    entries: spacedRepetition,
  },
  {
    id: 'finance-learning',
    label: 'finance learning',
    category: 'learning',
    status: 'active',
    entries: financeLearning,
  },
  {
    id: 'film-learning',
    label: 'film learning',
    category: 'learning',
    status: 'active',
    entries: filmLearning,
  },
];
