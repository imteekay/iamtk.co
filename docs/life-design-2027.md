# Life Design 2027

A system to become a better person, data scientist, ML researcher, husband and son, built in public. Goals decide what I do today (see [goals](../content/commonplace/topics/goals.md)): a big direction, a 90-day target, weekly actions I am ~80% sure I can do, a minimum version for bad weeks, and a rule of never missing twice.

**Period:** Q1 2027 (Jan 1 – Mar 31, 13 weeks). **Revisit:** end of Q1 (set Q2) and end of Q2 (keep / shrink / swap each goal).

## 1. Principles

1. **Tier 1 first.** ML research, work and the core daily habits are protected. Everything else is nurtured on a weekly quota, never a daily streak.
2. **Sized to 80% confidence.** If I miss a quota two weeks in a row, I shrink it.
3. **Minimum version.** Every goal has a floor for bad weeks. A floor counts.
4. **Never miss twice.**
5. **Measure with the repo.** Every goal maps to a tracker habit or a file in git (research-log entry, paper note, post).
6. **Public by default, safe by rule.** See [privacy](#9-public-architecture-and-privacy).

## 2. Who I am training to be

| Identity              | The behavior that proves it                                                                                           |
| --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Better person         | Keep small promises (habits, never miss twice); reflect weekly.                                                       |
| Better data scientist | Resolve tail-risk problems and make the team faster; say "X or Y by Thursday, which one?" instead of absorbing scope. |
| Better ML researcher  | One falsifiable, pre-registered experiment per month, logged either way.                                              |
| Better husband        | One protected date night a week; phone-free evenings; a monthly "state of us" check-in.                               |
| Better son            | Two calls a week; a longer visit or call on Sundays.                                                                  |

## 3. Baseline (Q4 2026, 92 days, from the [habit tracker](../data/habit-tracker/registry.ts))

| Habit                | Days    | Rate | Q1 stance                            |
| -------------------- | ------- | ---- | ------------------------------------ |
| sunscreen            | 76      | 83%  | maintain (≥ 90%)                     |
| drink water          | 71      | 77%  | maintain (≥ 85%)                     |
| moisturizer          | 66      | 72%  | maintain (≥ 85%)                     |
| read book            | 65      | 71%  | raise (≥ 80%)                        |
| study ml             | 56      | 61%  | raise (≥ 80% on research days)       |
| abs / back workout   | 51 / 50 | 55%  | raise (≥ 80% of planned sessions)    |
| running              | 46      | 50%  | raise (3×/week, ≥ 80%)               |
| meditation           | 8       | 9%   | re-activate (≥ 5/7 days)             |
| plyometrics          | 6       | 7%   | optional, 1×/week                    |
| practice guitar      | 0       | 0%   | stays paused                         |
| intermittent fasting | –       | –    | archived (replaced by Hara Hachi Bu) |

**Area scores (fill on Jan 1, re-score monthly, 1–10):**

| Area                | Jan 1 | Jan 31 | Feb 28 | Mar 31 |
| ------------------- | ----- | ------ | ------ | ------ |
| ML research         |       |        |        |        |
| Work (data science) |       |        |        |        |
| Core habits         |       |        |        |        |
| Writing             |       |        |        |        |
| Girlfriend          |       |        |        |        |
| Family              |       |        |        |        |
| Nutrition           |       |        |        |        |

Weakest areas get the extra energy (power-law rule). Starting guess: meditation, research consistency, running.

## 4. Q1 2027 goals

### Tier 1: protected daily

**ML research (USP).** Coursework passed, plus a research thread from the [virtual-cell roadmap](../../machine-learning-research/research/virtual-cell-research/00-plan/roadmap.md).

- Outcome by Mar 31: an RNA-only baseline vs. an RNA+ATAC pipeline on a held-out perturbation split, reported with E-distance, MAE and Pearson (the [proposal](../../machine-learning-research/research/virtual-cell-research/00-plan/proposals/research-proposal.md) metrics).
- Leading metrics: 1 pre-registered experiment per month; ≥ 1 `research-log.md` entry per week; 1 paper note per week (`02-paper-notes/_template.md`); 4 research mornings per week.
- Minimum: 2 research mornings and 1 log entry.

**Work (QuintoAndar data science).** Focus order: Dexter, CES/NPS prediction, then anything that makes DS work faster.

- Outcome by Mar 31: one measurable Dexter improvement shipped per month; CES/NPS prediction taken from baseline, to offline evaluation with a time/OOD split, to a pilot; one speed-up per month (template, reusable pipeline, eval harness, automation) with minutes saved per week logged.
- Leading metrics: top-3 outcomes written each morning; failure-mode ledger ≥ 12 entries; boundary script used ≥ 1×/week; weekly leverage ratio (unrequested escalations solved : reactive meetings) rising.
- Minimum: top-3 list daily and the Friday audit.

**Core habits (daily, tracked).**

| Habit                        | Q1 target                                                    | Minimum         |
| ---------------------------- | ------------------------------------------------------------ | --------------- |
| Wash face + sunscreen (AM)   | ≥ 90%                                                        | sunscreen only  |
| Meditation 5 min (AM)        | ≥ 5/7 days                                                   | 2 min           |
| Moisturizer + hair care (PM) | ≥ 85%                                                        | moisturizer     |
| Drink water                  | ≥ 85%                                                        | –               |
| Read book 30 min             | ≥ 5/7 days                                                   | 10 pages        |
| Workout 17:30–18:30          | ≥ 80% of 6 planned sessions/week                             | 20 min walk/run |
| Run, 30 min                  | Jan: 5 km in 30 min (6:00/km). Mar: 6 km in 30 min (5:00/km) | 20 min easy     |
| Strength 3×/week             | Back/abs, legs, back/abs; add load or reps every 2 weeks     | 1 session       |

### Tier 2: nurtured on a weekly quota (no streak pressure)

| Area                                               | Weekly cadence                                                      | Q1 outcome                                                                                                                                                                                             | Minimum      |
| -------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ |
| Writing (Deep Medicine newsletter, research posts) | 2 blocks (Wed AM, Sat 2h)                                           | 2 newsletter issues/month from the [editorial plan](../../machine-learning-research/research/medicine-research/00-plan/editorial-plan.md) post cards, each with evidence grades; 1 research post/month | 1 block      |
| Girlfriend                                         | 1 date night + 2 phone-free evenings                                | monthly "state of us" check-in done 3 of 3                                                                                                                                                             | 1 date night |
| Family                                             | 2 calls; Sunday visit/long call every 2 weeks                       | no week with zero contact                                                                                                                                                                              | 1 call       |
| Nutrition (fat loss)                               | weekly weigh-in (noted, not tracked); ~2 planned flex meals         | −3 to −4 kg (~0.3 kg/week, 7-day average)                                                                                                                                                              | 1 weigh-in   |
| Doctor X cards / scripts                           | Spaced repetition 3× (15 min, inside the work block) + Friday audit | 15-card deck in week 1; top 3 scripts tightened by week 3                                                                                                                                              | audit only   |
| Finance / FIRE-BR learning                         | 1 piece (45 min, Tue 20:30): one concept + one BRL calculation      | 12-week arc: emergency fund, Tesouro, CDB/LCI/LCA, IR, FIIs, ações/ETFs, allocation, FIRE number, previdência, own FIRE calculator                                                                     | skip         |
| Cinematography for YouTube                         | 1 piece (45 min, Sat): one technique studied + one 30-60s shot      | 12 clips, one technique each (framing, DoF, light, motion, grade), one-line what worked/failed                                                                                                         | skip         |
| Extras (plyometrics, deeper hair care)             | 1–2×                                                                | –                                                                                                                                                                                                      | skip         |

**Nutrition rules.** Hara Hachi Bu (stop at ~80% full) is the default. Plate order: vegetables and salad first, then protein (~1.6–2 g/kg), low-calorie food as the base. Planned flex meals (burger, steak) are in the plan, not failures. An optional 14:10 eating window is a tool, not a streak. Target weight to be set from a real starting weigh-in.

### Goal charts (Harada Method)

Each goal has an Open Window 64 chart (1 goal, 8 pillars, 64 actions) with examples and a learning technique per pillar, at [iamtk.co/life-design/goals](https://iamtk.co/life-design/goals). The charts are menus of actions; the quotas below are still what gets scored.

## 5. Weekly goals (derived from Q1)

| Quarterly goal   | Weekly quota (80% sized)                                                                | Minimum            |
| ---------------- | --------------------------------------------------------------------------------------- | ------------------ |
| ML research      | 4 research mornings, 1 paper note, 1 log entry; experiment step each Tue/Thu            | 2 mornings + 1 log |
| Work             | 5 days of top-3; 1 Dexter or CES/NPS milestone step; 1 speed-up step; 1 boundary script | top-3 + audit      |
| Core habits      | face + sunscreen 6/7, meditation 5/7, PM routine 6/7, water 6/7, reading 5/7            | floors above       |
| Exercise         | 3 runs (Tue/Thu/Sat), 3 strength (Mon/Wed/Fri)                                          | 4 sessions         |
| Writing          | 2 blocks; every month 2 issues + 1 post                                                 | 1 block            |
| Girlfriend       | 1 date night, 2 phone-free evenings                                                     | 1 date night       |
| Family           | 2 calls                                                                                 | 1 call             |
| Nutrition        | 5 of 7 days on plan, 2 flex meals, weekly weigh-in noted                                | 1 weigh-in         |
| Doctor X         | 3 spaced-repetition sessions, Friday audit                                              | audit              |
| Finance learning | 1 piece (Tue evening; Sun buffer)                                                       | skip               |
| Film learning    | 1 piece (Sat, second half of writing block; Sun buffer)                                 | skip               |

## 6. The week, day by day

Work 10:00–17:00. Workout 17:30–18:30.

**Daily skeleton**

| Time        | Block                                                                                   |
| ----------- | --------------------------------------------------------------------------------------- |
| 06:30       | Wake, water, wash face + sunscreen                                                      |
| 06:45       | Meditation 5 min                                                                        |
| 07:00–08:30 | Research / study (Mon, Tue, Thu, Fri) or writing (Wed)                                  |
| 08:30–09:30 | Breakfast, prep, top-3 outcomes                                                         |
| 09:30       | 3-min boundary rehearsal before Slack/email (+ spaced repetition 15 min on Mon/Wed/Fri) |
| 10:00–17:00 | Work: deep block 10–12 (Dexter → CES/NPS → speed-ups), lunch away from the desk         |
| 17:30–18:30 | Workout                                                                                 |
| 19:00       | Dinner                                                                                  |
| 20:30–21:00 | Read 30 min                                                                             |
| 22:00       | Hair care + moisturizer, wind down                                                      |
| 22:45       | Sleep (≥ 7.5 h)                                                                         |

**Week**

| Day | Morning (07:00)                                        | Workout              | Evening                                        |
| --- | ------------------------------------------------------ | -------------------- | ---------------------------------------------- |
| Mon | Research: paper deep-dive                              | Back + abs           | Phone-free evening; family call                |
| Tue | Research: experiment                                   | Run 5–6 km           | Finance piece 45 min, then read (10 pages min) |
| Wed | Writing: newsletter                                    | Legs (+ plyometrics) | Weigh-in; family call                          |
| Thu | Research: experiment                                   | Run 5–6 km           | Phone-free evening                             |
| Fri | Research + failure-mode ledger                         | Back + abs           | Date night; Friday leverage audit (15 min)     |
| Sat | Long-ish run (30 min), writing 1 h + film piece 45 min | –                    | Free time with girlfriend                      |
| Sun | Rest; weekly review (30 min); meal prep                | –                    | Family visit / long call (every 2 weeks)       |

## 7. Measurement and reviews

Every review ends with a status per goal: 🟢 ≥ 80% of target, 🟡 50–79%, 🔴 < 50%, plus one decision: keep / adjust / shrink / swap. A 🟡 or 🔴 on Tier 1 is fixed before anything in Tier 2.

### Weekly review (Sunday, 30 min)

1. **Numbers (5 min):** habit % vs weekly quota; runs and pace; strength sessions; weigh-in 7-day trend vs −0.3 kg/week; research-log entries and paper notes; writing blocks; Dexter and CES/NPS steps; minutes saved by speed-ups; date night and calls (noted by hand, not tracked habits); leverage ratio.
2. **Status (3 min):** 🟢/🟡/🔴 per goal.
3. **Diagnose (10 min):** for each 🟡/🔴 name the cause (schedule, energy, friction, goal too big). Apply never-miss-twice, switch to the minimum, and shrink the quota after two weeks in a row.
4. **Learn (5 min):** what I learned, what failed, one failure-mode ledger entry.
5. **Plan (7 min):** next week's top 3 outcomes (research, work, writing), blocks on the calendar, 1–3 `data/updates.json` entries.

Template: [`data/life-design/reviews/_weekly-template.md`](../data/life-design/reviews/_weekly-template.md). Results go in [`data/life-design/scorecard-2027.json`](../data/life-design/scorecard-2027.json).

### Monthly review (last Sunday: Jan 31, Feb 28, Mar 31; 90 min)

1. Roll up the weekly rows: completion vs Q1 targets, trend vs the baseline table.
2. Outcome check per goal: experiments run and logged, coursework, Dexter and CES/NPS milestones, speed-ups, issues shipped, weight, pace, strength progression, relationships, self-care.
3. Re-score the areas; the 2–3 weakest become next month's focus.
4. Reverse-goal-setting gap check: biggest gap to the Q1 end state, and the next step.
5. Decide per goal: keep / shrink / swap / raise. Change the weekly template if a time block keeps failing.
6. Publish a short public post.

Template: [`data/life-design/reviews/_monthly-template.md`](../data/life-design/reviews/_monthly-template.md). The Q1 close is a retrospective that sets Q2.

### Automation (skills)

Run these in Claude Code from the `iamtk.co` repo (skills in `.agents/skills/` (symlinked from `.claude/skills` and `.cursor/skills`), helper scripts in `scripts/life-design/`, targets in `data/life-design/targets.json`).

| Skill                        | When                     | What it does                                                                                                                              |
| ---------------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `life-design-log-day`        | End of each day          | Adds that day's Tier 1 and Tier 2 habit rows (for example "log today: sunscreen, meditation, run, writing") and shows the week's progress |
| `life-design-weekly-review`  | Sunday                   | Computes quotas and 🟢/🟡/🔴, drafts the review, scorecard row and updates entries                                                        |
| `life-design-monthly-review` | Last Sunday of the month | Rolls up the month vs targets and baseline, drafts the review and public post                                                             |

Logging a Tier 2 habit is the same as Tier 1: one row on the day it happened. The difference is scoring: Tier 1 by daily consistency, Tier 2 by the weekly count against its quota (for example 2 writing blocks in the week = 🟢).

### New tracker habits

| id                  | Type             | Target |
| ------------------- | ---------------- | ------ |
| `hara-hachi-bu`     | daily, nutrition | ≥ 5/7  |
| `writing`           | weekly quota     | 2/week |
| `spaced-repetition` | weekly quota     | 3/week |
| `finance-learning`  | weekly quota     | 1/week |
| `film-learning`     | weekly quota     | 1/week |

Date nights, family calls and weigh-ins are not tracked as habits: note them in the weekly review. `meditation` moves from paused to active. `practice-guitar` stays paused.

## 8. Doctor X protocol (integrated)

Treat technical edge cases and boundary scripts as one training loop: be the person who resolves tail-risk failures, and make scope trade-offs explicit before they turn into status theater.

| Layer             | Artifact                                                                 | Cadence                                                |
| ----------------- | ------------------------------------------------------------------------ | ------------------------------------------------------ |
| Technical core    | Failure-mode ledger (drift, identifiability, OOD splits, latency cliffs) | Friday entry; 60–90 min deep work on research mornings |
| Fluency           | Spaced-repetition cards on trade-offs and failure modes, not definitions | 3×/week, 15 min                                        |
| Behavioral recall | 1-sentence scope/priority scripts                                        | 3 min before Slack/email                               |
| Social reps       | One concise "no / trade-off" in low-stakes threads                       | 2–3×/week                                              |
| Audit             | Ratio of unrequested escalations solved to reactive meetings             | Fridays, 15 min                                        |

**Two card types.** Failure-mode card (front: "Causal transportability fails when X shifts between cohorts: first diagnostic, fallback?"). Trigger → script card (front: "Urgent ad-hoc slice mid-sprint breaks a core deliverable"; back: "I can take X or finish Y by Thursday. Which one are we dropping?"). Grade a script card "Again" if it sounds defensive, sarcastic or long. Target tone: bored, factual, cooperative on outcomes.

**Two-week start.** Days 1–3: build 15 cards (10 failure modes, 5 scripts) and rehearse once before opening Slack. Days 4–7: one from-scratch defense per day, notes closed, and log where I hedged. Days 8–14: tighten the top 3 scripts and keep an open/closed queue as the ceiling for new commitments.

**Guardrails.** Ladder the reps from low-stakes to high-stakes. Anchor refusals to capacity ("given current queue depth"), not to superiority. Avoid the hero trap: intervene unprompted only where blast radius or research signal is real.

## 9. Public architecture and privacy

One source of truth in files, published by this site.

| Layer          | Source                                                            | Surface                                            |
| -------------- | ----------------------------------------------------------------- | -------------------------------------------------- |
| Plan           | this doc                                                          | `/life-design`                                     |
| Progress       | `data/habit-tracker/*.ts`, `data/life-design/scorecard-2027.json` | `/habit-tracker`, `/life-design/progress`          |
| Learning       | `data/updates.json`, paper notes, experiments                     | `/updates`, `/research`, `/experiments`, `/papers` |
| Writing        | `content/`, medicine-research post briefs                         | `/writings`, `/essays`                             |
| How it is done | `docs/`                                                           | `/life-design`                                     |

**Weekly publishing loop:** fill the scorecard row → add 1–3 `updates.json` entries → update habit entries → commit and deploy.

**Privacy rules.**

- No company-confidential data: Dexter and CES/NPS appear only as method and generic impact. No customer data, internal metrics or numbers.
- No names or details of my girlfriend or family: counts only (date night ✓, calls ✓).
- Body weight is published only as adherence and trend, and only if I opt in.
- No secrets in the repo.
