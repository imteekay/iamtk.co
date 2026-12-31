import type { HaradaGoal } from './types';

export const girlfriend: HaradaGoal = {
  slug: 'girlfriend',
  name: 'Girlfriend',
  tier: 2,
  short: 'Weekly date nights and 3 monthly check-ins by Mar 31',
  goal: 'By Mar 31, have we had a protected date night every week and all 3 monthly "state of us" check-ins?',
  weekly: '1 date night and 2 phone-free evenings. 1 check-in per month.',
  minimum: '1 date night.',
  startHere: [
    [0, 0],
    [1, 0],
    [2, 0],
  ],
  pillars: [
    {
      id: 'date-night',
      title: 'Date night',
      why: 'Time together disappears first when work grows, unless it is booked.',
      approach:
        'Friday is protected. Take turns choosing, and keep simple options ready so planning never blocks it.',
      actions: [
        'Protect Friday evening every week',
        'Agree on the plan by Wednesday',
        'Take turns choosing',
        'Keep a shared list of 10 ideas',
        'Include free and at-home options',
        'Move it to a new date, never cancel it',
        'Try something new once a month',
        'Leave the phone in the bag',
      ],
      example:
        'A tired Friday: cook something simple together and go for a walk. It counts as fully as a restaurant.',
      technique: {
        id: 'habit-cue',
        apply:
          'Wednesday’s dinner is the cue to agree on Friday. By Friday nothing is left to decide.',
      },
    },
    {
      id: 'phone-free',
      title: 'Phone-free evenings',
      why: 'Being in the same room is not the same as being present.',
      approach:
        'Two evenings a week with a clear start, and a place where the phone goes.',
      actions: [
        'Keep Monday evening phone-free',
        'Keep Thursday evening phone-free',
        'Put the phone in another room at 19:00',
        'Tell work contacts when I am offline',
        'Eat dinner at the table, without screens',
        'Choose something to do together beforehand',
        'Allow calls from close family only',
        'Say it out loud when I slip',
      ],
      example:
        '19:00, phone in the drawer, dinner, a board game. If I need to look something up, it can wait until tomorrow.',
      technique: {
        id: 'habit-cue',
        apply:
          '"When I sit down for dinner, the phone is already in the drawer."',
      },
    },
    {
      id: 'check-in',
      title: 'Monthly check-in',
      why: 'Small problems are easier to solve while they are small.',
      approach:
        'Thirty calm minutes with the same questions each month. Listen first, and leave with one small change each.',
      actions: [
        'Book the check-in for the last weekend',
        'Use the same 4 questions every month',
        'Start with what went well',
        'Ask "what would make next month better?"',
        'Listen to the end before answering',
        'Agree on 1 small change each',
        'Look back at last month’s changes',
        'Pause and resume if it gets tense',
      ],
      example:
        'The four questions: what felt good, what felt heavy, what do you need more of, and what should we plan next?',
      technique: {
        id: 'spacing',
        apply:
          'Bring up last month’s change after a week, and again at the next check-in. Agreements fade when nobody returns to them.',
      },
    },
    {
      id: 'listening',
      title: 'Listening',
      why: 'Feeling understood usually matters more than getting a solution.',
      approach:
        'Ask whether advice is wanted. Repeat back what I heard before saying what I think.',
      actions: [
        'Ask "advice or just listening?"',
        'Repeat back what I heard before replying',
        'Ask 1 follow-up question before my story',
        'Put down what I am holding',
        'Leave a pause before answering',
        'Avoid "at least" and "you should"',
        'Ask again the next day about hard things',
        'Admit when I was not listening',
      ],
      example:
        'Instead of "you should talk to them," try "so it felt unfair because nobody asked you first?"',
      technique: {
        id: 'deliberate-practice',
        apply:
          'One small skill per week, such as repeating back. In the evening, remember one moment when I did it and one when I did not.',
      },
    },
    {
      id: 'appreciation',
      title: 'Appreciation',
      why: 'What goes unsaid is easily assumed to be unnoticed.',
      approach:
        'Be specific and say it on the same day. Small and frequent works better than rare and grand.',
      actions: [
        'Say thanks for one specific thing daily',
        'Say what it changed for me',
        'Notice effort, not only results',
        'Leave a short note now and then',
        'Say something kind about them to others',
        'Celebrate small wins on the same day',
        'Greet properly when one of us gets home',
        'Say goodnight without a screen in hand',
      ],
      example:
        'General: "thanks for everything." Specific: "you handled dinner when my day ran late, and I could finally rest."',
      technique: {
        id: 'retrieval',
        apply:
          'At night, recall one thing from the day worth thanking for. If nothing comes, I was not paying attention.',
      },
    },
    {
      id: 'shared-load',
      title: 'Shared load',
      why: 'Unspoken expectations about chores turn into resentment.',
      approach:
        'Make the work visible, including the planning, and own whole tasks instead of "helping".',
      actions: [
        'List all home tasks together once',
        'Own some tasks from start to finish',
        'Do my tasks without being reminded',
        'Include planning as work on the list',
        'Review the split at the monthly check-in',
        'Take over more when the other is overloaded',
        'Do Sunday meal prep together (optional)',
        'Fix one small annoyance per month',
      ],
      example:
        '"Tell me what to buy" leaves the planning with the other person. "Groceries are mine" includes the list, the shop and putting it away.',
      technique: {
        id: 'diagnose',
        apply:
          'Each of us guesses who does what before looking at the list. The differences are the conversation.',
      },
    },
    {
      id: 'repair',
      title: 'Good repair',
      why: 'Every couple argues. How quickly and kindly we come back matters.',
      approach:
        'Lower the temperature first, then talk about one topic. Apologize for my part without a "but".',
      actions: [
        'Ask for a break when voices rise',
        'Say when I will come back to it',
        'Return to the talk within 24 hours',
        'Talk about one topic at a time',
        'Say "I felt" instead of "you always"',
        'Apologize without a "but"',
        'Ask what would help right now',
        'Avoid hard topics when hungry or tired',
      ],
      example:
        '"I need 20 minutes, and then I want to finish this." The second half matters: it is a break, not an exit.',
      technique: {
        id: 'worked-example',
        apply:
          'After a disagreement has cooled, rewrite my first sentence the way I wish I had said it. Use that version next time.',
      },
    },
    {
      id: 'future',
      title: 'Shared plans',
      why: 'Looking forward to something together is part of the relationship.',
      approach:
        'Keep a few plans alive at different distances: this month, this quarter, some day.',
      actions: [
        'Keep one small plan in the calendar',
        'Talk about one dream per month',
        'Plan 1 day trip this quarter (optional)',
        'Put important dates in the calendar now',
        'Prepare those dates 2 weeks ahead',
        'Ask about personal goals, not only ours',
        'Support one of those goals each month',
        'Share my busy weeks in advance',
      ],
      example:
        'This month: a museum. This quarter: a day by the sea. Some day: a longer trip. Three distances, one line each.',
      technique: {
        id: 'spacing',
        apply:
          'Reminders two weeks, one week and one day before an important date, so preparation never lands on the last evening.',
      },
    },
  ],
  rhythm: [
    {
      when: 'Mon',
      what: 'Phone-free evening',
    },
    {
      when: 'Wed',
      what: 'Agree on Friday’s plan',
    },
    {
      when: 'Thu',
      what: 'Phone-free evening',
    },
    {
      when: 'Fri',
      what: 'Date night',
    },
    {
      when: 'Last weekend',
      what: 'Monthly "state of us" check-in',
    },
  ],
  review: [
    'Count only: date night (of 1) and phone-free evenings (of 2).',
    'Ask how the week felt before looking at the count. The number is not the relationship.',
    'A missed date night gets a new date before the week ends.',
    'Details stay between us. Nothing beyond counts is published.',
  ],
};
