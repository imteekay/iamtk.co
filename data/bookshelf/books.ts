import { reviewedBooks } from './sampleBooks';

export type ShelfBook = {
  id: string;
  title: string;
  author: string;
  /** Shorter label when the author's last word isn't the surname people use. */
  spineAuthor?: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Approximate page count, only used to size the spine. */
  pages: number;
  binding: string;
  ink: string;
  summary?: string;
  review?: { href: string; label: string };
  goodreadsHref?: string;
};

type Entry = Pick<
  ShelfBook,
  'id' | 'title' | 'author' | 'spineAuthor' | 'rating' | 'pages'
> & { goodreads?: number };

// Binding and ink pairs for books without their own colors in sampleBooks.
const CLOTH: [binding: string, ink: string][] = [
  ['#7a3038', '#ffe8c2'],
  ['#d9cba8', '#33291f'],
  ['#25455c', '#f2ead3'],
  ['#c4713a', '#22150c'],
  ['#3d5440', '#efe6c4'],
  ['#e8e2d4', '#2c2c34'],
  ['#57406a', '#f6e7cf'],
  ['#c9a044', '#2b1f10'],
  ['#2f2f33', '#e6d29a'],
  ['#8c9ea3', '#14242b'],
  ['#9c4a2f', '#fdeed0'],
];

