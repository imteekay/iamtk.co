import Link from 'next/link';
import { FC } from 'react';

import { css } from '@emotion/css';
import { faLongArrowAltLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const iconStyle = css`
  margin-right: var(--space-2);
  transition: transform var(--duration-fast) var(--ease-out);
`;

const backLinkStyle = css`
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-size);
  margin-bottom: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  text-decoration: none;
  background: none;
  user-select: none;
  transition: color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
    }

    &:hover .${iconStyle} {
      transform: translateX(-2px);
    }
  }
`;

type BackLinkProps = {
  /** Parent page. Defaults to home. */
  href?: string;
  label?: string;
  /** Set to false to show no link preview popup. */
  preview?: boolean;
};

/** "← Parent" link shown above a page's title. */
export const BackLink: FC<BackLinkProps> = ({
  href = '/',
  label = 'Home',
  preview = true,
}) => (
  <Link
    href={href}
    data-testid="home-link"
    className={backLinkStyle}
    data-preview-off={preview ? undefined : true}
  >
    <FontAwesomeIcon icon={faLongArrowAltLeft} className={iconStyle} />
    {label}
  </Link>
);
