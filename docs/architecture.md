# Architecture

`iamtk.co` is a statically generated personal website built with Next.js (Pages Router), TypeScript, Emotion, MDX (`next-mdx-remote`), and Framer Motion.

## Repository layout

| Directory           | Purpose                                                                                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pages/`            | Next.js routes (`index`, `writings`, `series`, `notes`, `microblog`, `essays`, `bookshelf`, `commonplace`, `habit-tracker`, `experiments`, localized `pt-BR/*`). |
| `Base/`             | Shared layout, navigation, footer, MDX renderer, settings sidebar, command palette (`kbar`), and Gwern-style `LinkPopup` system.                                 |
| `Home/`             | Page-level feature sections (`About`, `Latest`, `Writings`, `Series`, `Bookshelf`, `Commonplace`, `Experiments`, `Projects`).                                    |
| `src/lib/`          | Server-side content loaders (`getPaths`, `getPostContent`, `getPostMetadata`, `getLatest`, `commonplace`, `linkPreviews`, `buildGraph`).                         |
| `content/`          | Markdown/MDX source files and per-locale `metadata.json` for posts, notes, microblog entries, essays, book reviews, series, and commonplace resources.           |
| `data/`             | Structured TypeScript and JSON datasets (habit tracker daily logs, bookshelf catalog, commonplace topics, precomputed link previews).                            |
| `styles/`           | Global CSS custom properties (`globals.css`), syntax highlighting, and link-popup stylesheets.                                                                   |
| `scripts/`          | Build-time generators (`generate-feeds.mjs` runs via `prebuild`).                                                                                                |
| `packages/scripts/` | Auxiliary scripts for external repo content (`update:webperf`) and scraping link preview metadata (`update:link-previews`).                                      |
| `tests/`            | Vitest unit/component tests (`tests/unit/`) and Playwright E2E tests (`tests/e2e/`).                                                                             |
| `docs/`             | Living documentation for architecture, testing, and site strategy.                                                                                               |

## Content and build pipeline

1. **Markdown / MDX content (`content/`):**
   - Top-level posts live at `content/<slug>/<locale>/index.md` + `metadata.json` (`locale` is `en` or `pt-BR`).
   - Nested streams follow the same pattern under `content/notes/`, `content/microblog/`, `content/essays/`, `content/bookshelf/`, and `content/series/<series>/<item>/`.
   - Commonplace resources are single Markdown files with YAML frontmatter in `content/commonplace/resources/<slug>.md`.
2. **Prebuild feed generation (`yarn generate:feeds` / `prebuild`):**
   - `scripts/generate-feeds.mjs` writes `public/notes.xml`, `public/microblog.xml`, `public/llms.txt`, and plain-text `public/<slug>.md` twins for top-level posts (gitignored and regenerated on every `yarn build`).
3. **Static site generation (`yarn build`):**
   - Dynamic routes use `getStaticPaths` (`src/lib/getPaths.ts`) and `getStaticProps` (`src/lib/getPostContent.ts`, `src/lib/getPostMetadata.ts`, `src/lib/linkPreviews.ts`) to serialize MDX with `remark-gfm` and `rehype-highlight`, attaching only the link previews referenced by each page.

## Common maintenance workflows

- **Add a new post:** Create `content/<slug>/en/index.md` and `content/<slug>/en/metadata.json`, then add an entry to `Home/components/Writings/postsList.ts`.
- **Add a commonplace resource:** Add a frontmatter Markdown file under `content/commonplace/resources/` referencing valid slugs from `data/commonplace/topics.ts`.
- **Log a habit entry:** Append daily `{ date, count, level }` rows to the relevant file in `data/habit-tracker/`.
- **Refresh external link previews:** Run `yarn update:link-previews` to update `data/link-previews.json` and excerpts under `public/link-previews/`.

## Life design and weekly reviews

`docs/life-design-2027.md` is the source for `/life-design` (rendered through `serializeMDX`, with relative repo links stripped by `stripRelativeLinks` in `src/lib/lifeDesign.ts`). Weekly status rows live in `data/life-design/scorecard-2027.json` (`Scorecard` type) and render on `/life-design/progress`. Review templates are in `data/life-design/reviews/`. Harada (Open Window 64) charts live in `data/life-design/goals/<slug>.ts`, are laid out by `toGrid` in `src/lib/harada.ts`, and render at `/life-design/goals/<slug>` (unlisted: no links from the site, `noindex`, not in the sitemap) with components from `src/features/harada/`. Daily and weekly-quota habits are entries in `data/habit-tracker/` (new `relationships` category). Public content must follow the privacy rules in the doc: no company-confidential data, no personal details of family or partner.
