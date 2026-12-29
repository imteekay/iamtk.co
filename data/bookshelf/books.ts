import goodreads from './goodreads.json';
import { reviewedBooks } from './sampleBooks';

export type ShelfBook = {
  id: string;
  title: string;
  author: string;
  /** Shorter label when the author's last word isn't the surname people use. */
  spineAuthor?: string;
  rating?: number;
  /** Year I finished reading it. */
  year?: number;
  /** Only used to size the spine. */
  pages: number;
  binding: string;
  ink: string;
  /** My review on Goodreads. */
  myReview?: string;
  summary?: string;
  review?: { href: string; label: string };
  goodreadsHref: string;
};

type GoodreadsBook = {
  goodreadsId: number;
  title: string;
  author: string;
  rating: number;
  pages: number;
  year?: number;
  review?: string;
};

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

type SiteDetails = {
  /** Slug of the book on this site. */
  id?: string;
  /** Goodreads review number, for a direct link to the review. */
  goodreadsReview?: number;
  spineAuthor?: string;
};

// Keyed by Goodreads book id.
// prettier-ignore
const SITE: Record<number, SiteDetails> = {
  4069: { id: 'mans-search-for-meaning', goodreadsReview: 3049811915 },
  15881: { id: 'harry-potter-and-the-chamber-of-secrets', goodreadsReview: 3059911024 },
  72193: { id: 'harry-potter-and-the-philosophers-stone', goodreadsReview: 5394735709 },
  82888: { spineAuthor: 'Machado' },
  324750: { id: 'high-output-management', goodreadsReview: 5324937643 },
  857333: { id: 'the-art-of-learning' },
  2195464: { id: 'what-i-talk-about-when-i-talk-about-running', goodreadsReview: 5045937430 },
  9420697: { id: 'the-compound-effect', goodreadsReview: 3050869779 },
  13838796: { id: 'data-structures-and-algorithms-in-python', goodreadsReview: 3383863249 },
  25238425: { id: 'the-effective-engineer', goodreadsReview: 2744133686 },
  25541028: { id: 'elon-musk', goodreadsReview: 4335923794 },
  25614523: { id: 'originals', goodreadsReview: 3108749087 },
  25744928: { id: 'deep-work', goodreadsReview: 4032172628 },
  26312997: { id: 'peak', goodreadsReview: 2873292200 },
  32681092: { id: 'writing-an-interpreter-in-go', goodreadsReview: 3726022060 },
  34684622: { id: 'leonardo-da-vinci', goodreadsReview: 3049823070 },
  40121378: { id: 'atomic-habits', goodreadsReview: 2977169188 },
  41817546: { id: 'the-intelligence-trap', goodreadsReview: 5066698681 },
  54898389: { id: 'the-almanack-of-naval-ravikant', goodreadsReview: 5430743328 },
  56481725: { id: 'staff-engineer', goodreadsReview: 3825442347 },
  60018575: { id: 'discipline-is-destiny', goodreadsReview: 5045949918 },
  63338662: { id: '10x-is-easier-than-2x', goodreadsReview: 5357244882 },
};

/** Keeps a book's color stable when others are added to the shelf. */
const cloth = (id: number) => CLOTH[id % CLOTH.length];

export const books: ShelfBook[] = goodreads.map(
  ({ goodreadsId, review: myReview, ...book }: GoodreadsBook) => {
    const site = SITE[goodreadsId] ?? {};
    const id = site.id ?? `goodreads-${goodreadsId}`;
    const reviewed = reviewedBooks.find((entry) => entry.id === id);
    const [binding, ink] = cloth(goodreadsId);
    const spineAuthor =
      site.spineAuthor ??
      (book.author === 'The Japan Foundation' ? 'JF' : undefined);

    return {
      ...book,
      id,
      ...(spineAuthor && { spineAuthor }),
      binding: reviewed?.binding ?? binding,
      ink: reviewed?.ink ?? ink,
      ...(myReview && { myReview }),
      ...(reviewed && {
        summary: reviewed.summary,
        review: reviewed.readingLink ?? {
          href: `/bookshelf/${reviewed.id}`,
          label: 'Read the full review',
        },
      }),
      goodreadsHref: site.goodreadsReview
        ? `https://www.goodreads.com/review/show/${site.goodreadsReview}`
        : `https://www.goodreads.com/book/show/${goodreadsId}`,
    };
  },
);

export const reviewCount = books.filter((book) => book.review).length;
