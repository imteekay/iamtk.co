import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import styled from '@emotion/styled';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { motion } from 'framer-motion';

import { SettingsToggle } from 'Base/components/Settings';
import { mediaQuery } from 'Base/mediaQuery';
import { MOTION_DURATION, MOTION_EASE_OUT } from 'src/design-system';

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
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 10px;
  margin-left: -10px;
  border-radius: var(--radius);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--color-heading);
  text-decoration: none;
  flex-shrink: 0;
  transition: background-color var(--duration-fast) var(--ease-out);

  &:hover {
    background-color: var(--color-surface-hover);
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
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 var(--space-3);
  font-size: 13px;
  color: var(--color-text-muted);
  text-decoration: none;
  border-radius: var(--radius);
  transition: background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);

  &:hover {
    color: var(--color-text);
    background-color: var(--color-surface-hover);
  }

  &[aria-current='page'] {
    color: var(--color-text);
  }
`;

const ActiveIndicator = styled(motion.span)`
  position: absolute;
  left: var(--space-3);
  right: var(--space-3);
  bottom: 4px;
  height: 2px;
  border-radius: 1px;
  background: var(--color-accent);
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
  border: 1px solid var(--color-border-strong);
  border-radius: 50%;
  background: none;
  color: var(--color-text);
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  transition: background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);

  &:hover {
    background-color: var(--color-surface-hover);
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
    // The header's links are navigation: no link preview popups (LinkPopup/links.ts).
    <Header data-preview-off>
      <Logo href="/" aria-label="TK — home">
        <span>tk</span>
      </Logo>
      <DesktopNav aria-label="Main">
        <ul>
          {NAV_LINKS.map(({ href, label }) => {
            const active = isActive(pathname, href);
            return (
              <li key={href}>
                <NavLink href={href} aria-current={active ? 'page' : undefined}>
                  {label}
                  {active && (
                    <ActiveIndicator
                      layoutId="nav-active-indicator"
                      transition={{
                        duration: MOTION_DURATION.fast,
                        ease: MOTION_EASE_OUT,
                      }}
                    />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </DesktopNav>
      <Actions>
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
          </ul>
        </Drawer>
      )}
    </Header>
  );
};
