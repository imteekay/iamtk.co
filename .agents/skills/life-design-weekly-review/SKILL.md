---
name: life-design-weekly-review
description: >-
  Runs the weekly Life Design 2027 review for iamtk.co: computes habit
  completion vs weekly quotas, drafts the review from the template, adds a row
  to data/life-design/scorecard-2027.json and drafts updates.json entries. Use
  when the user asks for the weekly review, the Sunday review, or "how was my week".
---

# Life design: weekly review

Plan: `docs/life-design-2027.md` (section 7). Template: `data/life-design/reviews/_weekly-template.md`.

## Steps

1. Pick the week (default: the week containing today, Mon-Sun, or the date the user gives). If `data/life-design/plans/YYYY-Www.md` exists, read it: compare plan vs actual (resources studied, finance/film pieces, work milestone) and fill its "End of week" section.
2. From `iamtk.co` run `node scripts/life-design/review.mjs --week <date>`. It returns, per habit, done vs target and a status (green >= 80%, yellow 50-79%, red < 50%), per-goal status (`research`, `habits`, `writing`, `relationships`, `nutrition`, `learning`) and the number of `research-log.md` entries that week.
3. Ask the user only for what files cannot show, in one short message: (a) work and relationships (date night, family calls, counts only): Dexter / CES-NPS / speed-up progress and status, (b) weigh-in trend vs -0.3 kg/week (optional), (c) relationship notes (counts only), (d) what went wrong or right and why for each yellow/red goal.
4. Draft `data/life-design/reviews/YYYY-Www.md` from the template with the numbers and statuses. For each yellow/red goal, diagnose the cause and suggest one action: switch to the minimum version, never miss twice, shrink the quota after two weeks in a row. A yellow/red on Tier 1 (research, work, core habits) is addressed before Tier 2.
5. Append a row to `weeks` in `data/life-design/scorecard-2027.json`: `{ week, start, status: { research, work, habits, writing, relationships, nutrition }, decision }`. `decision` is one of keep / adjust / shrink / swap plus a short reason. Do not duplicate an existing week; update it instead.
6. Draft 1-3 entries for `data/updates.json` (newest first, valid `kind`: study, paper-reading, experiment, writing, code, milestone).
7. Draft next week's top 3 outcomes (research, work, writing), and offer to run `life-design-plan-week` to create `data/life-design/plans/YYYY-Www.md` for next week.
8. Privacy check before writing anything public (scorecard, updates, review file): no company-confidential data (Dexter / CES-NPS only as method and generic impact), no names or details about family or partner (counts only), no raw weight unless the user opted in, no secrets.
9. Show the diff and ask for confirmation. Do not commit, push or deploy.

## Notes

- Review files and scorecard are public through `/life-design/progress`. The numbers come from habit files, so log the days first (`life-design-log-day`).
- Keep the review under one screen; this is a decision tool, not a diary.
