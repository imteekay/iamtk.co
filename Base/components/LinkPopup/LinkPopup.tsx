import { useRouter } from 'next/router';
import {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { Excerpt, excerptFor, excerptReady } from './excerpt';
import { attachFrame, frameOwner, preloadFrame } from './framePool';
import { fitReadme, github, githubContent, githubReady } from './github';
import { feedHtml, markLinks } from './links';
import { isImage } from './marks';
import { EDGE, Place, place, Point } from './place';
import { sectionHtml, sectionOf, targetFor } from './sections';
import { Aim, aiming } from './triangle';
import { wikiApi, wikiReady, wikiSummary, WikiSummary } from './wikipedia';
import { useSettings } from 'Base/components/Settings';

// Link popups, after noghartt.dev (github.com/noghartt/blog, engine/static/garden.js)
// and gwern.net (popups.js). Hovering a link (or tapping it) opens a window over the
// page with what it points to:
// - a page of this site: its article (or a section of it), fetched and shown;
// - `#…` on this page: that section, footnote or block;
// - one of this site's feeds: its latest items;
// - GitHub: the repository, file, diff or issue, through GitHub's API;
// - Wikipedia: the article's summary;
// - an image: the image;
// - an outside page whose site allows frames: the page itself, in a sandboxed frame;
// - anything else: a card (title, author, date, description, archived copy).
// Links inside a popup open their own popups beside it, as deep as you go. On touch
// the first tap opens the popup and a second follows the link (noghartt/blog#233).

const OPEN_DELAY = 300;
const WARM_DELAY = 80; // when another popup is open or just closed
const CLOSE_DELAY = 250;
const LEAVE_MS = 120; // the fade-out

type Kind =
  | 'page'
  | 'section'
  | 'feed'
  | 'image'
  | 'wiki'
  | 'github'
  | 'frame'
  | 'card';

type Popup = {
  id: number;
  link: HTMLAnchorElement;
  href: string;
  kind: Kind;
  title: string;
  /** The popup the link was in. */
  parent?: number;
  pinned: boolean;
  max: boolean;
  collapsed: boolean;
  /** Fading out; it no longer counts as open. */
  leaving?: boolean;
  /** What a section popup shows, taken when it opened. */
  html?: string;
  /** Stacking order: raising never moves the node (a moved iframe reloads). */
  z: number;
  place: Place;
  /** Set once dragged or resized: where it was put, and its size. */
  rect?: { left: number; top: number; width?: number; height?: number };
};

const target = (e: Event) => {
  const el = e.target as Element | null;
  const a = el?.closest?.('a[data-preview]') as HTMLAnchorElement | null;
  // `data-preview="none"` opts a link out.
  return a && a.dataset.preview !== 'none' && !a.closest('.lp-bar') ? a : null;
};

const kindOf = (a: HTMLAnchorElement): Kind => {
  if (a.dataset.preview === 's') return 'section';
  if (a.dataset.preview === 'f') return 'feed';
  const url = new URL(a.href, location.href);
  if (isImage(url)) return 'image';
  if (url.origin === location.origin) return 'page';
  if (github(a.href)) return 'github';
  if (wikiApi(a.href)) return 'wiki';
  if (a.dataset.previewFrame) return 'frame';
  return 'card';
};

const isWide = (kind: Kind, href: string) =>
  kind === 'frame' || (kind === 'github' && !!github(href)?.wide);

// Pages of this site, fetched once each: the article's HTML.
const pages = new Map<string, Promise<string | null>>();
// Articles that have arrived, so a popup shows one at once, with no loading step.
const pagesReady = new Map<string, string | null>();
const pageKey = (href: string) => {
  const url = new URL(href, location.href);
  return url.pathname + url.search;
};
function fetchArticle(href: string): Promise<string | null> {
  const key = pageKey(href);
  if (!pages.has(key)) {
    pages.set(
      key,
      fetch(key)
        .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
        .then((html) => {
          const doc = new DOMParser().parseFromString(html, 'text/html');
          // A post's article; any other page (Writing, a series, a tag) its main;
          // a page with neither (an experiment, the roadmap) its whole body, less
          // the site's header and footer.
          const article =
            doc.querySelector('article') ||
            doc.querySelector('main .content') ||
            doc.querySelector('main') ||
            doc.querySelector('#__next');
          if (!article) return null;
          article
            .querySelectorAll(
              'script, noscript, iframe, header, footer, .footer, nav, a[href="#main"]',
            )
            .forEach((n) => n.remove());
          if (
            !article.textContent?.trim() &&
            !article.querySelector('img, svg')
          )
            return null;
          // The fade-in renders blocks hidden until they scroll into view.
          article.querySelectorAll<HTMLElement>('[style]').forEach((n) => {
            if (/opacity|transform/.test(n.getAttribute('style') || '')) {
              n.removeAttribute('style');
            }
          });
          // Anchors point at the fetched page, not at the one around the popup.
          article.querySelectorAll('a[href^="#"]').forEach((n) => {
            n.setAttribute('href', key + n.getAttribute('href'));
          });
          pagesReady.set(key, article.innerHTML);
          return article.innerHTML;
        })
        .catch(() => {
          pages.delete(key);
          return null;
        }),
    );
  }
  return pages.get(key)!;
}

// Start loading what a link's popup shows (on hover intent, or ahead of time).
export function preloadLink(a: HTMLAnchorElement) {
  const kind = kindOf(a);
  if (kind === 'page') fetchArticle(a.href);
  else if (kind === 'github') githubContent(a.href);
  else if (kind === 'wiki') wikiSummary(a.href);
  else if (kind === 'feed') feedHtml(a.href);
  else if (kind === 'frame') preloadFrame(a.dataset.previewFrame!);
  else if (kind === 'card' && a.dataset.previewExcerpt !== undefined) {
    excerptFor(a.href);
  }
}

const ICONS = {
  close: <path d="M4 4l8 8M12 4l-8 8" />,
  max: <path d="M3 3h10v10H3z" />,
  restore: <path d="M5 3h8v8M3 5h8v8H3z" />,
  collapse: <path d="M3 8h10" />,
  pin: <path d="M5.5 2.5h5l-1 4 2.5 2.5h-8L6.5 6.5zM8 9v4.5" />,
};

const BarButton = ({
  act,
  label,
  on,
  onClick,
}: {
  act: keyof typeof ICONS;
  label: string;
  on?: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    className={on ? 'is-on' : undefined}
    aria-label={label}
    aria-pressed={on}
    title={label}
    onClick={onClick}
  >
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {ICONS[act]}
    </svg>
  </button>
);

const Loading = () => <div className="lp-loading-bar" aria-hidden="true" />;

// The card: what the build learned about an outside link (title, author, date,
// description, how often it is cited), or what can be read from the link itself.
// A link that no longer answers gets its copy on the Internet Archive.
const Card = ({ href, link }: { href: string; link?: HTMLAnchorElement }) => {
  const d = link?.dataset ?? {};
  const url = new URL(href, location.href);
  const address = (url.host + url.pathname)
    .replace(/^www\./, '')
    .replace(/\/$/, '');
  const title = d.previewTitle || link?.textContent?.trim() || address;
  const status = d.previewStatus;
  const dead = status !== undefined && (status === '0' || +status >= 400);
  const cited = Number(d.previewCited || 0);
  const foot = [
    cited > 1 ? `cited in ${cited} posts` : null,
    dead ? `unavailable (${status === '0' ? 'unreachable' : status})` : null,
  ].filter(Boolean);
  const external = url.origin !== location.origin;
  const hasExcerpt = external && d.previewExcerpt !== undefined;
  const [excerpt, setExcerpt] = useState<Excerpt | null | undefined>(() =>
    hasExcerpt ? excerptReady(href) : null,
  );
  useEffect(() => {
    if (!hasExcerpt) return undefined;
    let live = true;
    excerptFor(href).then((e) => live && setExcerpt(e));
    return () => {
      live = false;
    };
  }, [href, hasExcerpt]);
  return (
    <div className="lp-card">
      {excerpt?.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="lp-card-image"
          src={excerpt.image}
          alt=""
          referrerPolicy="no-referrer"
          onError={(e) => e.currentTarget.remove()}
        />
      )}
      <span className="lp-card-title">{title}</span>
      {d.previewMeta && <span className="lp-card-meta">{d.previewMeta}</span>}
      {excerpt?.paragraphs?.length ? (
        <div className="lp-card-excerpt">
          {excerpt.paragraphs.map((t, i) => (
            // eslint-disable-next-line react/no-array-index-key
            <p key={i}>{t}</p>
          ))}
        </div>
      ) : (
        d.previewDesc && <span className="lp-card-text">{d.previewDesc}</span>
      )}
      <span className="lp-card-foot">
        {foot.length ? foot.join(' · ') : address}
        {dead && external && (
          <>
            {' · '}
            <a
              href={`https://web.archive.org/web/${href}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              archived copy
            </a>
          </>
        )}
      </span>
    </div>
  );
};

// HTML for the popup's body, its links marked so they open popups of their own.
const Html = ({
  html,
  className,
  onReady,
}: {
  html: string;
  className: string;
  onReady?: (el: HTMLElement) => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    onReady?.(ref.current);
    markLinks(ref.current);
  }, [html, onReady]);
  return (
    <div
      ref={ref}
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

const scrollToTarget = (el: HTMLElement, t: HTMLElement) => {
  const body = el.closest('.lp-body');
  if (!body) return;
  body.scrollTop +=
    t.getBoundingClientRect().top - body.getBoundingClientRect().top - 8;
  t.classList.add('lp-target');
};

// A page of this site. A link to one of its sections shows just that section; a
// link to anything else in it scrolls there.
const PageBody = ({
  href,
  link,
}: {
  href: string;
  link: HTMLAnchorElement;
}) => {
  const [html, setHtml] = useState<string | null | undefined>(() =>
    pagesReady.get(pageKey(href)),
  );
  useEffect(() => {
    let live = true;
    fetchArticle(href).then((h) => live && setHtml(h));
    return () => {
      live = false;
    };
  }, [href]);
  const onReady = useCallback(
    (el: HTMLElement) => {
      const hash = new URL(href, location.href).hash.slice(1);
      const t = hash ? targetFor(el, hash) : null;
      if (!t) return;
      if (/^H[2-4]$/.test(t.tagName)) {
        el.replaceChildren(...Array.from(sectionOf(t).childNodes));
      } else requestAnimationFrame(() => scrollToTarget(el, t));
    },
    [href],
  );
  if (html === undefined) {
    return (
      <>
        <Loading />
        <Card href={href} link={link} />
      </>
    );
  }
  if (html === null) return <Card href={href} link={link} />;
  return <Html html={html} className="lp-article post" onReady={onReady} />;
};

const FeedBody = ({
  href,
  link,
}: {
  href: string;
  link: HTMLAnchorElement;
}) => {
  const [html, setHtml] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    feedHtml(href).then((h) => live && setHtml(h));
    return () => {
      live = false;
    };
  }, [href]);
  if (html === undefined) return <Loading />;
  if (html === null) return <Card href={href} link={link} />;
  return <Html html={html} className="lp-article" />;
};

const WikiBody = ({
  href,
  link,
}: {
  href: string;
  link: HTMLAnchorElement;
}) => {
  const [s, setS] = useState<WikiSummary | null | undefined>(() =>
    wikiReady(href),
  );
  useEffect(() => {
    let live = true;
    wikiSummary(href)?.then((v) => live && setS(v));
    return () => {
      live = false;
    };
  }, [href]);
  if (s === undefined) {
    return (
      <>
        <Loading />
        <Card href={href} link={link} />
      </>
    );
  }
  if (s === null) return <Card href={href} link={link} />;
  return (
    <div className="lp-card lp-wiki">
      {s.thumbnail && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="lp-wiki-thumb" src={s.thumbnail} alt="" />
      )}
      <span className="lp-card-title">{s.title}</span>
      {s.description && <span className="lp-card-meta">{s.description}</span>}
      <span className="lp-card-text">{s.extract}</span>
      <span className="lp-card-foot">Wikipedia</span>
    </div>
  );
};

const ImageBody = ({ href, title }: { href: string; title: string }) => (
  <div className="lp-image">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={href} alt={title} />
  </div>
);

const GithubBody = ({
  href,
  link,
}: {
  href: string;
  link: HTMLAnchorElement;
}) => {
  const box = useRef<HTMLDivElement>(null);
  const [node, setNode] = useState<HTMLElement | null | undefined>(() =>
    githubReady(href),
  );
  useEffect(() => {
    let live = true;
    githubContent(href)?.then((n) => live && setNode(n));
    return () => {
      live = false;
    };
  }, [href]);
  useEffect(() => {
    if (!node || !box.current) return;
    const view = node.cloneNode(true) as HTMLElement;
    view
      .querySelectorAll('iframe.lp-readme')
      .forEach((f) => fitReadme(f as HTMLIFrameElement));
    box.current.replaceChildren(view);
    markLinks(box.current);
    const hl = view.querySelector<HTMLElement>('.is-hl');
    const body = box.current.closest('.lp-body');
    if (hl && body) body.scrollTop = hl.offsetTop - 40;
  }, [node]);
  if (node === undefined) {
    return (
      <>
        <Loading />
        <Card href={href} link={link} />
      </>
    );
  }
  // GitHub said no (rate limit, private repository): the card.
  if (node === null) return <Card href={href} link={link} />;
  return <div ref={box} className="lp-gh" />;
};

// The frame itself lives in a pool (framePool.ts) so it can be loaded ahead and kept;
// this is the slot it is laid over.
const Frame = ({
  src,
  title,
  owner,
}: {
  src: string;
  title: string;
  owner: number;
}) => {
  const slot = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  useLayoutEffect(() => {
    if (!slot.current) return undefined;
    return attachFrame(src, title, owner, slot.current, () => setLoaded(true));
  }, [src, title, owner]);
  return (
    <>
      {!loaded && <Loading />}
      <div ref={slot} className="lp-frame lp-frame-slot" />
    </>
  );
};

// The title bar's label: the link's logo or mark, then where it goes.
const TitleLabel = ({ p }: { p: Popup }) => {
  const url = new URL(p.href, location.href);
  const own = url.origin === location.origin;
  const text = own
    ? url.pathname + url.hash
    : p.link.dataset.previewSite ||
      (url.host + url.pathname).replace(/^www\./, '').replace(/\/$/, '');
  const { icon, mark } = p.link.dataset;
  return (
    <>
      {icon ? (
        <span className="lp-mk" data-icon={icon} aria-hidden="true" />
      ) : mark ? (
        <span
          className={`lp-mk${mark === '↗' || mark === '▶' ? '' : ' is-boxed'}`}
          aria-hidden="true"
        >
          {mark}
        </span>
      ) : null}
      {p.kind === 'section' ? `${location.pathname}${url.hash}` : text}
    </>
  );
};

export const LinkPopups = () => {
  const { settings } = useSettings();
  const enabled = settings.linkPreviews;
  const router = useRouter();
  const [popups, setPopups] = useState<Popup[]>([]);
  const [mounted, setMounted] = useState(false);
  const popupsRef = useRef<Popup[]>([]);
  popupsRef.current = popups;
  const els = useRef(new Map<number, HTMLDivElement>());
  const nextId = useRef(1);
  const zTop = useRef(1000);
  const swallowClick = useRef(false);

  const live = () => popupsRef.current.filter((p) => !p.leaving);

  /** A popup and the ones it was opened from. */
  const chain = useCallback((id: number | undefined) => {
    const out = new Set<number>();
    const ps = popupsRef.current;
    for (let cur = id; cur !== undefined && !out.has(cur); ) {
      out.add(cur);
      cur = ps.find((p) => p.id === cur)?.parent;
    }
    return out;
  }, []);

  /** The open popup holding `node` (or showing it, for a pooled frame). */
  const popupOf = useCallback((node: Element | null): Popup | undefined => {
    if (!node) return undefined;
    const owner = frameOwner(node);
    return popupsRef.current.find(
      (p) =>
        !p.leaving &&
        (p.id === owner || !!els.current.get(p.id)?.contains(node)),
    );
  }, []);

  const update = useCallback((id: number, change: Partial<Popup>) => {
    setPopups((ps) => ps.map((p) => (p.id === id ? { ...p, ...change } : p)));
  }, []);

  // Close popups (and the unpinned ones opened from them; a pinned one stays,
  // on its own). They fade out, then go.
  const dismiss = useCallback((pick: (p: Popup) => boolean) => {
    setPopups((ps) => {
      const ids = new Set(
        ps.filter((p) => !p.leaving && pick(p)).map((p) => p.id),
      );
      if (!ids.size) return ps;
      for (let grew = true; grew; ) {
        grew = false;
        for (const p of ps) {
          if (p.leaving || ids.has(p.id) || p.pinned) continue;
          if (p.parent !== undefined && ids.has(p.parent)) {
            ids.add(p.id);
            grew = true;
          }
        }
      }
      return ps.map((p) => {
        if (ids.has(p.id)) {
          p.link.classList.remove('is-previewed');
          if (p.link.dataset.lpTitle) {
            p.link.title = p.link.dataset.lpTitle;
            delete p.link.dataset.lpTitle;
          }
          return { ...p, leaving: true };
        }
        if (p.parent !== undefined && ids.has(p.parent)) {
          return { ...p, parent: undefined };
        }
        return p;
      });
    });
  }, []);

  const close = useCallback(
    (id: number) => {
      const p = popupsRef.current.find((q) => q.id === id);
      // Closing the popup that has the focus gives it back to the link.
      if (p && els.current.get(id)?.contains(document.activeElement)) {
        p.link.focus({ preventScroll: true });
      }
      dismiss((q) => q.id === id);
    },
    [dismiss],
  );

  const closeUnpinned = useCallback(
    (keep?: (p: Popup) => boolean) => dismiss((p) => !p.pinned && !keep?.(p)),
    [dismiss],
  );

  // Faded out: gone.
  useEffect(() => {
    if (!popups.some((p) => p.leaving)) return undefined;
    const t = setTimeout(
      () => setPopups((ps) => ps.filter((p) => !p.leaving)),
      LEAVE_MS,
    );
    return () => clearTimeout(t);
  }, [popups]);

  const raise = useCallback((id: number) => {
    setPopups((ps) => {
      const p = ps.find((q) => q.id === id);
      if (!p || (p.z === zTop.current && !p.leaving)) return ps;
      const z = ++zTop.current;
      return ps.map((q) => (q.id === id ? { ...q, z, leaving: false } : q));
    });
  }, []);

  const open = useCallback(
    (a: HTMLAnchorElement, pointer: Point | null) => {
      const existing = popupsRef.current.find((p) => p.link === a);
      if (existing) {
        if (existing.leaving) a.classList.add('is-previewed');
        return raise(existing.id);
      }
      const kind = kindOf(a);
      const html = kind === 'section' ? sectionHtml(a) : undefined;
      if (kind === 'section' && !html) return undefined;
      // Opening from the page closes the other unpinned popups; opening from inside
      // a popup closes only that popup's other children.
      const parent = popupOf(a);
      const keep = chain(parent?.id);
      dismiss((p) => !p.pinned && !keep.has(p.id));
      const popup: Popup = {
        id: nextId.current++,
        link: a,
        href: a.href,
        kind,
        html: html ?? undefined,
        title: a.dataset.previewTitle || a.textContent?.trim() || a.href,
        parent: parent?.id,
        pinned: false,
        // Inside a maximized popup, a popup opens maximized too, over its parent.
        max: !!parent?.max,
        collapsed: false,
        z: ++zTop.current,
        place: place(a, isWide(kind, a.href), pointer, !!parent),
      };
      a.classList.add('is-previewed');
      // Only the popup shows: the link's own tooltip waits until it closes.
      if (a.title) {
        a.dataset.lpTitle = a.title;
        a.removeAttribute('title');
      }
      setPopups((ps) => [...ps, popup]);
      return undefined;
    },
    [raise, popupOf, chain, dismiss],
  );

  useEffect(() => setMounted(true), []);

  // Turned off in Settings: close everything.
  useEffect(() => {
    if (!enabled) dismiss(() => true);
  }, [enabled, dismiss]);

  // Mark every link (not only the ones in posts), now and as pages change.
  useEffect(() => {
    if (!enabled) return undefined;
    let t = 0;
    const run = () => {
      clearTimeout(t);
      t = window.setTimeout(() => markLinks(document), 150);
    };
    run();
    const mo = new MutationObserver(run);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      clearTimeout(t);
      mo.disconnect();
    };
  }, [enabled]);

  // A page shown inside a popup's frame (a maximized page) opens its links in the
  // whole window, and leaves loading ahead to the page around it.
  const embedded =
    mounted && document.documentElement.classList.contains('embedded');
  useEffect(() => {
    if (!embedded) return undefined;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement;
      if (a && !a.getAttribute('href')!.startsWith('#')) a.target = '_top';
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [embedded]);

  // Load ahead, so popups open ready: this site's pages as their links scroll into
  // view (a couple at a time), frames one at a time, a few Wikipedia summaries, and
  // a few GitHub views (GitHub allows a reader 60 API requests an hour, a
  // repository costs 3).
  useEffect(() => {
    if (!enabled || embedded) return undefined;
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const queue: HTMLAnchorElement[] = [];
    let running = 0;
    const warmed = { page: 0, github: 0, wiki: 0, excerpt: 0 };
    let githubCap = 6;
    const seen = new Set<string>();
    const pump = () => {
      while (running < 2 && queue.length) {
        const a = queue.shift()!;
        running += 1;
        fetchArticle(a.href).finally(() => {
          running -= 1;
          pump();
        });
      }
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const a = e.target as HTMLAnchorElement;
        io.unobserve(a);
        if (seen.has(a.href)) continue;
        seen.add(a.href);
        const kind = kindOf(a);
        if (kind === 'page' && warmed.page < 40) {
          warmed.page += 1;
          queue.push(a);
          pump();
        } else if (kind === 'frame') {
          preloadFrame(a.dataset.previewFrame!);
        } else if (
          kind === 'card' &&
          a.dataset.previewExcerpt !== undefined &&
          warmed.excerpt < 20
        ) {
          warmed.excerpt += 1;
          excerptFor(a.href);
        } else if (kind === 'wiki' && warmed.wiki < 10) {
          warmed.wiki += 1;
          wikiSummary(a.href);
        } else if (kind === 'github' && warmed.github < githubCap) {
          warmed.github += 1;
          githubContent(a.href);
        }
      }
    });
    let cancelIdle = () => {};
    const observeAll = () => {
      io.disconnect();
      const idle =
        (window as Window & { requestIdleCallback?: (f: () => void) => number })
          .requestIdleCallback ||
        ((f: () => void) => window.setTimeout(f, 200));
      let alive = true;
      cancelIdle = () => {
        alive = false;
      };
      // Soon after the page is usable; never waiting for its images to load.
      (idle as (f: () => void, o?: { timeout: number }) => number)(
        () => {
          if (!alive) return;
          markLinks(document);
          const links = Array.from(
            document.querySelectorAll<HTMLAnchorElement>('a[data-preview]'),
          ).filter((a) => !a.closest('.lp-pop'));
          const gh = links.filter((a) => github(a.href)).length;
          githubCap = gh > 10 ? 3 : 6;
          links.forEach((a) => io.observe(a));
        },
        { timeout: 800 },
      );
    };
    observeAll();
    router.events.on('routeChangeComplete', observeAll);
    return () => {
      cancelIdle();
      io.disconnect();
      router.events.off('routeChangeComplete', observeAll);
    };
  }, [router.events, enabled, embedded]);

  // Pages change without a reload: their links are gone, so are their popups.
  useEffect(() => {
    const clear = () => closeUnpinned();
    router.events.on('routeChangeStart', clear);
    return () => router.events.off('routeChangeStart', clear);
  }, [router.events, closeUnpinned]);

  // A click that ends a drag of the title bar doesn't follow its link.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!swallowClick.current) return;
      swallowClick.current = false;
      e.preventDefault();
      e.stopPropagation();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    let over: Element | null = null; // the element under the pointer
    let pointer: Point | null = null;
    let openTimer = 0;
    let sweepTimer = 0;
    let lastClose = 0;
    let touching = false; // the last press was a finger
    let tap: Point | null = null;
    let scrolled = false; // hover is off until the mouse moves again
    let aim: Aim | null = null;
    let keyboardOpened: HTMLAnchorElement | null = null;

    // Close every unpinned popup that isn't under the pointer, isn't one the popup
    // under the pointer was opened from, and wasn't opened from the link under it.
    const sweep = () => {
      if (aiming(aim, pointer)) {
        scheduleSweep();
        return;
      }
      const keep = chain(popupOf(over)?.id);
      const a = over?.closest?.('a[data-preview]');
      const fromLink = live().find((p) => p.link === a);
      if (fromLink) chain(fromLink.id).forEach((id) => keep.add(id));
      const before = live().length;
      closeUnpinned((p) => keep.has(p.id));
      if (before) lastClose = performance.now();
    };
    function scheduleSweep() {
      clearTimeout(sweepTimer);
      sweepTimer = window.setTimeout(sweep, CLOSE_DELAY);
    }

    // Touch works by taps, not hover. A phone also fires mouseover before a tap's
    // click, and Safari waits for timers that mouseover starts: a popup opened from
    // one would count as a hover menu, and the click that follows would follow the
    // link. So the mouse events a tap makes up are ignored. Whether a press is a
    // finger is known from its pointer, not the device (in WebKit the click itself
    // reports a mouse).
    const onPointerDown = (e: PointerEvent) => {
      touching = e.pointerType === 'touch';
      tap = touching ? { x: e.clientX, y: e.clientY } : null;
      if (!(e.target as Element).closest?.('.lp-bar')) {
        swallowClick.current = false;
      }
    };
    // Safari sends no click for a tap on plain text when the only listener is on
    // the document, so a tap outside the popups is caught here. A scroll isn't one.
    const onPointerUp = (e: PointerEvent) => {
      if (!tap || e.pointerType !== 'touch') return;
      const moved =
        Math.abs(e.clientX - tap.x) + Math.abs(e.clientY - tap.y) > 10;
      tap = null;
      if (moved || popupOf(e.target as Element) || target(e)) return;
      closeUnpinned();
    };
    // A pointer that moves is a mouse or a pen: hover works again.
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      touching = false;
      scrolled = false;
      pointer = { x: e.clientX, y: e.clientY };
      if (aim && aiming(aim, pointer)) aim.t = performance.now();
    };

    const onMouseOver = (e: MouseEvent) => {
      over = e.target as Element;
      if (touching || scrolled) return;
      if (popupOf(over)) aim = null;
      scheduleSweep();
      clearTimeout(openTimer);
      // On the way to a popup: links crossed on the way don't open.
      if (aiming(aim, pointer)) return;
      const a = target(e);
      if (!a || live().some((p) => p.link === a)) {
        // Back on a link whose popup is fading out: it stays.
        const leaving = popupsRef.current.find(
          (p) => p.link === a && p.leaving,
        );
        if (leaving && a) open(a, pointer);
        return;
      }
      preloadLink(a);
      const warm = live().length > 0 || performance.now() - lastClose < 400;
      openTimer = window.setTimeout(
        // The page may have changed while waiting: that link is gone.
        () => a.isConnected && open(a, pointer),
        warm ? WARM_DELAY : OPEN_DELAY,
      );
    };
    const onMouseOut = (e: MouseEvent) => {
      if (touching) return;
      if (!e.relatedTarget) {
        over = null;
        scheduleSweep();
      }
      const a = target(e);
      if (a && !a.contains(e.relatedTarget as Node | null)) {
        clearTimeout(openTimer);
        // Leaving a link whose popup is open: aim for it.
        const p = live().find((q) => q.link === a);
        const el = p && els.current.get(p.id);
        aim = el
          ? { el, x: e.clientX, y: e.clientY, t: performance.now() }
          : null;
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      const a = target(e);
      // Keyboard focus only: a mouse press focuses the link it is about to follow.
      if (a?.matches(':focus-visible') && !touching && !popupOf(a)) {
        keyboardOpened = a;
        open(a, null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const ps = live();
      if (!ps.length) return;
      if (e.key === 'Escape') {
        // Shift+Esc closes them all; Esc the one on top.
        if (e.shiftKey) {
          dismiss(() => true);
          return;
        }
        const inside = popupOf(document.activeElement);
        const top =
          inside ||
          [...ps].sort((x, y) => y.z - x.z).find((p) => !p.pinned) ||
          ps[ps.length - 1];
        close(top.id);
        return;
      }
      // Tab from a link whose popup the keyboard opened goes into the popup.
      if (
        e.key === 'Tab' &&
        !e.shiftKey &&
        keyboardOpened &&
        document.activeElement === keyboardOpened
      ) {
        const p = ps.find((q) => q.link === keyboardOpened);
        const el = p && els.current.get(p.id);
        const first = el?.querySelector<HTMLElement>(
          '.lp-body a[href], .lp-body button, .lp-bar button',
        );
        if (first) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    // Touch: the first tap opens the popup, a second tap on the same link follows
    // it. A click from the keyboard (detail 0) always follows the link.
    const onClick = (e: MouseEvent) => {
      const a = target(e);
      const touch = touching && e.detail !== 0;
      if (!a) {
        if (touch && !popupOf(e.target as Element)) closeUnpinned();
        return;
      }
      // A section popup's link scrolls the page; a link in a popup to a section of
      // the page shown there scrolls the popup.
      if (touch && !live().some((p) => p.link === a)) {
        e.preventDefault();
        open(a, null);
      }
    };

    // Popups stay put while the page scrolls under them, so scrolling closes the
    // unpinned ones (unless the pointer is on one). A sheet stays until its link
    // scrolls out of sight. Links that scroll under a still pointer don't open.
    const onScroll = () => {
      scrolled = true;
      clearTimeout(openTimer);
      if (!live().length || popupOf(over)) return;
      closeUnpinned((p) => {
        if (!p.place.sheet) return false;
        const r = p.link.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      });
    };
    // Unpinned popups are placed again; pinned ones are kept on the screen.
    const onResize = () => {
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      setPopups((ps) =>
        ps.map((p) => {
          if (!p.pinned) {
            return {
              ...p,
              place: place(
                p.link,
                isWide(p.kind, p.href),
                null,
                p.parent !== undefined,
              ),
            };
          }
          if (!p.rect) return p;
          const w = p.rect.width ?? 320;
          return {
            ...p,
            rect: {
              ...p.rect,
              left: Math.max(EDGE - w + 120, Math.min(p.rect.left, vw - 120)),
              top: Math.max(0, Math.min(p.rect.top, vh - 40)),
            },
          };
        }),
      );
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointerup', onPointerUp, true);
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(openTimer);
      clearTimeout(sweepTimer);
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('pointerup', onPointerUp, true);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, open, close, closeUnpinned, dismiss, chain, popupOf]);

  // Drag a popup by anywhere on its title bar (the title too: a press that moves
  // doesn't follow the link), or resize it from the grip in its corner. Either one
  // pins it, so it stays where it is put. On a phone, the sheet's bar swipes down to
  // close it.
  const startDrag = (
    e: ReactPointerEvent<HTMLElement>,
    p: Popup,
    mode: 'move' | 'resize',
  ) => {
    if (e.button !== 0 || p.max) return;
    if ((e.target as Element).closest('button')) return;
    const el = els.current.get(p.id);
    if (!el) return;
    const handle = e.currentTarget;
    const x0 = e.clientX;
    const y0 = e.clientY;
    const start = el.getBoundingClientRect();
    const sheet = p.place.sheet && !p.rect;
    if (sheet && mode === 'resize') return;
    let moved = false;
    handle.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - x0;
      const dy = ev.clientY - y0;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      if (!moved) {
        moved = true;
        document.documentElement.classList.add(
          mode === 'move' ? 'lp-dragging' : 'lp-resizing',
        );
      }
      if (sheet) {
        el.style.transform = `translateY(${Math.max(0, dy)}px)`;
        return;
      }
      update(p.id, {
        pinned: true,
        parent: undefined,
        rect:
          mode === 'move'
            ? {
                left: start.left + dx,
                top: Math.max(0, start.top + dy),
                width: p.rect?.width,
                height: p.rect?.height,
              }
            : {
                left: start.left,
                top: start.top,
                width: Math.max(280, start.width + dx),
                height: Math.max(120, start.height + dy),
              },
      });
    };
    const up = (ev: PointerEvent) => {
      document.documentElement.classList.remove('lp-dragging', 'lp-resizing');
      handle.removeEventListener('pointermove', move);
      if (moved) swallowClick.current = true;
      if (sheet) {
        el.style.transform = '';
        if (ev.clientY - y0 > 80) close(p.id);
      }
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', up, { once: true });
    handle.addEventListener('pointercancel', up, { once: true });
  };

  if (!mounted || !enabled) return null;

  // Rendered at the root of the app, outside the animated layout (whose transform
  // would make `position: fixed` relative to it).
  return (
    <>
      {popups.map((p) => {
        const { place: pl, rect } = p;
        const style: CSSProperties &
          Record<string, string | number | undefined> = rect
          ? {
              left: rect.left,
              top: rect.top,
              width: rect.width,
              height: rect.height,
            }
          : {
              left: pl.left,
              top: pl.top,
              bottom: pl.bottom,
              '--pop-h': `${pl.h}px`,
            };
        style.zIndex = p.z;
        const classes = [
          'lp-pop',
          `is-${p.kind}`,
          isWide(p.kind, p.href) && 'is-wide',
          pl.above && !rect && 'is-above',
          pl.sheet && !rect && 'is-sheet',
          rect?.height && 'is-sized',
          p.pinned && 'is-pinned',
          p.max && 'is-max',
          p.collapsed && 'is-collapsed',
          p.leaving && 'is-leaving',
          p.parent !== undefined && 'is-nested',
        ]
          .filter(Boolean)
          .join(' ');
        const own = new URL(p.href, location.href).origin === location.origin;
        return (
          <div
            key={p.id}
            ref={(el) => {
              if (el) els.current.set(p.id, el);
              else els.current.delete(p.id);
            }}
            className={classes}
            style={style}
            role="dialog"
            aria-label={p.title}
            tabIndex={-1}
            onPointerDown={() => raise(p.id)}
          >
            <div
              className="lp-bar"
              onPointerDown={(e) => startDrag(e, p, 'move')}
              onDoubleClick={(e) => {
                if ((e.target as Element).closest('button')) return;
                update(p.id, { collapsed: !p.collapsed, max: false });
              }}
              onDragStart={(e) => e.preventDefault()}
            >
              <span className="lp-handle" aria-hidden="true" />
              <BarButton
                act="close"
                label="Close"
                onClick={() => close(p.id)}
              />
              <BarButton
                act={p.max ? 'restore' : 'max'}
                label={p.max ? 'Restore' : 'Maximize'}
                on={p.max}
                onClick={() =>
                  update(
                    p.id,
                    p.max
                      ? { max: false }
                      : { max: true, collapsed: false, pinned: true },
                  )
                }
              />
              <BarButton
                act="collapse"
                label="Collapse"
                on={p.collapsed}
                onClick={() =>
                  update(p.id, { collapsed: !p.collapsed, max: false })
                }
              />
              <BarButton
                act="pin"
                label="Pin"
                on={p.pinned}
                onClick={() =>
                  update(p.id, { pinned: !p.pinned, parent: undefined })
                }
              />
              <a
                className="lp-title"
                href={p.kind === 'section' ? p.link.href : p.href}
                draggable={false}
                {...(own
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <TitleLabel p={p} />
              </a>
            </div>
            <div className="lp-body">
              {p.kind === 'page' && p.max ? (
                // Maximized, a page of this site shows the page itself (the site's
                // header and footer hidden inside a frame: pages/_document.tsx).
                <iframe className="lp-frame" src={p.href} title={p.title} />
              ) : p.kind === 'page' ? (
                <PageBody href={p.href} link={p.link} />
              ) : p.kind === 'section' ? (
                <Html html={p.html!} className="lp-article post" />
              ) : p.kind === 'feed' ? (
                <FeedBody href={p.href} link={p.link} />
              ) : p.kind === 'image' ? (
                <ImageBody href={p.href} title={p.title} />
              ) : p.kind === 'wiki' ? (
                <WikiBody href={p.href} link={p.link} />
              ) : p.kind === 'github' ? (
                <GithubBody href={p.href} link={p.link} />
              ) : p.kind === 'frame' ? (
                <Frame
                  src={p.link.dataset.previewFrame!}
                  title={p.title}
                  owner={p.id}
                />
              ) : (
                <Card href={p.href} link={p.link} />
              )}
            </div>
            <div
              className="lp-grip"
              title="Resize"
              aria-hidden="true"
              onPointerDown={(e) => startDrag(e, p, 'resize')}
            />
          </div>
        );
      })}
    </>
  );
};
