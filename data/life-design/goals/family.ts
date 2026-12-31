import type { HaradaGoal } from './types';

export const family: HaradaGoal = {
  slug: 'family',
  name: 'Family',
  tier: 2,
  short: 'No week without contact through Mar 31',
  goal: 'By Mar 31, has every week had contact with my family, with 2 calls in at least 80% of them?',
  weekly: '2 calls. A visit or a long call on Sunday every 2 weeks.',
  minimum: '1 call.',
  startHere: [
    [0, 0],
    [1, 0],
    [2, 0],
  ],
  pillars: [
    {
      id: 'calls',
      title: 'Two calls a week',
      why: 'Calls that depend on remembering are the ones that do not happen.',
      approach:
        'Monday and Wednesday, attached to the end of the workout or to dinner. Short is fine.',
      actions: [
        'Call on Monday evening',
        'Call on Wednesday evening',
        'Call while walking home if time is short',
        'Accept 10 minutes as a full call',
        'Try again the next day if nobody answers',
        'Prefer a voice call to a message',
        'Put both calls in the calendar',
        'Send a voice note when a call is impossible',
      ],
      example:
        '"After the workout, I call before I shower." Ten minutes, and it is done before the evening fills up.',
      technique: {
        id: 'habit-cue',
        apply:
          'The cue is the end of Monday’s and Wednesday’s workout. If it fails twice, move the cue, not the call.',
      },
    },
    {
      id: 'sundays',
      title: 'Sunday visits',
      why: 'Longer time together allows conversations that short calls do not.',
      approach:
        'Alternate Sundays, agreed in advance. When a visit is not possible, a long call replaces it.',
      actions: [
        'Visit or call long every second Sunday',
        'Fix the dates for the month in advance',
        'Ask what they would like to do',
        'Cook or eat something together',
        'Arrive without a hurry to leave',
        'Leave work and laptop at home',
        'Replace a missed visit with a long call',
        'Take one photo together',
      ],
      example:
        'The month: second and fourth Sundays. If the second fails, a one-hour call on the same day, and the fourth stays.',
      technique: {
        id: 'spacing',
        apply:
          'A fixed two-week rhythm. Do not let two Sundays pile up into one long visit at the end of the month.',
      },
    },
    {
      id: 'real-questions',
      title: 'Better questions',
      why: '"How are you?" usually gets "fine".',
      approach:
        'Ask about something specific, preferably something they mentioned last time.',
      actions: [
        'Ask about something from the last call',
        'Ask one open question per call',
        'Ask for their opinion on a decision',
        'Ask how a thing was done in their time',
        'Let silences last a little longer',
        'Ask what they are looking forward to',
        'Avoid turning every answer into advice',
        'Finish by asking what they need',
      ],
      example:
        'Instead of "all good?", try "how did the thing you were planning on Tuesday turn out?"',
      technique: {
        id: 'retrieval',
        apply:
          'Before dialing, recall two things from the last call without looking anything up. Ask about one of them.',
      },
    },
    {
      id: 'stories',
      title: 'Family stories',
      why: 'These stories exist only in a few memories.',
      approach: 'Collect one at a time, with permission. They stay private.',
      actions: [
        'Ask for 1 old story per month',
        'Ask permission before recording',
        'Write the story down on the same day',
        'Ask who the people in a photo are',
        'Save one family recipe per quarter',
        'Keep it all in one private folder',
        'Read a story back to check the details',
        'Publish none of it',
      ],
      example:
        'A prompt that works: "what was your first job like?" Follow with "who was with you?" and then simply listen.',
      technique: {
        id: 'spacing',
        apply:
          'Return to a story a month later with one more question. Second tellings bring new details.',
      },
    },
    {
      id: 'practical-help',
      title: 'Practical help',
      why: 'Doing something useful is a form of affection too.',
      approach:
        'Offer specific help instead of "let me know". Finish what I offer.',
      actions: [
        'Offer one specific thing per month',
        'Handle one digital task when visiting',
        'Write simple steps for repeated problems',
        'Finish what I promise within a week',
        'Ask before fixing',
        'Do it together when they want to learn',
        'Keep a short list of open requests',
        'Respect it when the answer is no',
      ],
      example:
        '"Do you need anything?" gets a no. "Shall I set up the new phone on Sunday?" gets a yes.',
      technique: {
        id: 'worked-example',
        apply:
          'For a repeated phone task: show it once, do it together once, then let them do it while I only watch.',
      },
    },
    {
      id: 'wellbeing',
      title: 'Looking out',
      why: 'Changes are easier to notice with regular contact.',
      approach:
        'Pay attention without interrogating. Encourage, do not manage.',
      actions: [
        'Ask how they have been sleeping',
        'Notice changes in energy or mood',
        'Ask if any appointment needs company',
        'Know who to call in an emergency',
        'Suggest a walk together when visiting',
        'Ask what has been fun lately',
        'Offer to go along, not to take over',
        'Keep all health details private',
      ],
      example:
        '"Would you like company on Thursday?" offers help and leaves the decision with them.',
      technique: {
        id: 'diagnose',
        apply:
          'Ask before assuming. Name what I noticed, then ask what is behind it, instead of arriving with the answer.',
      },
    },
    {
      id: 'dates',
      title: 'Dates that matter',
      why: 'Remembering is a simple way to show that someone matters.',
      approach:
        'Move the remembering into the calendar and keep the attention for the person.',
      actions: [
        'Enter all birthdays in the calendar',
        'Set a reminder 2 weeks before',
        'Note gift ideas when they come up',
        'Call on the day, not only text',
        'Ask about big days the day after',
        'Plan the next holiday visit early',
        'Write a card by hand once a quarter',
        'Include relatives I rarely call',
      ],
      example:
        'In March someone mentions a book. It goes on the gift list that day, and the birthday months later is easy.',
      technique: {
        id: 'spacing',
        apply:
          'Reminders at two weeks, three days and on the day: choose, buy, call.',
      },
    },
    {
      id: 'patience',
      title: 'Patience',
      why: 'Old patterns come back quickly with family.',
      approach:
        'Prepare for the topics that usually go wrong. Kindness counts more than being right.',
      actions: [
        'Eat and rest before a difficult talk',
        'Pause before answering a sore topic',
        'Let a harmless mistake pass',
        'Change the subject kindly when needed',
        'Say sorry on the same day',
        'Say "I love you" or show it each visit',
        'Accept different opinions at the table',
        'End every call on a warm note',
      ],
      example:
        'If the usual topic comes up, then: "I see it differently, but tell me how your week was." Written beforehand, it is easier to say.',
      technique: {
        id: 'habit-cue',
        apply:
          'One if-then sentence for the topic that usually goes wrong. Rehearse it once before a visit.',
      },
    },
  ],
  rhythm: [
    {
      when: 'Mon evening',
      what: 'Family call',
    },
    {
      when: 'Wed evening',
      what: 'Family call',
    },
    {
      when: 'Every 2nd Sun',
      what: 'Visit or long call',
    },
  ],
  review: [
    'Count only: calls (of 2) and the Sunday visit when one was due.',
    'No week with zero contact. If the week is closing at zero, call today.',
    'Write one thing to ask about next time, in private notes.',
    'Nothing beyond counts is published.',
  ],
};
