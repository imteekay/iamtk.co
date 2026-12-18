// The opening paragraphs (and lead image) of an outside page that can't be shown in
// a frame, extracted when the site is built (`yarn update:link-previews`) into
// public/link-previews/<id>.json, so a card can show some of the page itself.

export type Excerpt = { paragraphs: string[]; image?: string };

/** FNV-1a of the address. Same function as previewId() in the build script. */
export function previewId(href: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < href.length; i++) {
    h ^= href.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

const loading = new Map<string, Promise<Excerpt | null>>();
const ready = new Map<string, Excerpt | null>();

export function excerptFor(href: string): Promise<Excerpt | null> {
  if (!loading.has(href)) {
    loading.set(
      href,
      fetch(`/link-previews/${previewId(href)}.json`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
        .then((e: Excerpt | null) => {
          ready.set(href, e);
          return e;
        }),
    );
  }
  return loading.get(href)!;
}

export const excerptReady = (href: string) => ready.get(href);
