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
  backdropFilter: 'blur(6px)',
  WebkitBackdropFilter: 'blur(6px)',
  zIndex: 2000,
  boxSizing: 'border-box',
};

const animatorStyle: CSSProperties = {
  background: 'var(--color-bg)',
  maxWidth: '580px',
  width: '100%',
  color: 'var(--color-text)',
  border: '1px solid var(--color-border-strong)',
  borderRadius: 'var(--radius)',
  boxShadow: 'var(--shadow-float)',
  overflow: 'hidden',
};

const searchStyle: CSSProperties = {
  padding: '14px 16px',
  fontSize: '15px',
  fontFamily: 'inherit',
  width: '100%',
  boxSizing: 'border-box',
  outline: 'none',
  border: 'none',
  margin: 0,
  background: 'var(--color-bg)',
  color: 'var(--color-heading)',
  borderBottom: '1px solid var(--color-border)',
};

const footerStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '8px 16px',
  borderTop: '1px solid var(--color-border)',
  background: 'var(--color-surface)',
  color: 'var(--color-text-muted)',
  fontSize: '11px',
  userSelect: 'none',
};

const footerHintGroupStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '12px',
};

const footerKbdStyle: CSSProperties = {
  padding: '1px 5px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--color-border)',
  background: 'var(--color-bg)',
  color: 'var(--color-text)',
  fontFamily: 'inherit',
  fontSize: '10px',
  marginRight: '4px',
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
        id: 'papers',
        name: 'Paper Reading',
        shortcut: ['g', 'r'],
        keywords: 'papers reading ml research arxiv notes summaries',
        section: 'Go To',
        perform: () => router.push('/papers'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'syllabi',
        name: 'Reading Syllabi',
        shortcut: ['g', 'y'],
        keywords: 'syllabi curriculum study paths reading tracks ml learning',
        section: 'Go To',
        perform: () => router.push('/syllabi'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'updates',
        name: 'Updates',
        shortcut: ['g', 'u'],
        keywords: 'updates news changelog research log milestones',
        section: 'Go To',
        perform: () => router.push('/updates'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'stories',
        name: 'Stories',
        shortcut: ['g', 'o'],
        keywords: 'go-stories travel journal japan personal photo essays',
        section: 'Go To',
        perform: () => router.push('/stories'),
        icon: <Icon src="/pencil.svg" />,
      },
      {
        id: 'library',
        name: 'Library',
        shortcut: ['g', 'l'],
        keywords: 'go-library bookshelf commonplace habits essays learning',
        section: 'Go To',
        perform: () => router.push('/library'),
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
        name: 'Notes & Lab Notebook',
        shortcut: ['g', 'n'],
        keywords:
          'machine learning research experiments notes lab notebook derivations reproductions',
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
        id: 'kaggle',
        name: 'Kaggle',
        shortcut: ['f', 'k'],
        keywords: 'go-kaggle ml notebooks datasets',
        section: 'Social',
        perform: () =>
          window.open('https://www.kaggle.com/iamteekay', '_blank'),
        icon: <Icon src="/kaggle.svg" />,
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
    <KBarProvider
      actions={actions}
      options={{ animations: { enterMs: 80, exitMs: 60 } }}
    >
      <KBarPortal>
        <KBarPositioner style={positionerStyle}>
          <KBarAnimator style={animatorStyle}>
            <KBarSearch style={searchStyle} />
            <RenderResults />
            <div style={footerStyle} aria-hidden="true">
              <span style={footerHintGroupStyle}>
                <span>
                  <kbd style={footerKbdStyle}>↑↓</kbd>navigate
                </span>
                <span>
                  <kbd style={footerKbdStyle}>↵</kbd>open
                </span>
              </span>
              <span>
                <kbd style={footerKbdStyle}>esc</kbd>close
              </span>
            </div>
          </KBarAnimator>
        </KBarPositioner>
      </KBarPortal>
      {children}
    </KBarProvider>
  );
};
