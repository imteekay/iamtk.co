---
name: habit-tracker-add-entry
description: >-
  Appends new daily rows to iamtk.co habit arrays in data/habit-tracker/*.ts.
  Supports multi-year tracking and preserves optional year-end sentinel rows.
  Use when logging habits, updating habit-tracker data, or when the user
  mentions sunscreen, drink-water, running, read-book, or other files under
  data/habit-tracker/.
---

# Habit tracker — add a daily entry

## Files and layout

- Individual logs live in `data/habit-tracker/*.ts` (one file per habit).
- Metadata (label, category, status) is registered in `data/habit-tracker/registry.ts`.
- Year slicing, deduplication, and Jan 1–Dec 31 calendar bounds are computed automatically in `src/lib/habits.ts`.
- Existing 2026 files still keep a trailing sentinel row `{ date: '2026-12-31', count: 0, level: 0 }`. When a sentinel row is present as the last item in the file, insert new rows for that year **above** it; for a new calendar year (e.g. `2027`), simply append `{ date: '2027-MM-DD', count: 1, level: 4 }` chronologically—`buildCalendarData` pads the full year automatically without requiring a new sentinel.

## Before editing

1. **Today's date**: Use the date from user/chat context when provided (e.g. "Today's date" in `user_info`). If missing, ask the user for `YYYY-MM-DD` or confirm using the system date.
2. **Which habit(s)**: If the user names one file (e.g. `sunscreen.ts`), only edit that file. If they say "all active habits", update habits marked `status: 'active'` in `data/habit-tracker/registry.ts`. If they say "all habits", update every habit data file.

## Insertion rule

Insert **one new line** in chronological order (above any `{ date: 'YYYY-12-31', count: 0, level: 0 }` sentinel for the same year):

```ts
  { date: 'YYYY-MM-DD', count: 1, level: 4 },
```

Preserve existing formatting: two spaces before `{`, trailing comma on the new line, comma kept on the previous line.

## Validation

- If the target `date` already exists with `count > 0`, **do not** add a duplicate; tell the user it is already logged and ask whether to update `count`/`level` instead.
- If the new date is **before** the last real logged date, warn that rows are chronological and confirm whether to backfill in chronological order.
- If creating a brand-new habit file, also register it in `data/habit-tracker/registry.ts` with `id`, `label`, `category`, and `status`.

## Export names (do not rename)

Match each file's existing `const` and `export default` names, e.g. `readBook` in `read-book.ts`, `studyMl` in `study-ml.ts`, `intermittentFasting` in `intermittent-fasting.ts`.

## Checklist

- [ ] Identified target file(s) under `data/habit-tracker/`
- [ ] Confirmed target date (`count: 1`, `level: 4` unless overridden)
- [ ] Inserted the new row chronologically (above `{ date: '2026-12-31', count: 0, level: 0 }` if present for that year)
- [ ] Kept any new habit registered in `data/habit-tracker/registry.ts`
