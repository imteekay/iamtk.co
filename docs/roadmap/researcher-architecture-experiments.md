# Researcher Website Architecture Experiments

- **Area:** IA / Content Architecture / UX
- **Priority:** High
- **Status:** `in-progress` (Track 1 Modules 1.1, 1.2, and 1.4 shipped: Open Research + Start here on `/`, `/updates` + `updates.xml`, `/syllabi`, dynamic Open Lab Notebook `/notes`, and `StatusBadge` across article routes)
- **Research basis:** [docs/researcher-website-inspiration.md](../researcher-website-inspiration.md) (Pass 1 sweep of 135 unique researcher/ML sites + Pass 2 browser study of 30 standouts)

## 1. Problem / Goal

`iamtk.co` recently completed Avenue B of [website-information-architecture.md](./website-information-architecture.md) (`Writing`, `Stories`, `Library`, `Projects` in the top navbar, plus a brand-new `/papers` track). That cleanly separated technical work from travel stories and personal knowledge rooms.

However, the site's core structure still resembles a **chronological industry blog** (`About -> Latest -> Series -> Explore Rooms`) rather than a **researcher's intellectual home**. Comparing `iamtk.co` against 128 reachable ML/AI researcher, lab, and practitioner-researcher websites reveals a sharp contrast:

- **Industry engineering blogs** lead with chronological posts and GitHub repos.
- **Researcher sites** lead with **active research questions/themes**, **selected artifacts** (not just what was published last week), **structured artifact links** (`paper / code / demo / writeup / bibtex`), **curated reading paths**, **compact dated `Updates` logs**, and **rough research notebooks** alongside polished explainers.

**Goal:** Design a menu of **low-risk incremental researcher modules (Track 1)** that plug directly into the current IA, alongside **three bold full-site architecture experiments (Track 2)** that can be prototyped and compared — all strictly adhering to [docs/design-system.md](../design-system.md).

## 2. Current State & Constraints

### Current site primitives (`iamtk.co`)

- **Top navigation (`Base/components/Navbar/Navbar.tsx`):** 4 links — `Writing` (covers `/writings` and `/papers`), `Stories`, `Library` (covers `/library`, `/bookshelf`, `/commonplace`, `/habit-tracker`, `/essays`, `/notes`), `Projects`. Secondary routes live in `kbar` (`Base/components/SearchBar/SearchBar.tsx`).
- **Homepage (`pages/index.tsx`):**
  1. `About` (`Home/components/About/About.tsx`) — 2-line tagline (`ML engineer . ML researcher . writer`), 2-line topic list, social icons, `CommandHint`.
  2. `Latest` (`Home/components/Latest/Latest.tsx`) — mixed stream from `getLatest()`.
  3. `Series` (`Home/components/Series/Series.tsx`) — top 6 series + `showAllLink`.
  4. `Rooms` (`Home/components/Rooms/Rooms.tsx`) — 2x2 grid (`Stories`, `Library`, `Projects`, `Experiments`).
- **Researcher primitives already built:**
  - `/papers` (`pages/papers/index.tsx`, `Home/components/Papers/PaperCard.tsx`, `PaperMetaCard.tsx`, `src/lib/papers.ts`) — search, topic pills, venue/arXiv/year metadata, and external link rows (`arXiv ↗`, `Code ↗`, `X thread ↗`).
  - `/experiments/sidenotes` (`pages/experiments/sidenotes.tsx`), Gwern-style `LinkPopup`, `react-katex`, `reactflow`, `framer-motion`, `three`, `scripts/generate-feeds.mjs` (`llms.txt`, `.md` twins, RSS feeds).

### Non-negotiable design guardrails ([docs/design-system.md](../design-system.md))

