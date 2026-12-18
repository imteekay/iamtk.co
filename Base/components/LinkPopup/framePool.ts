// Outside pages are loaded ahead in hidden frames, so their popups open ready
// (like noghartt.dev). Moving an iframe in the document reloads it, so a frame never
// moves: it lives in this pool and is laid over the popup's body while the popup is
// open, then hidden again for next time.

type Entry = {
  iframe: HTMLIFrameElement;
  loaded: boolean;
  owner: number | null;
  listeners: Set<() => void>;
};

const pool = new Map<string, Entry>();

const MAX_PRELOADED = 6;
let preloaded = 0;
const queue: string[] = [];
let busy = false;

const hide = (f: HTMLIFrameElement) => {
  f.style.visibility = 'hidden';
  f.style.left = '-10000px';
  f.style.top = '0px';
};

function entry(src: string, title = ''): Entry {
  let e = pool.get(src);
  if (e) return e;
  const iframe = document.createElement('iframe');
  iframe.className = 'lp-pooled-frame';
  iframe.title = title;
  // Scripts run (in the site's own origin), but the page can't navigate this tab,
  // submit forms (no fake logins in a preview) or use the camera, microphone or
  // location. Links open in a new tab.
  iframe.setAttribute(
    'sandbox',
    'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox',
  );
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.style.width = '800px';
  iframe.style.height = '600px';
  hide(iframe);
  const created: Entry = {
    iframe,
    loaded: false,
    owner: null,
    listeners: new Set(),
  };
  iframe.addEventListener(
    'load',
    () => {
      created.loaded = true;
      created.listeners.forEach((f) => f());
    },
    { once: true },
  );
  iframe.src = src;
  // Straight on <body>: a wrapper that is fixed would be a stacking context of its
  // own, and the frames would draw under the popups whatever their z-index.
  document.body.appendChild(iframe);
  pool.set(src, created);
  e = created;
  return e;
}

/** Load a frame ahead, one at a time, a few per page. */
export function preloadFrame(src: string) {
  if (pool.has(src) || queue.includes(src) || preloaded >= MAX_PRELOADED)
    return;
  preloaded += 1;
  queue.push(src);
  const next = (): void => {
    const s = queue.shift();
    if (!s) {
      busy = false;
      return;
    }
    busy = true;
    const e = entry(s);
    if (e.loaded) {
      next();
      return;
    }
    const done = () => {
      clearTimeout(t);
      e.listeners.delete(done);
      next();
    };
    const t = setTimeout(done, 10000);
    e.listeners.add(done);
  };
  if (!busy) next();
}

/** Lay the frame for `src` over `slot` while the popup `owner` is open. */
export function attachFrame(
  src: string,
  title: string,
  owner: number,
  slot: HTMLElement,
  onLoaded: () => void,
): () => void {
  const e = entry(src, title);
  e.owner = owner;
  const f = e.iframe;
  if (e.loaded) onLoaded();
  else e.listeners.add(onLoaded);
  let raf = 0;
  const sync = () => {
    const r = slot.getBoundingClientRect();
    const pop = slot.closest('.lp-pop') as HTMLElement | null;
    if (!r.width || !r.height || !pop) hide(f);
    else {
      f.style.visibility = 'visible';
      f.style.left = `${r.left}px`;
      f.style.top = `${r.top}px`;
      f.style.width = `${r.width}px`;
      f.style.height = `${r.height}px`;
      f.style.zIndex = String((Number(pop.style.zIndex) || 1000) + 1);
      f.style.opacity = getComputedStyle(pop).opacity;
    }
    raf = requestAnimationFrame(sync);
  };
  sync();
  return () => {
    cancelAnimationFrame(raf);
    e.listeners.delete(onLoaded);
    if (e.owner === owner) {
      e.owner = null;
      hide(f);
    }
  };
}

/** The popup a pooled frame is shown for, if `node` is one. */
export function frameOwner(node: Element | null): number | null {
  if (!node || !node.classList?.contains('lp-pooled-frame')) return null;
  for (const e of Array.from(pool.values()))
    if (e.iframe === node) return e.owner;
  return null;
}
