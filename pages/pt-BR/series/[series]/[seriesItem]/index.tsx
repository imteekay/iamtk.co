import { useRouter } from 'next/router';

import type { GetStaticProps, NextPage } from 'next';
import { ParsedUrlQuery } from 'querystring';

import { Layout } from 'Base/Article/Layout';
import { Head } from 'Base/components/Head';
import { MDX } from 'Base/components/MDX';
import { getSeriesPaths } from 'src/lib';
import {
  type ArticlePageProps,
  loadSeriesArticleProps,
} from 'src/lib/getArticleProps';
import { Language } from 'src/lib/languages';

interface Params extends ParsedUrlQuery {
  series: string;
  seriesItem: string;
}

const Page: NextPage<ArticlePageProps> = ({
  content,
  postMetadata,
  minutes,
  words,
}) => {
  const router = useRouter();

  return (
    <>
      <Head
        title={postMetadata.title}
        description={postMetadata.description}
        imageUrl={postMetadata.coverImage?.src}
      />
      <Layout
        backLink={{
          // pt-BR series have no index page; go to the English series index.
          href: `/series/${router.query.series}`,
          label: 'Série',
        }}
        tags={postMetadata.tags}
        title={postMetadata.title}
        date={postMetadata.date}
        alternativeArticle={postMetadata.alternativeArticle}
        minutes={minutes}
        words={words}
        showSocialLinks
        coverImage={postMetadata.coverImage}
      >
        <MDX content={content} />
      </Layout>
    </>
  );
};

export async function getStaticPaths() {
  return {
    paths: getSeriesPaths(Language.PT_BR),
    fallback: false,
  };
}

export const getStaticProps: GetStaticProps<ArticlePageProps, Params> = async (
  context,
) => ({
  props: await loadSeriesArticleProps(
    context.params!.series,
    context.params!.seriesItem,
    Language.PT_BR,
  ),
});

export default Page;