- **Refined Monospace Editorial:** `Menlo` monospace across prose and UI chrome; `tabular-nums` on dates, years, counts, and metrics.
- **Containers:** `--content-width` (`680px`) primary reading column; `--wide-width` (`960px`) only for data/visual canvases; zero horizontal overflow down to `375px`.
- **Surfaces & tokens:** Semantic CSS variables in `styles/globals.css` only (no raw hex/rgb/hsl); flat `1px solid var(--color-border)` hairlines; emerald `--color-accent` reserved for active/focus/progress states; dark and light theme parity.
- **Navigation & motion:** `<= 5` top-level nav items; `150ms`–`180ms` ease-out transitions honoring `prefers-reduced-motion`; `44px` tap targets.

## 3. Track 1 — Incremental Researcher Modules (Zero/Minimal IA Churn)

These five modules layer directly onto the existing 4-item navbar and `680px` column. Each can be shipped and tested independently.

### Module 1.1 — Research Focus & "Read in Order" Micro-Block on `/`

- **Inspired by:** Jan Leike (_central question_), Daniela Witten (_Ongoing Research Themes_), Zhou Lab (_theme + inline Prior work_), Alex L. Zhang (_"To understand what I'm thinking about right now, read in order:"_).
- **Design in `iamtk.co`:** Directly below `About` (or replacing its passive 2-line topic list), render 2–3 compact **current focus themes** with uppercase `--text-xs` muted eyebrows (`letter-spacing: 0.08em`), a 1-sentence problem statement, and 2–3 inline links to flagship posts/papers/repos — plus an optional collapsible or 4-item numbered **"Start here / current thinking"** sequence.
- **Design system fit:** Pure typography + `1px solid var(--color-border)` divider; zero new colors or card bloat.

### Module 1.2 — Compact Dated `Updates` ("News") Feed

- **Inspired by:** Amy X. Lu (`2025-10-01` ISO dates + `View all news ->`), Chaitanya K. Joshi (`Dec 2026` tabular rows), Solab (left vertical accent hairline).
- **Design in `iamtk.co`:** A 4–5 line dated `updates` strip (either on `/` above or beside `Latest`, or as a lightweight `/updates` feed sourced from a typed `data/updates.ts` or auto-derived from recent papers, posts, talks, and repos). Each row uses `EntryList` / `EntryRow` with `tabular-nums` ISO dates and a subtle `2px solid var(--color-border)` left rail (`--color-accent` on the latest item).
- **Why it works for an industry worker:** Captures research momentum (finished a paper replication, shipped an eval harness, published paper notes, gave an internal/community talk) in 1 sentence without writing a full article.

### Module 1.3 — Unified Artifact Link Rows & `selected | all` Toggle

- **Inspired by:** `PaperMetaCard`, Chanwoo Kim (`show: selected | all`), Karina Nguyen (`Blogpost Paper Leaderboard`), Amy X. Lu (`[paper / code / poster / slides / video]`), Eugene Yan (BibTeX copy).
- **Design in `iamtk.co`:**
  - Extract `PaperMetaCard`'s bottom link row into a shared `ArtifactLinks` primitive (`paper`, `code`, `writeup`, `demo`, `slides`, `thread`, `bibtex`) and reuse it across `/projects`, `/papers`, and flagship technical writings.
  - Add a copy-BibTeX / copy-citation button with a `150ms` `"Copied"` micro-state (`--color-accent`) on `/papers/[slug]` and deep-dive technical posts.
  - Add an inline `selected | all` toggle (`FilterPill` grammar) on `/papers` and `/projects` so featured works stay visible as the archive scales past 20+ items.

### Module 1.4 — Lab Notebook / Research Memos & Reading Syllabi

- **Inspired by:** Christopher Olah (_Rough Notes_), Reza Rezvan (_Lecture Notes_), Hamel Husain (_Notes_), Yuan Meng (_Recent posts_ vs. _Recent notes_), Chip Huyen (_AI Roadmap_), `mathblog.vercel.app`.
- **Design in `iamtk.co`:**
  - Formalize a `lab-log` / `memo` subtrack (under `content/notes/` or a tagged scope on `/writings` + `/papers`) for **ablation logs, paper reproductions, math derivations, and negative results**, displaying optional `status` (`seedling` / `growing` / `evergreen`) and `updated` dates.
  - Add **Curated Reading Syllabi** inside `/papers` (or `/library`) grouping existing paper readings, books, and commonplace notes into ordered topic tracks (e.g., _Attention & Sequence Modeling_, _ML Systems & Evals_, _Math for Deep Learning_) rendered like `mathblog.vercel.app`'s clean chapter TOC.

