# iamtk.co Design System — Refined Monospace Editorial

This document is the design constitution for `iamtk.co`. Every new page, component, stylesheet, or visual tweak should adhere to these principles and tokens so the site stays coherent over time.

## 1. Design Concept

**Refined Monospace Editorial** — a quiet, technical notebook aesthetic built around:

- **Content first:** generous negative space, single readable column (`680px`), no decorative chrome competing with text.
- **One type voice:** `Menlo` monospace across prose, UI chrome, metadata, and code, using size, weight, spacing, and muted ink for hierarchy rather than competing font families.
- **Flat, hairline structure:** surfaces are separated by tonal steps and crisp `1px` borders (`--color-border`) instead of heavy drop shadows.
- **Restrained emerald accent:** one signature accent (`--color-accent`) reserved for active states, keyboard focus rings, reading progress, and habit intensity scales.
- **Quiet, purposeful motion:** fast (`<= 180ms`), ease-out, subtle opacity + `4px` translation, always honoring `prefers-reduced-motion`.

## 2. Color System

All colors are defined as CSS custom properties in `styles/globals.css`. Dark theme (`:root`) is the default; light theme overrides via `html[data-theme='light']` managed by `next-themes`.

### Neutral Ramp & Semantic Tokens

- **Paper-and-ink tone:** Light mode uses warm archival paper (`#fcfcfb`) and charcoal ink (`#262522`) instead of harsh pure white/black; dark mode uses OLED-safe near-black (`#0c0c0b`), raised matte surfaces (`#151513`, `#1e1e1b`), and off-white ink (`#e4e4df`) to avoid halation.
- **Backgrounds:** `--color-bg` (page canvas), `--color-surface` (cards, drawers, code blocks, dialogs), `--color-surface-hover` (interactive hover fill), `--color-nav-bg` (translucent sticky navbar backdrop), `--color-overlay` (modal backdrop).
- **Ink:** `--color-text` (primary copy), `--color-heading` (titles and headings), `--color-text-muted` (dates, captions, secondary chrome).
- **Borders & Elevation:** `--color-border` (default 1px hairlines), `--color-border-strong` (emphasized dividers, hover outlines), `--shadow-float` (reserved exclusively for floating overlays: command palette, settings drawer, and link popups).
- **Accent:** `--color-accent` (`#45b07f` dark / `#277a55` light), `--color-accent-soft` (selection tint and subtle active accents), `--color-on-accent` (text on solid accent backgrounds), `--color-link-underline`.
- **Code & Tables:** `--color-code-bg` (inline code tint), `--color-pre-bg` (code block surface), `--color-canvas-default` / `--color-canvas-subtle` / `--color-border-default` / `--color-border-muted` (aliased to the unified neutral ramp so tables and cards match the page).
- **Link Popups:** `--lp-ink`, `--lp-ground`, `--lp-card`, `--lp-muted`, `--lp-rule`, `--lp-faint`, `--lp-icon-filter`, `--lp-icon-filter-on`.

### Data Visualization Palettes

- **Habit intensity ramp (`--color-scale-0` to `--color-scale-4`):**
  - `0` = empty/unlogged surface step
  - `1`–`4` = progressive emerald steps tuned separately for dark and light contrast.
- **Commonplace topic tokens (`--color-topic-*`):** 14 categorical tokens defined in `styles/globals.css` and referenced by `data/commonplace/topics.ts` so every topic border, progress meter, and graph node adapts cleanly to both dark and light mode.

### Syntax Highlighting (`styles/syntax.css`)

Syntax classes (`.hljs-*`) read from `--color-syntax-*` tokens rather than a single dark-only vendor stylesheet, ensuring code blocks look intentional and legible in both light and dark themes.

### Hard Rules

- Never hardcode hex, `rgb()`, or `hsl()` colors in UI components or stylesheets (the only intentional exceptions are physical book cover artwork in `data/bookshelf/` and 3D scene materials in `Home/components/Bookshelf/Interactive/`).
- Add a semantic token in `styles/globals.css` (for both dark and light themes) instead of introducing a one-off color.

## 3. Typography

