import type { HaradaGoal } from './types';

export const nutrition: HaradaGoal = {
  slug: 'nutrition',
  name: 'Nutrition',
  tier: 2,
  short: 'Planned slow fat loss reached by Mar 31',
  goal: 'By Mar 31, has my 7-day average reached the slow fat-loss target I set in January, while keeping my strength?',
  weekly:
    '5 of 7 days on plan, up to 2 planned flex meals, 1 weigh-in (kept private).',
  minimum: '1 weigh-in.',
  startHere: [
    [0, 0],
    [1, 0],
    [4, 0],
  ],
  pillars: [
    {
      id: 'stop-at-80',
      title: 'Stop at 80% full',
      why: 'Hara Hachi Bu works at any table, without counting anything.',
      approach:
        'Slow down enough to notice. Fullness arrives late, so stop when I could still eat a little more.',
      actions: [
        'Stop when I could still eat a bit more',
        'Put the fork down between bites',
        'Take 20 minutes for lunch and dinner',
        'Check fullness halfway through the plate',
        'Wait 10 minutes before a second serving',
        'Serve on a plate, never from the pot',
        'Eat without a screen',
        'Log the day at dinner: on plan or not',
      ],
      example:
        'Halfway through: hunger was 7 of 10 and is now 3. Two more bites, stop, wait ten minutes. Usually the hunger does not return.',
      technique: {
        id: 'deliberate-practice',
        apply:
          'Rate fullness when I stop and again 20 minutes later. The gap shows how early I need to stop.',
      },
    },
    {
      id: 'plate-order',
      title: 'Plate order',
      why: 'Starting with vegetables and protein makes the rest easier to limit.',
      approach:
        'Same order at every main meal: vegetables, protein, then the rest.',
      actions: [
        'Eat vegetables or salad first',
        'Fill half the plate with vegetables',
        'Eat protein second',
        'Leave rice, bread or pasta for last',
        'Order a salad first when eating out',
        'Keep washed greens in the fridge',
        'Use a simple dressing, measured',
        'Add beans or lentils most days',
      ],
      example:
        'A regular lunch plate: salad first, then chicken and beans, then rice. Nothing is forbidden; only the order changed.',
      technique: {
        id: 'habit-cue',
        apply:
          '"When I sit down, the first bite is green." One rule, no calculations.',
      },
    },
    {
      id: 'protein',
      title: 'Enough protein',
      why: 'Protein helps keep muscle while losing weight, and it fills.',
      approach:
        'The plan is about 1.6 to 2 g per kg a day. Spread it across meals instead of catching up at night.',
      actions: [
        'Include protein in every main meal',
        'Choose tomorrow’s protein the night before',
        'Cook 2 proteins on Sunday',
        'Keep 3 fast options at home',
        'Have protein at breakfast',
        'Learn the protein in 10 usual foods',
        'Add a protein snack on training days',
        'Vary it: eggs, fish, meat, beans, dairy',
      ],
      example:
        'For an invented 60 kg person, 1.6 g per kg is 96 g: about 25 g in each of three meals and 20 g in a snack.',
      technique: {
        id: 'retrieval',
        apply:
          'Guess the protein on the plate, then look it up. After two weeks of guessing, the ten usual foods need no lookup.',
      },
    },
    {
      id: 'meal-prep',
      title: 'Sunday prep',
      why: 'Most unplanned meals happen when there is nothing ready.',
      approach: 'One hour on Sunday to make the good choice the fastest one.',
      actions: [
        'Prep for 1 hour on Sunday',
        'Plan 5 dinners before shopping',
        'Shop with a list, after eating',
        'Cook a double portion and freeze half',
        'Cut vegetables for 3 days',
        'Keep one emergency meal in the freezer',
        'Repeat 2 breakfasts all week',
        'Put ready food at eye level',
      ],
      example:
        'Two proteins, one pot of beans, one tray of vegetables. Combined differently, that covers most weekday dinners.',
      technique: {
        id: 'worked-example',
        apply:
          'Follow one full weekly plan exactly as written. Next week change two meals, and the week after plan it alone.',
      },
    },
    {
      id: 'flex-meals',
      title: 'Planned flex meals',
      why: 'A burger in the plan is not a failure. An unplanned one feels like a reason to quit.',
      approach:
        'Choose up to two on Sunday, enjoy them fully, and return to normal at the next meal.',
      actions: [
        'Choose up to 2 flex meals on Sunday',
        'Place one on date night',
        'Enjoy it slowly, without guilt',
        'Still start with something green',
        'Return to plan at the very next meal',
        'Do not skip meals to compensate',
        'Swap the day if plans change',
        'Skip the ones I do not really want',
      ],
      example:
        'Friday burger, planned. Saturday breakfast as usual. No fasting on Saturday to "make up" for it.',
      technique: {
        id: 'habit-cue',
        apply:
          '"After a flex meal, the next meal is a normal one." The rule is ready before it is needed.',
      },
    },
    {
      id: 'environment',
      title: 'Easy kitchen',
      why: 'I eat what is visible and close.',
      approach: 'Change what is within reach before relying on restraint.',
      actions: [
        'Keep fruit on the counter',
        'Keep sweets out of sight, or do not buy them',
        'Use smaller plates at dinner',
        'Drink water before the second serving',
        'Keep the bottle on the table',
        'Leave the kitchen after dinner',
        'Bring lunch or choose it before noon',
        'Remove food apps from the first screen',
      ],
      example:
        'If biscuits on the desk disappear by 16:00, the solution is the desk, not the willpower.',
      technique: {
        id: 'diagnose',
        apply:
          'After an off-plan day, look for the first cue: hunger, place, mood or company. Change that one thing.',
      },
    },
    {
      id: 'weigh-in',
      title: 'Weekly weigh-in',
      why: 'A single weight says little. The trend says whether the plan works.',
      approach:
        'Same day and conditions, written in a private note. Look at the average, never at one morning.',
      actions: [
        'Weigh in on Wednesday morning',
        'Use the same conditions every week',
        'Write it in a private note only',
        'Read the trend, not one number',
        'Adjust only after 3 weeks of trend',
        'Change one thing at a time',
        'Slow down if the loss is too fast',
        'Publish adherence only, never the weight',
      ],
      example:
        'One week up after a salty dinner is water, not failure. Three flat weeks in a row are a reason to change one thing.',
      technique: {
        id: 'mastery-rule',
        apply:
          'The rule for changing the plan, set in advance: three weeks flat with at least 5 of 7 days on plan. Before that, keep going.',
      },
    },
    {
      id: 'energy',
      title: 'Energy and health',
      why: 'The plan has to support training, sleep and mood, not compete with them.',
      approach:
        'Treat low energy as information. Slow is the design, and a professional decides anything beyond simple habits.',
      actions: [
        'Eat a snack before the 17:30 workout',
        'Eat dinner at 19:00',
        'Keep alcohol for planned occasions',
        'Eat more on days with heavy training',
        'Watch strength: a drop means eat more',
        'Use a 14:10 window only if it feels easy',
        'Pause the deficit when sick',
        'See a nutritionist if unsure (optional)',
      ],
      example:
        'If the weights drop two sessions in a row and sleep gets worse, eat normally for a week and then restart more gently.',
      technique: {
        id: 'diagnose',
        apply:
          'When energy falls, check in this order: sleep, protein, total food, training load. Fix the first one that fails.',
      },
    },
  ],
  rhythm: [
    {
      when: 'Daily 19:00',
      what: 'Dinner in plate order, then log on plan or not',
    },
    {
      when: 'Wed morning',
      what: 'Weigh-in, private note',
    },
    {
      when: 'Fri',
      what: 'Flex meal on date night',
    },
    {
      when: 'Sun',
      what: 'Meal prep and choose next week’s flex meals',
    },
  ],
  review: [
    'Count days on plan (of 7). Five is the target.',
    'Look at the trend in private. Change nothing before three weeks.',
    'Check strength and energy before eating less.',
    'Stop the deficit and ask a professional if eating becomes stressful or I feel unwell.',
  ],
};
