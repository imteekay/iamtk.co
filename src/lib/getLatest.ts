import fs from 'fs';
import path from 'path';

import { postsList } from 'Home/components/Writings/postsList';

export type LatestType = 'post' | 'note' | 'microblog' | 'paper';

export type LatestItem = {
  type: LatestType;
  title: string;
  link: string;
  datetime: string;
};

function readFolder(
  folder: 'notes' | 'microblog' | 'papers',
  type: LatestType,
) {
  const dir = path.join(process.cwd(), 'content', folder);
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir).flatMap((slug): LatestItem[] => {
    const file = path.join(dir, slug, 'en', 'metadata.json');
    if (!fs.existsSync(file)) return [];
    const { title, date } = JSON.parse(fs.readFileSync(file, 'utf8'));
    return [
      {
        type,
        title,
        link: `/${folder}/${slug}`,
        datetime: String(date).slice(0, 10),
      },
    ];
  });
}

/** Most recent items across posts, notes and microblog, newest first. */
export function getLatest(limit = 6): LatestItem[] {
  const posts: LatestItem[] = postsList.map((post) => ({
    type: 'post',
    title: post.title,
    link: post.link,
    datetime: post.datetime,
  }));

  return [
    ...posts,
    ...readFolder('papers', 'paper'),
    ...readFolder('notes', 'note'),
    ...readFolder('microblog', 'microblog'),
  ]
    .sort((a, b) => b.datetime.localeCompare(a.datetime))
    .slice(0, limit);
}
