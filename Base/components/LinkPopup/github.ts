// GitHub refuses frames, but its API and raw files can be read from any site, so a
// GitHub link shows what it points at: a repository (like its page: numbers, root
// files, README), a file's code (linked lines marked), a commit's, pull request's or
// comparison's diff, an issue, a gist. Ported from noghartt/blog's garden.js.
// Unauthenticated: GitHub allows 60 API requests an hour per reader.

const GH = 'https://api.github.com';
const ghHTML = 'application/vnd.github.html+json';

// Answers are kept in the reader's browser, so a page seen again costs nothing.
// Fresh for an hour; then asked again with the ETag, and GitHub doesn't count a
// "not modified" (304) against the hourly limit. When GitHub says no (the limit,
// a hiccup), a kept answer is better than none, however old.
const CACHE = 'lp-gh:';
const FRESH = 60 * 60 * 1000;
type Kept = { etag?: string; body: string; t: number };

const readKept = (key: string): Kept | null => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null');
  } catch {
    return null;
  }
};
const keep = (key: string, value: Kept) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Full: forget the kept GitHub answers and try once more.
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(CACHE))
        .forEach((k) => localStorage.removeItem(k));
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable (private mode): just don't keep it.
    }
  }
};

async function getText(url: string, accept?: string): Promise<string> {
  const key = `${CACHE}${accept || ''} ${url}`;
  const kept = readKept(key);
  if (kept && Date.now() - kept.t < FRESH) return kept.body;
  const headers: Record<string, string> = {};
  if (accept) headers.Accept = accept;
  if (kept?.etag) headers['If-None-Match'] = kept.etag;
  let r: Response;
  try {
    r = await fetch(url, { headers });
  } catch (e) {
    if (kept) return kept.body;
    throw e;
  }
  if (r.status === 304 && kept) {
    keep(key, { ...kept, t: Date.now() });
    return kept.body;
  }
  if (r.ok) {
    const body = await r.text();
    keep(key, {
      etag: r.headers.get('etag') || undefined,
      body,
      t: Date.now(),
    });
    return body;
  }
  if (kept) return kept.body;
  throw new Error(`${r.status}`);
}

const get = (url: string, accept?: string) =>
  getText(url, accept).then((text) => ({
    text: () => Promise.resolve(text),
    json: () => Promise.resolve(JSON.parse(text)),
  }));
type Json = any;
const ghJSON = (
  path: string,
  accept = 'application/vnd.github+json',
): Promise<Json> => get(GH + path, accept).then((r) => r.json());

const esc = (s: string) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!),
  );

// Addresses from GitHub's data become links only if they are http(s): a
// `javascript:` address would run in this site if clicked.
const safeHref = (url: string) => {
  try {
    const u = new URL(url, location.href);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null;
  } catch {
    return null;
  }
};

const el = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
) => {
  const n = document.createElement(tag);
  if (className) n.className = className;
  if (text != null) n.textContent = text;
  return n;
};

function codeView(text: string, lines: [number, number] | null) {
  const pre = el('pre', 'lp-code');
  text
    .replace(/\n$/, '')
    .split('\n')
    .slice(0, 3000)
    .forEach((line, i) => {
      const row = el('span', 'ln', `${line}\n`);
      row.dataset.n = String(i + 1);
      if (lines && i + 1 >= lines[0] && i + 1 <= lines[1]) {
        row.classList.add('is-hl');
      }
      pre.append(row);
    });
  return pre;
}

function diffView(files: Json[], title?: string) {
  const box = el('div', 'lp-diff');
  if (title) box.append(el('div', 'lp-diff-title', title));
  for (const f of (files || []).slice(0, 60)) {
    const head = el('div', 'lp-diff-file', f.filename);
    head.append(' ', el('span', 'lp-mono', `+${f.additions} −${f.deletions}`));
    box.append(head);
    if (!f.patch) continue;
    const pre = el('pre', 'lp-code is-diff');
    for (const line of (f.patch as string).split('\n')) {
      const kind = line.startsWith('+')
        ? 'add'
        : line.startsWith('-')
        ? 'del'
        : line.startsWith('@@')
        ? 'hunk'
        : '';
      pre.append(el('span', kind, `${line}\n`));
    }
    box.append(pre);
  }
  return box;
}

function gistView(g: Json) {
  const box = el('div', 'lp-diff');
  for (const f of Object.values(g.files || {}) as Json[]) {
    box.append(
      el('div', 'lp-diff-file', f.filename),
      codeView(f.content || '', null),
    );
  }
  return box;
}