### Module 1.5 — Research-Grade Reading Ergonomics & Visual Explainers

- **Inspired by:** Hamel Husain (sticky right `On this page` TOC), Gwern / Amy X. Lu / Kejun Ying (sidenotes), Lilian Weng (inline KaTeX math in previews), Christopher Olah & `explained.ai` (diagram-first thumbnails).
- **Design in `iamtk.co`:**
  - Graduate `pages/experiments/sidenotes.tsx` into an opt-in MDX reading primitive for technical posts & paper notes on desktop (`>= 1180px`, collapsing cleanly to inline disclosure on `< 1180px`).
  - Add a quiet sticky `On this page` micro-TOC (`--text-xs`, `--color-text-muted`, active heading highlighted with `--color-accent`) in the right gutter on desktop while keeping prose fixed at `680px`.
  - Allow optional `PaperFigure` diagram thumbnails and inline `react-katex` expressions on flagship `/papers` and explainer cards.

## 4. Track 2 — Bold Alternative Architecture Experiments

Each option below rethinks the homepage and/or top-level IA around a distinct researcher archetype. All three preserve `<= 5` top-level nav links, `kbar`, and `Refined Monospace Editorial`.

### Experiment A — "Independent Researcher Front Door" (Agenda-First)

Inspired by **Jan Leike**, **Karina Nguyen**, **Chaitanya K. Joshi**, **Daniela Witten**, and **Zhou Lab**. Reframes `/` from "recent blog posts" to a **living research dossier**: what questions TK works on, what artifacts prove it, and what changed recently.

```mermaid
flowchart TB
  HomeA["Home / (Research Dossier)"]
  NavA["Top Nav (4): Research | Writing | Stories | Library"]
  KbarA["kbar: Papers, Projects, Series, Notes, Habits, Tags"]

  HomeA --> AgendaA["1. Bio & 3 Active Research Themes"]
  HomeA --> UpdatesA["2. Dated Updates / News (last 4)"]
  HomeA --> SelectedA["3. Selected Works (Papers + Code + Explainers)"]
  HomeA --> BeyondA["4. Beyond Tech Strip (Stories + Library)"]

  NavA --> ResearchHub["/research (Themes + Selected Artifacts + Papers + Projects)"]
  NavA --> WritingHub["/writings (Essays, Explainers, Series, Lab Logs)"]
  NavA --> StoriesHub["/stories (Travel Photo-Essays)"]
  NavA --> LibraryHub["/library (Bookshelf, Commonplace, Habits)"]
```

- **Top navbar (4 items):** `Research` (merges `/papers` + technical `/projects` + active themes/syllabi) · `Writing` · `Stories` · `Library`. (`Projects`, `Papers`, `Series`, `Experiments` remain direct routes and `kbar` actions.)
- **`680px` Homepage wireframe:**
  1. **Header & Thesis:** `TK Kinoshita` + concise 3-line research-engineer bio + social icons + `⌘K` hint.
  2. **Research Focus (3 themes):** Numbered or uppercase-eyebrow themes (e.g., _01 Sequence Models & Attention_, _02 Applied ML Systems & Evals_, _03 Mathematical Foundations_) — each 1 sentence + inline links to 2–3 prior artifacts.
  3. **Updates (`YYYY-MM-DD`):** 4 tabular rows with left hairline accent + `View all ->`.
  4. **Selected Works (`selected | all`):** 5–6 curated artifacts (mixing flagship essays, paper readings, and ML code repos) with 1-line impact summary + `[writeup] [code] [paper]` chips.
  5. **Beyond Tech (compact 2-card row):** `Stories` and `Library` cards so personal identity stays proud but clearly scoped.
