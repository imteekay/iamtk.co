import type { HaradaGoal } from './types';

export const mlResearch: HaradaGoal = {
  slug: 'ml-research',
  name: 'ML research',
  tier: 1,
  short: 'Baseline vs. multi-omic comparison reported by Mar 31',
  goal: 'By Mar 31, have I reported an RNA-only baseline against an RNA+ATAC pipeline on a held-out split, with every planned metric, and passed my coursework?',
  weekly:
    '4 research mornings, 1 paper note, 1 research-log entry. 1 pre-registered experiment per month.',
  minimum: '2 research mornings and 1 log entry.',
  startHere: [
    [0, 0],
    [1, 0],
    [7, 0],
  ],
  pillars: [
    {
      id: 'question',
      title: 'Sharp question',
      why: 'A comparison only teaches something if I know beforehand which result would change my mind.',
      approach:
        'Write the question, the prediction and the losing condition on one page. Rewrite the page until someone else could tell whether I was wrong.',
      actions: [
        'Write the quarter question in one sentence',
        'State what result would prove me wrong',
        'Predict direction and size before each run',
        'List 3 rival explanations per hypothesis',
        'Cut any question that changes no decision',
        'Reread the question every Monday at 07:00',
        'Write one "so what" line per experiment',
        'Park new ideas in a list, not in the plan',
      ],
      example:
        'Vague: "does a second data type help?" Sharp: "on perturbations never seen in training, the second data type lowers error by more than the spread across seeds. If the gain is inside that spread, I report no evidence of benefit."',
      technique: {
        id: 'diagnose',
        apply:
          'Before planning, write the question, metric and split from memory. Whatever comes out blurry is the part to fix first.',
      },
    },
    {
      id: 'baselines',
      title: 'Strong baselines',
      why: 'A new pipeline that beats a weak baseline has shown nothing.',
      approach:
        'Start from the simplest thing that could work and make it hard to beat. Only then add complexity, one piece at a time.',
      actions: [
        'Run a predict-the-mean baseline first',
        'Add one linear baseline before any deep model',
        'Give baseline and model equal tuning budget',
        'Reproduce one published number before extending',
        'Run every comparison on at least 3 seeds',
        'Keep all baselines in one results table',
        'Change one component per run',
        'Freeze the baseline before testing the new idea',
      ],
      example:
        'A ladder: mean prediction, then linear model, then the RNA-only model, then the two-input pipeline. Each step has to beat the one before it on the same split.',
      technique: {
        id: 'worked-example',
        apply:
          'Read one reference implementation, rebuild it with the key function deleted, then write it from an empty file.',
      },
    },
    {
      id: 'evaluation',
      title: 'Honest evaluation',
      why: 'Leakage and a flattering metric are the easiest ways to fool myself.',
      approach:
        'Fix the split and the metrics before looking at results. Treat a surprisingly good number as a bug until proven otherwise.',
      actions: [
        'Fix the held-out split before modeling',
        'Write the leakage checklist and run it each time',
        'Report E-distance, MAE and Pearson together',
        'Write what each metric cannot see',
        'Add uncertainty to every reported number',
        'Look at the 10 worst errors by hand',
        'Touch the test set once per experiment',
        'Investigate every result that looks too good',
      ],
      example:
        'A drill: a random split scores well and a split by perturbation scores badly. Explain on paper, without notes, which one answers the research question and why.',
      technique: {
        id: 'interleaving',
        apply:
          'Friday quiz with mixed prompts: one split to criticize, one metric to define, one leak to find, one interval to compute.',
      },
    },
    {
      id: 'experiments',
      title: 'Experiment loop',
      why: 'Research feedback is slow, so I have to build faster loops inside it.',
      approach:
        'Pre-register one experiment a month and split it into steps that fit one morning. Use toy data to catch mistakes in minutes.',
      actions: [
        'Pre-register 1 experiment per month',
        'Do one experiment step each Tuesday',
        'Do one experiment step each Thursday',
        'Test the pipeline on toy data first',
        'Set a stop date before starting',
        'Save config and seed with every run',
        'Log negative results the same way',
        'End each session by writing the next step',
      ],
      example:
        'One month: week 1 plan and split, week 2 baseline, week 3 new pipeline, week 4 error analysis and write-up. If week 2 slips, cut scope, not the write-up.',
      technique: {
        id: 'deliberate-practice',
        apply:
          'Write the expected number before every run, then compare. The skill being trained is prediction, and it gets feedback each time.',
      },
    },
    {
      id: 'papers',
      title: 'Paper reading',
      why: 'Papers supply methods and warnings, but only if I can use them later without reopening the PDF.',
      approach:
        'Read for the current question. One paper a week, finished with a note, beats five skimmed.',
      actions: [
        'Pick the paper on Sunday, tied to the question',
        'Read one paper deeply each Monday',
        'Predict the results before reading them',
        'Write the main claim with the PDF closed',
        'Name the weakest baseline in the paper',
        'Finish 1 note with the template per week',
        'Write 1 way the paper changes my plan',
        'Drop a paper that is off-question by page 3',
      ],
      example:
        'A Monday: 10 min guessing the method from the abstract, 50 min reading, 20 min writing the claim, evidence and limits with the PDF closed, 10 min checking.',
      technique: {
        id: 'retrieval',
        apply:
          'Close the PDF and write the claim, the split and the best baseline. Open it again only to correct.',
      },
    },
    {
      id: 'foundations',
      title: 'Foundations',
      why: 'When a methods section does not land, a missing prerequisite is usually the cause.',
      approach:
        'Work on what the current experiment needs, not on "all the math first". Coursework counts here.',
      actions: [
        'List what this month’s experiment assumes',
        'Mark each item solid, shaky or unknown',
        'Study the deepest shaky item first',
        'Derive one loss on a blank page per week',
        'Write tensor shapes from memory',
        'Turn each coursework topic into 3 questions',
        'Keep a stuck log with a retry date',
        'Put coursework deadlines on the calendar',
      ],
      example:
        'A training loss makes no sense. Instead of rereading it, check whether I can write the likelihood it comes from. If not, that is today’s topic.',
      technique: {
        id: 'spacing',
        apply:
          'Rederive the same result on a blank page after 1, 3, 7 and 21 days, moving down a step after a failure.',
      },
    },
    {
      id: 'open-work',
      title: 'Open work',
      why: 'Writing it down where others can see it exposes gaps and keeps the marks honest.',
      approach:
        'Small and regular: a log entry a week, and one research post a month from what the log already holds.',
      actions: [
        'Write 1 research-log entry per week',
        'Log did, learned, open question, next',
        'Publish the prediction next to the result',
        'Turn one month of log into 1 post',
        'Draw one figure that carries the finding',
        'Ask one person to attack the evaluation',
        'Link code, config and note together',
        'Label synthetic data as synthetic',
      ],
      example:
        'A log entry: "Did: froze the split. Learned: two groups overlapped, so the first number was inflated. Open: how much? Next: rerun the baseline on Thursday."',
      technique: {
        id: 'mastery-rule',
        apply:
          'An experiment is done when a reader can find the question, the split, the result and the limits without asking me.',
      },
    },
    {
      id: 'protected-mornings',
      title: 'Protected mornings',
      why: 'Nothing else on this chart happens if the 07:00 block disappears.',
      approach:
        'Guard the start, not the length. Decide the task the night before so the morning needs no choice.',
      actions: [
        'Start at 07:00 Mon, Tue, Thu and Fri',
        'Write tomorrow’s task before 22:00',
        'Leave the phone in another room until 08:30',
        'Open the editor before any inbox',
        'Work on one task per block',
        'On bad days, do 20 minutes and log it',
        'Never miss two research mornings in a row',
        'Stop at 08:30 even when it goes well',
      ],
      example:
        'The plan: "After meditation, I sit at the desk and open the file named in last night’s note." Bad-day version: open it and work for 20 minutes.',
      technique: {
        id: 'habit-cue',
        apply:
          'Meditation is the cue and the open file is the first action. Count mornings started, not hours.',
      },
    },
  ],
  rhythm: [
    { when: 'Mon 07:00', what: 'Paper deep-dive and note' },
    { when: 'Tue 07:00', what: 'Experiment step' },
    { when: 'Thu 07:00', what: 'Experiment step' },
    {
      when: 'Fri 07:00',
      what: 'Foundations quiz, log entry, failure-mode ledger',
    },
    {
      when: 'Sun',
      what: 'Pick next week’s paper and the two experiment steps',
    },
  ],
  review: [
    'Count research mornings (of 4), paper notes (of 1) and log entries (of 1).',
    'Compare each prediction written this week with what happened.',
    'Two weeks below 4 mornings: plan 3, and protect those.',
    'An experiment past its stop date gets a write-up, not an extension.',
  ],
};
