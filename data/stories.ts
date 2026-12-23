import { storiesInJapanMedia } from 'data/stories-in-japan-media';

export type StoryKind = 'travelogue' | 'narrative';

export type StoryConfig = {
  slug: string;
  kind: StoryKind;
  year: string;
  location?: string;
  photoCount?: number;
  bilingual?: boolean;
  excerpt?: string;
};

export const storiesConfig: StoryConfig[] = [
  {
    slug: 'stories-in-japan',
    kind: 'travelogue',
    year: '2019',
    location: 'Tokyo · Osaka · Kyoto · Nara',
    photoCount: Object.keys(storiesInJapanMedia).length,
    bilingual: true,
  },
  {
    slug: 'taking-a-break',
    kind: 'narrative',
    year: '2024',
  },
  {
    slug: 'on-leaving',
    kind: 'narrative',
    year: '2021',
    excerpt:
      'Notes on leaving a chapter behind, changing environments, and choosing what comes next.',
  },
  {
    slug: 'slow-living',
    kind: 'narrative',
    year: '2021',
    excerpt:
      'Stepping back from constant urgency to live with more intention, curiosity, and room to breathe.',
  },
];

export const storySlugs = new Set(storiesConfig.map((story) => story.slug));

export const isStorySlug = (slug: string): boolean => storySlugs.has(slug);
