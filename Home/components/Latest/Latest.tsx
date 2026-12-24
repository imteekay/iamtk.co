import Link from 'next/link';
import { FC } from 'react';

import styled from '@emotion/styled';

import { titleStyle } from 'Base/components/Title/style';
import { EntryList, EntryRow } from 'src/design-system';
import { LatestItem } from 'src/lib/getLatest';

const AllLink = styled(Link)`
  color: var(--color-text-muted);
  font-size: 14px;
`;

export const Latest: FC<{ items: LatestItem[] }> = ({ items }) => (
  <section id="latest">
    <h2 className={titleStyle}>Writings</h2>
    <EntryList dense>
      {items.map((item) => (
        <EntryRow
          key={item.link}
          datetime={item.datetime}
          href={item.link}
          title={item.title}
          badge={item.type !== 'post' ? item.type : undefined}
        />
      ))}
    </EntryList>
    <AllLink href="/writings">all writings →</AllLink>
  </section>
);