- **Font stack:** `--font-mono: 'Menlo', ui-monospace, SFMono-Regular, monospace`.
- **Scale tokens:**
  - `--text-xs`: `11px` (footer, micro-labels, popup metadata)
  - `--text-sm`: `13px` (nav items, captions, inline metadata, code blocks)
  - `--text-base`: `15px` (body copy, `line-height: 1.725`)
  - `--text-md`: `17px` (lead text, subheadings)
  - `--text-lg`: `20px` (section headings)
  - `--text-xl`: `24px` (microblog/secondary titles)
  - `--text-2xl`: `32px` (page and article H1 titles)
- Use `font-variant-numeric: tabular-nums` on dates, counts, streaks, and percentages so rows align cleanly.

## 4. Layout & Spacing

- **Spacing scale (4px base):** `--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`24px`), `--space-6` (`32px`), `--space-7` (`48px`), `--space-8` (`64px`).
- **Containers:**
  - Reading column: `--content-width: 680px` (overridable by user reader settings via `--content-max-width`).
  - Data / visual canvas: `--wide-width: 960px` (used by `/habit-tracker` and wide visualizations).
  - Horizontal gutter: `--page-padding: clamp(16px, 4vw, 32px)`.
  - Navbar height: `--navbar-height: 72px`.
- **Breakpoints** (synchronized with `Base/mediaQuery.ts`):
  - Mobile: `< 576px`
  - Tablet: `576px` – `991px`
  - Desktop: `>= 992px`
- **Radii:** `--radius-sm` (`4px` for inline code/small controls), `--radius` (`8px` for cards, inputs, dialogs, media), `--radius-pill` (`999px` for filter pills and badges).

## 5. Motion & Interaction Grammar

- **Timing tokens:** `--duration-fast: 150ms`, `--duration-base: 180ms`, `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`.
- **Rules:**
  - UI hovers, focus transitions, and route crossfades stay at `150ms`–`180ms`.
  - Gate hover styles behind `@media (hover: hover) and (pointer: fine)` to prevent sticky hover artifacts on touch devices, and pair interactive buttons with subtle `:active` press feedback (`scale(0.96)`–`0.98`).
  - Keep frequent keyboard-triggered chrome (`kbar`) snappy (`<= 80ms`) and disable transitions during theme swaps (`disableTransitionOnChange`).
  - Use opacity and tiny translations (`<= 6px`); never block content visibility on an animation.
  - Every CSS animation/transition and `framer-motion` component must respect `prefers-reduced-motion: reduce`, and page transitions honor the Settings drawer's `Fade-in animation` toggle.

## 6. Accessibility & Navigation

- **Top navigation:** Sticky translucent header (`backdrop-filter: blur(10px)` + `1px` hairline) with `<= 5` top-level links (`Writing`, `Series`, `Projects`, `Bookshelf`, `Commonplace`), a `⌘K` command-menu trigger, and `SettingsToggle`. Everything else belongs in the command palette (`kbar`).
- **Unified stacking order:** Content (`0`–`1`) < Sticky Navbar (`50`) < ReadingProgress (`60`) < SettingsSidebar (`100`–`101`) < LinkPopups (`1000+`) < `kbar` Positioner (`2000`).
- **Keyboard focus:** Global `:focus-visible` renders a `2px solid var(--color-accent)` outline with `2px` offset. Do not override global `a:focus-visible` in feature stylesheets.
- **Tap targets:** Interactive controls maintain a minimum `--tap-size: 44px` hit target on touch devices.
- **Landmarks:** Every page renders `<main id="main">`, a single `<h1>`, and descriptive section headings wired with `aria-labelledby` where appropriate.

## 7. Checklist Before Shipping UI Changes

1. Uses CSS tokens from `styles/globals.css` (zero new hardcoded colors, radii, or durations).
2. Verified in both **dark** and **light** themes (`data-theme="dark"` and `data-theme="light"`).
3. Respects `prefers-reduced-motion`.
4. Keyboard navigable with visible `--color-accent` focus ring.
5. Fits cleanly inside `--content-width` (`680px`) or `--wide-width` (`960px`) down to `375px` viewport width.
