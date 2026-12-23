import fs from 'fs';
import path from 'path';

import { getNestedPostContent } from './getPostContent';
import type { AlternativeArticle, PostMetadata } from './getPostMetadata';
import { Language } from './languages';
import type { Locale } from 'src/types/Locale';

export type PaperSource = {
  /** Original paper title (including subtitle). */
  title: string;
  /** Author list string. */
  authors: string;
  /** Organization, lab, or publication venue (e.g. "Nubank", "NeurIPS 2024"). */
  venue: string;
  /** Paper publication year. */
  year: number;
  /** Primary paper URL (arXiv, DOI, PDF, etc.). */
  url: string;
  /** Optional arXiv identifier for compact badge display (e.g. "2507.23267"). */
  arxiv?: string;
  /** Optional companion code repository URL. */
  codeUrl?: string;
  /** Optional companion thread/post URL (e.g. X thread). */
  threadUrl?: string;
  /** ML domain/topic slugs used for filtering on /papers. */
  topics: string[];
};

export type PaperMetadata = Omit<PostMetadata, 'alternativeArticle'> & {
  alternativeArticle?: AlternativeArticle;
  paper: PaperSource;
};

export type PaperSummary = {
  slug: string;
  href: string;
  title: string;
  description: string;
  date: string;
  minutes: number;
  words: number;
  status?: PaperMetadata['status'];
  paper: PaperSource;
};

export type PaperTopicCount = {
  topic: string;
  count: number;
};

const PAPERS_DIR = path.join(process.cwd(), 'content', 'papers');

export function getPaperSlugs(locale: Locale = Language.EN): string[] {
  if (!fs.existsSync(PAPERS_DIR)) return [];

  return fs.readdirSync(PAPERS_DIR).filter((slug) => {
    const mdxPath = path.join(PAPERS_DIR, slug, locale, 'index.mdx');
    const metaPath = path.join(PAPERS_DIR, slug, locale, 'metadata.json');
    return fs.existsSync(mdxPath) && fs.existsSync(metaPath);
  });
}

export function getPaperPaths(locale: Locale = Language.EN) {
  return getPaperSlugs(locale).map((slug) => ({
    params: { slug },
  }));
}

export function getPaperMetadata(
  slug: string,
  locale: Locale = Language.EN,
): PaperMetadata {
  const metaPath = path.join(PAPERS_DIR, slug, locale, 'metadata.json');
  return JSON.parse(fs.readFileSync(metaPath, 'utf8'));
}

export function getPaperContent(slug: string, locale: Locale = Language.EN) {
  return getNestedPostContent('papers', slug, locale);
}

export function getAllPapers(locale: Locale = Language.EN): PaperSummary[] {
  return getPaperSlugs(locale)
    .map((slug): PaperSummary => {
      const metadata = getPaperMetadata(slug, locale);
      const { minutes, words } = getPaperContent(slug, locale);

      return {
        slug,
        href: `/papers/${slug}`,
        title: metadata.title,
        description: metadata.description ?? '',
        date: String(metadata.date).slice(0, 10),
        minutes,
        words,
        ...(metadata.status ? { status: metadata.status } : {}),
        paper: metadata.paper,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPaperTopics(papers: PaperSummary[]): PaperTopicCount[] {
  const counts = new Map<string, number>();

  for (const item of papers) {
    for (const topic of item.paper.topics) {
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic));
}