// GitHub's own rendering (READMEs, issues), already sanitized by GitHub, in a frame
// that may not run scripts, in the site's current colours.
const ghDoc = (html: string, base: string) => {
  const light = document.documentElement.dataset.theme === 'light';
  const fg = light ? '#24292f' : '#e6edf3';
  const bg = light ? '#ffffff' : '#0d1117';
  const subtle = light ? '#f6f8fa' : '#161b22';
  const border = light ? '#d0d7de' : '#30363d';
  return (
    `<!doctype html><meta charset="utf-8"><base href="${esc(
      base,
    )}" target="_blank">` +
    `<style>body{font:14px/1.6 Menlo,ui-monospace,monospace;color:${fg};background:${bg};margin:0;padding:14px 20px}` +
    `img{max-width:100%;height:auto}a{color:${fg}}h1,h2,h3{line-height:1.25}h1{font-size:22px}h2{font-size:18px}` +
    'a.anchor,.octicon{display:none}.markdown-heading{display:block}' +
    `pre{font-size:12.5px;background:${subtle};border:1px solid ${border};padding:12px 14px;overflow:auto}` +
    `code{font-size:.9em}table{border-collapse:collapse}td,th{border:1px solid ${border};padding:4px 8px}</style>` +
    html
  );
};

function htmlView(html: string, base: string) {
  const frame = el('iframe', 'lp-frame');
  frame.setAttribute('sandbox', 'allow-popups allow-popups-to-escape-sandbox');
  frame.srcdoc = ghDoc(html, base);
  return frame;
}

function filesView(files: Json[]) {
  const list = el('ul', 'lp-files');
  const sorted = [...(Array.isArray(files) ? files : [])].sort(
    (a, b) =>
      (a.type === 'dir' ? 0 : 1) - (b.type === 'dir' ? 0 : 1) ||
      a.name.localeCompare(b.name),
  );
  for (const f of sorted) {
    const li = el('li');
    const href = safeHref(f.html_url);
    const name = f.type === 'dir' ? `${f.name}/` : f.name;
    if (href) {
      const a = el('a', undefined, name);
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      li.append(a);
    } else li.append(el('span', undefined, name));
    list.append(li);
  }
  return list;
}

// GitHub's API refused (usually its hourly limit) and nothing was kept: the README
// from raw.githubusercontent.com, which has no such limit, as Markdown made HTML
// here (raw HTML in it is escaped, and it is shown in a frame that runs no scripts).
async function rawReadme(repo: string): Promise<HTMLElement> {
  const base = `https://raw.githubusercontent.com/${repo}/HEAD/`;
  let md = '';
  for (const name of ['README.md', 'readme.md', 'README.markdown', 'README']) {
    try {
      md = await getText(base + name);
      break;
    } catch {
      // try the next name
    }
  }
  if (!md) throw new Error('no readme');
  const [{ micromark }, { gfm, gfmHtml }] = await Promise.all([
    import('micromark'),
    import('micromark-extension-gfm'),
  ]);
  const html = micromark(md, {
    extensions: [gfm()],
    htmlExtensions: [gfmHtml()],
  });
  return repoView({ full_name: repo, offline: true }, [], html, base);
}

function repoView(info: Json, files: Json[], readme: string, base: string) {
  const box = el('div', 'lp-repo');
  const card = el('div', 'lp-card');
  card.append(el('span', 'lp-card-title', info.full_name));
  if (info.description)
    card.append(el('span', 'lp-card-text', info.description));
  const facts = info.offline
    ? ['README · GitHub details unavailable right now']
    : [
        `★ ${info.stargazers_count}`,
        `${info.forks_count} forks`,
        info.language,
        info.license && info.license.spdx_id !== 'NOASSERTION'
          ? info.license.spdx_id
          : null,
        info.pushed_at
          ? `updated ${String(info.pushed_at).slice(0, 10)}`
          : null,
      ].filter(Boolean);
  card.append(el('span', 'lp-card-meta', facts.join(' · ')));
  if (info.topics?.length)
    card.append(el('span', 'lp-card-meta', info.topics.join(' · ')));
  box.append(card);
  if (Array.isArray(files) && files.length) box.append(filesView(files));
  if (readme) {
    const frame = el('iframe', 'lp-readme');
    // Same origin so the popup can size it to its text; no scripts run in it.
    frame.setAttribute(
      'sandbox',
      'allow-same-origin allow-popups allow-popups-to-escape-sandbox',
    );
    frame.srcdoc = ghDoc(readme, base);
    box.append(frame);
  }
  return box;
}

// A README frame as tall as its text, so the popup scrolls as one page.
export function fitReadme(frame: HTMLIFrameElement) {
  const fit = () => {
    try {
      const h = frame.contentDocument?.documentElement.scrollHeight;
      if (h) frame.style.height = `${h}px`;
    } catch {
      // not readable
    }
  };
  frame.addEventListener('load', () => {
    fit();
    // Images and fonts arrive after the text.
    setTimeout(fit, 800);
    setTimeout(fit, 2500);
  });
}

