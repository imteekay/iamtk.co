import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

import { books, reviewCount } from 'data/bookshelf/books';
import { reviewedBooks } from 'data/bookshelf/sampleBooks';

describe('bookshelf catalog', () => {
  it('has unique ids and titles', () => {
    expect(new Set(books.map((book) => book.id)).size).toBe(books.length);
    expect(new Set(books.map((book) => book.title)).size).toBe(books.length);
  });

  it('includes every reviewed book with its review link', () => {
    expect(reviewCount).toBe(reviewedBooks.length);
  });

  it('only links to reviews that exist', () => {
    books
      .map((book) => book.review?.href)
      .filter((href): href is string => !!href?.startsWith('/bookshelf/'))
      .forEach((href) => {
        const file = path.join('content', href, 'en', 'index.mdx');
        expect(fs.existsSync(file), file).toBe(true);
      });
  });
});
