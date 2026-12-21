import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';

import { css, injectGlobal } from '@emotion/css';
import styled from '@emotion/styled';
import { MotionConfig } from 'framer-motion';
import type { GetStaticProps } from 'next';
import { useTheme } from 'next-themes';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { Title } from 'Base/components/Title';
import { habitRegistry } from 'data/habit-tracker/registry';
import {
  CategoryFilter,
  HabitCard,
  HabitControls,
  StatusFilter,
} from 'src/features/habit-tracker';
import { buildHabitYearMap, type CompactHabitYear } from 'src/lib/habits';

type Props = {
  years: number[];
  byYear: Record<number, CompactHabitYear[]>;
};

export const getStaticProps: GetStaticProps<Props> = () => {
  const referenceIsoDate = new Date().toISOString().slice(0, 10);
  const { years, byYear } = buildHabitYearMap(habitRegistry, referenceIsoDate);

  return {
    props: {
      years,
      byYear,
    },
  };
};

const contentWideClass = css`
  max-width: min(var(--wide-width, 960px), 100%);
`;

const EmptyState = styled.p`
  margin: var(--space-6) 0;
  color: var(--color-text-muted);
  font-size: var(--text-sm, 13px);
`;

let tooltipStylesInjected = false;

function ensureTooltipStyles() {
  if (tooltipStylesInjected || typeof document === 'undefined') return;
  tooltipStylesInjected = true;
  injectGlobal`
    .react-activity-calendar__tooltip {
      width: max-content;
      max-width: calc(100vw - 24px);
      padding: 4px 8px;
      border-radius: var(--radius-sm, 4px);
      border: 1px solid var(--color-border-strong);
      background: var(--color-surface);
      color: var(--color-text);
      font-family: var(--font-mono, 'Menlo', monospace);
      font-size: 12px;
      line-height: 1.4;
      z-index: 120;
    }
  `;
}

export default function HabitTracker({ years, byYear }: Props) {
  const router = useRouter();
  const { resolvedTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number>(
    years[0] ?? new Date().getFullYear(),
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('active');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  useEffect(() => {
    setMounted(true);
    ensureTooltipStyles();
  }, []);

  useEffect(() => {
    if (!router.isReady) return;
    const rawYear = Array.isArray(router.query.year)
      ? router.query.year[0]
      : router.query.year;
    if (!rawYear) return;
    const parsed = Number(rawYear);
    if (years.includes(parsed)) {
      setSelectedYear(parsed);
    }
  }, [router.isReady, router.query.year, years]);

  const handleSelectYear = (year: number) => {
    setSelectedYear(year);
    router.replace(
      { pathname: router.pathname, query: { year: String(year) } },
      undefined,
      { shallow: true },
    );
  };

  const colorScheme: 'light' | 'dark' =
    mounted && resolvedTheme === 'light' ? 'light' : 'dark';

  const yearHabits = useMemo(
    () => byYear[selectedYear] ?? [],
    [byYear, selectedYear],
  );

  const visibleHabits = useMemo(
    () =>
      yearHabits.filter((habit) => {
        if (statusFilter === 'active' && habit.status !== 'active') {
          return false;
        }
        if (categoryFilter !== 'all' && habit.category !== categoryFilter) {
          return false;
        }
        return true;
      }),
    [yearHabits, statusFilter, categoryFilter],
  );

  const totalCheckIns = useMemo(
    () =>
      visibleHabits.reduce((sum, habit) => sum + habit.stats.completedDays, 0),
    [visibleHabits],
  );

  return (
    <MotionConfig reducedMotion="user">
      <Head
        title="TK —— Habit Tracker"
        description="Learning & Improving with TK —— Per-year habit tracker"
        imageUrl="/logo.jpeg"
      />
      <main id="main">
        <div className={`content ${contentWideClass}`}>
          <BackLink href="/projects" label="Projects" />
          <Title text="habit tracker" />

          <HabitControls
            years={years}
            selectedYear={selectedYear}
            onSelectYear={handleSelectYear}
            statusFilter={statusFilter}
            onSelectStatus={setStatusFilter}
            categoryFilter={categoryFilter}
            onSelectCategory={setCategoryFilter}
            visibleCount={visibleHabits.length}
            totalCheckIns={totalCheckIns}
          />

          {visibleHabits.length === 0 ? (
            <EmptyState>
              No habits match this filter for {selectedYear}.
            </EmptyState>
          ) : (
            visibleHabits.map((habit) => (
              <HabitCard
                key={`${habit.id}-${selectedYear}`}
                habit={habit}
                year={selectedYear}
                colorScheme={colorScheme}
              />
            ))
          )}
        </div>
      </main>
    </MotionConfig>
  );
}
