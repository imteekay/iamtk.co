import { getPlaiceholder } from 'plaiceholder';

import type { Content } from 'Base/components/MDX';
import { serializeMDX } from 'Base/components/MDX/serialize';
import { getPostContent, getSeriesPostContent } from 'src/lib/getPostContent';
import {
  getPostMetadata,
  getSeriesPostMetadata,
  type PostMetadata,
} from 'src/lib/getPostMetadata';
import { Language } from 'src/lib/languages';
import type { Locale } from 'src/types/Locale';

export type ArticlePageProps = {
  content: Content;
  postMetadata: PostMetadata;
  minutes: number;
  words: number;
};

async function attachCoverPlaiceholder(
  postMetadata: PostMetadata,
): Promise<PostMetadata> {
  if (!postMetadata.coverImage?.src) {
    return postMetadata;
  }

  const plaiceholder = await getPlaiceholder(postMetadata.coverImage.src);
  return {
    ...postMetadata,
    coverImage: {
      ...postMetadata.coverImage,
      src: plaiceholder.img.src,
      blurDataURL: plaiceholder.base64,
    },
  };
}

export async function loadPostArticleProps(
  slug: string,
  language: Locale = Language.EN,
): Promise<ArticlePageProps> {
  const { postContent, minutes, words } = getPostContent(slug, language);
  const rawMetadata = getPostMetadata(slug, language);
  const [content, postMetadata] = await Promise.all([
    serializeMDX(postContent),
    attachCoverPlaiceholder(rawMetadata),
  ]);

  return {
    content,
    postMetadata,
    minutes,
    words,
  };
}

export async function loadSeriesArticleProps(
  series: string,
  seriesItem: string,
  language: Locale = Language.EN,
): Promise<ArticlePageProps> {
  const { postContent, minutes, words } = getSeriesPostContent(
    series,
    seriesItem,
    language,
  );
  const rawMetadata = getSeriesPostMetadata(series, seriesItem, language);
  const [content, postMetadata] = await Promise.all([
    serializeMDX(postContent),
    attachCoverPlaiceholder(rawMetadata),
  ]);

  return {
    content,
    postMetadata,
    minutes,
    words,
  };
}
