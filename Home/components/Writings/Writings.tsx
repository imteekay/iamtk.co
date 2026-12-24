import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useEffect, useMemo, useState } from 'react';

import styled from '@emotion/styled';

import { Post } from './Post';
import {
  postsList,
  WRITING_SCOPES,
  type WritingScopeFilter,
} from './postsList';
import { titleLinkStyle } from './style';
import { Title } from 'Base/components/Title';
import { titleStyle } from 'Base/components/Title/style';
import { EntryList, type MaturityStatus } from 'src/design-system';

type Header = 'h1' | 'h2';
type WritingsPropTypes = {
  header?: Header;
  descriptions?: Record<string, string>;
  statuses?: Record<string, MaturityStatus>;
  showFilters?: boolean;
};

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

const VALID_SCOPES = new Set<WritingScopeFilter>(
  WRITING_SCOPES.map((item) => item.id),
);

export const Writings: FC<WritingsPropTypes> = ({
  header = 'h2',
  descriptions = {},
  statuses = {},
  showFilters = false,
}) => {
  const router = useRouter();
  const [scope, setScope] = useState<WritingScopeFilter>('all');

  useEffect(() => {
    if (!showFilters || !router.isReady) return;
    const raw = Array.isArray(router.query.scope)
      ? router.query.scope[0]
      : router.query.scope;
    if (raw && VALID_SCOPES.has(raw as WritingScopeFilter)) {
      setScope(raw as WritingScopeFilter);
    }
  }, [showFilters, router.isReady, router.query.scope]);

  const counts = useMemo(() => {
    const tally: Record<WritingScopeFilter, number> = {
      all: postsList.length,
      'ml-math': 0,
      engineering: 0,
      'learning-systems': 0,
      stories: 0,
    };
    for (const post of postsList) {
      tally[post.scope] += 1;
    }
    return tally;
  }, []);

  const visiblePosts = useMemo(
    () =>
      scope === 'all'
        ? postsList
        : postsList.filter((post) => post.scope === scope),
    [scope],
  );

  const handleSelectScope = (nextScope: WritingScopeFilter) => {
    setScope(nextScope);
    if (!showFilters) return;
    const nextQuery =
      nextScope === 'all' ? {} : { ...router.query, scope: nextScope };
    router.replace({ pathname: router.pathname, query: nextQuery }, undefined, {
      shallow: true,
    });
  };

  return (
    <section id="writings">
      {header === 'h1' ? (
        <Title text="Writings" />
      ) : (
        <Link href="/writings" passHref style={titleLinkStyle}>
          <h2 className={titleStyle}>Writings</h2>
        </Link>
      )}
      {showFilters ? (
        <FilterBar role="group" aria-label="Filter writings by topic scope">
          {WRITING_SCOPES.map((item) => {
            const active = scope === item.id;
            return (
              <FilterPill
                key={item.id}
                type="button"
                active={active}
                aria-pressed={active}
                onClick={() => handleSelectScope(item.id)}
              >
                <span>{item.label}</span>
                <PillCount>{counts[item.id]}</PillCount>
              </FilterPill>
            );
          })}
        </FilterBar>
      ) : null}
      <EntryList>
        {visiblePosts.map((post) => (
          <Post
            key={post.link}
            datetime={post.datetime}
            link={post.link}
            title={post.title}
            description={descriptions[post.link]}
            status={statuses[post.link]}
          />
        ))}
      </EntryList>
    </section>
  );
};
