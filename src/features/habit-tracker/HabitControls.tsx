import styled from '@emotion/styled';
import { motion } from 'framer-motion';

import type { HabitCategory } from 'src/lib/habits';

export type StatusFilter = 'active' | 'all';
export type CategoryFilter = 'all' | HabitCategory;

const ControlsWrapper = styled.div`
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

const YearTabs = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 3px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
`;

const YearTabButton = styled.button<{ active: boolean }>`
  position: relative;
  min-height: 36px;
  padding: 0 var(--space-3);
  border: 0;
  border-radius: calc(var(--radius) - 2px);
  background: transparent;
  color: ${({ active }) =>
    active ? 'var(--color-heading)' : 'var(--color-text-muted)'};
  font: inherit;
  font-size: var(--text-sm, 13px);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-out);

  &:hover {
    color: var(--color-text);
  }
`;

const ActiveYearPill = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: calc(var(--radius) - 2px);
  background: var(--color-surface-hover);
  border: 1px solid var(--color-border-strong);
  z-index: 0;
`;

const YearLabel = styled.span`
  position: relative;
  z-index: 1;
`;

const SummaryText = styled.p`
  margin: 0;
  font-size: var(--text-sm, 13px);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
`;

const Divider = styled.span`
  width: 1px;
  height: 16px;
  background: var(--color-border);
  margin: 0 var(--space-1);
`;

const FilterPill = styled.button<{ active: boolean }>`
  min-height: 32px;
  padding: 0 var(--space-3);
  border-radius: var(--radius-pill, 999px);
  border: 1px solid
    ${({ active }) => (active ? 'var(--color-accent)' : 'var(--color-border)')};
  background: ${({ active }) =>
    active ? 'var(--color-surface-hover)' : 'transparent'};
  color: ${({ active }) =>
    active ? 'var(--color-text)' : 'var(--color-text-muted)'};
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);

  &:hover {
    color: var(--color-text);
    border-color: var(--color-border-strong);
  }
`;

const CATEGORIES: CategoryFilter[] = [
  'all',
  'health',
  'fitness',
  'learning',
  'mindfulness',
  'relationships',
];

type HabitControlsProps = {
  years: number[];
  selectedYear: number;
  onSelectYear: (year: number) => void;
  statusFilter: StatusFilter;
  onSelectStatus: (status: StatusFilter) => void;
  categoryFilter: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  visibleCount: number;
  totalCheckIns: number;
};

export const HabitControls = ({
  years,
  selectedYear,
  onSelectYear,
  statusFilter,
  onSelectStatus,
  categoryFilter,
  onSelectCategory,
  visibleCount,
  totalCheckIns,
}: HabitControlsProps) => (
  <ControlsWrapper>
    <TopBar>
      <YearTabs role="tablist" aria-label="Select habit tracker year">
        {years.map((year) => {
          const isSelected = year === selectedYear;
          return (
            <YearTabButton
              key={year}
              type="button"
              role="tab"
              aria-selected={isSelected}
              active={isSelected}
              onClick={() => onSelectYear(year)}
            >
              {isSelected && (
                <ActiveYearPill
                  layoutId="habit-year-pill"
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <YearLabel>{year}</YearLabel>
            </YearTabButton>
          );
        })}
      </YearTabs>

      <SummaryText>
        {visibleCount} {visibleCount === 1 ? 'habit' : 'habits'} ·{' '}
        {totalCheckIns.toLocaleString('en-US')} check-ins in {selectedYear}
      </SummaryText>
    </TopBar>

    <FilterRow aria-label="Filter habits">
      <FilterPill
        type="button"
        active={statusFilter === 'active'}
        aria-pressed={statusFilter === 'active'}
        onClick={() => onSelectStatus('active')}
      >
        active
      </FilterPill>
      <FilterPill
        type="button"
        active={statusFilter === 'all'}
        aria-pressed={statusFilter === 'all'}
        onClick={() => onSelectStatus('all')}
      >
        all
      </FilterPill>

      <Divider aria-hidden="true" />

      {CATEGORIES.map((category) => (
        <FilterPill
          key={category}
          type="button"
          active={categoryFilter === category}
          aria-pressed={categoryFilter === category}
          onClick={() => onSelectCategory(category)}
        >
          {category === 'all' ? 'all areas' : category}
        </FilterPill>
      ))}
    </FilterRow>
  </ControlsWrapper>
);
