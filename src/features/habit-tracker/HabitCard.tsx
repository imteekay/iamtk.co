import { cloneElement, useMemo } from 'react';

import styled from '@emotion/styled';
import { ActivityCalendar, type ThemeInput } from 'react-activity-calendar';

import {
  buildCalendarData,
  type CompactHabitYear,
  formatHabitDate,
} from 'src/lib/habits';

const HABIT_THEME: ThemeInput = {
  dark: [
    'var(--color-scale-0, #1b1b1b)',
    'var(--color-scale-1, #163829)',
    'var(--color-scale-2, #225c42)',
    'var(--color-scale-3, #2f825d)',
    'var(--color-scale-4, #40a578)',
  ],
  light: [
    'var(--color-scale-0, #ebedf0)',
    'var(--color-scale-1, #bde5d1)',
    'var(--color-scale-2, #7cc9a5)',
    'var(--color-scale-3, #46a87d)',
    'var(--color-scale-4, #2f8a62)',
  ],
};

const Card = styled.section`
  padding: var(--space-4) 0 var(--space-5);
  border-bottom: 1px solid var(--color-border);

  &:last-of-type {
    border-bottom: 0;
  }
`;

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2) var(--space-4);
  margin-bottom: var(--space-3);
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;

const HabitHeading = styled.h2`
  margin: 0;
  font-size: var(--text-md, 17px);
  font-weight: 700;
  text-transform: capitalize;
  color: var(--color-heading);
`;

const StatusBadge = styled.span`
  font-size: var(--text-xs, 11px);
  padding: 2px var(--space-2);
  border-radius: var(--radius-pill, 999px);
  border: 1px solid var(--color-border);
  color: var(--color-text-muted);
`;

const StatsLine = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  font-size: var(--text-sm, 13px);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const StatAccent = styled.span`
  color: var(--color-text);
`;

const CalendarFrame = styled.div`
  width: 100%;

  .react-activity-calendar__scroll-container {
    padding-bottom: var(--space-1);
    -webkit-overflow-scrolling: touch;
  }
`;

type HabitCardProps = {
  habit: CompactHabitYear;
  year: number;
  colorScheme: 'light' | 'dark';
};

export const HabitCard = ({ habit, year, colorScheme }: HabitCardProps) => {
  const calendarData = useMemo(
    () => buildCalendarData(habit.dates, year),
    [habit.dates, year],
  );

  const headingId = `habit-${habit.id}-${year}`;
  const { completedDays, completionRate, currentStreak, longestStreak } =
    habit.stats;

  return (
    <Card aria-labelledby={headingId}>
      <Header>
        <TitleGroup>
          <HabitHeading id={headingId}>{habit.label}</HabitHeading>
          {habit.status !== 'active' && (
            <StatusBadge>{habit.status}</StatusBadge>
          )}
        </TitleGroup>

        <StatsLine aria-label={`${habit.label} ${year} statistics`}>
          <span>
            <StatAccent>{completedDays}d</StatAccent> ({completionRate}%)
          </span>
          {currentStreak > 0 && (
            <span>
              streak <StatAccent>{currentStreak}d</StatAccent>
            </span>
          )}
          <span>
            best <StatAccent>{longestStreak}d</StatAccent>
          </span>
        </StatsLine>
      </Header>

      <CalendarFrame>
        <ActivityCalendar
          data={calendarData}
          colorScheme={colorScheme}
          theme={HABIT_THEME}
          showMonthLabels
          showColorLegend={false}
          showTotalCount={false}
          blockSize={11}
          blockMargin={3}
          blockRadius={2}
          fontSize={12}
          tooltips={{
            activity: {
              hoverRestMs: 60,
              text: (activity) =>
                `${formatHabitDate(activity.date)} · ${
                  activity.count > 0 ? 'completed' : 'not logged'
                }`,
            },
          }}
          renderBlock={(block, activity) =>
            cloneElement(block, {
              'aria-label': `${habit.label} on ${formatHabitDate(
                activity.date,
              )}: ${activity.count > 0 ? 'completed' : 'not logged'}`,
            })
          }
        />
      </CalendarFrame>
    </Card>
  );
};
