# Personal website inspiration and strategy

## 1. Purpose and method

Goal: learn from the sites in [awesome-personal-websites](https://github.com/tk-notes/awesome-personal-websites) (159 entries) and decide what to bring to iamtk.co.

- Deep-read about 23 sites: rauno.me, nan.fyi, shud.in, erika.florist, railly.dev, samsonzhang.com, gwern.net, simonwillison.net, jzhao.xyz, colah.github.io, huy.rocks, sirupsen.com, nateliason.com, patrickcollison.com, maryrosecook.com, slim.computer, thume.ca, tinabmai.com, sarasoueidan.com, philipwalton.com, xxiivv.com, 100r.co, kipp.ly.
- **Caveat:** pages were read as text, not rendered. Typography, color, and motion were not observed. Structure, navigation, and feature observations are reliable; visual-feel claims are not. Open rauno.me, nan.fyi, gwern.net and simonwillison.net in a browser before making visual decisions.
- Some sites returned almost nothing (100r.co, kipp.ly, patrickcollison.com home), so they are not analyzed.

The site already has a command palette, links graph, 3D bookshelf, habit tracker, microblog, notes, essays, and commonplace. The biggest gains are content framing and polish, not more features.

## 2. Per-site notes

Status: `done`, `planned`, `backlog`, `skipped`.

| Site              | What stands out                                                                    | Steal this                                                     | Status            |
| ----------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------- | ----------------- |
| rauno.me          | Very sparse home, short manifesto, click-to-copy email, old years kept as archives | Short home, "Copied" micro-state, archive prior designs        | planned / backlog |
| nan.fyi           | Interactive posts, card list with thumbnail, date, one-line blurb                  | One or two flagship interactive posts                          | backlog           |
| shud.in           | Four nav items, guestbook in the main nav                                          | Guestbook as a first-class page                                | backlog           |
| erika.florist     | Articles and wiki split, quirky one-line subtitles, "friends" page                 | Subtitle under each title, blogroll                            | planned / backlog |
| railly.dev        | llms.txt, JSON catalog, markdown responses                                         | Machine-readable site                                          | planned           |
| samsonzhang.com   | Project cards with grouped stack                                                   | Grouped project metadata                                       | backlog           |
| gwern.net         | Status, confidence, and importance on each page; popups; reader mode               | Status line on notes and essays                                | planned           |
| simonwillison.net | Typed streams (entries, links, quotes, notes), tag counts, word counts             | Mixed "Latest" stream with type labels, tag counts, word count | planned           |
| jzhao.xyz         | Garden: separate recent notes beside selected writing, inline concept links        | Keep notes separate from polished posts, surface backlinks     | planned           |
| colah.github.io   | "Rough Notes" section explains why polish is skipped                               | Name the effort ladder and say so                              | planned           |
| huy.rocks         | Casual one-line hooks, "Reading Notes" category                                    | Hook-first writing, link/reading notes                         | planned           |
| sirupsen.com      | Every post also available as `.md`, search endpoint, talk transcripts              | `.md` twins, transcripts if you give talks                     | planned / backlog |
| nateliason.com    | Large notes library, RSS and newsletter-driven discovery                           | Reading notes feed into RSS                                    | planned           |
| maryrosecook.com  | Explicit Play / Watch / code links per project                                     | Fixed link row per project                                     | backlog           |
| slim.computer     | Fixed link row (paper, talk, code, slides), News timeline                          | Same                                                           | backlog           |
| thume.ca          | "Stuff I've Done" year log plus thumbnail grid                                     | Year log fed from existing data                                | backlog           |
| tinabmai.com      | `/lists`, `/35mm`, numbered terse statements                                       | `/lists` section                                               | backlog           |
| sarasoueidan.com  | Video podcast episodes in the same feed as posts                                   | One feed, many media types                                     | planned           |

## 3. UI principles

- **Simplicity first.** Home is a short intro, a "Latest" list, and links to sections. Full lists live on their own pages.
- **One column, one type system.** Keep the current Menlo column and tokens in `styles/globals.css`. Add tokens rather than one-off values.
- **Navigation stays small.** Five or fewer top-level items. The command palette (kbar) handles everything else.
- **Motion is purposeful.** Under 200ms, ease-out, opacity plus a few pixels of movement. Never block content on an animation. Always respect `prefers-reduced-motion`.
- **Micro-feedback over decoration.** Copy-to-clipboard confirmation, hover underlines, a thin reading progress bar.
- **Accessible by default.** Keep skip link, 44px tap size, visible focus states.

## 4. Content strategy

Common pattern in the best sites: separate streams by effort, label how finished things are, and make rough thinking publishable.

- **Effort ladder.** Microblog (seconds) then notes (minutes) then posts (hours) then essays and series (days). Describe each on `/writings` so readers know what to expect and you feel free to publish small things.
- **Status line.** Notes and essays get an optional `status` (`seedling`, `growing`, `evergreen`) and `updated` date.
- **Hook first.** Open with one or two sentences saying what the reader gets. Reuse it as `description`, which also becomes the list subtitle.
- **Reading notes and link posts.** Source link plus your own one or two sentence take. Cheap to write, valuable to readers.
- **Write for one reader.** A specific past version of you, or one friend. Prefer concrete examples over general claims.
- **Cadence.** Pick a floor, not a ceiling (for example one microblog or note a week, one post a month). Skipping is fine; announce nothing.
- **Revise in public.** Show "last updated" and keep evergreen notes current instead of writing new ones.
- **Now and uses pages.** Low effort, give returning readers a reason to come back.

## 5. Other media and formats

- Guestbook (needs a hosted service or backend; avoid storing more personal data than visitors submit).
- `/lists`: numbered short lists (books, tools, albums).
- Photos (35mm style section).
- Interactive explainers using existing `Venn`, `reactflow`, framer-motion components.
- Talks and videos with transcript pages.
- Machine-readable site: `llms.txt`, `.md` twin of each post, JSON project catalog.
- Feeds: visible RSS link, per-section feeds, one feed mixing all media.
- Blogroll / friends page.

## 6. Roadmap

Active feature and task tracking now lives in [docs/roadmap/README.md](./roadmap/README.md). Historical inspiration milestones from this study:

| Step | Scope                                                                                                                                                  | Priority      |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------- |
| 1    | Status field, `/writings` effort ladder, subtitles and word count (done)                                                                               | High          |
| 2    | Mixed "Latest" stream on home (done); further home trimming (todo). Click-to-copy email dropped: email stays private                                   | High          |
| 3    | `/now`, `/uses` (planned — not yet implemented), per-section feeds, `llms.txt`, `.md` twins (done; generated by `scripts/generate-feeds.mjs` at build) | Medium        |
| 4    | Motion pass, reduced-motion, reading progress bar                                                                                                      | Medium (done) |
| 5    | Backlog: guestbook, `/lists`, blogroll, interactive flagship post, project link rows, year log, archived old designs                                   | Low           |

Update the status column in section 2 as steps land.
