import { useRouter } from 'next/router';
import { FC, CSSProperties, PropsWithChildren, useMemo } from 'react';

import {
  KBarAnimator,
  KBarProvider,
  KBarPortal,
  KBarPositioner,
  KBarSearch,
} from 'kbar';
import { useTheme } from 'next-themes';

import { Icon } from './Icon';
import { RenderResults } from './RenderResults';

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
  borderRadius: 'var(--radius)',
  overflow: 'hidden',
};

const searchStyle: CSSProperties = {
  padding: '12px 16px',
  fontSize: '15px',
  fontFamily: 'inherit',
  width: '100%',
  boxSizing: 'border-box',
  outline: 'none',
  border: 'none',
  margin: 0,
  background: 'var(--color-surface)',
  color: 'var(--color-text)',
  borderBottom: '1px solid var(--color-border)',
};

export const SearchBar: FC<PropsWithChildren<unknown>> = ({ children }) => {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const actions = useMemo(
    () => [
      {
        id: 'home',
        name: 'Home',
        shortcut: ['g', 'h'],
        keywords: 'go-home index start',
        section: 'Go To',
        perform: () => router.push('/'),
        icon: <Icon src="/home.svg" />,
      },
      {
        id: 'writings',
        name: 'Writing',
        shortcut: ['g', 'w'],
        keywords: 'go-writings articles essays posts blog',
        section: 'Go To',
        perform: () => router.push('/writings'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'series',
        name: 'Series',
        shortcut: ['g', 's'],
        keywords: 'go-series tracks learning',
        section: 'Go To',
        perform: () => router.push('/series'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'projects',
        name: 'Projects',
        shortcut: ['g', 'p'],
        keywords: 'go-projects work',
        section: 'Go To',
        perform: () => router.push('/projects'),
        icon: <Icon src="/lightbulb.svg" />,
      },
      {
        id: 'habit-tracker',
        name: 'Habit Tracker',
        shortcut: ['g', 't'],
        keywords: 'habits calendar streaks daily',
        section: 'Go To',
        perform: () => router.push('/habit-tracker'),
        icon: <Icon src="/lightbulb.svg" />,
      },
      {
        id: 'commonplace',
        name: 'Commonplace Book',
        shortcut: ['g', 'c'],
        keywords: 'notes quotes ideas books resources',
        section: 'Go To',
        perform: () => router.push('/commonplace'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'bookshelf',
        name: 'Bookshelf',
        shortcut: ['g', 'b'],
        keywords: 'books reading reviews',
        section: 'Go To',
        perform: () => router.push('/bookshelf'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'notes',
        name: 'Notes',
        keywords: 'rough notes evergreen',
        section: 'More',
        perform: () => router.push('/notes'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'microblog',
        name: 'Microblog',
        keywords: 'short thoughts updates',
        section: 'More',
        perform: () => router.push('/microblog'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'tags',
        name: 'Tags',
        keywords: 'topics archive categories',
        section: 'More',
        perform: () => router.push('/tags'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'experiments',
        name: 'Experiments',
        keywords: 'demos prototypes graph',
        section: 'More',
        perform: () => router.push('/experiments'),
        icon: <Icon src="/lightbulb.svg" />,
      },
      {
        id: 'support',
        name: 'Support',
        keywords: 'sponsor patreon kofi',
        section: 'More',
        perform: () => router.push('/support'),
        icon: <Icon src="/home.svg" />,
      },
      {
        id: 'toggle-theme',
        name: `Switch to ${resolvedTheme === 'light' ? 'Dark' : 'Light'} Theme`,
        shortcut: ['t', 'm'],
        keywords: 'theme dark light mode appearance',
        section: 'Preferences',
        perform: () => setTheme(resolvedTheme === 'light' ? 'dark' : 'light'),
        icon: <Icon src="/lightbulb.svg" />,
      },
      {
        id: 'github',
        name: 'Github',
        shortcut: ['f', 'g'],
        keywords: 'go-github code',
        section: 'Social',
        perform: () => window.open('https://github.com/imteekay', '_blank'),
        icon: <Icon src="/github.svg" />,
      },
      {
        id: 'twitter',
        name: 'Twitter',
        shortcut: ['f', 't'],
        keywords: 'go-twitter x',
        section: 'Social',
        perform: () =>
          window.open('https://twitter.com/wordsofteekay', '_blank'),
        icon: <Icon src="/twitter.svg" />,
      },
    ],
    [router, resolvedTheme, setTheme],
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
