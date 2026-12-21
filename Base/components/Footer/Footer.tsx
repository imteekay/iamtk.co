/* eslint-disable @next/next/no-html-link-for-pages */
import Link from 'next/link';
import { FC, ReactNode } from 'react';

import styled from '@emotion/styled';

interface NewTabLinkProps {
  children: ReactNode;
  href: string;
}

const StyledFooter = styled.footer`
  max-width: var(--content-width);
  padding: 0 var(--page-padding);
`;

const NewTabLink = ({ children, href }: NewTabLinkProps) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

export const Footer: FC = () => (
  <StyledFooter id="footer" className="footer" data-preview-off>
    <div className="footer-left">
      Copyright &copy; {new Date().getFullYear()} TK
    </div>
    <div className="footer-right">
      <nav aria-label="Footer">
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/writings">Writing</Link>
          </li>
          <li>
            <Link href="/support">Support</Link>
          </li>
          <li>
            <NewTabLink href="https://github.com/imteekay/iamtk.co">
              Code
            </NewTabLink>
          </li>
          <li>
            <NewTabLink href="/rss.xml">RSS</NewTabLink>
          </li>
        </ul>
      </nav>
    </div>
  </StyledFooter>
);
