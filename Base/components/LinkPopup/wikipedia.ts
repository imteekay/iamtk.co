// Wikipedia (gwern.net's Wikipedia popups): its REST summary, which any site may read
// (CORS), gives a clean card at once: title, description, extract and a thumbnail.

export type WikiSummary = {
  title: string;
  description?: string;
  extract: string;
  thumbnail?: string;
  url: string;
};

/** The summary address for a `*.wikipedia.org/wiki/<title>` link. */
export function wikiApi(href: string): string | null {
  let u: URL;
  try {
    u = new URL(href);
  } catch {
    return null;
  }
  if (!/(^|\.)wikipedia\.org$/.test(u.hostname)) return null;
  const m = u.pathname.match(/^\/wiki\/(.+)$/);
  if (!m || /^(Special|File|Category|Talk|Help):/.test(m[1])) return null;
  return `https://${u.hostname}/api/rest_v1/page/summary/${m[1]}`;
}

const loading = new Map<string, Promise<WikiSummary | null>>();
const ready = new Map<string, WikiSummary | null>();

export function wikiSummary(href: string): Promise<WikiSummary | null> | null {
  const api = wikiApi(href);
  if (!api) return null;
  if (!loading.has(api)) {
    loading.set(
      api,
      fetch(api)
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((j) => {
          const s: WikiSummary = {
            title: j.title,
            description: j.description,
            extract: j.extract || '',
            thumbnail: j.thumbnail?.source,
            url: j.content_urls?.desktop?.page || href,
          };
          ready.set(api, s);
          return s;
        })
        .catch(() => {
          ready.set(api, null);
          return null;
        }),
    );
  }
  return loading.get(api)!;
}

/** The summary if it has arrived (undefined while on its way). */
export const wikiReady = (href: string) => {
  const api = wikiApi(href);
  return api ? ready.get(api) : null;
};
