// Builds data/link-previews.json: for every outside link in the posts, whether its
// site lets other sites show it in a frame (so the link popup can show the page
// itself), and its title and description (for the card shown when it can't).
//
// Run with `yarn update:link-previews` (Node 18+, no dependencies). The result is
// committed, so `next build` never touches the network.
//
// Ported from noghartt/blog (engine/src/fetch.rs `frame_allowed`, links.rs `frame_url`).
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  '../../../..',
);
const CONTENT = path.join(ROOT, 'content');
const OUT = path.join(ROOT, 'data', 'link-previews.json');
// The opening paragraphs of pages that can't be framed, one small file per link,
// fetched by the popup's card when it opens (Base/components/LinkPopup/excerpt.ts).
const EXCERPTS = path.join(ROOT, 'public', 'link-previews');
const EXCERPT_CHARS = 600;
const CONCURRENCY = 8;
const TIMEOUT = 10000;
const refresh = process.argv.includes('--refresh');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.mdx?$/.test(e.name)) out.push(p);
  }
  return out;
}

// Every outside link, with the posts that cite it (a post's folder, any language).
function collectLinks() {
  const cited = new Map();
  const re = /\]\((https?:\/\/[^)\s]+)\)|href=["'](https?:\/\/[^"']+)["']/g;
  for (const file of walk(CONTENT)) {
    const post = path
      .relative(CONTENT, file)
      .split(path.sep)
      .slice(0, -2)
      .join('/');
    const text = fs.readFileSync(file, 'utf8');
    for (const m of text.matchAll(re)) {
      const href = m[1] || m[2];
      if (!cited.has(href)) cited.set(href, new Set());
      cited.get(href).add(post);
    }
  }
  return cited;
}

// The file name for a link's excerpt: FNV-1a of its address. Same function as
// previewId() in Base/components/LinkPopup/excerpt.ts.
export function previewId(href) {
  let h = 0x811c9dc5;
  for (let i = 0; i < href.length; i++) {
    h ^= href.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

// The page's opening: its first real paragraphs (in its article or main when it has
// one), no more than a few hundred characters: a preview, not a copy of the page.
function excerptOf(html, base) {
  const region =
    html.match(/<article[\s>][\s\S]*?<\/article>/i)?.[0] ||
    html.match(/<main[\s>][\s\S]*?<\/main>/i)?.[0] ||
    html;
  const clean = region.replace(
    /<(script|style|noscript|nav|header|footer|aside|form|figure)[\s\S]*?<\/\1>/gi,
    ' ',
  );
  const paras = [];
  let total = 0;
  for (const m of clean.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/gi)) {
    const text = decode(m[1].replace(/<[^>]+>/g, ' '));
    if (text.length < 60 || /cookie|subscribe|sign up|javascript/i.test(text))
      continue;
    const room = EXCERPT_CHARS - total;
    if (room < 80) break;
    paras.push(
      text.length > room
        ? `${text.slice(0, room).replace(/\s+\S*$/, '')}…`
        : text,
    );
    total += Math.min(text.length, room);
    if (paras.length === 3) break;
  }
  let image = meta(html, ['og:image', 'twitter:image']);
  try {
    image = image && new URL(image, base).href;
  } catch {
    image = undefined;
  }
  if (image && !image.startsWith('https://')) image = undefined;
  return paras.length ? { paragraphs: paras, image } : null;
}

const siteOf = (u) => u.hostname.replace(/^www\./, '');

// YouTube and X have embed pages that allow frames.
function embedUrl(href) {
  let u;
  try {
    u = new URL(href);
  } catch {
    return null;
  }
  const host = siteOf(u);
  let id = null;
  if (host === 'youtu.be') id = u.pathname.slice(1);
  else if (
    (host === 'youtube.com' || host.endsWith('.youtube.com')) &&
    u.pathname === '/watch'
  )
    id = u.searchParams.get('v');
  if (id) {
    id = id.match(/^[\w-]+/)?.[0];
    if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
  }
  if (['twitter.com', 'x.com', 'mobile.twitter.com'].includes(host)) {
    const parts = u.pathname.split('/').filter(Boolean);
    if (parts[1] === 'status' && /^\d+$/.test(parts[2] || ''))
      return `https://platform.twitter.com/embed/Tweet.html?id=${parts[2]}&dnt=true`;
  }
  return null;
}

// No X-Frame-Options, and no CSP frame-ancestors unless it allows any site.
function frameAllowed(headers) {
  if (headers.get('x-frame-options')) return false;
  const csp = headers.get('content-security-policy');
  if (!csp) return true;
  return csp.split(';').every((d) => {
    const parts = d.trim().split(/\s+/);
    if (parts[0]?.toLowerCase() !== 'frame-ancestors') return true;
    return parts.slice(1).some((s) => s === '*' || s === 'https:');
  });
}

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16)),
    )
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function meta(html, names) {
  for (const name of names) {
    const re = new RegExp(
      `<meta[^>]+(?:property|name)=["']${name}["'][^>]*content=["']([^"']*)["']|<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${name}["']`,
      'i',
    );
    const m = html.match(re);
    if (m && (m[1] || m[2])) return decode(m[1] || m[2]);
  }
  return undefined;
}

