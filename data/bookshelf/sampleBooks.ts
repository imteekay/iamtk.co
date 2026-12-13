export type Book = {
  id: string;
  title: string;
  author: string;
  summary: string;
  readingLink?: { href: string; label: string };
  binding: string;
  ink: string;
  height: number;
  thickness: number;
  motif: 'rings' | 'lines' | 'diamonds';
};

// Summaries are based on published writing. Books without a custom link use
// their ID as the slug under /bookshelf.
export const reviewedBooks: Book[] = [
  {
    id: 'deep-work',
    title: 'Deep Work',
    author: 'Cal Newport',
    summary:
      'Cal Newport makes the case that sustained, distraction-free attention helps us learn hard things faster and produce better work. The review turns that argument into routines: schedule blocks for demanding work, give distractions their own time, and end the day with a deliberate shutdown.',
    binding: '#833846',
    ink: '#ffe5ae',
    height: 2.31,
    thickness: 0.39,
    motif: 'diamonds',
  },
  {
    id: '10x-is-easier-than-2x',
    title: '10x Is Easier Than 2x',
    author: 'Benjamin Hardy',
    summary:
      'The book argues that a much bigger goal can simplify your decisions: instead of doing twice as much, identify the few things that make the most difference and let go of the rest. The review follows Michelangelo from one increasingly ambitious project to the next, then asks what bottleneck you would need to remove to make your own leap.',
    binding: '#2b5948',
    ink: '#f5e1b5',
    height: 2.57,
    thickness: 0.47,
    motif: 'lines',
  },
  {
    id: '14-habits-of-highly-productive-developers',
    title: '14 Habits of Highly Productive Developers',
    author: 'Zeno Rocha',
    summary:
      'Zeno Rocha treats developer productivity as a series of choices about what to learn, practice, and share. The notes explore how to get past the fear of missing out, build strong fundamentals, reinforce what you know by teaching it, and write code your future self can maintain.',
    binding: '#e4ad55',
    ink: '#302319',
    height: 2.2,
    thickness: 0.31,
    motif: 'rings',
  },
  {
    id: 'the-intelligence-trap',
    title: 'The Intelligence Trap',
    author: 'David Robson',
    summary:
      'Being smart can make you better at defending a bad conclusion. David Robson explains why intelligence alone does not protect us from bias or overconfidence. The notes trace ways to reason better: consider the opposite view, step back from your own reactions, and let mistakes and confusion teach you something.',
    binding: '#304867',
    ink: '#fff2d6',
    height: 2.61,
    thickness: 0.63,
    motif: 'diamonds',
  },
  {
    id: 'discipline-is-destiny',
    title: 'Discipline is Destiny',
    author: 'Ryan Holiday',
    summary:
      'Ryan Holiday revisits the virtue of temperance and frames self-discipline as a way to gain freedom, not punish yourself. The review focuses on what that looks like day to day: do the hard thing first, protect time for what matters, keep your emotions in check, and aim to get a little better each day.',
    binding: '#b65330',
    ink: '#fff2cb',
    height: 2.46,
    thickness: 0.48,
    motif: 'rings',
  },
  {
    id: 'what-i-talk-about-when-i-talk-about-running',
    title: 'What I Talk about When I Talk about Running',
    author: 'Haruki Murakami',
    summary:
      'Haruki Murakami took up running after leaving his jazz bar to write novels. The review follows his training, setbacks, and 100 km ultramarathon, drawing a connection between running and the focus and perseverance he relies on as a writer. What stands out is his consistency over decades, more than any single race.',
    binding: '#e1d5b9',
    ink: '#3c302c',
    height: 2.28,
    thickness: 0.33,
    motif: 'lines',
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    summary:
      'James Clear shifts the focus from ambitious goals to small behaviors you can repeat. The review explains why those behaviors compound and describes practical ways to make them stick: attach a new habit to an existing one, make good habits visible and easy, and add friction to the ones you want to break.',
    binding: '#655172',
    ink: '#ffebc9',
    height: 2.53,
    thickness: 0.52,
    motif: 'rings',
  },
  {
    id: 'the-effective-engineer',
    title: 'The Effective Engineer',
    author: 'Edmond Lau',
    summary:
      'Edmond Lau asks engineers to look for leverage: which investments make future work faster or more effective? The review revisits that question from two points in a career, starting as a junior engineer and returning with more experience. It highlights faster feedback loops, automation, measuring what matters, and validating ideas before investing heavily.',
    binding: '#4d6336',
    ink: '#fff0bd',
    height: 2.47,
    thickness: 0.5,
    motif: 'diamonds',
  },
  {
    id: 'the-art-of-learning',
    title: 'The Art of Learning',
    author: 'Josh Waitzkin',
    summary:
      'Josh Waitzkin draws on his experience in competitive chess and tai chi to explain how he learns. The essay follows three ideas that carry across both disciplines: master the fundamentals until they become intuitive, study small details deeply, and treat losses as a chance to discover what you still need to practice.',
    readingLink: {
      href: '/essays/the-art-of-learning',
      label: 'Read the essay',
    },
    binding: '#733d37',
    ink: '#f8dfaf',
    height: 2.38,
    thickness: 0.41,
    motif: 'lines',
  },
  {
    id: 'writing-an-interpreter-in-go',
    title: 'Writing an Interpreter in Go',
    author: 'Thorsten Ball',
    summary:
      'Thorsten Ball teaches how interpreters work by building one for a small language called Monkey. The companion series takes the same hands-on approach in TypeScript instead of Go: it turns source text into tokens, adds an interactive prompt, and begins parsing statements into a syntax tree.',
    readingLink: {
      href: '/series/building-an-interpreter',
      label: 'Read the series',
    },
    binding: '#326980',
    ink: '#f6f1d5',
    height: 2.62,
    thickness: 0.57,
    motif: 'diamonds',
  },
];
