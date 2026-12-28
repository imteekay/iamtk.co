// Usage: node scripts/life-design/review.mjs --week [YYYY-MM-DD]   (any date in the week, Mon-Sun)
//        node scripts/life-design/review.mjs --month YYYY-MM
import {
  addDays,
  isoWeekLabel,
  mondayOf,
  iso,
  readDates,
  researchLogEntries,
  status,
  targets,
} from './lib.mjs';

const [mode, arg] = process.argv.slice(2);

function summarize(from, to, weeks) {
  const habits = {};
  for (const [id, perWeek] of Object.entries(targets.weeklyTargets)) {
    const days = readDates(id).filter((d) => d >= from && d <= to);
    const target = perWeek * weeks;
    habits[id] = {
      done: days.length,
      target,
      ratio: +(days.length / target).toFixed(2),
      status: status(days.length / target),
      dates: days,
    };
  }
  const goals = {};
  for (const [goal, ids] of Object.entries(targets.goals)) {
    const done = ids.reduce(
      (a, id) => a + Math.min(habits[id].done, habits[id].target),
      0,
    );
    const target = ids.reduce((a, id) => a + habits[id].target, 0);
    goals[goal] = {
      ratio: +(done / target).toFixed(2),
      status: status(done / target),
    };
  }
  return { habits, goals, researchLogEntries: researchLogEntries(from, to) };
}

if (mode === '--week') {
  const start = mondayOf(arg ?? iso(new Date()));
  const end = addDays(start, 6);
  console.log(
    JSON.stringify(
      {
        week: isoWeekLabel(start),
        start,
        end,
        ...summarize(start, end, 1),
        manualGoals: ['work', 'relationships'],
      },
      null,
      2,
    ),
  );
} else if (mode === '--month') {
  const [y, m] = arg.split('-').map(Number);
  const from = `${arg}-01`;
  const to = iso(new Date(Date.UTC(y, m, 0)));
  const weeks = (new Date(to) - new Date(from)) / 6048e5 + 1 / 7;
  console.log(
    JSON.stringify(
      {
        month: arg,
        from,
        to,
        weeks: +weeks.toFixed(2),
        ...summarize(from, to, weeks),
        manualGoals: ['work', 'relationships'],
      },
      null,
      2,
    ),
  );
} else {
  console.error('Usage: --week [date] | --month YYYY-MM');
  process.exit(1);
}
