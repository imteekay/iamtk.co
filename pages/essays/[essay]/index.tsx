import type { NextPage } from 'next';
import { GetStaticProps } from 'next';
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
  essay: string;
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
      backLink={{ href: '/writings', label: 'Writing' }}
      tags={postMetadata.tags}
      title={postMetadata.title}
      date={postMetadata.date}
      alternativeArticle={postMetadata.alternativeArticle}
      showSocialLinks
      minutes={minutes}
      words={words}
      status={postMetadata.status}
      updated={postMetadata.updated}
      linksOut={linksOutCount(content)}
      coverImage={postMetadata.coverImage}
    >
      <MDX content={content} showLinksOut />
    </Layout>
  </>
);

export async function getStaticPaths() {
  return {
    paths: getNestedPaths('essay'),
    fallback: false,
  };
}

export const getStaticProps: GetStaticProps<PageProps, Params> = async (
  context,
) => {
  const { essay } = context.params!;
  const { postContent, minutes, words } = getNestedPostContent('essay', essay);
  const postMetadata = getNestedPostMetadata('essay', essay);
  const content = await serializeMDX(postContent);

  return {
    props: {
      content,
      postMetadata,
      minutes,
      words,
    },
  };
};

export default Page;
