import type { NextPage } from 'next';
import { GetStaticProps } from 'next';
import { getPlaiceholder } from 'plaiceholder';
import { ParsedUrlQuery } from 'querystring';

import { Layout } from 'Base/Article/Layout';
import { Head } from 'Base/components/Head';
import { Content, MDX } from 'Base/components/MDX';
import { serializeMDX } from 'Base/components/MDX/serialize';
import {
  getNestedPaths,
  getNestedPostContent,
  getNestedPostMetadata,
  PostMetadata,
} from 'src/lib';
import { Language } from 'src/lib/languages';

interface Params extends ParsedUrlQuery {
  series: string;
}

type PageProps = {
  content: Content;
  postMetadata: PostMetadata;
  minutes: number;
};

const Page: NextPage<PageProps> = ({ content, postMetadata, minutes }) => (
  <>
    <Head
      title={postMetadata.title}
      description={postMetadata.description}
      imageUrl={postMetadata.coverImage?.src}
    />
    <Layout
      backLink={{ href: '/series', label: 'All series' }}
      tags={postMetadata.tags}
      title={postMetadata.title}
      date={postMetadata.date}
      alternativeArticle={postMetadata.alternativeArticle}
      minutes={minutes}
      showSocialLinks
      coverImage={postMetadata.coverImage}
    >
      <MDX content={content} />
    </Layout>
  </>
);

export async function getStaticPaths() {
  return {
    paths: getNestedPaths('series', Language.PT_BR),
    fallback: false,
  };
}

export const getStaticProps: GetStaticProps<PageProps, Params> = async (
  context,
) => {
  const { series } = context.params!;
  const { postContent, minutes } = getNestedPostContent(
    'series',
    series,
    Language.PT_BR,
  );

  const content = await serializeMDX(postContent);
  const postMetadata = getNestedPostMetadata('series', series, Language.PT_BR);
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
