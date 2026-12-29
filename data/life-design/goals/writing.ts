import type { HaradaGoal } from './types';

export const writing: HaradaGoal = {
  slug: 'writing',
  name: 'Writing',
  tier: 2,
  short: '6 newsletter issues and 3 research posts out by Mar 31',
  goal: 'By Mar 31, have I published 6 Deep Medicine newsletter issues, each with evidence grades, and 3 research posts?',
  weekly:
    '2 writing blocks (Wednesday morning, Saturday). 2 issues and 1 post per month.',
  minimum: '1 writing block.',
  startHere: [
    [7, 0],
    [0, 0],
    [1, 0],
  ],
  pillars: [
    {
      id: 'topics',
      title: 'Topic queue',
      why: 'Choosing a topic during the writing block uses up the block.',
      approach:
        'The editorial plan already holds the post cards. Keep the next two chosen and ready.',
      actions: [
        'Pick both issues before the month starts',
        'Take topics from the editorial plan',
        'Write the reader’s question first',
        'Choose curation or original for each issue',
        'Check that the sources are already read',
        'Keep the next 2 topics always decided',
        'Drop a topic with no clear reader',
        'Note new ideas in one single file',
      ],
      example:
        'Card: "Reader: an engineer moving into health. Question: what is AI in medicine actually for? Type: original."',
      technique: {
        id: 'diagnose',
        apply:
          'Try to answer the reader’s question in three sentences without notes. If that fails, the topic needs reading before writing.',
      },
    },
    {
      id: 'claims',
      title: 'One clear claim',
      why: 'A piece with a claim can be wrong, which is what makes it worth reading.',
      approach:
        'Write the claim and what would refute it before drafting. Everything in the piece supports it, limits it or leaves.',
      actions: [
        'Write the claim in one sentence',
        'Write "wrong if" under every claim',
        'Put the claim in the first 5 lines',
        'Cut paragraphs that do not serve it',
        'State the strongest counter-argument',
        'End with a decision the reader can make',
        'Prefer a narrow claim to a broad one',
        'Soften any title the evidence cannot carry',
      ],
      example:
        'Too strong: "AI is revolutionizing drug discovery." Defensible: "what generative AI has changed in drug discovery, and what it has not."',
      technique: {
        id: 'deliberate-practice',
        apply:
          'Write five versions of the claim, each narrower than the last. Choose the narrowest that is still interesting.',
      },
    },
    {
      id: 'evidence',
      title: 'Evidence grades',
      why: 'Grading each claim is what this newsletter offers that a summary does not.',
      approach:
        'Grade while reading, not at the end. When the source was not read in full, say so.',
      actions: [
        'Grade every claim in the issue',
        'Mark claims that come from the company',
        'Open the primary source, not the summary',
        'Say when only the abstract was read',
        'Record the date each fact was checked',
        'Separate process gains from patient outcomes',
        'Check every number twice before sending',
        'Correct mistakes in public',
      ],
      example:
        'The ladder: benchmark, retrospective, prospective, randomized. "Works in clinics" with only a benchmark behind it stays on the first step.',
      technique: {
        id: 'interleaving',
        apply:
          'Take five claims from different articles and grade them in random order. Explain each grade in one line.',
      },
    },
    {
      id: 'drafting',
      title: 'Fast first draft',
      why: 'Editing while drafting is how a one-hour block ends with one paragraph.',
      approach:
        'Draft from memory first, then add sources. Gaps show up as brackets, not as interruptions.',
      actions: [
        'Draft on Wednesday, edit on Saturday',
        'Write the outline as 5 questions',
        'Draft the first version with notes closed',
        'Mark gaps with [check] and keep going',
        'Do not edit before the draft is complete',
        'Start with the easiest section',
        'Aim for 400 rough words per block',
        'Leave a note on where to start next',
      ],
      example:
        '"The trial enrolled [check] patients and found no clear difference in [check]." Two minutes later the paragraph is finished, and both gaps are easy to find.',
      technique: {
        id: 'retrieval',
        apply:
          'Close every tab and write what I remember. What does not come back was not understood well enough to explain.',
      },
    },
    {
      id: 'editing',
      title: 'Hard editing',
      why: 'Readers notice what was left in, not what was cut.',
      approach:
        'Three passes with one purpose each: structure, sentences, facts.',
      actions: [
        'Edit on a different day than drafting',
        'Pass 1: cut or move whole sections',
        'Pass 2: shorten sentences',
        'Pass 3: check facts and links',
        'Cut the draft by 20 percent',
        'Read the piece aloud once',
        'Replace jargon or explain it once',
        'Rewrite the opening last',
      ],
      example:
        'Before: "It is important to note that results may potentially vary." After: "Results vary by hospital." Same meaning, half the words.',
      technique: {
        id: 'worked-example',
        apply:
          'Take one admired article and list what each paragraph does. Then edit my draft to follow that structure.',
      },
    },
    {
      id: 'research-posts',
      title: 'Research posts',
      why: 'The research log already holds the material. A post makes it readable.',
      approach:
        'Once a month, turn one experiment or a set of paper notes into a post, including what did not work.',
      actions: [
        'Publish 1 research post per month',
        'Start from the research log, not a blank page',
        'Include the prediction made beforehand',
        'Show one figure that carries the result',
        'State what did not work',
        'Link to the code or the note',
        'Label invented data as invented',
        'Write the limits section first',
      ],
      example:
        'Skeleton: question, prediction, what I ran, what happened, what I believe now, what would change my mind.',
      technique: {
        id: 'spacing',
        apply:
          'Write the summary again a week later without looking. Whatever changed or vanished shows where the post is unclear.',
      },
    },
    {
      id: 'feedback',
      title: 'Reader feedback',
      why: 'I cannot see from the inside where a reader gets lost.',
      approach:
        'Ask one precise question instead of "any thoughts?", and keep the answers in one place.',
      actions: [
        'Send 1 draft per month to one reader',
        'Ask "where did you stop reading?"',
        'Ask readers to repeat the claim back',
        'Answer every reply within 3 days',
        'Write down 1 lesson per issue',
        'Compare issues with each other, not others',
        'Update old posts when facts change',
        'End issues with one real question',
      ],
      example:
        'If the reader repeats a different claim from the one I wrote, the opening needs work, not the reader.',
      technique: {
        id: 'deliberate-practice',
        apply:
          'One weakness per month, such as openings. Rewrite three, and ask the same reader to compare them.',
      },
    },
    {
      id: 'writing-blocks',
      title: 'Two blocks a week',
      why: 'Publishing regularly depends on the blocks, not on inspiration.',
      approach:
        'Wednesday drafts, Saturday edits and sends. Each block starts from last time’s note.',
      actions: [
        'Write on Wednesday, 07:00 to 08:30',
        'Write for 1 hour on Saturday',
        'Open last week’s note first',
        'Close the browser while drafting',
        'Fix the publishing date in advance',
        'Send at "good enough" on the date',
        'On bad weeks, protect the Wednesday block',
        'Never skip two blocks in a row',
      ],
      example:
        'The month: weeks 1 and 2 make issue one, weeks 3 and 4 make issue two. The research post takes the Saturday with the lightest edit.',
      technique: {
        id: 'habit-cue',
        apply:
          '"After meditation on Wednesday, I open the draft." The file is already on the screen from the night before.',
      },
    },
  ],
  rhythm: [
    {
      when: 'Wed 07:00',
      what: 'Draft the issue or the post',
    },
    {
      when: 'Sat',
      what: 'Edit and publish, 1 hour, before the film piece',
    },
    {
      when: 'Sun',
      what: 'Choose what Wednesday’s block will produce',
    },
  ],
  review: [
    'Count writing blocks (of 2).',
    'Check the month: 2 issues and 1 post, or a clear date for each.',
    'Every claim published this week has a grade.',
    'Two weeks with one block: make the pieces shorter, not less frequent.',
  ],
};
