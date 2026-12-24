import fs from 'fs';
import path from 'path';

import { getNestedPostContent } from './getPostContent';
import {
  getNestedPostMetadata,
  type NoteKind,
  type PostMetadata,
} from './getPostMetadata';
import { Language } from './languages';
import type { Locale } from 'src/types/Locale';

export type { NoteKind };

export const NOTE_KINDS: { id: NoteKind; label: string }[] = [
  { id: 'note', label: 'note' },
  { id: 'lab-log', label: 'lab log' },
  { id: 'derivation', label: 'derivation' },
  { id: 'reproduction', label: 'reproduction' },
];

export type NoteSummary = {
  slug: string;
  href: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  status?: PostMetadata['status'];
  kind: NoteKind;
  minutes: number;
  words: number;
};

const NOTES_DIR = path.join(process.cwd(), 'content', 'notes');

export function getNoteSlugs(locale: Locale = Language.EN): string[] {
  if (!fs.existsSync(NOTES_DIR)) return [];

  return fs.readdirSync(NOTES_DIR).filter((slug) => {
    const mdxPath = path.join(NOTES_DIR, slug, locale, 'index.mdx');
    const metaPath = path.join(NOTES_DIR, slug, locale, 'metadata.json');
    return fs.existsSync(mdxPath) && fs.existsSync(metaPath);
  });
}

export function getAllNotes(locale: Locale = Language.EN): NoteSummary[] {
  return getNoteSlugs(locale)
    .map((slug): NoteSummary => {
      const metadata = getNestedPostMetadata('notes', slug, locale);
      const { minutes, words } = getNestedPostContent('notes', slug, locale);
      const cleanDescription = (metadata.description ?? '').replace(
        /^Notes:\s*/i,
        '',
      );

      return {
        slug,
        href: `/notes/${slug}`,
        title: metadata.title,
        description:
          cleanDescription && cleanDescription !== metadata.title
            ? cleanDescription
            : '',
        date: String(metadata.date).slice(0, 10),
        ...(metadata.updated
          ? { updated: String(metadata.updated).slice(0, 10) }
          : {}),
        ...(metadata.status ? { status: metadata.status } : {}),
        kind: metadata.kind ?? 'note',
        minutes,
        words,
      };
    })
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date));
}
