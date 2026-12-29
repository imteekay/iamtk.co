# Website Information Architecture

- **Area:** IA / Navigation
- **Priority:** High
- **Status:** `done` (Avenue B with 4-item navbar: `Writing`, `Stories`, `Library`, `Projects`; `Series` on `/` and `kbar`)

## 1. Context & Goal

`iamtk.co` needs to reflect a clear primary identity — **technical writing, especially Machine Learning, mathematics, and software engineering** — while also giving genuine, organized room to other recurring themes:

- **Self-improvement, learning, and productivity** (learning systems, mental models, books, habits, commonplace notes)
- **Stories and personal experiences** (travel diaries like _Stories in Japan_, _Taking a Break_, _On Leaving_, and future travel photo-essays)

The goal is to **have it all without feeling scattered**: visitors arriving for ML and engineering immediately recognize the technical core, while every other set of ideas lives in its own clearly bounded scope or block on the site.

## 2. Current State & Guardrails

### What exists today

- **Top navigation (`Base/components/Navbar/Navbar.tsx`):** 5 links — `Writing`, `Series`, `Projects`, `Bookshelf`, `Commonplace`. Everything else (`Notes`, `Microblog`, `Tags`, `Habit Tracker`, `Experiments`, `Support`) lives in the `kbar` command palette (`Base/components/SearchBar/SearchBar.tsx`).
- **Homepage (`pages/index.tsx`):**
  1. `About` (`ML engineer . ML researcher . writer`; topics: `machine learning . mathematics / software engineering . science`)
  2. `Latest` (`getLatest(6)` — mixed newest posts, notes, and microblog entries)
  3. `Series` (`seriesList` — 20 series; ML & Math series currently sit mid-list behind older JS/Frontend series)
  4. `Projects` (`projectsList` — mix of older SWE GitHub repos and internal links to Notes, Bookshelf, Microblog, Habit Tracker, Commonplace)
  5. `Experiments`
- **Writings archive (`pages/writings.tsx` & `Home/components/Writings/postsList.ts`):** One flat chronological list of 117 items spanning 2017–2026, mixing deep ML/PyTorch writeups, web performance, compilers, learning essays, productivity systems, and travel diaries with no topic filtering.
- **Non-technical primitives already built:**
  - `Essays` (`content/essay/` — 5 learning/self-improvement essays, currently without a dedicated `/essays` index)
  - `Commonplace` (`/commonplace` — 14 life/learning/productivity/software topics)
  - `Bookshelf` (`/bookshelf` — hover shelf + reviews; 3D version at `/legacy-bookshelf`)
  - `Habit Tracker` (`/habit-tracker` — health, learning, fitness, mindfulness calendars)
  - `Tags` (`/tags/stories`, `/tags/lifestyle-design`, `/tags/machine-learning`, etc.)

### Design constraints (`docs/design-system.md`)

- **Refined Monospace Editorial:** `Menlo` monospace, single `680px` reading column (or `960px` wide canvas where warranted), flat hairline borders, CSS tokens only.
- **Navigation discipline:** Top-level navbar stays at `<= 5` items; additional routes belong in `kbar` or section hubs.
- **Simplicity first:** Homepage stays scannable and curated rather than dumping full lists.

## 3. Architectural Avenues

```mermaid
flowchart TB
  Home["Home / (ML-first identity)"]
  subgraph Scopes [Distinct Content Scopes]
    ML["ML, Math & Engineering (Primary Spotlight)"]
    Learn["Learning, Productivity & Life Systems"]
    Stories["Stories & Travel Journals"]
    Library["Knowledge & Tracking (Bookshelf, Commonplace, Habits)"]
  end
  Home --> ML
  Home --> Learn
  Home --> Stories
  Home --> Library
```

### Avenue A — Scoped Homepage Blocks + Filterable `/writings` (Lowest friction)

Keep the existing 5-item navbar (`Writing | Series | Projects | Bookshelf | Commonplace`) and bring clear scope separation directly into `/` and `/writings`.

- **`/writings` scope pills:** Add lightweight filter tabs at the top — `All` · `ML & Tech` · `Learning & Systems` · `Stories` — backed by a typed `scope` field on `postsList` entries (preserving chronological order within each scope).
- **Homepage (`/`) restructured into bounded blocks:**
  1. `About` — current ML researcher / engineer / writer framing
  2. `ML & Engineering` — primary spotlight with latest technical posts and promoted ML/Math series at the top
  3. `Learning, Productivity & Life` — compact block surfacing recent essays/notes plus quick links into `Commonplace`, `Bookshelf`, and `Habit Tracker`
  4. `Stories` — small dedicated block for timeless narrative pieces (_Stories in Japan_, _Taking a Break_, _On Leaving_) so older stories stay discoverable without crowding the ML feed
  5. `Projects & Experiments` — trimmed to active/highlighted work

