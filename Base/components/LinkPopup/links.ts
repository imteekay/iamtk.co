// Every link gets a popup of some kind (noghartt.dev's markLinks), not only the ones
// in posts: the home page's lists, Writing, series, tags, the header. Links in posts
// are marked when they are rendered (PreviewLink); this marks the rest, in the page
// and in the content shown inside popups.
import { marksFor } from './marks';
import { targetFor } from './sections';

const FILE = /\.(?!html?$)[a-z0-9]{2,5}$/i;

function mark(a: HTMLAnchorElement) {
  if (a.dataset.preview !== undefined) return;
  if (a.closest('.lp-bar, [data-preview-off]')) return;
  const href = a.getAttribute('href');
  if (!href) return;
  // An icon on its own (the social links) would be previewed by its address only.
  if (!a.textContent?.trim()) return;
  if (href.startsWith('#')) {
    const root = a.closest('.lp-body') || document;
    if (targetFor(root, href.slice(1), a)) a.dataset.preview = 's';
    return;
  }
  // An email link opens the mail app; a popup would only repeat its address.
  if (/^(mailto|tel|javascript):/i.test(href)) return;
  let u: URL;
  try {
    u = new URL(href, location.href);
  } catch {
    return;
  }
  if (u.origin === location.origin) {
    // The home page (the logo, "Home") previews nothing new.
    if (u.pathname === '/' && !u.hash) return;
    if (u.pathname.endsWith('.xml')) a.dataset.preview = 'f';
    else if (/\.(png|jpe?g|gif|webp|avif|svg)$/i.test(u.pathname)) {
      a.dataset.preview = '';
    } else if (!FILE.test(u.pathname)) a.dataset.preview = '';
    return;
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return;
  a.dataset.preview = '';
  // A link that draws its own icon (the share links) gets no second one.
  if (a.querySelector('img, svg')) return;
  const { icon, mark: m } = marksFor(a.href, location.origin);
  if (icon && !a.dataset.icon) a.dataset.icon = icon;
  else if (m && !a.dataset.mark) a.dataset.mark = m;
}

export function markLinks(root: ParentNode) {
  root
    .querySelectorAll<HTMLAnchorElement>('a[href]:not([data-preview])')
    .forEach(mark);
  root
    .querySelectorAll<HTMLAnchorElement>('a[data-preview]')
    .forEach((a) => a.setAttribute('aria-haspopup', 'dialog'));
}

// One of this site's feeds: its latest items, as a list of dated links.
const feeds = new Map<string, Promise<string | null>>();
export function feedHtml(href: string): Promise<string | null> {
  const path = new URL(href, location.href).pathname;
  if (!feeds.has(path)) {
    feeds.set(
      path,
      fetch(path)
        .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
        .then((text) => {
          const xml = new DOMParser().parseFromString(text, 'application/xml');
          const box = document.createElement('div');
          box.className = 'lp-feed';
          const h = document.createElement('h2');
          h.textContent =
            xml.querySelector('channel > title')?.textContent || path;
          box.append(h);
          const items = Array.from(xml.querySelectorAll('item, entry'));
          for (const item of items.slice(0, 50)) {
            const row = document.createElement('div');
            row.className = 'lp-feed-row';
            const date = document.createElement('span');
            date.className = 'lp-mono';
            const when = new Date(
              item.querySelector('pubDate, updated, published')?.textContent ||
                '',
            );
            date.textContent = Number.isNaN(+when)
              ? ''
              : when.toISOString().slice(0, 10);
            const link = document.createElement('a');
            const raw =
              item.querySelector('link')?.textContent ||
              item.querySelector('link')?.getAttribute('href') ||
              '';
            try {
              const u = new URL(raw, location.href);
              link.href = /^https?:$/.test(u.protocol) ? u.href : '#';
            } catch {
              link.href = '#';
            }
            link.textContent =
              item.querySelector('title')?.textContent || link.href;
            row.append(date, link);
            box.append(row);
          }
          return box.outerHTML;
        })
        .catch(() => {
          feeds.delete(path);
          return null;
        }),
    );
  }
  return feeds.get(path)!;
}
