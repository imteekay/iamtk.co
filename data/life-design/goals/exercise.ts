import type { HaradaGoal } from './types';

export const exercise: HaradaGoal = {
  slug: 'exercise',
  name: 'Running and strength',
  tier: 1,
  short: 'Run 6 km in 30 min and keep 80% of sessions by Mar 31',
  goal: 'By Mar 31, have I run 6 km in 30 minutes and completed at least 80% of my planned running and strength sessions?',
  weekly: '3 runs (Tue, Thu, Sat) and 3 strength sessions (Mon, Wed, Fri).',
  minimum:
    '4 sessions in the week. On a bad day, a 20-minute walk or easy run.',
  startHere: [
    [7, 0],
    [0, 0],
    [1, 0],
  ],
  pillars: [
    {
      id: 'easy-base',
      title: 'Easy running',
      why: 'Most of the improvement comes from running regularly, and easy runs make that possible.',
      approach:
        'Run at a pace where full sentences are still possible. If it feels too slow, it is probably right.',
      actions: [
        'Run easy on Saturday for 30 minutes',
        'Keep a pace that allows full sentences',
        'Start each run slower than feels natural',
        'Walk 1 minute if the talk test fails',
        'Run flat routes in January',
        'Keep the easy run easy after a good week',
        'Add distance or speed, never both at once',
        'Do 20 easy minutes on bad days',
      ],
      example:
        'Can I say "I will be home in twenty minutes and then I will cook" in one breath? Good pace. Only three words? Slow down.',
      technique: {
        id: 'deliberate-practice',
        apply:
          'The drill is holding back. Guess the pace by feel, check the watch at the end and note the gap.',
      },
    },
    {
      id: 'speed',
      title: 'Faster pace',
      why: 'Going from 6:00/km to 5:00/km is a big jump for one quarter, so pace needs its own practice.',
      approach:
        'One faster run a week, in short pieces with recovery. Test monthly and adjust the target to what the test shows.',
      actions: [
        'Make Tuesday the faster run',
        'Warm up 10 minutes before any fast piece',
        'Start with 6 x 1 min fast, 2 min easy',
        'Lengthen the fast pieces every 2 weeks',
        'Finish able to do one more repeat',
        'Run a 30-minute test at month end',
        'Write the February target after the test',
        'Skip fast work when sore or badly slept',
      ],
      example:
        'One possible path: 5 km in January, 5.5 km in February, 6 km in March, each in 30 minutes. If February’s test gives 5.2 km, March aims at 5.6 km.',
      technique: {
        id: 'mastery-rule',
        apply:
          'Move to longer pieces only after finishing the current set at an even pace on two separate days.',
      },
    },
    {
      id: 'back-abs',
      title: 'Back and abs',
      why: 'Two sessions a week carry most of the strength plan.',
      approach:
        'A few movements, repeated and written down. Progress comes from small additions every two weeks.',
      actions: [
        'Train back and abs on Monday',
        'Train back and abs on Friday',
        'Do one row and one pull each session',
        'Do one plank and one crunch pattern',
        'Keep 2 reps in reserve on every set',
        'Add load or reps every 2 weeks',
        'Write the weights down between sets',
        'On short days, do the first 2 exercises',
      ],
      example:
        'Weeks 1 and 2: 3 sets of 8. Weeks 3 and 4: 3 sets of 10. Weeks 5 and 6: back to 8, slightly heavier.',
      technique: {
        id: 'mastery-rule',
        apply:
          'All sets complete with clean form in two sessions: add load. If not, repeat the same weight.',
      },
    },
    {
      id: 'legs',
      title: 'Legs',
      why: 'Strong legs support the runs and are the easiest session to avoid.',
      approach:
        'Wednesday sits between the two weekday runs, so keep it heavy enough to matter and short enough to run on Thursday.',
      actions: [
        'Train legs every Wednesday',
        'Do one squat and one hinge pattern',
        'Add single-leg work for balance',
        'Finish with calf raises',
        'Leave 2 reps in reserve before Thursday',
        'Do jumps only when fresh (optional)',
        'Progress the squat before the extras',
        'Swap an exercise that causes pain',
      ],
      example:
        'If Thursday’s run feels heavy two weeks in a row, cut one set from Wednesday before touching the run.',
      technique: {
        id: 'diagnose',
        apply:
          'When the legs fail on a run, ask which part went first: breath, calves or hips. Train that on Wednesday.',
      },
    },
    {
      id: 'technique',
      title: 'Good form',
      why: 'Form decides how much training the body can take.',
      approach:
        'One cue at a time. Film a set or a stride now and then, because feeling and reality differ.',
      actions: [
        'Film 1 set per week from the side',
        'Pick one form cue per session',
        'Compare the video with one good reference',
        'Slow the lowering part of each rep',
        'Run tall, with short, quick steps',
        'Lower the weight when form breaks',
        'Relax shoulders and hands at each km',
        'Write the best cue for each exercise',
      ],
      example:
        'Cue for rows: "elbows to the back pocket." One cue, one week. Then film again and see whether anything changed.',
      technique: {
        id: 'worked-example',
        apply:
          'Watch one good demonstration, do a light set copying it, then a set without looking. Compare on video.',
      },
    },
    {
      id: 'recovery',
      title: 'Recovery',
      why: 'The body adapts between sessions, not during them.',
      approach:
        'Treat rest as part of the plan. Pain that changes how I move ends the session and, if it stays, goes to a professional.',
      actions: [
        'Keep Sunday as a full rest day',
        'Sleep at least 7.5 hours',
        'Eat protein at dinner after training',
        'Stretch calves and hips for 5 minutes',
        'Reduce volume every 4th week',
        'Stop when pain changes the movement',
        'See a professional if pain lasts a week',
        'Swap a run for a walk when exhausted',
      ],
      example:
        'Muscle soreness that fades in two days is normal. A sharp point in the shin that grows with each kilometre is a reason to stop.',
      technique: {
        id: 'habit-cue',
        apply:
          '"When I take off my shoes, I stretch for five minutes." The shoes are the cue.',
      },
    },
    {
      id: 'preparation',
      title: 'Ready to go',
      why: 'Most missed sessions are lost in the ten minutes before them.',
      approach:
        'Remove the decisions around 17:30. The kit is ready and the session is already chosen.',
      actions: [
        'Pack the kit the night before',
        'Write the session before 17:00',
        'Leave work at 17:00, start at 17:30',
        'Have a small snack at 16:30',
        'Check the weather at lunch',
        'Keep a short indoor plan for rain',
        'Have 2 running routes ready',
        'Put the shoes by the door',
      ],
      example:
        'Rain plan: 20 minutes of bodyweight work at home. Written in January, used without thinking in February.',
      technique: {
        id: 'habit-cue',
        apply:
          'Closing the laptop is the cue to change clothes, before sitting anywhere else.',
      },
    },
    {
      id: 'tracking',
      title: 'Session log',
      why: 'Without a log, progress is only a feeling.',
      approach:
        'Three numbers for each session are enough. Read them once a week.',
      actions: [
        'Log every session on the same day',
        'Record distance, time and effort for runs',
        'Record load, sets and reps for strength',
        'Rate effort from 1 to 10',
        'Count sessions out of 6 on Sunday',
        'Compare pace only on similar runs',
        'Rebook a missed session within 48 hours',
        'Keep 4 sessions as the bad-week floor',
      ],
      example:
        '"Tue: 5 km, 30:40, effort 7. Fast pieces even, last one hard." That is enough to plan next Tuesday.',
      technique: {
        id: 'retrieval',
        apply:
          'Before opening the log, say last week’s weights and paces from memory. Then check.',
      },
    },
  ],
  rhythm: [
    {
      when: 'Mon 17:30',
      what: 'Back and abs',
    },
    {
      when: 'Tue 17:30',
      what: 'Run, faster pieces',
    },
    {
      when: 'Wed 17:30',
      what: 'Legs',
    },
    {
      when: 'Thu 17:30',
      what: 'Run, steady',
    },
    {
      when: 'Fri 17:30',
      what: 'Back and abs',
    },
    {
      when: 'Sat morning',
      what: 'Easy run, 30 minutes',
    },
    {
      when: 'Sun',
      what: 'Rest and count the sessions',
    },
  ],
  review: [
    'Count sessions out of 6. Five is on target, four is the floor.',
    'Check whether load or reps went up in the last two weeks.',
    'Compare the monthly 30-minute test with the last one, and reset the pace target from it.',
    'Pain for more than a week changes the plan before anything else does.',
  ],
};