### Avenue B — Dedicated Editorial Rooms (Strongest separation of concerns)

Consolidate personal knowledge/tracking hubs under a single **Library** (or **Life OS**) room to free a top-level navbar slot while staying at `<= 5` items:

- **Top navbar:** `Writing` (technical & ML deep dives) · `Series` · `Stories` (`/stories` visual journal for travelogues & photo-essays) · `Library` (Bookshelf, Commonplace, Habit Tracker, learning essays) · `Projects`.
- **Dedicated `/stories` room:** Editorial index with cover photography, trip year/location metadata, and reading time — built specifically for photo-heavy narratives (2019 _Stories in Japan_, upcoming 2024 Japan trip, future travels).
- **Homepage (`/`):** Ultra-clean directory: `Identity` -> `Latest ML & Tech` -> `Explore by Room` (compact cards/rows linking to each pillar).

### Avenue C — Technical-First Front Door + "Beyond Tech" Wing

Optimize `/` strongly as an ML researcher/engineer front door for technical peers while still giving personal topics an intentional, proud home.

- **Homepage (`/`):** Almost strictly `About`, `Latest Technical`, promoted ML/Math `Series`, and technical `Projects`, followed by a single clearly delineated **Beyond Tech** (or **Life, Learning & Stories**) block near the bottom linking to `/stories`, `/commonplace`, `/bookshelf`, `/habit-tracker`, and `/tags/lifestyle-design`.
- **`/writings`:** Simple segmented toggle (`Technical` / `Personal & Stories` / `All`) with year groupings.

## 4. Comparison & Recommended Path

| Dimension                          | Avenue A (Scoped Blocks)            | Avenue B (Dedicated Rooms)             | Avenue C (Two-Track Front Door)        |
| ---------------------------------- | ----------------------------------- | -------------------------------------- | -------------------------------------- |
| Implementation effort              | Low                                 | Medium–High                            | Low                                    |
| Navbar churn                       | None (keeps current 5)              | Reworks 2 slots (`Stories`, `Library`) | None (keeps current 5)                 |
| ML-first signal on `/`             | Strong                              | Strong                                 | Strongest                              |
| Visibility for Stories & Learning  | Balanced, directly scannable on `/` | First-class rooms with custom layouts  | Secondary wing below technical fold    |
| Scalability for future travelogues | Good for 1–5 stories                | Best for 5+ photo-essays               | Good, pairs well with `/stories` later |

**Recommended phased approach:**

1. **Start with Avenue A** (or Avenue C's homepage weight combined with Avenue A's `/writings` scope pills): minimal risk, zero broken mental models, immediately fixes the unfiltered 117-post `/writings` list and elevates ML series & posts on `/`.
2. **Graduate to Avenue B (`/stories` + `Library`)** once there are 3–5 dedicated photo-stories (e.g., after publishing the 2024 Japan travelogue) so `/stories` feels rich on day one.

## 5. Key Files Likely Touched

- `pages/index.tsx` and `Home/components/*` — homepage block layout, promoted ML series, scoped blocks
- `pages/writings.tsx` and `Home/components/Writings/postsList.ts` — `scope` taxonomy and filter pills
- `Home/components/Series/seriesList.ts` — ordering/grouping so ML & Math series lead
- `Base/components/Navbar/Navbar.tsx` and `Base/components/SearchBar/SearchBar.tsx` — if adopting Avenue B (`Stories` / `Library`)
- `pages/stories/index.tsx` (new, if creating a dedicated `/stories` room)

## 6. Open Decisions Before Implementing

1. Which avenue (A, B, C, or A -> B phased) matches how prominent non-technical blocks should feel on `/`?
2. Exact scope labels for `/writings` (e.g., `ML & Tech` vs. `Engineering` + `ML`, `Learning & Systems` vs. `Self-Improvement`, `Stories`).
3. Whether `Series` on `/` should highlight only active ML/Math series (with a link to all 20 series on `/series`) instead of listing all 20 inline.
4. Whether `Essays` (`content/essay/`) should remain folded into `/writings` under `Learning & Systems` or get its own `/essays` index.
