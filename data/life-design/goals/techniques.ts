import type { Technique, TechniqueId } from './types';

export const techniques: Technique[] = [
  {
    id: 'diagnose',
    name: 'Diagnose first',
    what: 'Try to do the thing before studying it, and start at the first step that fails.',
    how: 'Give each assumed skill two minutes with notes closed. Mark it solid, shaky or unknown, then work on the deepest shaky one.',
  },
  {
    id: 'worked-example',
    name: 'Worked example, then blank page',
    what: 'Study one solved case, then take the support away in steps.',
    how: 'Read a finished example, complete one with a part removed, then produce one from nothing.',
  },
  {
    id: 'retrieval',
    name: 'Retrieval',
    what: 'Pull the idea out of memory instead of rereading it.',
    how: 'Close the source, write or say the answer, then check. If stuck, look once at the missing piece only.',
  },
  {
    id: 'spacing',
    name: 'Spacing',
    what: 'Come back to it later, at growing gaps.',
    how: 'Review after 1, 3, 7, 21 and 60 days. Pass: move up a step. Fail: move down one. The ladder is a default, not a law.',
  },
  {
    id: 'interleaving',
    name: 'Interleaving',
    what: 'Mix types of problem, so choosing the method becomes part of the practice.',
    how: 'Learn each type on its own first. Once each makes sense, mix them in one session.',
  },
  {
    id: 'deliberate-practice',
    name: 'Deliberate practice',
    what: 'Repeat one specific weakness, just beyond what is reliable, with feedback every time.',
    how: 'Name one weak sub-skill, one repeatable drill and one result that can be checked.',
  },
  {
    id: 'mastery-rule',
    name: 'Mastery rule',
    what: 'Decide what "done" means before starting, and advance on that, not on the calendar.',
    how: 'Write a pass rule such as "unaided, on two separate days". Pass it, then move on.',
  },
  {
    id: 'habit-cue',
    name: 'If-then cue',
    what: 'Tie the action to something that already happens, so it does not need a decision.',
    how: 'Write "after X, I do Y at Z", and define a tiny version for bad days.',
  },
];

export const techniqueById = Object.fromEntries(
  techniques.map((t) => [t.id, t]),
) as Record<TechniqueId, Technique>;
