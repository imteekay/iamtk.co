import { useRef, useState } from 'react';

import styled from '@emotion/styled';
import { MotionConfig } from 'framer-motion';
import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Content, MDX } from 'Base/components/MDX';
import { serializeMDX } from 'Base/components/MDX/serialize';
import { Sidenotes } from 'Base/components/Sidenotes';
import { Title } from 'Base/components/Title';
import { ResourceCard } from 'Home/components/Commonplace/ResourceCard';
import { TopicDot, TopicPill } from 'Home/components/Commonplace/TopicPill';
import { Topic, topics, topicsBySlug } from 'data/commonplace/topics';
import {
  getAllResources,
  getRelatedTopics,
  getTopicPost,
  getTopicSummaries,
  Resource,
  TopicSummary,
} from 'src/lib/commonplace';

const TopicTitle = styled(Title)`
  margin-top: var(--space-2);
`;

const Description = styled.p`
  margin: var(--space-2) 0 var(--space-4);
  color: var(--color-text-muted);
`;

const DepthBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--color-border);
`;

const DepthStats = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const Meter = styled.div<{ color: string; value: number }>`
  height: 3px;
  border-radius: var(--radius-pill);
  background: var(--color-border);
  overflow: hidden;

  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${({ value }) => value}%;
    background: ${({ color }) => color};
    transition: width var(--duration-base) var(--ease-out);
  }
`;

const Section = styled.section`
  margin-top: var(--space-6);
`;

const SectionHeading = styled.h2`
  margin: 0 0 var(--space-3);
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
`;

const Filters = styled.div`
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
  margin-bottom: var(--space-4);
`;

const FilterPill = styled.button<{ active: boolean }>`
  min-height: 32px;
  padding: 0 var(--space-3);
  border-radius: var(--radius-pill);
  border: 1px solid
    ${({ active }) => (active ? 'var(--color-accent)' : 'var(--color-border)')};
  background: ${({ active }) =>
    active ? 'var(--color-surface-hover)' : 'transparent'};
  color: ${({ active }) =>
    active ? 'var(--color-heading)' : 'var(--color-text-muted)'};
  font: inherit;
  font-size: var(--text-xs);
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-text);
      border-color: ${({ active }) =>
        active ? 'var(--color-accent)' : 'var(--color-border-strong)'};
    }
  }

  &:active {
    transform: scale(0.97);
  }
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
`;

const RelatedRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
`;

const EmptyBox = styled.p`
  margin: var(--space-5) 0;
  padding: var(--space-4);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
`;

const TopicPost = ({ content }: { content: Content }) => {
  const articleRef = useRef<HTMLElement>(null);

  return (
    <article ref={articleRef} className="post">
      <MDX content={content} />
      <Sidenotes articleRef={articleRef} />
    </article>
  );
};

type Props = {
  topic: Topic;
  summary: TopicSummary;
  resources: Resource[];
  related: { slug: string; weight: number }[];
  post: Content | null;
};

const Page: NextPage<Props> = ({
  topic,
  summary,
  resources,
  related,
  post,
}) => {
  const [type, setType] = useState('all');

  const types = Array.from(new Set(resources.map((r) => r.type)));
  const visible = resources.filter((r) => type === 'all' || r.type === type);

  return (
    <MotionConfig reducedMotion="user">
      <Head
        title={`TK —— Commonplace: ${topic.name}`}
        description={topic.description}
        imageUrl="/logo.jpeg"
      />
      <main id="main">
        <div className="content">
          <BackLink
            href="/commonplace"
            label="Commonplace Book"
            preview={false}
          />
          <TopicTitle text={topic.name} />
          <Description>{topic.description}</Description>

          <DepthBlock>
            <DepthStats>
              <TopicDot
                color={topic.color}
                muted={summary.resourceCount === 0}
                aria-hidden="true"
              />
              <span>depth {summary.depth}/100</span>
              <span aria-hidden="true">·</span>
              <span>
                {summary.resourceCount}{' '}
                {summary.resourceCount === 1 ? 'resource' : 'resources'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {summary.ideaCount} {summary.ideaCount === 1 ? 'idea' : 'ideas'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {summary.quoteCount}{' '}
                {summary.quoteCount === 1 ? 'quote' : 'quotes'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {summary.typeCount}{' '}
                {summary.typeCount === 1 ? 'format' : 'formats'}
              </span>
            </DepthStats>
            <Meter
              color={topic.color}
              value={summary.depth}
              aria-hidden="true"
            />
          </DepthBlock>

          {resources.length === 0 ? (
            <EmptyBox>
              No resources tagged <code>{topic.slug}</code> yet. Add a note to
              begin mapping this topic.
            </EmptyBox>
          ) : (
            <>
              {/* Keyed so footnotes are re-read when the topic changes. */}
              {post ? <TopicPost key={topic.slug} content={post} /> : null}

              <Section aria-labelledby="topic-resources-heading">
                <SectionHeading id="topic-resources-heading">
                  resources
                </SectionHeading>
                {types.length > 1 ? (
                  <Filters
                    role="group"
                    aria-label="Filter topic resources by format"
                  >
                    {['all', ...types].map((t) => (
                      <FilterPill
                        key={t}
                        type="button"
                        active={t === type}
                        aria-pressed={t === type}
                        onClick={() => setType(t)}
                      >
                        {t}
                      </FilterPill>
                    ))}
                  </Filters>
                ) : null}
                <Stack>
                  {visible.map((r) => (
                    <ResourceCard key={r.slug} resource={r} />
                  ))}
                </Stack>
              </Section>
            </>
          )}

          {related.length > 0 ? (
            <Section aria-labelledby="topic-related-heading">
              <SectionHeading id="topic-related-heading">
                related topics
              </SectionHeading>
              <RelatedRow>
                {related.map((rel) => {
                  const relatedTopic = topicsBySlug[rel.slug];
                  return (
                    <TopicPill
                      key={rel.slug}
                      slug={rel.slug}
                      name={relatedTopic.name}
                      color={relatedTopic.color}
                      count={rel.weight}
                    />
                  );
                })}
              </RelatedRow>
            </Section>
          ) : null}
        </div>
      </main>
    </MotionConfig>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: topics.map((t) => ({ params: { topic: t.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = String(params?.topic);
  const all = getAllResources();
  const post = getTopicPost(slug);
  return {
    props: {
      topic: topicsBySlug[slug],
      summary: getTopicSummaries(all).find((t) => t.slug === slug)!,
      resources: all.filter((r) => r.topics.includes(slug)),
      related: getRelatedTopics(slug, all),
      post: post ? await serializeMDX(post) : null,
    },
  };
};

export default Page;
