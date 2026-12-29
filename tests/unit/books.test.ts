import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

import { books } from 'data/bookshelf/books';

describe('bookshelf catalog', () => {
  it('has unique ids', () => {
    expect(new Set(books.map((book) => book.id)).size).toBe(books.length);
  });

  it('keeps only books rated 4 stars or more', () => {
    books.forEach(({ rating }) => expect(rating).toBeGreaterThanOrEqual(4));
  });

  it('lists the latest reads first', () => {
    const years = books.map((book) => book.year ?? 0);

    expect(years).toEqual([...years].sort((a, b) => b - a));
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
