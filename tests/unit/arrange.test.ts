import { describe, expect, it } from 'vitest';

import {
  BAY_WIDTH,
  arrange,
  leanFootprint,
} from 'Home/components/Bookshelf/Shelf/arrange';
import { books } from 'data/bookshelf/books';

describe('bookcase arrangement', () => {
  const bays = arrange(books);

  it('places every book once, in catalog order', () => {
    const placed = bays.flatMap(({ stack, upright, leaner }) => [
      ...stack,
      ...upright,
      ...(leaner ? [leaner] : []),
    ]);

    expect(placed.map(({ book }) => book.id)).toEqual(
      books.map((book) => book.id),
    );
  });

  it('never overfills a compartment', () => {
    bays.forEach(({ upright, leaner }) => {
      const used =
        upright.reduce((sum, v) => sum + v.thickness, 0) +
        (leaner ? leanFootprint(leaner, upright[upright.length - 1]).width : 0);

      expect(used).toBeLessThanOrEqual(BAY_WIDTH);
    });
  });
});
