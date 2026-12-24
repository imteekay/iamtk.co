import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';

import styled from '@emotion/styled';
import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { Updates } from 'Home/components/Updates';
import { UPDATE_KINDS, updatesList, type UpdateKindFilter } from 'data/updates';

const IntroRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
  margin: var(--space-3) 0 var(--space-4);
`;

const Intro = styled.p`
  margin: 0;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
`;

const FeedLink = styled.a`
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  text-decoration: none;
  border-bottom: 1px solid var(--color-link-underline);
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-accent);
      border-color: var(--color-accent);
    }
  }
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin: var(--space-4) 0 var(--space-5);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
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

const EmptyState = styled.p`
  margin: var(--space-5) 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
`;

const VALID_KINDS = new Set<UpdateKindFilter>(
  UPDATE_KINDS.map((item) => item.id),
);

const Page: NextPage = () => {
  const router = useRouter();
  const [selectedKind, setSelectedKind] = useState<UpdateKindFilter>('all');

  useEffect(() => {
    if (!router.isReady) return;
    const raw = Array.isArray(router.query.kind)
      ? router.query.kind[0]
      : router.query.kind;
    if (raw && VALID_KINDS.has(raw as UpdateKindFilter)) {
      setSelectedKind(raw as UpdateKindFilter);
    } else if (!raw) {
      setSelectedKind('all');
    }
  }, [router.isReady, router.query.kind]);

  const counts = useMemo(() => {
    const tally: Record<UpdateKindFilter, number> = {
      all: updatesList.length,
      'paper-reading': 0,
      experiment: 0,
      study: 0,
      code: 0,
      writing: 0,
      milestone: 0,
    };
    for (const entry of updatesList) {
      tally[entry.kind] += 1;
    }
    return tally;
  }, []);

  const visibleUpdates = useMemo(
    () =>
      selectedKind === 'all'
        ? updatesList
        : updatesList.filter((entry) => entry.kind === selectedKind),
    [selectedKind],
  );

  const handleSelectKind = (nextKind: UpdateKindFilter) => {
    setSelectedKind(nextKind);
    const nextQuery =
      nextKind === 'all' ? {} : { ...router.query, kind: nextKind };
    router.replace({ pathname: router.pathname, query: nextQuery }, undefined, {
      shallow: true,
    });
  };

  return (
    <>
      <Head
        title="TK —— Updates"
        description="Public research and learning log: paper readings, from-scratch ML implementations, experiments, writing, and milestones."
        imageUrl="/logo.jpeg"
      />
      <main id="main">
        <div className="content">
          <BackLink />
          <Title text="Updates" />
          <IntroRow>
            <Intro>
              A dated log of open ML study, paper breakdowns, experiments,
              writing, and milestones.
            </Intro>
            <FeedLink href="/updates.xml" data-preview-off>
              RSS feed ↗
            </FeedLink>
          </IntroRow>

          <FilterBar role="group" aria-label="Filter updates by kind">
            {UPDATE_KINDS.filter(
              (item) => item.id === 'all' || counts[item.id] > 0,
            ).map((item) => {
              const active = selectedKind === item.id;
              return (
                <FilterPill
                  key={item.id}
                  type="button"
                  active={active}
                  aria-pressed={active}
                  onClick={() => handleSelectKind(item.id)}
                >
                  <span>{item.label}</span>
                  <PillCount>{counts[item.id]}</PillCount>
                </FilterPill>
              );
            })}
          </FilterBar>

          {visibleUpdates.length === 0 ? (
            <EmptyState>No updates match this filter.</EmptyState>
          ) : (
            <Updates items={visibleUpdates} showHeading={false} showAnchors />
          )}
        </div>
      </main>
    </>
  );
};

export default Page;
