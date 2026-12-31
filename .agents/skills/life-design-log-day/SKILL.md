---
name: life-design-log-day
description: >-
  Logs what was done in a day (Tier 1 daily habits and Tier 2 weekly-quota
  habits) into iamtk.co data/habit-tracker/*.ts. Use when the user says what
  they did today ("log today: sunscreen, meditation, run, writing, called
  family"), asks to log/backfill habits for a date, or ends the day.
---

# Life design: log a day

Wraps the same row format as `habit-tracker-add-entry` (`{ date, count: 1, level: 4 }`, chronological, above year-end sentinels, no duplicates) for many habits at once.

## Steps

1. Date: use today's date unless the user gives one (accept "yesterday" and backfills).
2. Map the user's words to habits with `data/life-design/targets.json` `aliases` (face/sunscreen, meditation, pm → moisturizer, water, read, study/research → study-ml, run, back, abs, plyo, writing, date, call, spaced repetition (srs/anki), finance/fire/invest → finance-learning, film/cinema/video → film-learning, hara-hachi-bu). If something is ambiguous, ask once.
3. From `iamtk.co`, run: `node scripts/life-design/log.mjs --date YYYY-MM-DD <habit> <habit> ...`
4. Report per habit: added or already logged. Then show this week's progress for the habits just logged, using `node scripts/life-design/review.mjs --week <date>` (e.g. "writing 1/2, run 2/3").
5. Mention Tier 1 habits not logged today only if the user asks. Never guess that a habit was done.

## Rules

- Log only what the user says they did. No values are stored (weight, pace, call details stay out of the repo).
- Do not commit or push. Never edit more than the habit files.
- A new habit needs a data file and a `registry.ts` entry, plus an alias and target in `targets.json`.
