import { describe, expect, it } from 'vitest';

import { getNestedPaths, getPaths, getSeriesPaths } from 'src/lib/getPaths';
import {
  getNestedPostMetadata,
  getPostMetadata,
  getSeriesPostMetadata,
} from 'src/lib/getPostMetadata';
import { Language } from 'src/lib/languages';

describe('getPostMetadata', () => {
  it('reads metadata for top-level, nested, and series posts', () => {
    const [{ params: postParams }] = getPaths(Language.EN);
    const postMeta = getPostMetadata(postParams.slug, Language.EN);
    expect(postMeta.title.length).toBeGreaterThan(0);
    expect(postMeta.date).toMatch(/^\d{4}-\d{2}-\d{2}/);

    const [{ params: bookParams }] = getNestedPaths('bookshelf', Language.EN);
    const bookMeta = getNestedPostMetadata(
      'bookshelf',
      bookParams.book,
      Language.EN,
    );
    expect(bookMeta.title.length).toBeGreaterThan(0);

    const [{ params: seriesParams }] = getSeriesPaths(Language.EN);
    const seriesMeta = getSeriesPostMetadata(
      seriesParams.series,
      seriesParams.seriesItem,
      Language.EN,
    );
    expect(seriesMeta.title.length).toBeGreaterThan(0);
  });
});
