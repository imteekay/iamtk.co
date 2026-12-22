import absWorkout from 'data/habit-tracker/abs-workout';
import backWorkout from 'data/habit-tracker/back-workout';
import drinkWater from 'data/habit-tracker/drink-water';
import intermittentFasting from 'data/habit-tracker/intermittent-fasting';
import meditation from 'data/habit-tracker/meditation';
import moisturizer from 'data/habit-tracker/moisturizer';
import plyometrics from 'data/habit-tracker/plyometrics';
import practiceGuitar from 'data/habit-tracker/practice-guitar';
import readBook from 'data/habit-tracker/read-book';
import running from 'data/habit-tracker/running';
import studyMl from 'data/habit-tracker/study-ml';
import sunscreen from 'data/habit-tracker/sunscreen';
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
    status: 'paused',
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
];
