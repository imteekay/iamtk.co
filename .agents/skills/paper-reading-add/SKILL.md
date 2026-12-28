---
name: paper-reading-add
description: >-
  Adds a new technical ML paper reading summary to iamtk.co under
  content/papers/<slug>/en/ (index.mdx + metadata.json) and optional diagrams in
  public/papers/<slug>/. Use when the user wants to publish paper notes from
  ../machine-learning-research, an arXiv URL, or an X thread.
---

# Paper Reading — add a paper summary

## Files

- Content: `content/papers/<slug>/en/index.mdx` and `content/papers/<slug>/en/metadata.json`
- Diagrams / images (optional): `public/papers/<slug>/<asset>.png`
- Routes (`/papers` and `/papers/<slug>`), `Latest` feed, `public/papers.xml`, and `public/llms.txt` derive automatically from `content/papers/`. No other files need editing.

## Steps

1. Gather source material: read local notes/PDF/diagrams (e.g. `../machine-learning-research`), fetch the arXiv/paper URL, or use the user's pasted summary.
2. Choose a clean kebab-case `<slug>` (e.g. `your-spending-needs-attention`, `boltz-1`). Check `content/papers/` to avoid duplicates.
3. Copy any diagrams into `public/papers/<slug>/` and embed them in MDX with `<PaperFigure src="/papers/<slug>/..." alt="..." caption="..." lightSurface />` (set `lightSurface` for white-canvas Excalidraw sketches so they frame cleanly in dark mode).
4. Write `content/papers/<slug>/en/metadata.json`:

```json
{
  "title": "Short Display Title",
  "description": "1-2 sentence summary of the paper and main takeaway.",
  "date": "YYYY-MM-DD",
  "status": "evergreen",
  "tags": [{ "href": "/tags/machine-learning", "name": "machine-learning" }],
  "paper": {
    "title": "Full Paper Title: Subtitle",
    "authors": "First Author, Second Author, et al.",
    "venue": "Lab / Org / Conference",
    "year": 2025,
    "url": "https://arxiv.org/abs/...",
    "arxiv": "2507.23267",
    "codeUrl": "https://github.com/...",
    "threadUrl": "https://x.com/...",
    "topics": ["transformers", "recsys"]
  }
}
```

5. Write `content/papers/<slug>/en/index.mdx` in the user's voice:
   - Use standard `##` headings so `TableOfContents` works automatically.
   - Use GFM footnotes (`[^1]`) for paper citations so they render in the desktop **Sidenotes** rail.
   - Use `<InlineMath>` / `<BlockMath>` for equations and GFM tables for benchmark results when helpful.
6. Verify with `yarn typecheck` and `yarn test`.
