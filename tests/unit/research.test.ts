import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

import {
  openResearchIntro,
  researchDirections,
  startHerePath,
} from 'data/research';
import { syllabiList } from 'data/syllabi';
import { UPDATE_KINDS, updatesList } from 'data/updates';
import { getAllNotes, getNoteSlugs } from 'src/lib/notes';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function internalRouteExists(href: string): boolean {
  if (!href.startsWith('/')) return false;
  const clean = href.split(/[?#]/)[0].replace(/^\//, '');

  if (clean.startsWith('papers/')) {
    const slug = clean.slice('papers/'.length);
    return fs.existsSync(
      path.join(CONTENT_DIR, 'papers', slug, 'en', 'metadata.json'),
    );
  }
  if (clean.startsWith('notes/')) {
    const slug = clean.slice('notes/'.length);
    return fs.existsSync(
      path.join(CONTENT_DIR, 'notes', slug, 'en', 'metadata.json'),
    );
  }
  if (clean.startsWith('series/')) {
    const rest = clean.slice('series/'.length);
    return fs.existsSync(
      path.join(CONTENT_DIR, 'series', rest, 'en', 'metadata.json'),
    );
  }
  if (clean.startsWith('bookshelf/')) {
    const slug = clean.slice('bookshelf/'.length);
    return fs.existsSync(
      path.join(CONTENT_DIR, 'bookshelf', slug, 'en', 'metadata.json'),
    );
  }
  if (clean.startsWith('commonplace/r/')) {
    const slug = clean.slice('commonplace/r/'.length);
    return fs.existsSync(
      path.join(CONTENT_DIR, 'commonplace', 'resources', `${slug}.md`),
    );
  }
  if (
    fs.existsSync(path.join(process.cwd(), 'pages', clean, 'index.tsx')) ||
    fs.existsSync(path.join(process.cwd(), 'pages', `${clean}.tsx`))
  ) {
    return true;
  }
  return fs.existsSync(path.join(CONTENT_DIR, clean, 'en', 'metadata.json'));
}

describe('Open research data modules', () => {
  it('defines honest open research directions with valid internal links', () => {
    expect(openResearchIntro.trim().length).toBeGreaterThan(20);
    expect(researchDirections.length).toBeGreaterThanOrEqual(3);

    for (const direction of researchDirections) {
      expect(direction.index).toMatch(/^\d{2}$/);
      expect(direction.eyebrow.trim().length).toBeGreaterThan(0);
      expect(direction.question.trim().length).toBeGreaterThan(10);
      expect(direction.explorations.length).toBeGreaterThan(0);

      for (const item of direction.explorations) {
        expect(item.label.trim().length).toBeGreaterThan(0);
        expect(internalRouteExists(item.href)).toBe(true);
      }
    }
  });

  it('validates every Start Here item resolves to a real route', () => {
    expect(startHerePath.length).toBeGreaterThanOrEqual(3);

    for (const item of startHerePath) {
      expect(item.title.trim().length).toBeGreaterThan(0);
      expect(item.note.trim().length).toBeGreaterThan(0);
      expect(internalRouteExists(item.href)).toBe(true);
    }
  });

  it('keeps updatesList sorted newest-first with unique IDs and valid ISO dates', () => {
    expect(updatesList.length).toBeGreaterThan(0);
    const validKinds = new Set(
      UPDATE_KINDS.filter((k) => k.id !== 'all').map((k) => k.id),
    );
    const seenIds = new Set<string>();

    for (let i = 0; i < updatesList.length; i += 1) {
      const entry = updatesList[i];
      expect(seenIds.has(entry.id)).toBe(false);
      seenIds.add(entry.id);
      expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(validKinds.has(entry.kind)).toBe(true);
      expect(entry.text.trim().length).toBeGreaterThan(0);
      if (entry.href && entry.href.startsWith('/')) {
        expect(internalRouteExists(entry.href)).toBe(true);
      }
      if (i > 0) {
        expect(updatesList[i - 1].date >= entry.date).toBe(true);
      }
    }
  });

  it('validates every curated reading syllabus and its step targets', () => {
    expect(syllabiList.length).toBeGreaterThanOrEqual(3);
    const seenSlugs = new Set<string>();

    for (const syllabus of syllabiList) {
      expect(seenSlugs.has(syllabus.slug)).toBe(false);
      seenSlugs.add(syllabus.slug);
      expect(syllabus.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(syllabus.steps.length).toBeGreaterThan(0);

      for (const step of syllabus.steps) {
        expect(step.title.trim().length).toBeGreaterThan(0);
        expect(step.why.trim().length).toBeGreaterThan(0);
        if (step.kind === 'external') {
          expect(step.href).toMatch(/^https?:\/\//);
        } else {
          expect(internalRouteExists(step.href)).toBe(true);
        }
      }
    }
  });
});

describe('Open Lab Notebook loader (src/lib/notes.ts)', () => {
  it('loads all content/notes entries with normalized dates and valid maturity status', () => {
    const slugs = getNoteSlugs();
    const notes = getAllNotes();

    expect(notes).toHaveLength(slugs.length);

    const validStatuses = new Set(['seedling', 'growing', 'evergreen']);
    for (let i = 0; i < notes.length; i += 1) {
      const note = notes[i];
      expect(note.href).toBe(`/notes/${note.slug}`);
      expect(note.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(note.status).toBeDefined();
      expect(validStatuses.has(note.status!)).toBe(true);
      expect(note.words).toBeGreaterThan(0);
      expect(note.minutes).toBeGreaterThanOrEqual(0);
      if (i > 0) {
        const prevDate = notes[i - 1].updated ?? notes[i - 1].date;
        const currDate = note.updated ?? note.date;
        expect(prevDate >= currDate).toBe(true);
      }
    }
  });
});