- **Best for:** Maximizing immediate credibility with ML researchers, hiring/research collaborators, and technical peers within 10 seconds of landing on `/`.
- **Risk / Tradeoff:** Requires actively curating the 3 themes and 5–6 selected works every few months; `Latest` becomes secondary to `Selected` (mitigated by `Updates`).

---

### Experiment B — "Living Research Monograph & Lab Notebook" (Knowledge-Object IA)

Inspired by **Gwern Branwen**, **Christopher Olah**, **Lilian Weng**, **Sergey Ovchinnikov (Solab)**, and **`mathblog.vercel.app`**. Treats `iamtk.co` less like a personal portfolio and more like an **open, hyperlinked research monograph** composed of typed knowledge objects.

```mermaid
flowchart TB
  HomeB["Home / (Monograph Index)"]
  NavB["Top Nav (5): Index | Papers | Notebook | Library | Stories"]
  KbarB["kbar: Full-text/Route Jump + Graph + Syllabi"]

  HomeB --> LegendB["1. Compact Identity + Effort & Status Legend"]
  HomeB --> SplitB["2. Two-Column Directory: Newest vs. Evergreen"]
  HomeB --> TracksB["3. Curated Study Tracks / Monograph Series"]
  HomeB --> GraphB["4. Knowledge Graph & Rooms"]

  NavB --> IndexHub["/writings (Typed Stream: Explainer, Memo, Essay, Link)"]
  NavB --> PapersHub["/papers (Paper Notes + Reading Syllabi + BibTeX)"]
  NavB --> NotebookHub["/notebook (Lab Logs, Derivations, Experiments, Projects)"]
  NavB --> LibraryHub["/library (Bookshelf, Commonplace, Habits)"]
  NavB --> StoriesHub["/stories (Personal & Travel Narratives)"]
```

- **Top navbar (5 items):** `Writing` (or `Index`) · `Papers` · `Notebook` (unifies `/notes`, `/experiments`, technical `/projects`, and lab logs) · `Library` · `Stories`.
- **`680px` Homepage wireframe:**
  1. **Compact Identity + Monograph Legend:** 2-line bio + crisp inline key explaining maturity (`seedling` · `growing` · `evergreen`) and reader tools (`⌘K`, dark/light, link previews, `llms.txt`).
  2. **Two-Column Directory (`Newest` | `Evergreen / Selected`):** Inside `680px` (collapsing to stacked on `< 576px`), left column lists the 6 newest items across all typed streams with compact type badges (`paper`, `memo`, `essay`, `repo`); right column lists 6 timeless flagship works.
  3. **Study Tracks (Monograph Chapters):** Compact chapter-style list of the top 4 ML & Math series/syllabi (`mathblog.vercel.app` style).
  4. **Explore Shelf:** Flat hairline row linking to `Papers`, `Notebook`, `Library`, `Stories`, and `/experiments/links-graph`.
