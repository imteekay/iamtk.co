import { useRouter } from 'next/router';
import { FC, CSSProperties, useMemo } from 'react';

import {
  KBarAnimator,
  KBarProvider,
  KBarPortal,
  KBarPositioner,
  KBarSearch,
} from 'kbar';

import { Icon } from './Icon';
import { RenderResults } from './RenderResults';
import { seriesList } from 'Home/components/Series/seriesList';
import { postsList } from 'Home/components/Writings/postsList';

const SECTIONS = [
  { id: 'series', name: 'Series', href: '/series' },
  { id: 'bookshelf', name: 'Bookshelf', href: '/bookshelf' },
  { id: 'notes', name: 'Notes', href: '/notes' },
  { id: 'commonplace', name: 'Commonplace Book', href: '/commonplace' },
  { id: 'microblog', name: 'Microblog', href: '/microblog' },
  { id: 'experiments', name: 'Experiments', href: '/experiments' },
  { id: 'habit-tracker', name: 'Habit Tracker', href: '/habit-tracker' },
  { id: 'tags', name: 'Tags', href: '/tags' },
  { id: 'support', name: 'Support', href: '/support' },
];

const positionerStyle: CSSProperties = {
  position: 'fixed',
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center',
  width: '100%',
  inset: '0px',
  padding: '14vh 16px 16px',
  background: 'var(--color-overlay)',
  zIndex: 200,
  boxSizing: 'border-box',
};

const animatorStyle: CSSProperties = {
  background: 'var(--color-surface)',
  maxWidth: '600px',
  width: '100%',
  color: 'var(--color-text)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
  overflow: 'hidden',
};

const searchStyle: CSSProperties = {
  padding: '12px 16px',
  fontSize: '16px',
  width: '100%',
  boxSizing: 'border-box',
  outline: 'none',
  border: 'none',
  margin: 0,
  background: 'var(--color-surface)',
  color: 'var(--color-text)',
  borderBottom: '1px solid var(--color-border)',
};

export const SearchBar: FC = ({ children }) => {
  const router = useRouter();
  const actions = useMemo(
    () => [
      {
        id: 'home',
        name: 'Home',
        shortcut: ['g', 'h'],
        keywords: 'go-home',
        section: 'Go To',
        perform: () => router.push('/'),
        icon: <Icon src="/home.svg" />,
      },
      {
        id: 'writings',
        name: 'Writings',
        shortcut: ['g', 'w'],
        keywords: 'go-writings',
        section: 'Go To',
        perform: () => router.push('/writings'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'projects',
        name: 'Projects',
        shortcut: ['g', 'p'],
        keywords: 'go-projects',
        section: 'Go To',
        perform: () => router.push('/projects'),
        icon: <Icon src="/lightbulb.svg" />,
      },
      ...SECTIONS.map(({ id, name, href }) => ({
        id,
        name,
        keywords: `go-${id}`,
        section: 'Go To',
        perform: () => router.push(href),
      })),
      ...seriesList.map(({ link, title, description }) => ({
        id: `series:${link}`,
        name: title,
        keywords: description,
        section: 'Series',
        perform: () => router.push(link),
      })),
      ...postsList.map(({ link, title }) => ({
        id: `post:${link}`,
        name: title,
        section: 'Writing',
        perform: () => router.push(link),
      })),
      {
        id: 'github',
        name: 'Github',
        shortcut: ['f', 'g'],
        keywords: 'go-github',
        section: 'Social',
        perform: () => window.open('https://github.com/imteekay', '_blank'),
        icon: <Icon src="/github.svg" />,
      },
      {
        id: 'twitter',
        name: 'Twitter',
        shortcut: ['f', 't'],
        keywords: 'go-twitter',
        section: 'Social',
        perform: () =>
          window.open('https://twitter.com/wordsofteekay', '_blank'),
        icon: <Icon src="/twitter.svg" />,
      },
    ],
    [router],
  );

  return (
    <KBarProvider actions={actions}>
      <KBarPortal>
        <KBarPositioner>
          <div style={positionerStyle}>
            <KBarAnimator style={animatorStyle}>
              <KBarSearch style={searchStyle} />
              <RenderResults />
            </KBarAnimator>
          </div>
        </KBarPositioner>
      </KBarPortal>
      {children}
    </KBarProvider>
  );
};
