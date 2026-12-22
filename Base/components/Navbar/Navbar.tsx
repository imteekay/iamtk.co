import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import styled from '@emotion/styled';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useKBar } from 'kbar';

import { SettingsToggle } from 'Base/components/Settings';
import { mediaQuery } from 'Base/mediaQuery';

export const NAV_LINKS = [
  { href: '/writings', label: 'Writing' },
  { href: '/series', label: 'Series' },
  { href: '/projects', label: 'Projects' },
  { href: '/bookshelf', label: 'Bookshelf' },
  { href: '/commonplace', label: 'Commonplace' },
];

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  min-height: var(--navbar-height);
  padding: var(--space-3) var(--page-padding);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  background: var(--color-nav-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 10px;
  margin-left: -10px;
  border-radius: var(--radius);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--color-heading);
  text-decoration: none;
  flex-shrink: 0;
  user-select: none;
  transition: background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: var(--color-surface-hover);
    }
  }

  &:active {
    transform: scale(0.97);
  }

  span {
    transform: translateY(-1px);
  }
`;

const DesktopNav = styled.nav`
  display: none;

  ${mediaQuery.md} {
    display: block;
  }

  ul {
    display: flex;
    gap: var(--space-1);
    list-style: none;
    margin: 0;
    padding: 0;
  }
`;

const NavLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  height: 34px;
  padding: 0 var(--space-3);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  text-decoration: none;
  border-radius: var(--radius);
  user-select: none;
  transition: background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
      background-color: var(--color-surface-hover);
    }
  }

  &:active {
    transform: scale(0.98);
  }

  &[aria-current='page'] {
    color: var(--color-heading);
    background-color: var(--color-surface);
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;

const SearchTrigger = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-family: inherit;
  font-size: var(--text-xs);
  line-height: 1;
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;
  transition: background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
      background-color: var(--color-surface-hover);
      border-color: var(--color-border-strong);
    }
  }

  &:active {
    transform: scale(0.96);
  }

  kbd {
    font-family: inherit;
    font-size: inherit;
  }
`;

export const IconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  user-select: none;
  transition: background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
      background-color: var(--color-surface-hover);
      border-color: var(--color-border-strong);
    }
  }

  &:active {
    transform: scale(0.96);
  }
`;

const MenuButton = styled(IconButton)`
  ${mediaQuery.md} {
    display: none;
  }
`;

const Drawer = styled.nav`
  position: fixed;
  inset: var(--navbar-height) 0 0 0;
  z-index: 49;
  background: var(--color-bg);
  padding: var(--space-4) var(--page-padding);
  overflow-y: auto;

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li {
    border-bottom: 1px solid var(--color-border);
  }

  a {
    display: flex;
    align-items: center;
    min-height: 52px;
    padding: 0 var(--space-2);
    margin: 0 calc(-1 * var(--space-2));
    border-radius: var(--radius);
    font-size: 15px;
    color: var(--color-text-muted);
    text-decoration: none;
    transition: background-color var(--duration-fast) var(--ease-out),
      color var(--duration-fast) var(--ease-out);

    &:active {
      background-color: var(--color-surface-hover);
      color: var(--color-heading);
    }

    &[aria-current='page'] {
      color: var(--color-heading);
      font-weight: 600;
    }
  }

  ${mediaQuery.md} {
    display: none;
  }
`;

export const Navbar = () => {
  const { pathname, events } = useRouter();
  const { query } = useKBar();
  const [open, setOpen] = useState(false);
  const [modKey, setModKey] = useState('⌘');

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setModKey('Ctrl');
  }, []);

  useEffect(() => {
    const close = () => setOpen(false);
    events.on('routeChangeStart', close);
    return () => events.off('routeChangeStart', close);
  }, [events]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    // The header's links are navigation: no link preview popups (LinkPopup/links.ts).
    <Header data-preview-off>
      <Logo href="/" aria-label="TK — home">
        <span>tk</span>
      </Logo>
      <DesktopNav aria-label="Main">
        <ul>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <NavLink
                href={href}
                aria-current={isActive(pathname, href) ? 'page' : undefined}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </DesktopNav>
      <Actions>
        <SearchTrigger
          type="button"
          onClick={() => query.toggle()}
          aria-label={`Open command menu (${modKey}K)`}
        >
          <kbd>{modKey}</kbd>
          <kbd>K</kbd>
        </SearchTrigger>
        <SettingsToggle />
        <MenuButton
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <FontAwesomeIcon icon={open ? faTimes : faBars} size="sm" />
        </MenuButton>
      </Actions>
      {open && (
        <Drawer id="mobile-nav" aria-label="Main">
          <ul>
            <li>
              <Link
                href="/"
                aria-current={pathname === '/' ? 'page' : undefined}
              >
                Home
              </Link>
            </li>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(pathname, href) ? 'page' : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/experiments">Experiments</Link>
            </li>
            <li>
              <Link href="/microblog">Microblog</Link>
            </li>
            <li>
              <Link href="/support">Support</Link>
            </li>
          </ul>
        </Drawer>
      )}
    </Header>
  );
};
