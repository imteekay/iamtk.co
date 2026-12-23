import { describe, expect, it } from 'vitest';

import { getLatest } from 'src/lib/getLatest';
import {
  getAllPapers,
  getPaperMetadata,
  getPaperPaths,
  getPaperTopics,
} from 'src/lib/papers';

describe('Paper Reading section', () => {
  it('discovers papers and validates PaperMetadata schema', () => {
    const papers = getAllPapers();
    expect(papers.length).toBeGreaterThan(0);

    for (const item of papers) {
      expect(item.slug.length).toBeGreaterThan(0);
      expect(item.href).toBe(`/papers/${item.slug}`);
      expect(item.title.trim().length).toBeGreaterThan(0);
      expect(item.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(item.paper.title.trim().length).toBeGreaterThan(0);
      expect(item.paper.authors.trim().length).toBeGreaterThan(0);
      expect(item.paper.venue.trim().length).toBeGreaterThan(0);
      expect(item.paper.year).toBeGreaterThan(1990);
      expect(item.paper.url).toMatch(/^https?:\/\//);
      expect(item.paper.topics.length).toBeGreaterThan(0);
    }
  });

  it('includes the Nubank nuFormer paper with static paths and topics', () => {
    const paths = getPaperPaths();
    expect(paths).toContainEqual({
      params: { slug: 'your-spending-needs-attention' },
    });

    const meta = getPaperMetadata('your-spending-needs-attention');
    expect(meta.paper.venue).toBe('Nubank');
    expect(meta.paper.arxiv).toBe('2507.23267');

    const topics = getPaperTopics(getAllPapers());
    expect(topics.map((t) => t.topic)).toContain('transformers');
  });

  it('surfaces paper readings in getLatest()', () => {
    const latest = getLatest(50);
    const paperItems = latest.filter((item) => item.type === 'paper');
    expect(paperItems.length).toBeGreaterThan(0);
    expect(paperItems[0].link).toMatch(/^\/papers\//);
  });
});
