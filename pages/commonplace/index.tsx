import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { MotionConfig } from 'framer-motion';
import type { GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import {
  CommonplaceControls,
  type CommonplaceView,
} from 'Home/components/Commonplace/CommonplaceControls';
import { ResourceCard } from 'Home/components/Commonplace/ResourceCard';
import { TopicDot } from 'Home/components/Commonplace/TopicPill';
import { topicsBySlug } from 'data/commonplace/topics';
import {
  Connection,
  getAllResources,
  getConnections,
  getTopicSummaries,
  Resource,
  TopicSummary,
} from 'src/lib/commonplace';

const TopicGraph = dynamic<{
  topics: TopicSummary[];
  connections: Connection[];
}>(
  () =>
    import('Home/components/Commonplace/TopicGraph').then((m) => m.TopicGraph),
  { ssr: false },
);

const contentWideClass = css`
  max-width: min(var(--wide-width, 960px), 100%);
`;

const Intro = styled.p`
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
`;

const Section = styled.section`
  margin-top: var(--space-6);
`;

const SectionHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
`;

const SectionHeading = styled.h2`
  margin: 0;
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
`;

const SectionMeta = styled.span`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const TopicGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);

  @media (min-width: 576px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 820px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const TopicCardLink = styled(Link)<{ explored: boolean }>`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  text-decoration: none;
  color: inherit;
  background: ${({ explored }) =>
    explored ? 'var(--color-surface)' : 'transparent'};
  border: 1px ${({ explored }) => (explored ? 'solid' : 'dashed')}
    var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--color-border-strong);
      background: var(--color-surface-hover);
    }
  }
`;

const TopicCardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
`;

const TopicTitleGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
`;

const TopicName = styled.span`
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-heading);
`;

const TopicCount = styled.span`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const TopicDescription = styled.p`
  margin: 0;
  font-size: var(--text-xs);
  line-height: 1.55;
  color: var(--color-text-muted);
`;

const TopicFooter = styled.div`
  margin-top: auto;
  padding-top: var(--space-2);
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const TopicStats = styled.div`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const DepthTrack = styled.div<{ color: string; value: number }>`
  height: 2px;
  border-radius: var(--radius-pill);
  background: var(--color-border);
  overflow: hidden;

  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${({ value }) => value}%;
    background: ${({ color }) => color};
  }
`;

const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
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

const EmptyState = styled.p`
  margin: var(--space-5) 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
`;

const ConnectionList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);

  @media (min-width: 576px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const ConnectionItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
`;

const ConnectionPair = styled.span`
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
`;

const ConnectionWeight = styled.span`
  color: var(--color-text-muted);
  white-space: nowrap;
`;

type Props = {
  resources: Resource[];
  topics: TopicSummary[];
  connections: Connection[];
};

