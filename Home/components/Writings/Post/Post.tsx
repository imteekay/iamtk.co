import Link from 'next/link';
import { FC } from 'react';

import { css } from '@emotion/css';

import { itemStyle } from './style';

type PostPropType = {
  datetime: string;
  link: string;
  title: string;
  description?: string;
};

const datetimeStyle = css`
  display: block;
  font-size: 14px;
  color: var(--color-text-muted);
  min-width: 100px;
  margin-right: 16px;
`;

const descriptionStyle = css`
  display: block;
  font-size: 14px;
  color: var(--color-text-muted);
`;

export const Post: FC<PostPropType> = ({
  datetime,
  link,
  title,
  description,
}) => (
  <li style={itemStyle}>
    <div className={datetimeStyle}>
      <time>{datetime}</time>
    </div>
    <span>
      <Link href={link}>{title}</Link>
      {description ? (
        <span className={descriptionStyle}>{description}</span>
      ) : null}
    </span>
  </li>
);
