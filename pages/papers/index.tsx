import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';

import styled from '@emotion/styled';
import type { GetStaticProps, NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { PaperCard } from 'Home/components/Papers';
import {
  getAllPapers,
  getPaperTopics,
  type PaperSummary,
  type PaperTopicCount,
} from 'src/lib/papers';

type PageProps = {
  papers: PaperSummary[];
  topics: PaperTopicCount[];
};

const Intro = styled.p`
  margin: var(--space-3) 0 var(--space-4);
  color: var(--color-text-muted);
`;

const SyllabiCallout = styled.p`
  margin: 0 0 var(--space-5);
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);

  a {
    color: var(--color-heading);
    text-decoration: none;
    border-bottom: 1px solid var(--color-link-underline);
    margin-left: var(--space-2);
    transition: color var(--duration-fast) var(--ease-out),
      border-color var(--duration-fast) var(--ease-out);

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: var(--color-accent);
        border-color: var(--color-accent);
      }
    }
  }
`;

const Controls = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
`;

const SearchInput = styled.input`
  width: 100%;
  min-height: 38px;
  padding: 0 var(--space-3);
  font: inherit;
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--duration-fast) var(--ease-out);

  &::placeholder {
    color: var(--color-text-muted);
  }

  &:focus {
    outline: none;
    border-color: var(--color-accent);
  }
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
`;

const FilterPill = styled.button<{ active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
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

const PillCount = styled.span`
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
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

const Page: NextPage<PageProps> = ({ papers, topics }) => {
  const router = useRouter();
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [query, setQuery] = useState('');

  const validTopics = useMemo(
    () => new Set(topics.map((item) => item.topic)),
    [topics],
  );

  useEffect(() => {
    if (!router.isReady) return;
    const raw = Array.isArray(router.query.topic)
      ? router.query.topic[0]
      : router.query.topic;
    if (raw && validTopics.has(raw)) {
      setSelectedTopic(raw);
    } else if (!raw) {
      setSelectedTopic('all');
    }
  }, [router.isReady, router.query.topic, validTopics]);

  const trimmedQuery = query.trim().toLowerCase();

  const visiblePapers = useMemo(() => {
    return papers.filter((item) => {
      if (
        selectedTopic !== 'all' &&
        !item.paper.topics.includes(selectedTopic)
      ) {
        return false;
      }
      if (!trimmedQuery) return true;
      return [
        item.title,
        item.description,
        item.paper.title,
        item.paper.authors,
        item.paper.venue,
        item.paper.arxiv ?? '',
        ...item.paper.topics,
      ]
        .join(' ')
        .toLowerCase()
        .includes(trimmedQuery);
    });
  }, [papers, selectedTopic, trimmedQuery]);

  const handleSelectTopic = (nextTopic: string) => {
    setSelectedTopic(nextTopic);
    const nextQuery =
      nextTopic === 'all' ? {} : { ...router.query, topic: nextTopic };
    router.replace({ pathname: router.pathname, query: nextQuery }, undefined, {
      shallow: true,
    });
  };

  return (
    <>
      <Head
        title="TK —— Paper Reading"
        description="Technical ML paper notes, architecture breakdowns, and personal reading takeaways."
        imageUrl="/logo.jpeg"
      />
      <main id="main">
        <div className="content">
          <BackLink href="/writings" label="Writings" />
          <Title text="paper reading" />
          <Intro>
            Technical ML paper notes — architectures, key ideas, and takeaways I
            read to learn and share.
          </Intro>
          <SyllabiCallout data-preview-off>
            Looking for a guided sequence connecting papers, implementations,
            and math?
            <Link href="/syllabi">Browse Reading Syllabi →</Link>
          </SyllabiCallout>

          <Controls>
            <SearchInput
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search papers by title, author, venue, or topic..."
              aria-label="Search papers"
            />
            {topics.length > 0 ? (
              <FilterBar role="group" aria-label="Filter papers by topic">
                <FilterPill
                  type="button"
                  active={selectedTopic === 'all'}
                  aria-pressed={selectedTopic === 'all'}
                  onClick={() => handleSelectTopic('all')}
                >
                  <span>all</span>
                  <PillCount>{papers.length}</PillCount>
                </FilterPill>
                {topics.map(({ topic, count }) => {
                  const active = selectedTopic === topic;
                  return (
                    <FilterPill
                      key={topic}
                      type="button"
                      active={active}
                      aria-pressed={active}
                      onClick={() => handleSelectTopic(topic)}
                    >
                      <span>{topic}</span>
                      <PillCount>{count}</PillCount>
                    </FilterPill>
                  );
                })}
              </FilterBar>
            ) : null}
          </Controls>

          {visiblePapers.length === 0 ? (
            <EmptyState>No papers match this filter.</EmptyState>
          ) : (
            <Stack>
              {visiblePapers.map((item) => (
                <PaperCard key={item.slug} item={item} />
              ))}
            </Stack>
          )}
        </div>
      </main>
    </>
  );
};

export const getStaticProps: GetStaticProps<PageProps> = async () => {
  const papers = getAllPapers();
  return {
    props: {
      papers,
      topics: getPaperTopics(papers),
    },
  };
};

export default Page;
