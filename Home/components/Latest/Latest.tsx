import Link from 'next/link';
import { FC } from 'react';

import styled from '@emotion/styled';

import { titleStyle } from 'Base/components/Title/style';
import { EntryList, EntryRow } from 'src/design-system';
import { LatestItem } from 'src/lib/getLatest';

const FooterLink = styled(Link)`
  display: inline-block;
  margin-top: var(--space-3);
  color: var(--color-text-muted);
  font-size: 13px;
`;

export const Latest: FC<{ items: LatestItem[] }> = ({ items }) => (
  <section id="latest">
    <h2 className={titleStyle}>latest</h2>
    <EntryList>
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
    <FooterLink href="/writings">all writings →</FooterLink>
  </section>
);
