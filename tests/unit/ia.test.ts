import { describe, expect, it } from 'vitest';

import { NAV_LINKS } from 'Base/components/Navbar/Navbar';
import { projectsList } from 'Home/components/Projects/projectsList';
import { seriesList } from 'Home/components/Series/seriesList';
import {
  postsList,
  WRITING_SCOPES,
  type WritingScope,
} from 'Home/components/Writings/postsList';
import { isStorySlug, storiesConfig } from 'data/stories';
import { getPostMetadata } from 'src/lib';

describe('Avenue B information architecture', () => {
  it('keeps top navbar strictly to Writing, Stories, Library, and Projects', () => {
    expect(NAV_LINKS).toEqual([
      { href: '/writings', label: 'Writing' },
      { href: '/stories', label: 'Stories' },
      { href: '/library', label: 'Library' },
      { href: '/projects', label: 'Projects' },
    ]);
  });

  it('assigns every post in postsList a valid writing scope', () => {
    const validScopes = new Set<WritingScope>(
      WRITING_SCOPES.filter((s) => s.id !== 'all').map(
        (s) => s.id as WritingScope,
      ),
    );
    const counts = new Map<WritingScope, number>();

    for (const post of postsList) {
      expect(validScopes.has(post.scope)).toBe(true);
      counts.set(post.scope, (counts.get(post.scope) ?? 0) + 1);
    }

    for (const scope of validScopes) {
      expect(counts.get(scope) ?? 0).toBeGreaterThan(0);
    }
  });

  it('leads seriesList with ML and Mathematics series', () => {
    expect(seriesList[0].link).toBe('/series/introduction-to-machine-learning');
    expect(seriesList[1].link).toBe('/series/mathematics-for-machine-learning');
  });

  it('resolves valid metadata for every story in storiesConfig', () => {
    expect(storiesConfig.length).toBeGreaterThan(0);

    for (const story of storiesConfig) {
      expect(isStorySlug(story.slug)).toBe(true);
      const metadata = getPostMetadata(story.slug);
      expect(metadata.title.trim().length).toBeGreaterThan(0);
      expect(String(metadata.date)).toMatch(/^\d{4}-\d{2}-\d{2}/);
    }
  });

  it('keeps internal Library routes out of projectsList', () => {
    const libraryRoutes = new Set([
      '/bookshelf',
      '/commonplace',
      '/habit-tracker',
      '/notes',
      '/microblog',
    ]);

    for (const project of projectsList) {
      expect(libraryRoutes.has(project.link)).toBe(false);
    }
  });
});