export type Provider = {
  label: string;
  wide: boolean;
  load: () => Promise<HTMLElement>;
};

export function github(href: string): Provider | null {
  let u: URL;
  try {
    u = new URL(href);
  } catch {
    return null;
  }
  const parts = u.pathname.split('/').filter(Boolean);
  if (u.hostname === 'gist.github.com' && parts.length) {
    const id = parts[parts.length - 1];
    return {
      label: `gist ${id.slice(0, 8)}`,
      wide: true,
      load: () => ghJSON(`/gists/${id}`).then(gistView),
    };
  }
  if (u.hostname !== 'github.com' && u.hostname !== 'www.github.com')
    return null;
  const [o, r, kind, ...rest] = parts;
  if (!o || !r) return null;
  const repo = `${o}/${r}`;
  const web = `https://github.com/${repo}/`;
  if (!kind) {
    return {
      label: repo,
      wide: false,
      load: () =>
        Promise.all([
          ghJSON(`/repos/${repo}`),
          ghJSON(`/repos/${repo}/contents/`).catch(() => []),
          get(`${GH}/repos/${repo}/readme`, 'application/vnd.github.html')
            .then((x) => x.text())
            .catch(() => ''),
        ])
          .then(([info, files, readme]) =>
            repoView(info, files, readme, `${web}blob/HEAD/`),
          )
          .catch(() => rawReadme(repo)),
    };
  }
  if (kind === 'tree' && rest.length >= 1) {
    const [ref, ...path] = rest;
    return {
      label: `${repo}/${decodeURIComponent(path.join('/'))}`,
      wide: false,
      load: () =>
        ghJSON(
          `/repos/${repo}/contents/${path.join('/')}?ref=${encodeURIComponent(
            ref,
          )}`,
        ).then(filesView),
    };
  }
  if (kind === 'blob' && rest.length >= 2) {
    const [ref, ...path] = rest;
    const m = u.hash.match(/^#L(\d+)(?:-L(\d+))?$/);
    const lines: [number, number] | null = m ? [+m[1], +(m[2] || m[1])] : null;
    return {
      label: `${repo}/${decodeURIComponent(path.join('/'))}`,
      wide: true,
      load: () =>
        get(
          `https://raw.githubusercontent.com/${repo}/${ref}/${path.join('/')}`,
        )
          .then((x) => x.text())
          .then((t) => codeView(t, lines)),
    };
  }
  if (kind === 'commit' && rest[0]) {
    return {
      label: `${repo}@${rest[0].slice(0, 7)}`,
      wide: true,
      load: () =>
        ghJSON(`/repos/${repo}/commits/${rest[0]}`).then((c) =>
          diffView(c.files, c.commit.message.split('\n')[0]),
        ),
    };
  }
  if (kind === 'pull' && rest[0]) {
    return {
      label: `${repo}#${rest[0]}`,
      wide: true,
      load: () =>
        Promise.all([
          ghJSON(`/repos/${repo}/pulls/${rest[0]}`),
          ghJSON(`/repos/${repo}/pulls/${rest[0]}/files?per_page=100`),
        ]).then(([pr, files]) => diffView(files, pr.title)),
    };
  }
  if (kind === 'compare' && rest.length) {
    return {
      label: `${repo} ${rest.join('/')}`,
      wide: true,
      load: () =>
        ghJSON(`/repos/${repo}/compare/${rest.join('/')}`).then((c) =>
          diffView(c.files),
        ),
    };
  }
  if (kind === 'issues' && rest[0]) {
    return {
      label: `${repo}#${rest[0]}`,
      wide: false,
      load: () =>
        ghJSON(`/repos/${repo}/issues/${rest[0]}`, ghHTML).then((i) =>
          htmlView(`<h1>${esc(i.title)}</h1>${i.body_html || ''}`, web),
        ),
    };
  }
  return null;
}

// Each address is loaded once; every popup gets a copy of the view.
const shown = new Map<string, Promise<HTMLElement | null>>();
const done = new Map<string, HTMLElement | null>();

export function githubContent(
  href: string,
): Promise<HTMLElement | null> | null {
  const prov = github(href);
  if (!prov) return null;
  if (!shown.has(href)) {
    shown.set(
      href,
      prov
        .load()
        .then((n) => {
          done.set(href, n);
          return n;
        })
        .catch(() => {
          done.set(href, null);
          return null;
        }),
    );
  }
  return shown.get(href)!;
}

/** The view if it has already arrived (undefined while on its way). */
export const githubReady = (href: string) => done.get(href);
