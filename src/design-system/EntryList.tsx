import Link from 'next/link';
import type { FC, ReactNode } from 'react';

import styled from '@emotion/styled';

export const EntryList = styled.ul<{ dense?: boolean }>`
  list-style: none;
  padding: 0;

  > li {
    margin-bottom: ${({ dense }) => (dense ? '0' : '5px')};
  }
`;

const DatedRow = styled.li`
  display: flex;
  align-items: baseline;
  padding: 2px 8px;
  margin-left: -8px;
  margin-right: -8px;
  border-radius: var(--radius-sm);
  transition: background-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: var(--color-surface);
    }
  }

  @media (max-width: 575px) {
    flex-direction: column;
  }
`;

const InlineRow = styled.li`
  padding: 2px 8px;
  margin-left: -8px;
  margin-right: -8px;
  border-radius: var(--radius-sm);
  transition: background-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: var(--color-surface);
    }
  }
`;

const DateColumn = styled.time`
  display: block;
  flex: 0 0 auto;
  min-width: 100px;
  margin-right: var(--space-4);
  font-size: 14px;
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;

  @media (max-width: 575px) {
    margin-right: 0;
  }
`;

const Badge = styled.span`
  margin-left: var(--space-2);
  font-size: 12px;
  color: var(--color-text-muted);
`;

const Subtitle = styled.span`
  display: block;
  font-size: 14px;
  color: var(--color-text-muted);
`;

export type EntryRowProps = {
  href: string;
  title: string;
  datetime?: string;
  description?: string;
  inlineDescription?: boolean;
  badge?: ReactNode;
  target?: string;
  rel?: string;
};

function isInternalHref(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//');
}

export const EntryRow: FC<EntryRowProps> = ({
  href,
  title,
  datetime,
  description,
  inlineDescription = false,
  badge,
  target,
  rel,
}) => {
  const openExternal = Boolean(target) || !isInternalHref(href);

  const linkNode = openExternal ? (
    <a href={href} target={target || undefined} rel={rel || undefined}>
      {title}
    </a>
  ) : (
    <Link href={href}>{title}</Link>
  );

  if (!datetime && inlineDescription) {
    return (
      <InlineRow>
        <strong>{linkNode}</strong>
        {description ? <>: {description}</> : null}
      </InlineRow>
    );
  }

  return (
    <DatedRow>
      {datetime ? <DateColumn>{datetime}</DateColumn> : null}
      <span>
        {inlineDescription ? <strong>{linkNode}</strong> : linkNode}
        {badge ? <Badge>{badge}</Badge> : null}
        {description ? (
          inlineDescription ? (
            <>: {description}</>
          ) : (
            <Subtitle>{description}</Subtitle>
          )
        ) : null}
      </span>
    </DatedRow>
  );
};
