# Testing

The test suite is split into two fast, deterministic layers:

1. **Unit & component tests** (`Vitest` + `React Testing Library` + `jsdom`) under `tests/unit/`.
2. **End-to-end browser tests** (`Playwright` on Chromium) under `tests/e2e/`.

## Running tests locally

```bash
# Unit & component tests (single run)
yarn test

# Unit & component tests (watch mode)
yarn test:watch

# Full quality gate (typecheck + formatting + lint + unit tests)
yarn typecheck && yarn prettier:check && yarn lint && yarn test

# End-to-end tests against a production build
npx playwright install chromium   # once per machine
yarn build
yarn test:e2e
```

## Suite structure

### Unit & component tests (`tests/unit/`)

Configured in `vitest.config.mjs` with `tests/setup.ts` and `tests/vitest-dom.d.ts`:

- `getLatest.test.ts` — mixed post/note/microblog ordering and limit handling.
- `commonplace.test.ts` — resource parsing, topic summaries, depth cap, weighted connections, and related topics.
- `linkPreviews.test.ts` — external URL extraction (`linksOutOf`) and per-page preview filtering (`pickLinkPreviews`).
- `marks.test.ts` — domain icon detection, PDF/image matching, internal/GitHub opt-out, and mark precedence.
- `triangle.test.ts` — hover-triangle geometry (`aiming`) for LinkPopup pointer intent.
- `getPaths.test.ts` & `getPostMetadata.test.ts` — static path discovery and metadata loading across EN and `pt-BR`.
- `books.test.ts` — shelf catalog ids are unique and review links resolve to content.
- `components.test.tsx` — React Testing Library checks for `BackLink`, `Title`, `PostAndDate`, and `Footer`.

### End-to-end tests (`tests/e2e/`)

Configured in `playwright.config.ts`, which starts `yarn start -H 127.0.0.1 -p 3000`:

- `navigation.spec.ts` — Home landmarks, `/writings` (sourced directly from `postsList.ts`), `/series` (sourced from `seriesList.ts`), `/habit-tracker`, and `/commonplace` search & topic navigation.
- `bookshelf.spec.ts` — `/bookshelf` shelf: hover preview, click to pin, keyboard navigation, review links, and the touch bottom sheet.
- `legacy-bookshelf.spec.ts` — `/legacy-bookshelf` (3D shelf) accessible fallback with WebGL disabled via `page.addInitScript`, review detail panel, custom essay/series links, and Escape / button focus restoration.
- `theme-and-search.spec.ts` — Display Settings dark/light mode persistence across reloads and `kbar` command palette search & navigation.
- `link-popup.spec.ts` — internal page preview, external card popup with site icon, pin/maximize/restore/collapse controls, header link exclusion, and Settings opt-out.

## Writing flake-free specs

- **No arbitrary sleeps:** Never use `waitForTimeout` / fixed delays. Rely on Playwright web-first assertions (`await expect(locator).toBeVisible()`, `toHaveAttribute()`, `toHaveCount()`).
- **Single source of truth for content assertions:** Import real data lists (`postsList`, `seriesList`, `books`) rather than duplicating hardcoded slug arrays that drift.
- **Query by accessibility roles and semantic attributes:** Prefer `getByRole`, `getByLabel`, `getByPlaceholder`, and stable `href`/`data-*` selectors over brittle CSS class chains.

## Continuous Integration

Both workflows run on pushes and pull requests targeting `master`:

- `.github/workflows/push-ci.yml` — runs `yarn typecheck`, `yarn prettier:check`, `yarn lint`, and `yarn test`.
- `.github/workflows/integration-tests.yml` — installs Playwright Chromium, runs `yarn build`, runs `yarn test:e2e`, and uploads `playwright-report/` as an artifact on failure.