// prettier-ignore
const entries: Entry[] = [
  { id: 'deep-work', title: 'Deep Work', author: 'Cal Newport', rating: 4, pages: 296, goodreads: 4032172628 },
  { id: '10x-is-easier-than-2x', title: '10x Is Easier Than 2x', author: 'Benjamin Hardy', rating: 4, pages: 272, goodreads: 5357244882 },
  { id: 'mans-search-for-meaning', title: "Man's Search for Meaning", author: 'Viktor E. Frankl', rating: 5, pages: 184, goodreads: 3049811915 },
  { id: 'the-almanack-of-naval-ravikant', title: 'The Almanack of Naval Ravikant', author: 'Eric Jorgenson', rating: 4, pages: 242, goodreads: 5430743328 },
  { id: 'harry-potter-and-the-chamber-of-secrets', title: 'Harry Potter and the Chamber of Secrets', author: 'J.K. Rowling', rating: 4, pages: 352, goodreads: 3059911024 },
  { id: '14-habits-of-highly-productive-developers', title: '14 Habits of Highly Productive Developers', author: 'Zeno Rocha', rating: 3, pages: 180, goodreads: 5404576455 },
  { id: 'harry-potter-and-the-philosophers-stone', title: 'Harry Potter and the Philosopher’s Stone', author: 'J.K. Rowling', rating: 4, pages: 309, goodreads: 5394735709 },
  { id: 'writing-an-interpreter-in-go', title: 'Writing an Interpreter in Go', author: 'Thorsten Ball', rating: 4, pages: 270, goodreads: 3726022060 },
  { id: 'high-output-management', title: 'High Output Management', author: 'Andrew S. Grove', rating: 4, pages: 272, goodreads: 5324937643 },
  { id: 'build', title: 'Build: An Unorthodox Guide to Making Things Worth Making', author: 'Tony Fadell', rating: 3, pages: 416, goodreads: 5088953911 },
  { id: 'the-intelligence-trap', title: 'The Intelligence Trap', author: 'David Robson', rating: 4, pages: 352, goodreads: 5066698681 },
  { id: 'discipline-is-destiny', title: 'Discipline is Destiny', author: 'Ryan Holiday', rating: 4, pages: 352, goodreads: 5045949918 },
  { id: 'what-i-talk-about-when-i-talk-about-running', title: 'What I Talk about When I Talk about Running', author: 'Haruki Murakami', rating: 4, pages: 192, goodreads: 5045937430 },
  { id: 'range', title: 'Range: Why Generalists Triumph in a Specialized World', author: 'David Epstein', rating: 4, pages: 352 },
  { id: 'data-structures-and-algorithms-in-python', title: 'Data Structures and Algorithms in Python', author: 'Michael T. Goodrich, Roberto Tamassia, Michael H. Goldwasser', rating: 4, pages: 768, goodreads: 3383863249 },
  { id: 'dont-make-me-think', title: "Don't Make Me Think", author: 'Steve Krug', rating: 4, pages: 216 },
  { id: 'that-will-never-work', title: 'That Will Never Work', author: 'Marc Randolph', rating: 3, pages: 336, goodreads: 4657319942 },
  { id: 'elon-musk', title: 'Elon Musk: Tesla, SpaceX, and the Quest for a Fantastic Future', author: 'Ashlee Vance', rating: 4, pages: 400, goodreads: 4335923794 },
  { id: 'genki-i', title: 'Genki I', author: 'Eri Banno', rating: 4, pages: 384 },
  { id: 'staff-engineer', title: 'Staff Engineer: Leadership Beyond the Management Track', author: 'Will Larson, Tanya Reilly', rating: 4, pages: 318, goodreads: 3825442347 },
  { id: 'clean-code', title: 'Clean Code', author: 'Robert C. Martin', rating: 3, pages: 464 },
  { id: 'atomic-habits', title: 'Atomic Habits', author: 'James Clear', rating: 4, pages: 320, goodreads: 2977169188 },
  { id: 'delivering-happiness', title: 'Delivering Happiness: A Path to Profits, Passion, and Purpose', author: 'Tony Hsieh', rating: 4, pages: 272 },
  { id: 'rework', title: 'Rework', author: 'Jason Fried, David Heinemeier Hansson', rating: 4, pages: 288 },
  { id: 'the-compound-effect', title: 'The Compound Effect: Jumpstart Your Income, Your Life, Your Success', author: 'Darren Hardy', rating: 4, pages: 176, goodreads: 3050869779 },
  { id: 'steve-jobs', title: 'Steve Jobs', author: 'Walter Isaacson', rating: 4, pages: 656 },
  { id: 'leonardo-da-vinci', title: 'Leonardo da Vinci', author: 'Walter Isaacson', rating: 4, pages: 624, goodreads: 3049823070 },
  { id: 'the-facebook-effect', title: 'The Facebook Effect', author: 'David Kirkpatrick', rating: 4, pages: 384 },
  { id: 'outliers', title: 'Outliers: The Story of Success', author: 'Malcolm Gladwell', rating: 3, pages: 309 },
  { id: 'mastery', title: 'Mastery', author: 'Robert Greene', rating: 4, pages: 352 },
  { id: 'peak', title: 'Peak: Secrets from the New Science of Expertise', author: 'K. Anders Ericsson, Robert Pool', rating: 5, pages: 336, goodreads: 2873292200 },
  { id: 'the-effective-engineer', title: 'The Effective Engineer', author: 'Edmond Lau', rating: 4, pages: 260, goodreads: 2744133686 },
  { id: 'the-one-thing', title: 'The One Thing', author: 'Gary Keller, Jay Papasan', rating: 3, pages: 240, goodreads: 3092808135 },
  { id: 'dom-casmurro', title: 'Dom Casmurro', author: 'Machado de Assis', spineAuthor: 'Machado', rating: 5, pages: 256 },
  { id: 'originals', title: 'Originals: How Non-Conformists Move the World', author: 'Adam M. Grant', rating: 4, pages: 336, goodreads: 3108749087 },
  { id: 'refactoring-typescript', title: 'Refactoring TypeScript', author: 'James Hickey', rating: 2, pages: 150 },
  { id: 'the-art-of-learning', title: 'The Art of Learning', author: 'Josh Waitzkin', pages: 288 },
];

export const books: ShelfBook[] = entries.map(
  ({ goodreads, ...entry }, index) => {
    const reviewed = reviewedBooks.find((book) => book.id === entry.id);
    const [binding, ink] = CLOTH[index % CLOTH.length];

    return {
      ...entry,
      binding: reviewed?.binding ?? binding,
      ink: reviewed?.ink ?? ink,
      ...(reviewed && {
        summary: reviewed.summary,
        review: reviewed.readingLink ?? {
          href: `/bookshelf/${reviewed.id}`,
          label: 'Read the full review',
        },
      }),
      ...(goodreads && {
        goodreadsHref: `https://www.goodreads.com/review/show/${goodreads}`,
      }),
    };
  },
);

export const reviewCount = books.filter((book) => book.review).length;
