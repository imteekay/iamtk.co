import type { GetStaticProps, NextPage } from 'next';
import { ParsedUrlQuery } from 'querystring';

import { Layout } from 'Base/Article/Layout';
import { Head } from 'Base/components/Head';
import { MDX } from 'Base/components/MDX';
import { getPaths } from 'src/lib';
import {
  type ArticlePageProps,
  loadPostArticleProps,
} from 'src/lib/getArticleProps';
import { Language } from 'src/lib/languages';
import { Locale } from 'src/types/Locale';

interface Params extends ParsedUrlQuery {
  lang: Locale;
  slug: string;
}

const Page: NextPage<ArticlePageProps> = ({
  content,
  postMetadata,
  minutes,
  words,
}) => (
  <>
    <Head
      title={postMetadata.title}
      description={postMetadata.description}
      imageUrl={postMetadata.coverImage?.src}
    />
    <Layout
      tags={postMetadata.tags}
      title={postMetadata.title}
      date={postMetadata.date}
      alternativeArticle={postMetadata.alternativeArticle}
      minutes={minutes}
      words={words}
      status={postMetadata.status}
      updated={postMetadata.updated}
      showSocialLinks
      coverImage={postMetadata.coverImage}
      lang="pt-BR"
    >
      <MDX content={content} />
    </Layout>
  </>
);

export async function getStaticPaths() {
  return {
    paths: getPaths(Language.PT_BR),
    fallback: false,
  };
}

export const getStaticProps: GetStaticProps<ArticlePageProps, Params> = async (
  context,
) => ({
  props: await loadPostArticleProps(context.params!.slug, Language.PT_BR),
});

export default Page;
