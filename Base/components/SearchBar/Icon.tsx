import Image from 'next/image';
import { FC } from 'react';

import { css } from '@emotion/css';

const iconStyle = css`
  display: inline-flex;
  align-items: center;
  opacity: 0.78;

  /* The SVG assets are white-filled; invert them for contrast on light surfaces. */
  html[data-theme='light'] & {
    filter: invert(1);
    opacity: 0.72;
  }
`;

type IconPropTypes = {
  src: string;
};

export const Icon: FC<IconPropTypes> = ({ src }) => (
  <div className={iconStyle}>
    <Image src={src} width={16} height={16} alt="" />
  </div>
);
