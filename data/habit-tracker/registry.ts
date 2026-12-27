import absWorkout from 'data/habit-tracker/abs-workout';
import backWorkout from 'data/habit-tracker/back-workout';
import dateNight from 'data/habit-tracker/date-night';
import drinkWater from 'data/habit-tracker/drink-water';
import familyCall from 'data/habit-tracker/family-call';
import haraHachiBu from 'data/habit-tracker/hara-hachi-bu';
import intermittentFasting from 'data/habit-tracker/intermittent-fasting';
import meditation from 'data/habit-tracker/meditation';
import moisturizer from 'data/habit-tracker/moisturizer';
import plyometrics from 'data/habit-tracker/plyometrics';
import practiceGuitar from 'data/habit-tracker/practice-guitar';
import readBook from 'data/habit-tracker/read-book';
import running from 'data/habit-tracker/running';
import srsCards from 'data/habit-tracker/srs-cards';
import studyMl from 'data/habit-tracker/study-ml';
import sunscreen from 'data/habit-tracker/sunscreen';
import weighIn from 'data/habit-tracker/weigh-in';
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
    id: 'date-night',
    label: 'date night',
    category: 'relationships',
    status: 'active',
    entries: dateNight,
  },
  {
    id: 'family-call',
    label: 'family call',
    category: 'relationships',
    status: 'active',
    entries: familyCall,
  },
  {
    id: 'weigh-in',
    label: 'weigh in',
    category: 'health',
    status: 'active',
    entries: weighIn,
  },
  {
    id: 'srs-cards',
    label: 'srs cards',
    category: 'learning',
    status: 'active',
    entries: srsCards,
  },
];
