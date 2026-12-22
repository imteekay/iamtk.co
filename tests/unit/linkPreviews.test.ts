import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

import { linksOutOf, pickLinkPreviews } from 'src/lib/linkPreviews';

describe('linkPreviews', () => {
  it('extracts markdown and HTML external links in first-seen order with counts', () => {
    const source = [
      'Check [React](https://react.dev) and <a href="https://nextjs.org/docs">Next</a>.',
      "Also <a href='https://react.dev'>React again</a> and [relative](/writings) and [anchor](#top).",
      'Ignore [mail](mailto:test@example.com) and duplicate [Next](https://nextjs.org/docs).',
    ].join('\n');

    expect(linksOutOf(source)).toEqual([
      { href: 'https://react.dev', count: 2 },
      { href: 'https://nextjs.org/docs', count: 2 },
    ]);
  });

  it('returns an empty list when no external http(s) links exist', () => {
    expect(linksOutOf('Just text, [local](/notes/test), and #hash.')).toEqual(
      [],
    );
  });

  it('picks only known previews for URLs referenced in the source', () => {
    const dbPath = path.join(process.cwd(), 'data', 'link-previews.json');
    const db = JSON.parse(fs.readFileSync(dbPath, 'utf8')) as Record<
      string,
      { site: string }
    >;
    const knownUrls = Object.keys(db).slice(0, 2);
    expect(knownUrls.length).toBeGreaterThan(0);

    const source = [
      `[First](${knownUrls[0]})`,
      `<a href="${knownUrls[1]}">Second</a>`,
      '[Unknown](https://nonexistent.invalid/page)',
    ].join('\n');

    const picked = pickLinkPreviews(source);
    expect(Object.keys(picked).sort()).toEqual([...knownUrls].sort());
    expect(picked[knownUrls[0]]).toEqual(db[knownUrls[0]]);
    expect(picked['https://nonexistent.invalid/page']).toBeUndefined();
  });
});
