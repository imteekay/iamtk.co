export type ActivityEntry = {
  date: string;
  count: number;
  level: number;
};

export type HabitCategory =
  | 'health'
  | 'fitness'
  | 'learning'
  | 'mindfulness'
  | 'relationships';

export type HabitStatus = 'active' | 'paused' | 'archived';

export type HabitDefinition = {
  id: string;
  label: string;
  category: HabitCategory;
  status: HabitStatus;
  entries: ActivityEntry[];
};

export type HabitYearStats = {
  completedDays: number;
  elapsedDays: number;
  completionRate: number;
  currentStreak: number;
  longestStreak: number;
  lastLoggedDate: string | null;
};

export type CompactHabitYear = {
  id: string;
  label: string;
  category: HabitCategory;
  status: HabitStatus;
  dates: string[];
  stats: HabitYearStats;
};

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 86_400_000;

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function parseUtcDay(isoDate: string): number {
  const [y, m, d] = isoDate.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInYear(year: number): number {
  return isLeapYear(year) ? 366 : 365;
}

export function formatHabitDate(isoDate: string): string {
  if (!ISO_DATE_RE.test(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split('-').map(Number);
  const month = MONTH_NAMES[m - 1] ?? '';
  return `${month} ${d}, ${y}`;
}

/**
 * Normalizes raw entries: filters malformed dates, deduplicates by date
 * (keeping the strongest logged activity), and sorts chronologically.
 */
export function normalizeEntries(entries: ActivityEntry[]): ActivityEntry[] {
  const byDate = new Map<string, ActivityEntry>();

  for (const entry of entries) {
    if (!entry || !ISO_DATE_RE.test(entry.date)) continue;
    const prev = byDate.get(entry.date);
    if (
      !prev ||
      entry.count > prev.count ||
      (entry.count === prev.count && entry.level > prev.level)
    ) {
      byDate.set(entry.date, {
        date: entry.date,
        count: Math.max(0, entry.count),
        level: Math.min(4, Math.max(0, entry.level)),
      });
    }
  }

  return Array.from(byDate.values()).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
}

/**
 * Extracts all calendar years present across habits, newest first.
 * Prefers years with logged entries (count > 0); falls back to any valid year.
 */
export function getAvailableYears(habits: HabitDefinition[]): number[] {
  const loggedYears = new Set<number>();
  const allYears = new Set<number>();

  for (const habit of habits) {
    for (const entry of habit.entries) {
      if (!ISO_DATE_RE.test(entry.date)) continue;
      const year = Number(entry.date.slice(0, 4));
      allYears.add(year);
      if (entry.count > 0) {
        loggedYears.add(year);
      }
    }
  }

  const source = loggedYears.size > 0 ? loggedYears : allYears;
  return Array.from(source).sort((a, b) => b - a);
}

/**
 * Returns sorted unique ISO dates with count > 0 within a single calendar year.
 */
export function getCompletedDatesForYear(
  entries: ActivityEntry[],
  year: number,
): string[] {
  const prefix = `${year}-`;
  return normalizeEntries(entries)
    .filter((entry) => entry.date.startsWith(prefix) && entry.count > 0)
    .map((entry) => entry.date);
}

/**
 * Reconstructs ActivityCalendar-compatible entries bounded strictly to
 * Jan 1 .. Dec 31 of `year`, so manual sentinel rows are no longer required.
 */
export function buildCalendarData(
  completedDates: string[],
  year: number,
): ActivityEntry[] {
  const startDate = `${year}-01-01`;
  const endDate = `${year}-12-31`;
  const map = new Map<string, ActivityEntry>();

  map.set(startDate, { date: startDate, count: 0, level: 0 });
  map.set(endDate, { date: endDate, count: 0, level: 0 });

  for (const date of completedDates) {
    if (!ISO_DATE_RE.test(date) || !date.startsWith(`${year}-`)) continue;
    map.set(date, { date, count: 1, level: 4 });
  }

  return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Computes per-year habit consistency stats (total days, completion rate,
 * current streak, longest streak) using deterministic UTC date arithmetic.
 */
export function computeYearStats(
  completedDates: string[],
  year: number,
  referenceIsoDate?: string,
): HabitYearStats {
  const prefix = `${year}-`;
  const uniqueSorted = Array.from(
    new Set(
      completedDates.filter(
        (date) => ISO_DATE_RE.test(date) && date.startsWith(prefix),
      ),
    ),
  ).sort();

  const totalDaysInYear = daysInYear(year);
  const startMs = parseUtcDay(`${year}-01-01`);
  const endMs = parseUtcDay(`${year}-12-31`);

  const todayIso =
    referenceIsoDate && ISO_DATE_RE.test(referenceIsoDate)
      ? referenceIsoDate
      : new Date().toISOString().slice(0, 10);
  const refMs = parseUtcDay(todayIso);

  let elapsedDays: number;
  if (refMs < startMs) {
    elapsedDays = 0;
  } else if (refMs > endMs) {
    elapsedDays = totalDaysInYear;
  } else {
    elapsedDays = Math.floor((refMs - startMs) / MS_PER_DAY) + 1;
  }

  const completedDays = uniqueSorted.length;
  const completionRate =
    elapsedDays > 0
      ? Math.min(100, Math.round((completedDays / elapsedDays) * 100))
      : 0;

  if (completedDays === 0) {
    return {
      completedDays: 0,
      elapsedDays,
      completionRate: 0,
      currentStreak: 0,
      longestStreak: 0,
      lastLoggedDate: null,
    };
  }

  const dayNumbers = uniqueSorted.map((date) =>
    Math.floor(parseUtcDay(date) / MS_PER_DAY),
  );

  let longestStreak = 1;
  let running = 1;
  for (let i = 1; i < dayNumbers.length; i += 1) {
    if (dayNumbers[i] === dayNumbers[i - 1] + 1) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 1;
    }
  }

  // Trailing streak ending on the last logged day in the year.
  let trailingStreak = 1;
  for (let i = dayNumbers.length - 1; i > 0; i -= 1) {
    if (dayNumbers[i] === dayNumbers[i - 1] + 1) {
      trailingStreak += 1;
    } else {
      break;
    }
  }

  const lastDayNum = dayNumbers[dayNumbers.length - 1];
  const refDayNum = Math.floor(Math.min(refMs, endMs) / MS_PER_DAY);
  const isCurrentActive =
    refDayNum - lastDayNum <= 1 && refDayNum >= lastDayNum;
  const currentStreak = isCurrentActive ? trailingStreak : 0;

  return {
    completedDays,
    elapsedDays,
    completionRate,
    currentStreak,
    longestStreak,
    lastLoggedDate: uniqueSorted[uniqueSorted.length - 1],
  };
}

/**
 * Builds compact per-year serialized payloads for getStaticProps.
 */
export function buildHabitYearMap(
  habits: HabitDefinition[],
  referenceIsoDate?: string,
): { years: number[]; byYear: Record<number, CompactHabitYear[]> } {
  const years = getAvailableYears(habits);
  const byYear: Record<number, CompactHabitYear[]> = {};

  for (const year of years) {
    byYear[year] = habits.map((habit) => {
      const dates = getCompletedDatesForYear(habit.entries, year);
      return {
        id: habit.id,
        label: habit.label,
        category: habit.category,
        status: habit.status,
        dates,
        stats: computeYearStats(dates, year, referenceIsoDate),
      };
    });
  }

  return { years, byYear };
}
