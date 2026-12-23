import { describe, expect, it } from 'vitest';

import { getLatest } from 'src/lib/getLatest';

describe('getLatest', () => {
  it('returns 6 items by default sorted newest-first', () => {
    const items = getLatest();

    expect(items).toHaveLength(6);
    for (let i = 1; i < items.length; i += 1) {
      expect(items[i - 1].datetime >= items[i].datetime).toBe(true);
    }
  });

  it('respects a custom limit and produces valid normalized entries', () => {
    const items = getLatest(20);

    expect(items).toHaveLength(20);
    for (const item of items) {
      expect(['post', 'note', 'microblog', 'paper']).toContain(item.type);
      expect(item.title.trim().length).toBeGreaterThan(0);
      expect(item.link.startsWith('/')).toBe(true);
      expect(item.datetime).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('returns an empty list when limit is 0', () => {
    expect(getLatest(0)).toEqual([]);
  });
});
