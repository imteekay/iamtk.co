import Image from 'next/image';
import Link from 'next/link';

import styled from '@emotion/styled';
import type { GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { storiesConfig, type StoryKind } from 'data/stories';
import { getPostContent, getPostMetadata } from 'src/lib';

type StoryItem = {
  slug: string;
  href: string;
  title: string;
  description: string;
  date: string;
  year: string;
  kind: StoryKind;
  location?: string;
  photoCount?: number;
  bilingual?: boolean;
  minutes: number;
  cover?: {
    src: string;
    alt: string;
  };
};

type PageProps = {
  stories: StoryItem[];
};

const Intro = styled.p`
  margin: var(--space-3) 0 var(--space-6);
  color: var(--color-text-muted);
`;

const SectionLabel = styled.h2`
  margin: var(--space-6) 0 var(--space-3);
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
`;

const FeaturedStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
`;

const NarrativeGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);

  @media (min-width: 576px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const StoryCardLink = styled(Link)`
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--color-border-strong);
      background: var(--color-surface-hover);
    }

    &:hover img {
      transform: scale(1.015);
    }
  }
`;

const CoverFrame = styled.div<{ featured?: boolean }>`
  position: relative;
  width: 100%;
  aspect-ratio: ${({ featured }) => (featured ? '16 / 9' : '16 / 10')};
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;

  img {
    object-fit: cover;
    transition: transform var(--duration-base) var(--ease-out);
  }
`;

const CardBody = styled.div<{ featured?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: ${({ featured }) =>
    featured ? 'var(--space-5)' : 'var(--space-4)'};
  flex: 1;
`;

const Kicker = styled.div`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-variant-numeric: tabular-nums;
`;

const CardTitle = styled.h3<{ featured?: boolean }>`
  margin: 0;
  font-size: ${({ featured }) =>
    featured ? 'var(--text-lg)' : 'var(--text-md)'};
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-heading);
`;

const CardDescription = styled.p`
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--color-text-muted);
`;

const MetaRow = styled.div`
  margin-top: auto;
  padding-top: var(--space-2);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const StoryCard = ({
  story,
  featured = false,
}: {
  story: StoryItem;
  featured?: boolean;
}) => (
  <StoryCardLink href={story.href}>
    {story.cover ? (
      <CoverFrame featured={featured}>
        <Image
          src={story.cover.src}
          alt={story.cover.alt}
          fill
          sizes={
            featured
              ? '(max-width: 720px) 100vw, 680px'
              : '(max-width: 575px) 100vw, 330px'
          }
        />
      </CoverFrame>
    ) : null}
    <CardBody featured={featured}>
      <Kicker>
        {story.kind}
        {story.location ? ` · ${story.location}` : ` · ${story.year}`}
      </Kicker>
      <CardTitle featured={featured}>{story.title}</CardTitle>
      {story.description ? (
        <CardDescription>{story.description}</CardDescription>
      ) : null}
      <MetaRow>
        <time dateTime={story.date}>{story.date}</time>
        <span>·</span>
        <span>{story.minutes} min read</span>
        {story.photoCount ? (
          <>
            <span>·</span>
            <span>{story.photoCount} photos</span>
          </>
        ) : null}
        {story.bilingual ? (
          <>
            <span>·</span>
            <span>EN / pt-BR</span>
          </>
        ) : null}
      </MetaRow>
    </CardBody>
  </StoryCardLink>
);

const Page: NextPage<PageProps> = ({ stories }) => {
  const travelogues = stories.filter((story) => story.kind === 'travelogue');
  const narratives = stories.filter((story) => story.kind === 'narrative');

  return (
    <>
      <Head
        title="TK —— Stories"
        description="Travel photo-essays, personal experiences, and narrative reflections."
        imageUrl="/stories-in-japan/cover.webp"
      />
      <main id="main">
        <div className="content">
          <BackLink />
          <Title text="Stories" />
          <Intro>
            Travel diaries, photo-essays, and personal narratives — a quieter
            room for experiences beyond technical writing.
          </Intro>

          {travelogues.length > 0 ? (
            <section aria-labelledby="stories-travelogues">
              <SectionLabel id="stories-travelogues">
                travel journals
              </SectionLabel>
              <FeaturedStack>
                {travelogues.map((story) => (
                  <StoryCard key={story.slug} story={story} featured />
                ))}
              </FeaturedStack>
            </section>
          ) : null}

          {narratives.length > 0 ? (
            <section aria-labelledby="stories-narratives">
              <SectionLabel id="stories-narratives">
                personal narratives
              </SectionLabel>
              <NarrativeGrid>
                {narratives.map((story) => (
                  <StoryCard key={story.slug} story={story} />
                ))}
              </NarrativeGrid>
            </section>
          ) : null}
        </div>
      </main>
    </>
  );
};

export const getStaticProps: GetStaticProps<PageProps> = async () => {
  const stories: StoryItem[] = storiesConfig.map((config) => {
    const metadata = getPostMetadata(config.slug);
    const { minutes } = getPostContent(config.slug);

    return {
      slug: config.slug,
      href: `/${config.slug}`,
      title: metadata.title,
      description: config.excerpt ?? metadata.description ?? '',
      date: String(metadata.date).slice(0, 10),
      year: config.year,
      kind: config.kind,
      ...(config.location ? { location: config.location } : {}),
      ...(config.photoCount ? { photoCount: config.photoCount } : {}),
      ...(config.bilingual ? { bilingual: config.bilingual } : {}),
      minutes,
      ...(metadata.coverImage?.src
        ? {
            cover: {
              src: metadata.coverImage.src,
              alt: metadata.coverImage.alt || metadata.title,
            },
          }
        : {}),
    };
  });

  return { props: { stories } };
};

export default Page;
