import { FC } from 'react';

import styled from '@emotion/styled';
import { motion } from 'framer-motion';

import { MOTION_DURATION, MOTION_EASE_OUT } from 'src/design-system';

export type CommonplaceView = 'index' | 'graph';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin: var(--space-4) 0 var(--space-5);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
`;

const TopBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
`;

const ViewTabs = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 3px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
`;

const ViewTabButton = styled.button<{ active: boolean }>`
  position: relative;
  min-height: 36px;
  padding: 0 var(--space-3);
  border: 0;
  border-radius: calc(var(--radius) - 2px);
  background: transparent;
  color: ${({ active }) =>
    active ? 'var(--color-heading)' : 'var(--color-text-muted)'};
  font: inherit;
  font-size: var(--text-sm);
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-text);
    }
  }
`;

const ActiveTabPill = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: calc(var(--radius) - 2px);
  background: var(--color-surface-hover);
  border: 1px solid var(--color-border-strong);
  z-index: 0;
`;

const TabLabel = styled.span`
  position: relative;
  z-index: 1;
`;

const SummaryText = styled.p`
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const SearchRow = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const VisuallyHiddenLabel = styled.label`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;

const SearchInput = styled.input`
  width: 100%;
  min-height: var(--tap-size);
  padding: var(--space-2) var(--space-7) var(--space-2) var(--space-3);
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-heading);
  font: inherit;
  font-size: var(--text-sm);
  transition: border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);

  &::placeholder {
    color: var(--color-text-muted);
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--color-border-strong);
    }
  }

  &:focus {
    outline: none;
    border-color: var(--color-accent);
  }
`;

const ClearButton = styled.button`
  position: absolute;
  right: var(--space-2);
  min-height: 28px;
  padding: 0 var(--space-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  color: var(--color-text-muted);
  font: inherit;
  font-size: var(--text-xs);
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
      border-color: var(--color-border-strong);
    }
  }
`;

type CommonplaceControlsProps = {
  view: CommonplaceView;
  onSelectView: (view: CommonplaceView) => void;
  query: string;
  onChangeQuery: (query: string) => void;
  resourceCount: number;
  ideaCount: number;
  exploredTopicCount: number;
  totalTopicCount: number;
};

const VIEWS: { id: CommonplaceView; label: string }[] = [
  { id: 'index', label: 'index' },
  { id: 'graph', label: 'graph' },
];

export const CommonplaceControls: FC<CommonplaceControlsProps> = ({
  view,
  onSelectView,
  query,
  onChangeQuery,
  resourceCount,
  ideaCount,
  exploredTopicCount,
  totalTopicCount,
}) => (
  <Wrapper>
    <TopBar>
      <ViewTabs role="tablist" aria-label="Commonplace book view">
        {VIEWS.map((item) => {
          const isSelected = view === item.id;
          return (
            <ViewTabButton
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              active={isSelected}
              onClick={() => onSelectView(item.id)}
            >
              {isSelected ? (
                <ActiveTabPill
                  layoutId="commonplace-view-pill"
                  transition={{
                    duration: MOTION_DURATION.fast,
                    ease: MOTION_EASE_OUT,
                  }}
                />
              ) : null}
              <TabLabel>{item.label}</TabLabel>
            </ViewTabButton>
          );
        })}
      </ViewTabs>

      <SummaryText>
        {resourceCount} {resourceCount === 1 ? 'resource' : 'resources'} ·{' '}
        {ideaCount} {ideaCount === 1 ? 'idea' : 'ideas'} · {exploredTopicCount}/
        {totalTopicCount} topics
      </SummaryText>
    </TopBar>

    <SearchRow>
      <VisuallyHiddenLabel htmlFor="commonplace-search">
        Search resources, ideas, and quotes
      </VisuallyHiddenLabel>
      <SearchInput
        id="commonplace-search"
        type="search"
        placeholder="Search resources, ideas, quotes..."
        value={query}
        onChange={(event) => onChangeQuery(event.target.value)}
      />
      {query ? (
        <ClearButton
          type="button"
          onClick={() => onChangeQuery('')}
          aria-label="Clear search"
        >
          clear
        </ClearButton>
      ) : null}
    </SearchRow>
  </Wrapper>
);