- **Best for:** Making `iamtk.co` feel like a **durable reference library** (in the spirit of Gwern + Lil'Log + Olah) that rewards deep exploration via backlinks, `LinkPopup`, and sidenotes.
- **Risk / Tradeoff:** Higher information density on `/` and ongoing metadata discipline (maintaining `status`, `updated`, and backlinks); touches 5 navbar slots (at the design-system ceiling).

---

### Experiment C — "Practitioner-Scientist Studio" (Curated Showcase + High-Velocity Stream)

Inspired by **Eugene Yan**, **Chip Huyen**, **Hamel Husain**, **Simon Willison**, **Alex L. Zhang**, **Yuan Meng**, and **Emmanuel Noutahi**. Bridges industry ML engineering and independent research by pairing a **high-trust `Start Here` front door** with a **low-friction typed stream** (TILs, paper notes, link posts, essays, prototypes).

```mermaid
flowchart TB
  HomeC["Home / (Studio Front Door)"]
  NavC["Top Nav (4): Writing | Research | Library | Stories"]
  KbarC["kbar: Projects, Series, Microblog, TILs, Habits"]

  HomeC --> IntroC["1. Practitioner-Scientist Bio + Domain Pills"]
  HomeC --> OrderC["2. Read in Order (4-5 Current Thinking Items)"]
  HomeC --> StreamC["3. Typed Latest Stream (Essay | Paper | TIL | Code)"]
  HomeC --> RoomsC["4. Clean Directory Rows (->) to All Rooms"]

  NavC --> WritingC["/writings (Tag Filter Bar + Effort Ladder + Start Here)"]
  NavC --> ResearchC["/papers + /projects (Paper Readings, Prototypes, OSS)"]
  NavC --> LibraryC["/library (Bookshelf, Commonplace, Habits, Lists)"]
  NavC --> StoriesC["/stories (Travel & Personal Essays)"]
```

- **Top navbar (4 items):** `Writing` · `Research` (or keep `Projects` and elevate `/papers` as a first-class tab inside `Writing`/`Research`) · `Library` · `Stories`.
- **`680px` Homepage wireframe:**
  1. **Bio + Domain Pills:** Short positioning statement (_"Turning ML research into understanding and working systems"_) + muted hairline domain pills (`machine learning`, `math`, `ml systems`, `writing` — Emmanuel Noutahi pattern).
  2. **"What I'm thinking about right now" (Read in order):** Numbered 4–5 item sequence mixing an essay, a paper note, a math explainer, and a code repo (Alex L. Zhang pattern).
  3. **Typed Latest Stream:** 6–8 `EntryRow` entries with compact monospace type badges (`[paper]`, `[essay]`, `[til]`, `[code]`, `[note]`) and inline 1-line hooks (Simon Willison + Eugene Yan pattern).
  4. **Directory Rows (`->`):** 4 clean single-column or 2x2 rows (`Research & Papers ->`, `Projects & OSS ->`, `Library ->`, `Stories ->`) with 1-line descriptions and `tabular-nums` item counts.
- **Best for:** Balancing **high publishing velocity** (short TILs, paper notes, reading reactions) with **strong curation** for first-time visitors — the most natural fit for an active industry ML engineer publishing research in public.
- **Risk / Tradeoff:** Slightly less "academic lab" aesthetic than Experiment A and less "reference encyclopedia" than Experiment B, though it absorbs almost all Track 1 modules seamlessly.

## 5. Comparison & Tradeoffs

| Dimension                      | Track 1 (Incremental Modules) | Experiment A (Researcher Dossier)              | Experiment B (Living Monograph)                  | Experiment C (Practitioner Studio)            |
| ------------------------------ | ----------------------------- | ---------------------------------------------- | ------------------------------------------------ | --------------------------------------------- |
| Navbar churn                   | None (keeps current 4)        | Reworks 1 slot (`Projects` -> `Research`)      | Expands to 5 slots (`Notebook`, `Papers`)        | Reworks 0–1 slot                              |
| Research credibility signal    | Medium-High                   | Highest (academic/researcher peers)            | Highest (deep-dive technical readers)            | High (industry ML + research peers)           |
| Publishing friction            | Very low                      | Medium (requires curating themes/selected)     | Medium (requires maturity/backlink hygiene)      | Lowest (rewards TILs, notes, paper logs)      |
| Fit with `Stories` & `Library` | Preserves current balance     | Cleanly bounded `Beyond Tech` wing             | First-class rooms at 5-nav ceiling               | Natural peer directory rows                   |
| Effort to prototype            | Low (per module)              | Low-Medium                                     | Medium-High                                      | Low-Medium                                    |
| Reversible / safe to test?     | Yes (modular)                 | Yes (prototype at `/experiments/home-dossier`) | Yes (prototype at `/experiments/home-monograph`) | Yes (prototype at `/experiments/home-studio`) |

## 6. Recommended Phased Experimentation Roadmap

Rather than committing blindly to a full homepage rewrite, validate in three short cycles:

1. **Phase 1 — Ship the highest-leverage Track 1 modules (1–2 small PRs):**
   - Extract shared `ArtifactLinks` (`code / paper / writeup / demo / slides / bibtex`) from `Home/components/Papers/PaperMetaCard.tsx` and roll it out to `/projects` and `/papers`.
   - Add a `selected | all` filter toggle to `/papers` and `/projects`, plus copy-BibTeX with `"Copied"` micro-state on `/papers/[slug]`.
   - Add a compact **Research Focus / "Read in order"** block and 4-item **Updates** feed experiment on `/`.
2. **Phase 2 — Build a live visual prototype of ONE bold Track 2 architecture under `/experiments/`:**
   - Prototype **Experiment C** (or **Experiment A** if prioritizing researcher-dossier identity) at an unlisted preview route (e.g., `/experiments/researcher-home`) wired to real site data (`getLatest()`, `getAllPapers()`, `seriesList`, `projectsList`), then evaluate side-by-side with `/` in both dark and light themes at `1280px` and `375px`.
3. **Phase 3 — Promote winners & enrich reading UX:**
   - Promote the winning homepage layout to `pages/index.tsx`.
   - Graduate `pages/experiments/sidenotes.tsx` + sticky desktop `On this page` micro-TOC into long-form ML posts and `/papers/[slug]`.
   - Connect `/papers`, `/bookshelf`, and `/commonplace` via **Curated Reading Syllabi** and finish populating `status` (`seedling` / `growing` / `evergreen`) + backlinks (linking directly with existing roadmap items in [docs/roadmap/README.md](./README.md)).

## 7. Affected Files (When Implementing)

- **Homepage & Navigation:**
  - `pages/index.tsx` — homepage composition for Track 1 blocks or chosen Track 2 experiment
  - `Home/components/About/About.tsx` — thesis statement, domain pills, or research-themes framing
  - `Home/components/Rooms/Rooms.tsx` — directory rows with counts and trailing `->`
  - `Base/components/Navbar/Navbar.tsx` and `Base/components/SearchBar/SearchBar.tsx` — if adopting a Track 2 navbar adjustment or adding `/updates` / `/research` / `/notebook` routes to `kbar`
- **Shared Research UI Primitives:**
  - `src/design-system/EntryList.tsx` — optional left-rail timeline variant and typed badge polish
  - `Home/components/Papers/PaperMetaCard.tsx` and `Home/components/Papers/PaperCard.tsx` — extract reusable `ArtifactLinks`, BibTeX copy button, `TL;DR` toggle, optional diagram teaser
  - `Base/components/MDX/MDX.tsx` and `pages/experiments/sidenotes.tsx` — opt-in sidenotes and sticky desktop `On this page` micro-TOC
- **Content, Data & Loaders:**
  - `data/updates.ts` (new, if adding curated `Updates` / News log)
  - `data/research.ts` (new, if adding typed research themes, "Read in order" items, or reading syllabi)
  - `Home/components/Projects/projectsList.ts` — add structured `links` (`code`, `writeup`, `demo`, `paper`) and `selected?: boolean`
  - `src/lib/papers.ts` and `src/lib/getLatest.ts` — support `selected` filtering, BibTeX generation, and typed stream badges
- **Prototype Sandbox (Phase 2):**
  - `pages/experiments/researcher-home.tsx` (optional temporary preview route before modifying `/`)

## 8. Open Decisions

1. **Which Track 2 architecture feels closest to how you want `iamtk.co` to evolve over the next 2 years** — **Experiment A** (Independent Researcher Dossier), **Experiment B** (Living Monograph & Lab Notebook), or **Experiment C** (Practitioner-Scientist Studio)?
2. **How should `Updates` ("News") be maintained:** a lightweight hand-curated `data/updates.ts` array (highest editorial polish, 1 line per milestone) or auto-generated from git/content dates across posts, papers, and repos?
3. **Should `/projects` evolve into `/research` (unifying ML implementations, paper readings, and technical projects)** or keep `Projects` distinct from `Writing -> Paper Reading`?
4. **First implementation sprint:** Start with Track 1 quick wins (`ArtifactLinks` + BibTeX copy + homepage Research Focus / "Read in order" block), or jump straight to prototyping a Track 2 homepage under `/experiments/`?
