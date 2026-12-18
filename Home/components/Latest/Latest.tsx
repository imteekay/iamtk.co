import Link from 'next/link';
import { FC } from 'react';

import { css } from '@emotion/css';

import { titleStyle } from 'Base/components/Title/style';
import { LatestItem } from 'src/lib/getLatest';

const listStyle = css`
  padding: 0;
  list-style: none;
`;

const itemStyle = css`
  display: flex;
  align-items: baseline;
  gap: 16px;
`;

const metaStyle = css`
  display: block;
  font-size: 14px;
  color: var(--color-text-muted);
  min-width: 100px;
`;

const typeStyle = css`
  font-size: 12px;
  color: var(--color-text-muted);
  margin-left: 8px;
`;

const allStyle = css`
  color: var(--color-text-muted);
  font-size: 14px;
`;

export const Latest: FC<{ items: LatestItem[] }> = ({ items }) => (
  <section id="latest">
    <h2 className={titleStyle}>writings</h2>
    <ul className={listStyle}>
      {items.map((item) => (
        <li key={item.link} className={itemStyle}>
          <time className={metaStyle}>{item.datetime}</time>
          <span>
            <Link href={item.link}>{item.title}</Link>
            {item.type !== 'post' && (
              <span className={typeStyle}>{item.type}</span>
            )}
          </span>
        </li>
      ))}
    </ul>
    <Link href="/writings" className={allStyle}>
      all writings →
    </Link>
  </section>
);
