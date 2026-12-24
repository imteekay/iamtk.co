import { useEffect } from 'react';

import type { GetStaticProps, NextPage } from 'next';
import { ParsedUrlQuery } from 'querystring';

import { Layout } from 'Base/Article/Layout';
import { Head } from 'Base/components/Head';
import { MDX } from 'Base/components/MDX';
import { isStorySlug } from 'data/stories';
import { getPaths } from 'src/lib';
import {
  type ArticlePageProps,
  loadPostArticleProps,
} from 'src/lib/getArticleProps';

interface Params extends ParsedUrlQuery {
  slug: string;
}

type PostPageProps = ArticlePageProps & {
  backLink?: { href: string; label: string };
};

const Page: NextPage<PostPageProps> = ({
  content,
  postMetadata,
  minutes,
  words,
  backLink,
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
        backLink={backLink}
        tags={postMetadata.tags}
        title={postMetadata.title}
        date={postMetadata.date}
        alternativeArticle={postMetadata.alternativeArticle}
        showSocialLinks
        minutes={minutes}
        words={words}
        status={postMetadata.status}
        updated={postMetadata.updated}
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

export const getStaticProps: GetStaticProps<PostPageProps, Params> = async (
  context,
) => {
  const slug = context.params!.slug;
  const articleProps = await loadPostArticleProps(slug);

  return {
    props: {
      ...articleProps,
      ...(isStorySlug(slug)
        ? { backLink: { href: '/stories', label: 'Stories' } }
        : {}),
    },
  };
};

export default Page;
