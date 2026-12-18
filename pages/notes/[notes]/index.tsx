import type { NextPage } from 'next';
import { GetStaticProps } from 'next';
import { getPlaiceholder } from 'plaiceholder';
import { ParsedUrlQuery } from 'querystring';

import { Layout } from 'Base/Article/Layout';
import { Head } from 'Base/components/Head';
import { Content, linksOutCount, MDX } from 'Base/components/MDX';
import { serializeMDX } from 'Base/components/MDX/serialize';
import {
  getNestedPaths,
  getNestedPostContent,
  getNestedPostMetadata,
  PostMetadata,
} from 'src/lib';

interface Params extends ParsedUrlQuery {
  notes: string;
}

type PageProps = {
  content: Content;
  postMetadata: PostMetadata;
  minutes: number;
  words: number;
};

const Page: NextPage<PageProps> = ({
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
      backLink={{ href: '/notes', label: 'Notes' }}
      tags={postMetadata.tags}
      title={postMetadata.title}
      date={postMetadata.date}
      alternativeArticle={postMetadata.alternativeArticle}
      minutes={minutes}
      words={words}
      status={postMetadata.status}
      updated={postMetadata.updated}
      linksOut={linksOutCount(content)}
      showSocialLinks
      coverImage={postMetadata.coverImage}
    >
      <MDX content={content} showLinksOut />
    </Layout>
  </>
);

export async function getStaticPaths() {
  return {
    paths: getNestedPaths('notes'),
    fallback: false,
  };
}

export const getStaticProps: GetStaticProps<PageProps, Params> = async (
  context,
) => {
  const { notes } = context.params!;
  const { postContent, minutes, words } = getNestedPostContent('notes', notes);
  const postMetadata = getNestedPostMetadata('notes', notes);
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
      words,
    },
  };
};

export default Page;