const Page: NextPage<Props> = ({ resources, topics, connections }) => {
  const [view, setView] = useState<CommonplaceView>('index');
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const trimmedQuery = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return resources.filter((r) =>
      [r.title, r.author, r.notes, ...r.ideas, ...r.quotes, ...r.topics]
        .join(' ')
        .toLowerCase()
        .includes(trimmedQuery),
    );
  }, [trimmedQuery, resources]);

  const availableTypes = useMemo(
    () => Array.from(new Set(resources.map((r) => r.type))),
    [resources],
  );

  const visibleResources = useMemo(() => {
    const filtered =
      typeFilter === 'all'
        ? resources
        : resources.filter((r) => r.type === typeFilter);
    return filtered.slice(0, 10);
  }, [resources, typeFilter]);

  const sortedTopics = useMemo(
    () =>
      [...topics].sort((a, b) => {
        if (b.resourceCount !== a.resourceCount) {
          return b.resourceCount - a.resourceCount;
        }
        return a.name.localeCompare(b.name);
      }),
    [topics],
  );

  const topConnections = useMemo(
    () => [...connections].sort((a, b) => b.weight - a.weight).slice(0, 8),
    [connections],
  );

  const totalIdeas = topics.reduce((sum, t) => sum + t.ideaCount, 0);
  const exploredCount = topics.filter((t) => t.resourceCount > 0).length;

  return (
    <MotionConfig reducedMotion="user">
      <Head
        title="TK —— Commonplace Book"
        description="A growing index of distilled ideas, quotes, and source notes by topic."
        imageUrl="/logo.jpeg"
      />
      <main id="main">
        <div className={`content ${contentWideClass}`}>
          <BackLink href="/library" label="Library" />
          <Title text="commonplace book" />
          <Intro>
            Distilled ideas, verbatim quotes, and source notes organized by
            topic. Every new resource strengthens the index.
          </Intro>

          <CommonplaceControls
            view={view}
            onSelectView={setView}
            query={query}
            onChangeQuery={setQuery}
            resourceCount={resources.length}
            ideaCount={totalIdeas}
            exploredTopicCount={exploredCount}
            totalTopicCount={topics.length}
          />

          {trimmedQuery ? (
            <section aria-labelledby="commonplace-search-results">
              <SectionHeader>
                <SectionHeading id="commonplace-search-results">
                  search results
                </SectionHeading>
                <SectionMeta>
                  {searchResults.length}{' '}
                  {searchResults.length === 1 ? 'match' : 'matches'}
                </SectionMeta>
              </SectionHeader>
              {searchResults.length === 0 ? (
                <EmptyState>No results.</EmptyState>
              ) : (
                <Stack>
                  {searchResults.map((resource) => (
                    <ResourceCard key={resource.slug} resource={resource} />
                  ))}
                </Stack>
              )}
            </section>
          ) : view === 'graph' ? (
            <>
              <section aria-labelledby="commonplace-graph-heading">
                <SectionHeader>
                  <SectionHeading id="commonplace-graph-heading">
                    topic constellation
                  </SectionHeading>
                  <SectionMeta>
                    {connections.length}{' '}
                    {connections.length === 1 ? 'connection' : 'connections'}
                  </SectionMeta>
                </SectionHeader>
                <TopicGraph topics={topics} connections={connections} />
              </section>

              {topConnections.length > 0 ? (
                <Section aria-labelledby="commonplace-connections-heading">
                  <SectionHeader>
                    <SectionHeading id="commonplace-connections-heading">
                      strongest links
                    </SectionHeading>
                  </SectionHeader>
                  <ConnectionList>
                    {topConnections.map((connection) => {
                      const sourceTopic = topicsBySlug[connection.source];
                      const targetTopic = topicsBySlug[connection.target];
                      return (
                        <ConnectionItem
                          key={`${connection.source}-${connection.target}`}
                        >
                          <ConnectionPair>
                            <TopicDot
                              color={sourceTopic.color}
                              aria-hidden="true"
                            />
                            <Link href={`/commonplace/${sourceTopic.slug}`}>
                              {sourceTopic.name}
                            </Link>
                            <span aria-hidden="true">↔</span>
                            <TopicDot
                              color={targetTopic.color}
                              aria-hidden="true"
                            />
                            <Link href={`/commonplace/${targetTopic.slug}`}>
                              {targetTopic.name}
                            </Link>
                          </ConnectionPair>
                          <ConnectionWeight>
                            {connection.weight} shared
                          </ConnectionWeight>
                        </ConnectionItem>
                      );
                    })}
                  </ConnectionList>
                </Section>
              ) : null}
            </>
          ) : (
            <>
              <section aria-labelledby="commonplace-topics-heading">
                <SectionHeader>
                  <SectionHeading id="commonplace-topics-heading">
                    topics
                  </SectionHeading>
                  <SectionMeta>
                    {exploredCount} of {topics.length} explored
                  </SectionMeta>
                </SectionHeader>
                <TopicGrid>
                  {sortedTopics.map((topic) => {
                    const explored = topic.resourceCount > 0;
                    return (
                      <TopicCardLink
                        key={topic.slug}
                        href={`/commonplace/${topic.slug}`}
                        explored={explored}
                      >
                        <TopicCardHeader>
                          <TopicTitleGroup>
                            <TopicDot
                              color={topic.color}
                              muted={!explored}
                              aria-hidden="true"
                            />
                            <TopicName>{topic.name}</TopicName>
                          </TopicTitleGroup>
                          <TopicCount>
                            {explored ? topic.resourceCount : '—'}
                          </TopicCount>
                        </TopicCardHeader>

                        <TopicDescription>{topic.description}</TopicDescription>

                        <TopicFooter>
                          <TopicStats>
                            {explored
                              ? `${topic.resourceCount} ${
                                  topic.resourceCount === 1
                                    ? 'resource'
                                    : 'resources'
                                } · ${topic.ideaCount} ${
                                  topic.ideaCount === 1 ? 'idea' : 'ideas'
                                }`
                              : 'unexplored'}
                          </TopicStats>
                          <DepthTrack
                            color={topic.color}
                            value={topic.depth}
                            aria-hidden="true"
                          />
                        </TopicFooter>
                      </TopicCardLink>
                    );
                  })}
                </TopicGrid>
              </section>

              <Section aria-labelledby="commonplace-recent-heading">
                <SectionHeader>
                  <SectionHeading id="commonplace-recent-heading">
                    recently added
                  </SectionHeading>
                  <SectionMeta>{visibleResources.length} shown</SectionMeta>
                </SectionHeader>

                {availableTypes.length > 1 ? (
                  <FilterRow
                    role="group"
                    aria-label="Filter resources by format"
                  >
                    {['all', ...availableTypes].map((type) => (
                      <FilterPill
                        key={type}
                        type="button"
                        active={typeFilter === type}
                        aria-pressed={typeFilter === type}
                        onClick={() => setTypeFilter(type)}
                      >
                        {type}
                      </FilterPill>
                    ))}
                  </FilterRow>
                ) : null}

                <Stack>
                  {visibleResources.map((resource) => (
                    <ResourceCard key={resource.slug} resource={resource} />
                  ))}
                </Stack>
              </Section>
            </>
          )}
        </div>
      </main>
    </MotionConfig>
  );
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  const resources = getAllResources();
  return {
    props: {
      resources,
      topics: getTopicSummaries(resources),
      connections: getConnections(resources),
    },
  };
};

export default Page;
