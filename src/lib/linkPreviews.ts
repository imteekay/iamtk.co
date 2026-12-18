import fs from 'fs';
import path from 'path';

// Server only (getStaticProps): what the link popup knows about each outside link,
// built by `yarn update:link-previews` into data/link-previews.json.

export type LinkPreview = {
  site: string;
  /** The address to show in the popup's frame, when the site allows frames. */
  frame?: string;
  title?: string;
  description?: string;
  author?: string;
  /** Publication date, YYYY-MM-DD. */
  published?: string;
  /** How many posts link here. */
  citedIn?: number;
  /** Its opening paragraphs are in public/link-previews/<id>.json. */
  hasExcerpt?: boolean;
  /** Set when the page didn't answer well: its HTTP status, 0 if unreachable. */
  status?: number;
};

export type LinkPreviews = Record<string, LinkPreview>;

let all: LinkPreviews | null = null;

function load(): LinkPreviews {
  if (all) return all;
  const file = path.join(process.cwd(), 'data', 'link-previews.json');
  all = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  return all!;
}

export type LinkOut = { href: string; count: number };

/** The outside links a page uses, in order of first use, with how often. */
export function linksOutOf(source: string): LinkOut[] {
  const counts = new Map<string, number>();
  const re = /\]\((https?:\/\/[^)\s]+)\)|href=["'](https?:\/\/[^"']+)["']/g;
  for (const m of Array.from(source.matchAll(re))) {
    const href = m[1] || m[2];
    counts.set(href, (counts.get(href) || 0) + 1);
  }
  return Array.from(counts, ([href, count]) => ({ href, count }));
}

/** Only the previews for the links a page uses, so each page ships just those. */
export function pickLinkPreviews(source: string): LinkPreviews {
  const db = load();
  const out: LinkPreviews = {};
  const re = /\]\((https?:\/\/[^)\s]+)\)|href=["'](https?:\/\/[^"']+)["']/g;
  for (const m of Array.from(source.matchAll(re))) {
    const href = m[1] || m[2];
    if (db[href]) out[href] = db[href];
  }
  return out;
}
