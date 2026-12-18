import Image from 'next/image';
import { FC } from 'react';

import { css } from '@emotion/css';

const iconStyle = css`
  border: 1px solid var(--color-text);
  border-radius: 50px;
  padding: 8px;
  display: flex;
  color: var(--color-text);

  /* The icon images are white; give them a dark backing in light mode. */
  html[data-theme='light'] & {
    background: var(--color-text);
  }
`;

type IconPropTypes = {
  src: string;
};

export const Icon: FC<IconPropTypes> = ({ src }) => (
  <div className={iconStyle}>
    <Image src={src} width={14} height={14} alt="" />
  </div>
);
