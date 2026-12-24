# Roadmap

Central index of planned features, content initiatives, and structural improvements for `iamtk.co`. Each major initiative links to its own markdown spec in this folder with goals, options, tradeoffs, and implementation notes.

## Status legend

- `idea` — early thought worth capturing, not yet scoped
- `exploring` — options and architecture being evaluated
- `planned` — direction chosen, ready to build
- `in-progress` — actively being implemented
- `done` — shipped (keep briefly or archive once settled)

## Features & tasks

| Task                                              | Area                  | Priority | Status        | Summary                                                                                                                                                                                       | Spec                                                                               |
| ------------------------------------------------- | --------------------- | -------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Website Information Architecture                  | IA / Navigation       | High     | `done`        | Keep `iamtk.co` ML- and engineering-first while giving learning, productivity, and travel stories their own clear scopes                                                                      | [website-information-architecture.md](./website-information-architecture.md)       |
| Researcher Website Architecture Experiments       | IA / Content / UX     | High     | `in-progress` | Open research directions + Start here on `/`, dated `Updates` (`/updates` + RSS), Reading Syllabi (`/syllabi`), and Open Lab Notebook (`/notes`) shipped; Track 2 experiments remain optional | [researcher-architecture-experiments.md](./researcher-architecture-experiments.md) |
| `/now` and `/uses` pages                          | Content               | Medium   | `planned`     | Lightweight living pages showing current focus, tools, and setup for returning readers                                                                                                        | —                                                                                  |
| Garden Status & Backlinks                         | Knowledge Graph       | Medium   | `in-progress` | `StatusBadge` (`seedling` / `growing` / `evergreen`) wired across article routes, `/notes`, `/papers`, and `/writings`; backlinks panel remains planned                                       | [researcher-architecture-experiments.md](./researcher-architecture-experiments.md) |
| Interactive ML & Math Explainers                  | Content / Interactive | Medium   | `backlog`     | Flagship interactive technical posts built with existing `Venn`, `reactflow`, and `framer-motion` primitives                                                                                  | [researcher-architecture-experiments.md](./researcher-architecture-experiments.md) |
| 2024 Japan Travel Story                           | Stories               | Medium   | `idea`        | Follow-up photo travelogue (Tokyo, Osaka, Kyoto, Nara, Sapporo) using `StoryMedia` components and `draft/nihon.mdx`                                                                           | —                                                                                  |
| `/lists` and Photography (`/35mm`)                | Personal / Media      | Low      | `backlog`     | Curated short numbered lists (books, tools, albums) and a dedicated 35mm-style photography gallery                                                                                            | —                                                                                  |
| Blogroll & Guestbook                              | Community             | Low      | `backlog`     | Curated "friends / blogs I read" page and a minimal guestbook with minimal data footprint                                                                                                     | —                                                                                  |
| Structured Project Links, JSON Catalog & Year Log | Projects / Feeds      | Low      | `backlog`     | Consistent link rows (`code` / `demo` / `writeup`) per project, machine-readable JSON catalog, and automated year log                                                                         | [researcher-architecture-experiments.md](./researcher-architecture-experiments.md) |

## Adding a new task

1. Add a row to the table above with a concise summary, area, priority, and status.
2. When a task needs design exploration, options analysis, or implementation planning, create `docs/roadmap/<kebab-case-slug>.md` and link it in the **Spec** column.
3. Keep each task doc self-contained: **Problem / Goal**, **Current State & Constraints**, **Options / Approach**, **Tradeoffs**, **Affected Files**, and **Open Decisions**.
4. Update the **Status** column here as work progresses.
