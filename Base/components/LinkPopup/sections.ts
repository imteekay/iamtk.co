// Section popups (noghartt.dev's `s:` popups, gwern.net's local transclusion): a link
// to `#something` shows what it points to. A heading shows its section, a footnote
// reference shows the footnote, and any other target shows the block holding it.

const BLOCK =
  '.footnotes li, li, p, blockquote, pre, table, figure, .sidenote, .marginnote';

const byId = (root: ParentNode, id: string): HTMLElement | null => {
  try {
    return root.querySelector<HTMLElement>(
      `#${CSS.escape(decodeURIComponent(id))}`,
    );
  } catch {
    return null;
  }
};

/**
 * What `#id` points to in `root`, or null when there is nothing worth showing.
 * A permalink (a link inside what it points to) would only preview itself, and a
 * target that is a whole region (the page's main) is not a section.
 */
export function targetFor(
  root: ParentNode,
  id: string,
  from?: Element,
): HTMLElement | null {
  if (!id) return null;
  const h = byId(root, id);
  if (!h || (from && h.contains(from))) return null;
  if (/^H[2-4]$/.test(h.tagName)) return h;
  return h.closest<HTMLElement>(BLOCK);
}

/** A heading and what follows it, up to the next heading of its level or higher. */
export function sectionOf(h: HTMLElement): HTMLElement {
  const out = document.createElement('div');
  out.className = 'lp-section';
  if (!/^H[1-6]$/.test(h.tagName)) {
    out.append(h.cloneNode(true));
    return out;
  }
  const level = +h.tagName[1];
  out.append(h.cloneNode(true));
  for (let n = h.nextElementSibling; n; n = n.nextElementSibling) {
    if (/^H[1-6]$/.test(n.tagName) && +n.tagName[1] <= level) break;
    out.append(n.cloneNode(true));
  }
  return out;
}

/** The HTML a `#id` popup shows, from this page (or the popup the link is in). */
export function sectionHtml(a: HTMLAnchorElement): string | null {
  const href = a.getAttribute('href') || '';
  if (!href.startsWith('#') || href.length < 2) return null;
  const root = a.closest('.lp-body') || document;
  const t = targetFor(root, href.slice(1), a);
  return t ? sectionOf(t).outerHTML : null;
}

export { byId };
