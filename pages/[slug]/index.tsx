import { useEffect } from 'react';

import type { NextPage } from 'next';
import { GetStaticProps } from 'next';
import { getPlaiceholder } from 'plaiceholder';
import { ParsedUrlQuery } from 'querystring';

import { Layout } from 'Base/Article/Layout';
import { Head } from 'Base/components/Head';
import { Content, linksOutCount, MDX } from 'Base/components/MDX';
import { serializeMDX } from 'Base/components/MDX/serialize';
import { getPaths } from 'src/lib';
import { getPostContent } from 'src/lib/getPostContent';
import { getPostMetadata, PostMetadata } from 'src/lib/getPostMetadata';

interface Params extends ParsedUrlQuery {
  slug: string;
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
        linksOut={linksOutCount(content)}
        coverImage={postMetadata.coverImage}
      >
        <MDX content={content} showLinksOut />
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

export const getStaticProps: GetStaticProps<PageProps, Params> = async (
  context,
) => {
  const { slug } = context.params!;
  const { postContent, minutes, words } = getPostContent(slug);
  const postMetadata = getPostMetadata(slug);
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
