import type { HaradaGoal } from './types';

export const coreHabits: HaradaGoal = {
  slug: 'core-habits',
  name: 'Core habits',
  tier: 1,
  short: 'Daily habit targets met for Q1 by Mar 31',
  goal: 'By Mar 31, have I kept sunscreen at 90% of days or more, water and moisturizer at 85% or more, and meditation and reading on at least 5 of 7 days?',
  weekly:
    'Face and sunscreen 6/7, meditation 5/7, evening routine 6/7, water 6/7, reading 5/7.',
  minimum:
    'Sunscreen only, 2 minutes of meditation, moisturizer only, 10 pages.',
  startHere: [
    [1, 0],
    [0, 0],
    [7, 0],
  ],
  pillars: [
    {
      id: 'morning-care',
      title: 'Morning skin care',
      why: 'It is the first promise of the day, and an easy one to keep.',
      approach:
        'Keep it as one unbroken sequence at the sink. The steps never change, so nothing has to be decided.',
      actions: [
        'Wash face right after waking, at 06:30',
        'Put on sunscreen before leaving the sink',
        'Keep both bottles next to the toothbrush',
        'Cover the neck and ears too',
        'Buy the next bottle when one is half empty',
        'Keep a spare sunscreen in the bag',
        'Reapply before the Saturday run',
        'On bad days, do sunscreen only',
      ],
      example:
        '"After I turn off the tap, I open the sunscreen." The tap is the cue. There is no moment at which to ask whether I feel like it.',
      technique: {
        id: 'habit-cue',
        apply:
          'Chain it: wake, water, wash, sunscreen. Each step is the cue for the next.',
      },
    },
    {
      id: 'meditation',
      title: 'Meditation',
      why: 'It has the weakest baseline of all the habits, so it gets the most attention.',
      approach:
        'Aim for showing up, not for a calm mind. Five minutes is the target and two is a full success on a bad day.',
      actions: [
        'Sit at 06:45, right after sunscreen',
        'Set a 5-minute timer',
        'Use the same chair every day',
        'Count breaths from 1 to 10, then restart',
        'Return to 1 when the mind wanders',
        'Do 2 minutes when 5 feels like too much',
        'Leave the phone face down until the timer ends',
        'Log it before standing up',
      ],
      example:
        'At breath 4, I start planning the day. I notice, and go back to 1. That return is the exercise, not a failure of it.',
      technique: {
        id: 'mastery-rule',
        apply:
          'Stay at 5 minutes until 5 of 7 days holds for three weeks. Only then consider a longer sit.',
      },
    },
    {
      id: 'water',
      title: 'Water',
      why: 'Small, frequent and easy to forget once work starts.',
      approach:
        'Tie glasses to moments that already happen instead of relying on thirst or reminders.',
      actions: [
        'Drink one glass at 06:30',
        'Fill the bottle before sitting down to work',
        'Keep the bottle in sight on the desk',
        'Drink one glass with every meal',
        'Refill the bottle at lunch',
        'Drink before and after the workout',
        'Slow down after 20:00 to protect sleep',
        'Mark it done at dinner',
      ],
      example:
        'Cues that already exist: waking, sitting at the desk, lunch, workout, dinner. Five cues, no app needed.',
      technique: {
        id: 'habit-cue',
        apply:
          'Attach each glass to a fixed event. If a cue fails for a week, change the cue, not the goal.',
      },
    },
    {
      id: 'reading',
      title: 'Reading',
      why: 'Reading is already strong. It needs protection from the evening screen.',
      approach:
        'Same time, same place, book already open. What I can recall matters more than the page count.',
      actions: [
        'Read 30 minutes at 20:30',
        'Leave the book on the pillow or chair',
        'Charge the phone outside the room',
        'Read 10 pages on Tuesdays, after finance',
        'Say 1 idea from yesterday before starting',
        'Drop a book that is dull after 50 pages',
        'Choose the next book before finishing this one',
        'Write 3 lines when a book ends',
      ],
      example:
        'Before opening the book: "yesterday it argued that attention is trained by what I refuse." If nothing comes back, skim one page and carry on.',
      technique: {
        id: 'retrieval',
        apply:
          'One sentence from memory about yesterday’s pages, before turning to today’s.',
      },
    },
    {
      id: 'evening-care',
      title: 'Evening care',
      why: 'It closes the day and is the first thing to go when I am tired.',
      approach:
        'Do it at 22:00, before getting sleepy, and not as the last step before bed.',
      actions: [
        'Start at 22:00, before feeling sleepy',
        'Apply moisturizer right after washing',
        'Do hair care in the same visit',
        'Keep the products on one tray',
        'Start earlier on date nights',
        'Pack a travel kit once and leave it packed',
        'On bad days, do moisturizer only',
        'Log both evening items together',
      ],
      example:
        'Coming home late: moisturizer, then bed. It counts. Skipping because the full routine is too long does not.',
      technique: {
        id: 'habit-cue',
        apply:
          '"When the 22:00 alarm rings, I go to the sink." The alarm replaces the decision.',
      },
    },
    {
      id: 'sleep',
      title: 'Sleep',
      why: 'Every morning habit is decided by what time I went to bed.',
      approach: 'Protect the start of the night. Work back from 06:30.',
      actions: [
        'Be in bed by 22:45',
        'Dim the lights at 22:00',
        'Stop work and chats after 21:00',
        'Have the last coffee before 14:00',
        'Keep the wake time at 06:30',
        'Leave tomorrow’s clothes ready',
        'Write worries down, then close the notebook',
        'After a short night, bed 30 minutes earlier',
      ],
      example:
        'A missed meditation at 06:45 often starts with a screen at 23:15. Fix the evening, not the morning.',
      technique: {
        id: 'diagnose',
        apply:
          'After a missed morning, look at the night before. Write the first step that went wrong, not the last.',
      },
    },
    {
      id: 'easy-setup',
      title: 'Easy setup',
      why: 'A habit that needs five steps to start loses to one that needs one.',
      approach:
        'Spend a few minutes on Sunday removing steps. Change the room before relying on effort.',
      actions: [
        'Reset the bathroom tray on Sunday',
        'Place tomorrow’s book before dinner',
        'Remove one step from the hardest habit',
        'Hide the apps that steal the evening',
        'Keep a list of supplies to rebuy',
        'Prepare the desk before 22:00',
        'Pair a dull habit with music',
        'Test each change for one week',
      ],
      example:
        'Meditation is skipped because the chair is covered in clothes. Clearing the chair the night before does more than another reminder.',
      technique: {
        id: 'deliberate-practice',
        apply:
          'Pick the weakest habit, change one thing around it and watch the count for a week. Keep it or undo it.',
      },
    },
    {
      id: 'never-miss-twice',
      title: 'Never miss twice',
      why: 'One missed day is noise. The second is the start of a new habit.',
      approach:
        'Decide in advance what a bad day looks like, so the minimum is ready when it is needed.',
      actions: [
        'Log all habits before bed',
        'After a miss, do the minimum the next day',
        'Write the bad-day version of every habit',
        'Count a minimum as a full tick',
        'Name the cause of each miss in 5 words',
        'Shrink a quota missed 2 weeks in a row',
        'Check the weekly count on Sunday',
        'Never add a new habit in a bad week',
      ],
      example:
        'Wednesday: no meditation, slept badly. Thursday: two minutes, logged. The week still ends at 5 of 7.',
      technique: {
        id: 'mastery-rule',
        apply:
          'A habit is stable when it survives a bad week at its minimum. Before that, do not raise it.',
      },
    },
  ],
  rhythm: [
    {
      when: 'Daily 06:30',
      what: 'Water, face, sunscreen, then meditation at 06:45',
    },
    {
      when: 'Daily 20:30',
      what: 'Reading (10 pages is enough on Tuesday)',
    },
    {
      when: 'Daily 22:00',
      what: 'Hair care, moisturizer, log the day',
    },
    {
      when: 'Sun',
      what: 'Reset the tray, rebuy supplies, check the counts',
    },
  ],
  review: [
    'Compare each habit with its weekly count: 6, 5, 6, 6 and 5 of 7.',
    'Look for two misses in a row. That matters more than the total.',
    'Change the cue or the place before changing the target.',
    'Meditation decides next week’s focus until it holds at 5 of 7.',
  ],
};
