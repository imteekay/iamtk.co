---
name: life-design-monthly-review
description: >-
  Runs the monthly Life Design 2027 review for iamtk.co: rolls up weekly data
  vs Q1 targets and the Q4 2026 baseline, re-scores areas, applies
  keep/shrink/swap/raise decisions and drafts a public post. Use when the user
  asks for the monthly review, month-end or Q1 close review.
---

# Life design: monthly review

Plan: `docs/life-design-2027.md` (sections 3, 4, 7). Template: `data/life-design/reviews/_monthly-template.md`. Run on Jan 31, Feb 28, Mar 31 (Mar 31 is the Q1 retrospective that sets Q2).

## Steps

1. Month = `YYYY-MM` (default: the month containing today).
2. From `iamtk.co` run `node scripts/life-design/review.mjs --month YYYY-MM` for habit rollups and goal statuses. Read that month's rows in `data/life-design/scorecard-2027.json` for weekly status trends and decisions, and `data/life-design/reviews/` weekly files for context. Read that month's `data/life-design/plans/YYYY-Www.md` files: list the finance/film resources studied, clips shot, planned vs done, and what was carried over repeatedly.
3. Compare each habit to its Q1 target and the Q4 2026 baseline table in the plan (sunscreen 83%, water 77%, moisturizer 72%, reading 71%, study ml 61%, workouts ~55%, running 50%, meditation 9%).
4. Count outputs from files: research-log entries, paper notes (`machine-learning-research/research/virtual-cell-research/02-paper-notes`), experiments logged, posts shipped (`content/`, `medicine-research/02-posts`). If a repo is missing, say so.
5. Ask the user in one short message: area scores 1-10 (research, work, core habits, writing, girlfriend, family, nutrition), Dexter / CES-NPS / speed-up milestones, weight trend (optional), and whether any time block kept failing.
6. Draft `data/life-design/reviews/YYYY-MM.md` from the template: rollup table with status and a decision per goal (keep / shrink / swap / raise), the 2-3 weakest areas as next month's focus (power-law rule), the reverse-goal-setting gap check (biggest gap to the Q1 end state and the next step), and template changes.
7. Update the area score table in `docs/life-design-2027.md` (the month's column) if the user gave scores.
8. Draft a short public post (what happened, what I learned, what I'm changing) and an `updates.json` milestone entry.
9. For Mar 31: write the Q1 retrospective and propose Q2 goals; remind that the 6-month revisit (end of Q2) re-rates the whole life.
10. Privacy check as in `life-design-weekly-review`, then show the diff and ask for confirmation. Do not commit, push or deploy.
