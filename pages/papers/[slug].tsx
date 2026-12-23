import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import { getPlaiceholder } from 'plaiceholder';
import type { ParsedUrlQuery } from 'querystring';

import { Layout } from 'Base/Article/Layout';
import { Head } from 'Base/components/Head';
import { Content, linksOutCount, MDX } from 'Base/components/MDX';
import { serializeMDX } from 'Base/components/MDX/serialize';
import { PaperMetaCard } from 'Home/components/Papers';
import {
  getPaperContent,
  getPaperMetadata,
  getPaperPaths,
  type PaperMetadata,
} from 'src/lib/papers';

interface Params extends ParsedUrlQuery {
  slug: string;
}

type PageProps = {
  content: Content;
  postMetadata: PaperMetadata;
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
      title={`TK —— Paper Reading: ${postMetadata.title}`}
      description={postMetadata.description}
      imageUrl={postMetadata.coverImage?.src}
    />
    <main id="main">
      <Layout
        backLink={{ href: '/papers', label: 'Paper Reading' }}
        tags={postMetadata.tags}
        title={postMetadata.title}
        date={postMetadata.date}
        alternativeArticle={postMetadata.alternativeArticle}
        minutes={minutes}
        words={words}
        linksOut={linksOutCount(content)}
        status={postMetadata.status}
        updated={postMetadata.updated}
        showSocialLinks
        coverImage={postMetadata.coverImage}
      >
        <PaperMetaCard paper={postMetadata.paper} />
        <MDX content={content} />
      </Layout>
    </main>
  </>
);

export const getStaticPaths: GetStaticPaths<Params> = async () => ({
  paths: getPaperPaths(),
  fallback: false,
});

export const getStaticProps: GetStaticProps<PageProps, Params> = async (
  context,
) => {
  const { slug } = context.params!;
  const { postContent, minutes, words } = getPaperContent(slug);
  const postMetadata = getPaperMetadata(slug);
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
