export type Book = {
  id: string;
  title: string;
  author: string;
  summary: string;
  binding: string;
  ink: string;
  height: number;
  thickness: number;
  motif: 'rings' | 'lines' | 'diamonds';
};

// Prototype catalog: edit these entries to swap in your own recommendations.
export const sampleBooks: Book[] = [
  {
    id: 'invisible-cities',
    title: 'Invisible Cities',
    author: 'Italo Calvino',
    summary:
      'Marco Polo describes impossible cities to Kublai Khan. Each one is a small thought experiment about memory, desire, or what we actually mean by home.',
    binding: '#833846',
    ink: '#ffe5ae',
    height: 2.31,
    thickness: 0.39,
    motif: 'diamonds',
  },
  {
    id: 'design-of-everyday-things',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    summary:
      'A guide to noticing what ordinary objects ask of us. Once you start looking for good feedback and visible controls, a confusing door stops feeling like a personal failure.',
    binding: '#2b5948',
    ink: '#f5e1b5',
    height: 2.57,
    thickness: 0.47,
    motif: 'lines',
  },
  {
    id: 'a-room-of-ones-own',
    title: 'A Room of One’s Own',
    author: 'Virginia Woolf',
    summary:
      'Woolf asks what it takes to write freely. Her answer starts with money and a room of one’s own, then opens into a larger argument about whose work gets to exist.',
    binding: '#e4ad55',
    ink: '#302319',
    height: 2.2,
    thickness: 0.31,
    motif: 'rings',
  },
  {
    id: 'a-pattern-language',
    title: 'A Pattern Language',
    author: 'Christopher Alexander and others',
    summary:
      'A catalog of patterns for making towns, buildings, and rooms more livable, from choosing where to put a window seat to leaving space for a neighborhood to grow.',
    binding: '#304867',
    ink: '#fff2d6',
    height: 2.61,
    thickness: 0.63,
    motif: 'diamonds',
  },
  {
    id: 'the-dispossessed',
    title: 'The Dispossessed',
    author: 'Ursula K. Le Guin',
    summary:
      'A physicist crosses between two societies that define freedom differently. Neither emerges as a finished utopia, which is exactly what makes them worth comparing.',
    binding: '#b65330',
    ink: '#fff2cb',
    height: 2.46,
    thickness: 0.48,
    motif: 'rings',
  },
  {
    id: 'ways-of-seeing',
    title: 'Ways of Seeing',
    author: 'John Berger',
    summary:
      'A short, direct invitation to ask who made an image, who gets to look, and what changes when it moves from a gallery wall to a printed page.',
    binding: '#e1d5b9',
    ink: '#3c302c',
    height: 2.28,
    thickness: 0.33,
    motif: 'lines',
  },
  {
    id: 'the-creative-act',
    title: 'The Creative Act',
    author: 'Rick Rubin',
    summary:
      'Less a method for making things than a reminder to pay attention, leave room for accidents, and separate the act of making from the urge to judge it.',
    binding: '#655172',
    ink: '#ffebc9',
    height: 2.53,
    thickness: 0.52,
    motif: 'rings',
  },
  {
    id: 'braiding-sweetgrass',
    title: 'Braiding Sweetgrass',
    author: 'Robin Wall Kimmerer',
    summary:
      'Botany and Indigenous teachings meet in essays about reciprocity. The book shifts the question from what we can take from a place to what we owe it.',
    binding: '#4d6336',
    ink: '#fff0bd',
    height: 2.47,
    thickness: 0.5,
    motif: 'diamonds',
  },
  {
    id: 'the-library-at-night',
    title: 'The Library at Night',
    author: 'Alberto Manguel',
    summary:
      'A tour of libraries as physical spaces and private obsessions. It makes a strong case that the way we arrange our books tells a story of its own.',
    binding: '#733d37',
    ink: '#f8dfaf',
    height: 2.38,
    thickness: 0.41,
    motif: 'lines',
  },
  {
    id: 'the-art-of-looking-sideways',
    title: 'The Art of Looking Sideways',
    author: 'Alan Fletcher',
    summary:
      'An eclectic collection of visual puzzles, quotations, and scraps. It’s a book to open at random when you’ve been looking at the same thing for too long.',
    binding: '#326980',
    ink: '#f6f1d5',
    height: 2.62,
    thickness: 0.57,
    motif: 'diamonds',
  },
];
