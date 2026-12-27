export type Topic = {
  slug: string;
  name: string;
  description: string;
  color: string;
  icon: string;
};

export const topics: Topic[] = [
  {
    slug: 'software',
    name: 'Software',
    description: 'Craft, architecture and the engineering of useful things.',
    color: 'var(--color-topic-software)',
    icon: '💻',
  },
  {
    slug: 'learning',
    name: 'Learning',
    description: 'How to acquire, retain and apply knowledge faster.',
    color: 'var(--color-topic-learning)',
    icon: '🧠',
  },
  {
    slug: 'productivity',
    name: 'Productivity',
    description: 'Systems that turn effort into meaningful output.',
    color: 'var(--color-topic-productivity)',
    icon: '⚙️',
  },
  {
    slug: 'health',
    name: 'Health',
    description: 'Sleep, movement and the body as the base of everything.',
    color: 'var(--color-topic-health)',
    icon: '❤️',
  },
  {
    slug: 'nutrition',
    name: 'Nutrition',
    description: 'What to eat and when, to fuel body and mind.',
    color: 'var(--color-topic-nutrition)',
    icon: '🥗',
  },
  {
    slug: 'freedom',
    name: 'Freedom',
    description: 'Autonomy over time, money, place and choices.',
    color: 'var(--color-topic-freedom)',
    icon: '🕊️',
  },
  {
    slug: 'problem-solving',
    name: 'Problem solving',
    description: 'Frameworks to break down and crack hard problems.',
    color: 'var(--color-topic-problem-solving)',
    icon: '🧩',
  },
  {
    slug: 'research',
    name: 'Research',
    description: 'Finding, evaluating and synthesizing evidence.',
    color: 'var(--color-topic-research)',
    icon: '🔬',
  },
  {
    slug: 'mastery',
    name: 'Mastery',
    description: 'Deliberate practice and the long road to excellence.',
    color: 'var(--color-topic-mastery)',
    icon: '🏔️',
  },
  {
    slug: 'focus',
    name: 'Focus',
    description: 'Attention as the scarcest resource, and how to protect it.',
    color: 'var(--color-topic-focus)',
    icon: '🎯',
  },
  {
    slug: 'decision',
    name: 'Decision',
    description: 'Thinking clearly under uncertainty and choosing well.',
    color: 'var(--color-topic-decision)',
    icon: '⚖️',
  },
  {
    slug: 'purpose',
    name: 'Purpose',
    description: 'Meaning, values and why any of this matters.',
    color: 'var(--color-topic-purpose)',
    icon: '🧭',
  },
  {
    slug: 'wealth',
    name: 'Wealth',
    description: 'Building assets, leverage and financial independence.',
    color: 'var(--color-topic-wealth)',
    icon: '💰',
  },
  {
    slug: 'discipline',
    name: 'Discipline',
    description: 'Showing up consistently, regardless of mood.',
    color: 'var(--color-topic-discipline)',
    icon: '🔥',
  },
  {
    slug: 'goals',
    name: 'Goals',
    description:
      'Choosing what to aim at, and letting the target filter the rest.',
    color: 'var(--color-topic-goals)',
    icon: '🏁',
  },
  {
    slug: 'communication',
    name: 'Communication',
    description: 'Turning thoughts into words other people can follow.',
    color: 'var(--color-topic-communication)',
    icon: '💬',
  },
];

export const topicsBySlug: Record<string, Topic> = Object.fromEntries(
  topics.map((topic) => [topic.slug, topic]),
);
