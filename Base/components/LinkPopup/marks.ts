// What a link says about where it goes, drawn after it (noghartt.dev's data-mark and
// data-icon; gwern.net's link icons): a well-known site's logo, or a small mark for
// the kind of thing it is. Links to this site get none. Shared by the server render
// of posts (PreviewLink) and by the links marked in the browser (markLinks).

const IMAGE = /\.(png|jpe?g|gif|webp|avif|svg)$/i;

/** Logos in public/icons (Simple Icons, CC0), by site. */
export function iconOf(url: URL): string | undefined {
  const h = url.hostname.replace(/^www\./, '');
  const on = (d: string) => h === d || h.endsWith(`.${d}`);
  if (on('twitter.com') || on('x.com')) return 'x';
  if (on('linkedin.com')) return 'linkedin';
  if (on('youtube.com') || h === 'youtu.be') return 'youtube';
  if (on('wikipedia.org')) return 'wikipedia';
  if (on('archlinux.org')) return 'archlinux';
  if (on('google.com')) return 'google';
  if (h === 'news.ycombinator.com') return 'ycombinator';
  if (h === 'dev.to') return 'devdotto';
  if (h.startsWith('amazon.')) return 'amazon';
  if (on('reddit.com')) return 'reddit';
  if (on('stackoverflow.com')) return 'stackoverflow';
  if (['mastodon.social', 'hachyderm.io', 'fosstodon.org'].includes(h)) {
    return 'mastodon';
  }
  if (h === 'bsky.app') return 'bluesky';
  if (on('medium.com')) return 'medium';
  if (on('substack.com')) return 'substack';
  if (h === 'arxiv.org') return 'arxiv';
  return undefined;
}

export const isImage = (url: URL) => IMAGE.test(url.pathname);
export const isPdf = (url: URL) => /\.pdf$/i.test(url.pathname);

/** The logo or the mark for an outside address; nothing for this site's pages. */
export function marksFor(
  href: string,
  origin?: string,
): { icon?: string; mark?: string } {
  let url: URL;
  try {
    url = new URL(href, origin || 'https://iamtk.co');
  } catch {
    return {};
  }
  if (!/^https?:$/.test(url.protocol)) return {};
  if (!/^https?:\/\//.test(href)) return {}; // relative: this site
  if (origin && url.origin === origin) return {};
  if (/^(www\.)?iamtk\.co$/.test(url.hostname)) return {};
  if (/(^|\.)github\.com$/.test(url.hostname)) return {}; // no icon or mark
  if (isPdf(url)) return { mark: 'PDF' };
  const icon = iconOf(url);
  if (icon) return { icon };
  if (isImage(url)) return { mark: 'IMG' };
  if (/(^|\.)vimeo\.com$/.test(url.hostname)) return { mark: '▶' };
  return { mark: '↗' };
}
