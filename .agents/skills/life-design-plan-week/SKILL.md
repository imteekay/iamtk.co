---
name: life-design-plan-week
description: >-
  Plans the coming week for iamtk.co Life Design 2027: creates
  data/life-design/plans/YYYY-Www.md from the template with the decisions
  (research paper, work milestone, finance/film resource, writing, relations) and
  a day-by-day table. Use when the user asks to plan the week, fill the week
  plan, or choose what to read/watch (finance, filmmaking) this week.
---

# Life design: plan the week

Template: `data/life-design/plans/_week-plan-template.md`. Schedule source: `docs/life-design-2027.md` section 6. The plan is read by `life-design-weekly-review` (plan vs actual) and `life-design-monthly-review` (which resources were studied).

## Steps

1. Pick the week (default: the coming Mon-Sun, or the one the user names). If `data/life-design/plans/YYYY-Www.md` exists, read it and update it instead of recreating.
2. Copy the template. Carry over unfinished items and the previous plan's "What to carry over".
3. Ask the user in one short message only for what files cannot show: research paper (Mon), experiment steps (Tue/Thu), ledger entry (Fri), work milestone and speed-up, writing deliverables (Wed, Sat), finance topic + exact resource, film technique + reference + clip, phone-free evenings, book/pages. Suggest options for finance (12-week arc in the doc) and film (the reference creators in the doc) and recommend one.
4. Fill the decisions table, the day-by-day table and the learning pieces table with the exact resource (title, link, chapter or timestamp).
5. Privacy: counts only for family and partner, no company-confidential data.
6. Show the diff and ask for confirmation. Do not commit, push or deploy.

## Notes

- Plan files are working notes, not rendered by the site, but the repo may be public: keep them generic.
- Resources chosen here can be added to the commonplace book with `commonplace-add-resource`.
