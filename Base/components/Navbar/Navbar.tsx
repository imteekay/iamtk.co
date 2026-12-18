import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import styled from '@emotion/styled';
import { faBars, faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useKBar } from 'kbar';

import { SettingsToggle } from 'Base/components/Settings';
import { mediaQuery } from 'Base/mediaQuery';

export const NAV_LINKS = [
  { href: '/writings', label: 'Writing' },
  { href: '/series', label: 'Series' },
  { href: '/projects', label: 'Projects' },
  { href: '/bookshelf', label: 'Bookshelf' },
  { href: '/notes', label: 'Notes' },
  { href: '/commonplace', label: 'Commonplace' },
];

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

const Header = styled.header`
  position: relative;
  z-index: 50;
  min-height: var(--navbar-height);
  padding: var(--space-4) var(--page-padding);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
`;

const Logo = styled(Link)`
  font-weight: 700;
  font-size: 16px;
  text-decoration: none;
  border: 1px solid;
  padding: 8px 10px;
  color: var(--color-text);
  flex-shrink: 0;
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
  min-height: var(--tap-size);
  padding: 0 var(--space-2);
  font-size: 13px;
  color: var(--color-text-muted);
  text-decoration: none;
  border-radius: var(--radius);

  &:hover,
  &[aria-current='page'] {
    color: var(--color-text);
  }

  &[aria-current='page'] {
    text-decoration: underline;
    text-underline-offset: 6px;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;

export const IconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid;
  border-radius: 50%;
  background: none;
  color: var(--color-text);
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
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
    font-size: 16px;
    color: var(--color-text);
    text-decoration: none;
  }

  ${mediaQuery.md} {
    display: none;
  }
`;

export const Navbar = () => {
  const { pathname, events } = useRouter();
  const { query } = useKBar();
  const [open, setOpen] = useState(false);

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
    <Header>
      <Logo href="/" aria-label="TK — home">
        TK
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
        <IconButton
          type="button"
          onClick={() => query.toggle()}
          aria-label="Search (⌘K)"
          title="Search (⌘K)"
        >
          <FontAwesomeIcon icon={faSearch} size="sm" />
        </IconButton>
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
