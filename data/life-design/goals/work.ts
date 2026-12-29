import type { HaradaGoal } from './types';

export const work: HaradaGoal = {
  slug: 'work',
  name: 'Work',
  tier: 1,
  short: 'Monthly wins shipped and a pilot running by Mar 31',
  goal: 'By Mar 31, have I shipped one measurable Dexter improvement and one speed-up every month, and taken CES/NPS prediction from baseline to offline evaluation to a pilot?',
  weekly:
    '5 days of top-3 outcomes, 1 milestone step, 1 speed-up step, 1 boundary script, 3 card sessions and the Friday audit.',
  minimum: 'Top-3 list every day and the Friday audit.',
  startHere: [
    [0, 0],
    [5, 0],
    [7, 0],
  ],
  pillars: [
    {
      id: 'top-three',
      title: 'Top-3 outcomes',
      why: 'Without a written list, the loudest message picks the work.',
      approach:
        'Write outcomes, not tasks. An outcome is something another person could see is finished.',
      actions: [
        'Write 3 outcomes before 09:30 every day',
        'Phrase each one as a finished result',
        'Put the hardest one in the 10:00 block',
        'Tie one outcome to the quarter goal',
        'Move leftovers on purpose, never by default',
        'Mark each outcome done or not at 17:00',
        'Drop any item carried over 3 times',
        'Block 10:00 to 12:00 as busy each day',
      ],
      example:
        'Task: "work on the evaluation." Outcome: "the error table by segment is written, with the two worst segments named."',
      technique: {
        id: 'habit-cue',
        apply:
          'After breakfast, write the three lines before opening any inbox. Bad-day version: write one.',
      },
    },
    {
      id: 'agent-quality',
      title: 'Dexter quality',
      why: 'Improvements only count if a fixed test shows them.',
      approach:
        'Collect failures, group them, fix the biggest group, and measure on the same set before and after.',
      actions: [
        'Write what "better" means before changing it',
        'Keep one fixed test set for every change',
        'Read 20 failure cases before proposing a fix',
        'Group failures by cause, then count them',
        'Fix the largest group first',
        'Change one thing per release',
        'Compare before and after on the same set',
        'Plan the rollback before each release',
      ],
      example:
        'Invented numbers: of 20 failures, 11 lack context, 6 pick the wrong step and 3 are formatting. Context goes first, even though formatting is easier to fix.',
      technique: {
        id: 'deliberate-practice',
        apply:
          'Before counting, guess the most common cause. Check the guess. The skill being trained is diagnosis.',
      },
    },
    {
      id: 'prediction',
      title: 'CES/NPS pilot',
      why: 'A model that only works on past data does not help anyone decide.',
      approach:
        'Move through fixed gates: baseline, offline evaluation with a time split, pilot. Do not skip a gate because the previous number looked good.',
      actions: [
        'Name the decision the prediction will change',
        'Build the simplest baseline first',
        'Split by time, never at random',
        'Test on a segment the model has not seen',
        'Check who does not answer the survey',
        'Check calibration, not only ranking',
        'Write the go or no-go rule before the pilot',
        'Do one milestone step per week',
      ],
      example:
        'A go rule written in advance: "we pilot only if the model beats the baseline on the latest time window and is not worse in any large segment."',
      technique: {
        id: 'mastery-rule',
        apply:
          'Each gate has a written pass rule. Pass it and move on; fail it and fix that gate, not the next one.',
      },
    },
    {
      id: 'speed-ups',
      title: 'Team speed-ups',
      why: 'Removing a repeated step pays back every week after.',
      approach:
        'Look for work done by hand more than twice. Ship the smallest version, then measure the minutes.',
      actions: [
        'Note every manual step done twice',
        'Pick 1 speed-up per month',
        'Do 1 speed-up step per week',
        'Time the old way before replacing it',
        'Ship a version one colleague can use',
        'Write a half-page guide with an example',
        'Log minutes saved per week',
        'Retire tools that nobody opens',
      ],
      example:
        'Invented numbers: a report takes 40 minutes by hand, twice a week. A template brings it to 10, which saves 60 minutes a week.',
      technique: {
        id: 'worked-example',
        apply:
          'Do the job once by hand and write each step down. Turn that record into a template, then have someone use it without help.',
      },
    },
    {
      id: 'failure-ledger',
      title: 'Failure ledger',
      why: 'The hard problems repeat in new clothes. A ledger makes the pattern visible.',
      approach:
        'One entry each Friday: what broke, the first signal, the check that would have caught it. Describe methods only, never company data.',
      actions: [
        'Write 1 ledger entry every Friday',
        'Record the first signal, not only the cause',
        'Name the check that would catch it sooner',
        'Tag it: drift, leakage, OOD or latency',
        'Turn each entry into 1 card',
        'Reread the last 4 entries each month',
        'Defend one diagnosis with notes closed',
        'Reach 12 entries by the end of March',
      ],
      example:
        '"Offline score rose while live quality fell. First signal: the input mix changed. Earlier check: compare the input distribution every week."',
      technique: {
        id: 'interleaving',
        apply:
          'Mix cards from different failure types in one session, so that naming the type is part of the answer.',
      },
    },
    {
      id: 'boundaries',
      title: 'Clear trade-offs',
      why: 'Silently absorbed scope comes back later as a missed deadline.',
      approach:
        'Answer extra requests with a choice and a date. Aim for a bored, factual, cooperative tone.',
      actions: [
        'Rehearse 1 script for 3 minutes before Slack',
        'Use 1 boundary script per week',
        'Offer "X or Y by Thursday, which one?"',
        'Refer to queue depth, not to opinion',
        'Start with low-stakes threads',
        'Keep the answer to one sentence',
        'Log the moments I hedged',
        'Tighten the top 3 scripts by week 3',
      ],
      example:
        'Trigger: an urgent ad-hoc request in the middle of a sprint. Script: "I can take this or finish the evaluation by Thursday. Which one are we dropping?"',
      technique: {
        id: 'spacing',
        apply:
          'Script cards return at growing gaps. Grade "again" when the answer sounds defensive, sarcastic or long.',
      },
    },
    {
      id: 'fluency',
      title: 'Recall under pressure',
      why: 'In a live discussion there is no time to look things up.',
      approach:
        'A small deck of trade-offs and failure modes, not definitions. Reviews stay inside the work block.',
      actions: [
        'Review cards 15 min on Mon, Wed and Fri',
        'Build 15 cards in week 1',
        'Write 10 failure cards and 5 script cards',
        'Put one fact on each card',
        'Answer out loud before flipping',
        'Rewrite any card failed twice',
        'Stop adding cards when over 15 minutes',
        'Explain one trade-off without notes weekly',
      ],
      example:
        'Front: "Offline metric is up, live metric is flat. First three checks?" Back: "Split, population shift, logging."',
      technique: {
        id: 'retrieval',
        apply:
          'Say the full answer before flipping. Recognizing the answer on the back does not count.',
      },
    },
    {
      id: 'leverage-audit',
      title: 'Friday audit',
      why: 'A full calendar can hide a week without progress.',
      approach:
        'Fifteen minutes on Friday comparing problems solved early with reactive meetings, then one change for next week.',
      actions: [
        'Do the 15-minute audit every Friday',
        'Count problems solved before being asked',
        'Count reactive meetings',
        'Write the ratio next to last week’s',
        'Decline or shorten 1 meeting that adds nothing',
        'Name the best hour of the week, and why',
        'Choose Monday’s first outcome on Friday',
        'Step in unasked only when impact is real',
      ],
      example:
        'Invented numbers: 3 problems solved early and 6 reactive meetings give 0.5. Next week’s change: replace one status meeting with a written update.',
      technique: {
        id: 'diagnose',
        apply:
          'Guess the ratio before counting. A large gap between the guess and the count is the thing to look into.',
      },
    },
  ],
  rhythm: [
    {
      when: 'Daily 08:30',
      what: 'Top-3 outcomes',
    },
    {
      when: 'Mon, Wed, Fri 09:30',
      what: 'Script rehearsal and 15 min of cards',
    },
    {
      when: 'Daily 10:00',
      what: 'Deep block: Dexter, then CES/NPS, then speed-ups',
    },
    {
      when: 'Fri',
      what: 'Failure ledger entry and leverage audit',
    },
  ],
  review: [
    'Count days with a top-3 list (of 5) and whether the audit happened.',
    'Name the one milestone step and the one speed-up step that moved.',
    'Compare the leverage ratio with last week.',
    'A milestone that did not move for two weeks gets split into smaller steps.',
  ],
};
