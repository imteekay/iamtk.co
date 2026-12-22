import { describe, expect, it } from 'vitest';

import { getNestedPaths, getPaths, getSeriesPaths } from 'src/lib/getPaths';
import { Language } from 'src/lib/languages';

describe('getPaths', () => {
  it('returns top-level post slugs for English and Portuguese', () => {
    const enPaths = getPaths(Language.EN);
    const ptPaths = getPaths(Language.PT_BR);

    expect(enPaths.length).toBeGreaterThan(10);
    expect(ptPaths.length).toBeGreaterThan(0);

    for (const entry of enPaths) {
      expect(typeof entry.params.slug).toBe('string');
      expect(entry.params.slug.length).toBeGreaterThan(0);
    }
  });

  it('maps nested folder names to their Next.js dynamic route parameter names', () => {
    const books = getNestedPaths('bookshelf', Language.EN);
    const notes = getNestedPaths('notes', Language.EN);

    expect(books.length).toBeGreaterThan(0);
    expect(books[0].params).toHaveProperty('book');

    expect(notes.length).toBeGreaterThan(0);
    expect(notes[0].params).toHaveProperty('notes');
  });

  it('returns series paths excluding language folders as seriesItem', () => {
    const seriesPaths = getSeriesPaths(Language.EN);

    expect(seriesPaths.length).toBeGreaterThan(0);
    for (const entry of seriesPaths) {
      expect(entry.params.seriesItem).not.toBe(Language.EN);
      expect(entry.params.seriesItem).not.toBe(Language.PT_BR);
    }
  });
});
