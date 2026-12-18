import Link from 'next/link';
import { FC } from 'react';

import { css } from '@emotion/css';
import { faLongArrowAltLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const backLinkStyle = css`
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-size);
  margin-bottom: var(--space-2);
  color: var(--color-text);
  text-decoration: none;
  background: none;

  &:hover {
    text-decoration: underline;
  }
`;

const iconStyle = css`
  margin-right: var(--space-2);
`;

type BackLinkProps = {
  /** Parent page. Defaults to home. */
  href?: string;
  label?: string;
};

/** "← Parent" link shown above a page's title. */
export const BackLink: FC<BackLinkProps> = ({ href = '/', label = 'Home' }) => (
  <Link href={href} data-testid="home-link" className={backLinkStyle}>
    <FontAwesomeIcon icon={faLongArrowAltLeft} className={iconStyle} />
    {label}
  </Link>
);