async function inspect(href) {
  const u = new URL(href);
  const entry = { site: siteOf(u) };
  const embed = embedUrl(href);
  if (embed) entry.frame = embed;
  if (u.protocol !== 'https:' && !embed) return entry;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const res = await fetch(href, {
      redirect: 'follow',
      signal: ctrl.signal,
      headers: {
        'user-agent': 'Mozilla/5.0 (link-preview-builder)',
        accept: 'text/html',
      },
    });
    const type = res.headers.get('content-type') || '';
    const html = type.includes('html')
      ? (await res.text()).slice(0, 300000)
      : '';
    const pdf = type.includes('pdf');
    if (pdf) res.body?.cancel();
    // A page (or a PDF, shown by the browser's viewer) whose site allows frames.
    if (
      !embed &&
      res.ok &&
      (html || pdf) &&
      new URL(res.url).protocol === 'https:' &&
      frameAllowed(res.headers)
    )
      entry.frame = href;
    if (html) {
      entry.title =
        meta(html, ['og:title', 'twitter:title']) ||
        (html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] &&
          decode(html.match(/<title[^>]*>([^<]*)<\/title>/i)[1])) ||
        undefined;
      const author = meta(html, [
        'author',
        'article:author',
        'twitter:creator',
        'parsely-author',
      ]);
      // An address (article:author is often a profile link) isn't a name.
      if (author && !/^https?:/.test(author) && author.length < 80)
        entry.author = author;
      const published = meta(html, [
        'article:published_time',
        'og:published_time',
        'datePublished',
        'date',
        'parsely-pub-date',
      ]);
      const day = published && published.match(/^\d{4}-\d{2}-\d{2}/);
      if (day) entry.published = day[0];
      // Pages shown as a card get their opening paragraphs.
      if (!entry.frame) {
        const ex = excerptOf(html, res.url);
        if (ex) entry.excerpt = ex;
      }
      const desc = meta(html, [
        'og:description',
        'twitter:description',
        'description',
      ]);
      if (desc)
        entry.description = desc.length > 300 ? `${desc.slice(0, 297)}…` : desc;
    }
    if (!res.ok) entry.status = res.status;
  } catch {
    entry.status = 0;
  } finally {
    clearTimeout(t);
  }
  return entry;
}

async function main() {
  const old = fs.existsSync(OUT)
    ? JSON.parse(fs.readFileSync(OUT, 'utf8'))
    : {};
  const cited = collectLinks();
  const links = [...cited.keys()];
  const todo = links.filter((l) => refresh || !(l in old));
  console.log(`${links.length} outside links, ${todo.length} to check`);
  const result = Object.fromEntries(
    links.filter((l) => l in old).map((l) => [l, old[l]]),
  );
  let i = 0;
  let done = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (i < todo.length) {
        const href = todo[i++];
        try {
          result[href] = await inspect(href);
        } catch {
          // Not a valid URL: no entry, the popup builds a card from the href.
        }
        if (++done % 25 === 0) console.log(`  ${done}/${todo.length}`);
      }
    }),
  );
  // Excerpts go to their own files; the JSON only says there is one.
  fs.mkdirSync(EXCERPTS, { recursive: true });
  const wanted = new Set();
  for (const [href, e] of Object.entries(result)) {
    if (e.excerpt) {
      const id = previewId(href);
      wanted.add(`${id}.json`);
      fs.writeFileSync(
        path.join(EXCERPTS, `${id}.json`),
        JSON.stringify(e.excerpt),
      );
      delete e.excerpt;
      e.hasExcerpt = true;
    } else if (
      e.hasExcerpt &&
      !fs.existsSync(path.join(EXCERPTS, `${previewId(href)}.json`))
    ) {
      delete e.hasExcerpt;
    } else if (e.hasExcerpt) {
      wanted.add(`${previewId(href)}.json`);
    }
  }
  for (const f of fs.readdirSync(EXCERPTS))
    if (!wanted.has(f)) fs.unlinkSync(path.join(EXCERPTS, f));
  for (const [href, posts] of cited) {
    if (!result[href]) continue;
    if (posts.size > 1) result[href].citedIn = posts.size;
    else delete result[href].citedIn;
  }
  const sorted = Object.fromEntries(
    Object.keys(result)
      .sort()
      .map((k) => [k, result[k]]),
  );
  fs.writeFileSync(OUT, `${JSON.stringify(sorted, null, 2)}\n`);
  const framed = Object.values(sorted).filter((e) => e.frame).length;
  console.log(
    `wrote ${OUT}: ${
      Object.keys(sorted).length
    } links, ${framed} can be framed`,
  );
}

main();
