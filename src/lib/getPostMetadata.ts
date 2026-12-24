import { ImageProps } from 'next/image';

import fs from 'fs';
import path from 'path';

import { Language } from './languages';
import { Locale } from 'src/types/Locale';

export type Tag = {
  href: '/tags/javascript';
  name: 'javascript';
};

export type CoverImage = {
  src: string;
  width?: ImageProps['width'];
  height?: ImageProps['height'];
  alt: string;
  authorHref: string;
  authorName: string;
  blurDataURL?: string;
};

export type AlternativeArticle = {
  url: string;
  language: string;
};

export type NoteKind = 'note' | 'lab-log' | 'derivation' | 'reproduction';

export type PostMetadata = {
  title: string;
  description: string;
  date: string;
  tags: Tag[];
  coverImage?: CoverImage;
  alternativeArticle: AlternativeArticle;
  /** Optional maturity of the piece, shown under the title. */
  status?: 'seedling' | 'growing' | 'evergreen';
  /** Optional ISO date of the last meaningful update. */
  updated?: string;
  /** Optional subtype for Open Lab Notebook entries under content/notes/. */
  kind?: NoteKind;
};

export function getPostMetadata(
  slug: string,
  locale: Locale = Language.EN,
): PostMetadata {
  const postsDir = path.join(process.cwd(), 'content');
  const postPath = path.join(postsDir, slug, locale, 'metadata.json');
  const postMetadata = fs.readFileSync(postPath, 'utf8');

  return JSON.parse(postMetadata);
}

export function getNestedPostMetadata(
  folder: string,
  post: string,
  locale: Locale = Language.EN,
): PostMetadata {
  const postsDir = path.join(process.cwd(), 'content', folder);
  const postPath = path.join(postsDir, post, locale, 'metadata.json');
  const postMetadata = fs.readFileSync(postPath, 'utf8');

  return JSON.parse(postMetadata);
}

export function getSeriesPostMetadata(
  series: string,
  seriesItem: string,
  locale: Locale = Language.EN,
): PostMetadata {
  const postsDir = path.join(process.cwd(), 'content', 'series');
  const postPath = path.join(
    postsDir,
    series,
    seriesItem,
    locale,
    'metadata.json',
  );

  const postMetadata = fs.readFileSync(postPath, 'utf8');

  return JSON.parse(postMetadata);
}
