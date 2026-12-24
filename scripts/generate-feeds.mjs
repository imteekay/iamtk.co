// Generates per-section RSS feeds, llms.txt and .md twins of posts into public/.
// Run automatically before `next build` (see "prebuild" in package.json).
import fs from 'fs';
import path from 'path';

const root = process.cwd();
const content = path.join(root, 'content');
const dataDir = path.join(root, 'data');
const out = path.join(root, 'public');
const SITE = 'https://www.iamtk.co';
const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function readEntries(folder) {
  const dir = path.join(content, folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).flatMap((slug) => {
    const meta = path.join(dir, slug, 'en', 'metadata.json');
    if (!fs.existsSync(meta)) return [];
    const m = JSON.parse(fs.readFileSync(meta, 'utf8'));
    return [
      {
        slug,
        title: m.title,
        description: m.description ?? '',
        date: String(m.date).slice(0, 10),
        url: `${SITE}/${folder}/${slug}`,
      },
    ];
  });
}

function readJsonData(filename) {
  const filePath = path.join(dataDir, filename);
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeFeed(file, title, entries) {
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  const items = sorted
    .map(
      (e) => `  <item>
    <title>${esc(e.title)}</title>
    <link>${e.url}</link>
    <guid isPermaLink="true">${e.url}</guid>
    <pubDate>${new Date(e.date).toUTCString()}</pubDate>
    <description>${esc(e.description)}</description>
  </item>`,
    )
    .join('\n');
  fs.writeFileSync(
    path.join(out, file),
    `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>${esc(title)}</title>
  <link>${SITE}</link>
  <description>${esc(title)}</description>
${items}
</channel>
</rss>
`,
  );
}

const notes = readEntries('notes');
const microblog = readEntries('microblog');
const papers = readEntries('papers');
const rawUpdates = readJsonData('updates.json');
const syllabi = readJsonData('syllabi.json');

const updateFeedEntries = rawUpdates.map((u) => ({
  slug: u.id,
  title: `[${u.kind}] ${u.linkLabel ?? u.text.slice(0, 72)}`,
  description: u.text,
  date: String(u.date).slice(0, 10),
  url: u.href ? `${SITE}${u.href}` : `${SITE}/updates#${u.id}`,
}));

writeFeed('notes.xml', "TK's Notes & Lab Notebook", notes);
writeFeed('microblog.xml', "TK's Microblog", microblog);
writeFeed('papers.xml', "TK's Paper Readings", papers);
writeFeed('updates.xml', "TK's Research & Learning Updates", updateFeedEntries);

// .md twins for top-level posts: /<slug>.md
const posts = [];
for (const slug of fs.readdirSync(content)) {
  const mdx = path.join(content, slug, 'en', 'index.mdx');
  const meta = path.join(content, slug, 'en', 'metadata.json');
  if (!fs.existsSync(mdx) || !fs.existsSync(meta)) continue;
  const m = JSON.parse(fs.readFileSync(meta, 'utf8'));
  fs.writeFileSync(
    path.join(out, `${slug}.md`),
    `# ${m.title}\n\n${
      m.description ? `> ${m.description}\n\n` : ''
    }${fs.readFileSync(mdx, 'utf8')}`,
  );
  posts.push({ slug, title: m.title, description: m.description ?? '' });
}

const lines = [
  '# TK Kinoshita',
  '',
  '> Personal website about machine learning, mathematics, software engineering and science.',
  '',
  '## Posts (markdown)',
  ...posts.map(
    (p) =>
      `- [${p.title}](${SITE}/${p.slug}.md)${
        p.description ? `: ${p.description}` : ''
      }`,
  ),
  '',
  '## Paper Readings',
  ...papers.map(
    (p) =>
      `- [${p.title}](${p.url})${p.description ? `: ${p.description}` : ''}`,
  ),
  '',
  '## Reading Syllabi',
  `- [All Reading Syllabi](${SITE}/syllabi)`,
  ...syllabi.map(
    (s) => `- [${s.part}: ${s.title}](${SITE}/syllabi#${s.slug}): ${s.thesis}`,
  ),
  '',
  '## Notes & Lab Notebook',
  `- [All Notes & Lab Notebook](${SITE}/notes)`,
  ...notes.map(
    (n) =>
      `- [${n.title}](${n.url})${n.description ? `: ${n.description}` : ''}`,
  ),
  '',
  '## Updates',
  `- [Updates log](${SITE}/updates)`,
  '',
  '## Feeds',
  `- [All posts](${SITE}/rss.xml)`,
  `- [Updates](${SITE}/updates.xml)`,
  `- [Paper Readings](${SITE}/papers.xml)`,
  `- [Notes & Lab Notebook](${SITE}/notes.xml)`,
  `- [Microblog](${SITE}/microblog.xml)`,
  '',
];
fs.writeFileSync(path.join(out, 'llms.txt'), lines.join('\n'));
console.log(
  `feeds: ${notes.length} notes, ${microblog.length} microblog, ${papers.length} papers, ${updateFeedEntries.length} updates, ${syllabi.length} syllabi, ${posts.length} .md twins`,
);
