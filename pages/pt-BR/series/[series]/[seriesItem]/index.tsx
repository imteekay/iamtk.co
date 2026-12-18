import { useRouter } from 'next/router';

import type { NextPage } from 'next';
import { GetStaticProps } from 'next';
import { getPlaiceholder } from 'plaiceholder';
import { ParsedUrlQuery } from 'querystring';

import { Layout } from 'Base/Article/Layout';
import { Head } from 'Base/components/Head';
import { Content, linksOutCount, MDX } from 'Base/components/MDX';
import { serializeMDX } from 'Base/components/MDX/serialize';
import {
  getSeriesPostContent,
  getSeriesPostMetadata,
  PostMetadata,
  getSeriesPaths,
} from 'src/lib';
import { Language } from 'src/lib/languages';

interface Params extends ParsedUrlQuery {
  series: string;
  seriesItem: string;
}

type PageProps = {
  content: Content;
  postMetadata: PostMetadata;
  minutes: number;
};

const Page: NextPage<PageProps> = ({ content, postMetadata, minutes }) => {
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
        linksOut={linksOutCount(content)}
        showSocialLinks
        coverImage={postMetadata.coverImage}
      >
        <MDX content={content} showLinksOut />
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

export const getStaticProps: GetStaticProps<PageProps, Params> = async (
  context,
) => {
  const { series, seriesItem } = context.params!;
  const { postContent, minutes } = getSeriesPostContent(
    series,
    seriesItem,
    Language.PT_BR,
  );

  const postMetadata = getSeriesPostMetadata(
    series,
    seriesItem,
    Language.PT_BR,
  );
  const content = await serializeMDX(postContent);
  const plaiceholder = postMetadata.coverImage?.src
    ? await getPlaiceholder(postMetadata.coverImage.src)
    : undefined;

  return {
    props: {
      content,
      postMetadata: {
        ...postMetadata,
        ...(plaiceholder && {
          coverImage: {
            ...postMetadata.coverImage!,
            src: plaiceholder.img.src,
            blurDataURL: plaiceholder.base64,
          },
        }),
      },
      minutes,
    },
  };
};

export default Page;
