import { describe, expect, it } from 'vitest';

import { topics, topicsBySlug } from 'data/commonplace/topics';
import {
  getAllResources,
  getConnections,
  getRelatedTopics,
  getResource,
  getResourcesByTopic,
  getTopicSummaries,
  Resource,
  getTopicPost,
} from 'src/lib/commonplace';

const fixtureResources: Resource[] = [
  {
    slug: 'alpha',
    title: 'Alpha Book',
    type: 'book',
    url: 'https://example.com/alpha',
    author: 'Author A',
    topics: ['software', 'learning'],
    date: '2026-04-10',
    rating: 5,
    placeholder: false,
    ideas: ['Idea 1', 'Idea 2'],
    quotes: ['Quote 1'],
    notes: 'Some notes',
  },
  {
    slug: 'beta',
    title: 'Beta Paper',
    type: 'paper',
    url: 'https://example.com/beta',
    author: 'Author B',
    topics: ['software', 'learning', 'focus'],
    date: '2026-03-01',
    rating: 4,
    placeholder: false,
    ideas: ['Idea 3'],
    quotes: [],
    notes: '',
  },
  {
    slug: 'gamma',
    title: 'Gamma Video',
    type: 'video',
    url: 'https://example.com/gamma',
    author: 'Author C',
    topics: ['software', 'focus'],
    date: '2026-01-15',
    rating: 4,
    placeholder: false,
    ideas: [],
    quotes: ['Quote 2', 'Quote 3'],
    notes: '',
  },
];

describe('commonplace topic posts', () => {
  const all = getAllResources();
  const covered = topics.filter(({ slug }) =>
    all.some((r) => r.topics.includes(slug)),
  );

  it.each(covered.map((t) => t.slug))(
    '%s has a post citing exactly its resources',
    (topic) => {
      const cited = Array.from(
        getTopicPost(topic)?.matchAll(/\]\(\/commonplace\/r\/([\w-]+)\)/g) ??
          [],
        (match) => match[1],
      );
      const expected = all
        .filter((r) => r.topics.includes(topic))
        .map((r) => r.slug);

      expect(cited.sort()).toEqual(expected.sort());
    },
  );
});

describe('commonplace', () => {
  it('loads all markdown resources sorted newest-first with valid topic slugs', () => {
    const resources = getAllResources();

    expect(resources.length).toBeGreaterThan(0);
    for (let i = 1; i < resources.length; i += 1) {
      expect(resources[i - 1].date >= resources[i].date).toBe(true);
    }

    for (const resource of resources) {
      for (const slug of resource.topics) {
        expect(slug in topicsBySlug).toBe(true);
      }
    }

    const first = resources[0];
    expect(getResource(first.slug)?.title).toBe(first.title);
    expect(getResource('non-existent-resource-slug')).toBeNull();

    if (first.topics[0]) {
      const byTopic = getResourcesByTopic(first.topics[0]);
      expect(byTopic.some((item) => item.slug === first.slug)).toBe(true);
    }
  });

  it('computes topic summaries including counts, type diversity, depth, and latest date', () => {
    const summaries = getTopicSummaries(fixtureResources);

    expect(summaries).toHaveLength(topics.length);

    const software = summaries.find((summary) => summary.slug === 'software');
    expect(software).toBeDefined();
    expect(software?.resourceCount).toBe(3);
    expect(software?.ideaCount).toBe(3);
    expect(software?.quoteCount).toBe(3);
    expect(software?.typeCount).toBe(3);
    // depth = min(100, 3 * 12 + 3 * 8 + 3 * 2) = 66
    expect(software?.depth).toBe(66);
    expect(software?.latest).toBe('2026-04-10');

    const unexplored = summaries.find(
      (summary) => !['software', 'learning', 'focus'].includes(summary.slug),
    );
    expect(unexplored?.resourceCount).toBe(0);
    expect(unexplored?.depth).toBe(0);
    expect(unexplored?.latest).toBeNull();
  });

  it('caps computed topic depth at 100', () => {
    const many: Resource[] = Array.from({ length: 10 }, (_, index) => ({
      ...fixtureResources[0],
      slug: `r-${index}`,
      topics: ['software'],
      ideas: ['a', 'b', 'c'],
    }));

    const software = getTopicSummaries(many).find(
      (summary) => summary.slug === 'software',
    );
    expect(software?.depth).toBe(100);
  });

  it('builds weighted topic connections and sorts related topics descending', () => {
    const connections = getConnections(fixtureResources);
    const byPair = new Map(
      connections.map((c) => [`${c.source}|${c.target}`, c.weight]),
    );

    expect(byPair.get('learning|software')).toBe(2);
    expect(byPair.get('focus|software')).toBe(2);
    expect(byPair.get('focus|learning')).toBe(1);

    const relatedToFocus = getRelatedTopics('focus', fixtureResources);
    expect(relatedToFocus).toEqual([
      { slug: 'software', weight: 2 },
      { slug: 'learning', weight: 1 },
    ]);
  });
});
