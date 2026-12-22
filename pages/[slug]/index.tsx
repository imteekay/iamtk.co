import { useEffect } from 'react';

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

interface Params extends ParsedUrlQuery {
  slug: string;
}

const Page: NextPage<ArticlePageProps> = ({
  content,
  postMetadata,
  minutes,
  words,
}) => {
  useEffect(() => {
    const lazyVideos = [].slice.call(document.querySelectorAll('video.lazy'));

    if ('IntersectionObserver' in window) {
      const lazyVideoObserver = new IntersectionObserver((entries) => {
        entries.forEach((video) => {
          if (video.isIntersecting) {
            const videoElement = video.target as HTMLVideoElement;
            videoElement.load();
            videoElement.classList.remove('lazy');
            lazyVideoObserver.unobserve(videoElement);
          }
        });
      });

      lazyVideos.forEach((lazyVideo) => {
        lazyVideoObserver.observe(lazyVideo);
      });
    }
  }, []);

  return (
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
        showSocialLinks
        minutes={minutes}
        words={words}
        coverImage={postMetadata.coverImage}
      >
        <MDX content={content} />
      </Layout>
    </>
  );
};

export async function getStaticPaths() {
  return {
    paths: getPaths(),
    fallback: false,
  };
}

export const getStaticProps: GetStaticProps<ArticlePageProps, Params> = async (
  context,
) => ({
  props: await loadPostArticleProps(context.params!.slug),
});

export default Page;
