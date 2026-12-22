import { describe, expect, it } from 'vitest';

import {
  iconOf,
  isImage,
  isPdf,
  marksFor,
} from 'Base/components/LinkPopup/marks';

describe('LinkPopup marks', () => {
  it('detects known site icons including subdomains and www prefixes', () => {
    expect(iconOf(new URL('https://x.com/wordsofteekay'))).toBe('x');
    expect(iconOf(new URL('https://www.twitter.com/wordsofteekay'))).toBe('x');
    expect(iconOf(new URL('https://youtu.be/abc123'))).toBe('youtube');
    expect(iconOf(new URL('https://en.wikipedia.org/wiki/TypeScript'))).toBe(
      'wikipedia',
    );
    expect(iconOf(new URL('https://news.ycombinator.com/item?id=1'))).toBe(
      'ycombinator',
    );
    expect(iconOf(new URL('https://www.amazon.com.br/dp/1234'))).toBe('amazon');
    expect(iconOf(new URL('https://iamtk.substack.com/p/hello'))).toBe(
      'substack',
    );
    expect(iconOf(new URL('https://arxiv.org/abs/1706.03762'))).toBe('arxiv');
    expect(iconOf(new URL('https://example.org/article'))).toBeUndefined();
  });

  it('identifies image and PDF paths case-insensitively', () => {
    expect(isImage(new URL('https://example.com/photo.WEBP'))).toBe(true);
    expect(isImage(new URL('https://example.com/photo.png?w=400'))).toBe(true);
    expect(isImage(new URL('https://example.com/page.html'))).toBe(false);

    expect(isPdf(new URL('https://arxiv.org/pdf/1706.03762.PDF'))).toBe(true);
    expect(isPdf(new URL('https://arxiv.org/abs/1706.03762'))).toBe(false);
  });

  it('returns empty marks for internal, relative, non-http, invalid, and GitHub links', () => {
    expect(marksFor('/writings')).toEqual({});
    expect(marksFor('#section')).toEqual({});
    expect(marksFor('mailto:tk@example.com')).toEqual({});
    expect(marksFor('https://iamtk.co/writings')).toEqual({});
    expect(marksFor('https://www.iamtk.co/bookshelf')).toEqual({});
    expect(
      marksFor('http://localhost:3000/series', 'http://localhost:3000'),
    ).toEqual({});
    expect(marksFor('https://github.com/imteekay/iamtk.co')).toEqual({});
  });

  it('assigns PDF, icon, IMG, Vimeo play, or generic arrow marks by precedence', () => {
    expect(marksFor('https://arxiv.org/pdf/1706.03762.pdf')).toEqual({
      mark: 'PDF',
    });
    expect(marksFor('https://en.wikipedia.org/wiki/Lambda_calculus')).toEqual({
      icon: 'wikipedia',
    });
    expect(marksFor('https://cdn.example.com/diagram.svg')).toEqual({
      mark: 'IMG',
    });
    expect(marksFor('https://vimeo.com/123456')).toEqual({ mark: '▶' });
    expect(marksFor('https://example.com/essay')).toEqual({ mark: '↗' });
  });
});
