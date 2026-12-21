import Link from 'next/link';
import type { FC, ReactNode } from 'react';

import styled from '@emotion/styled';

export const EntryList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
`;

const Row = styled.li`
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
  padding: 2px 0;

  @media (max-width: 575px) {
    flex-direction: column;
    gap: 2px;
  }
`;

const DateColumn = styled.time`
  flex: 0 0 100px;
  font-size: 13px;
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;

  @media (max-width: 575px) {
    flex: none;
  }
`;

const Body = styled.div`
  min-width: 0;
  flex: 1;
`;

const TitleLine = styled.span`
  display: inline;
`;

const Badge = styled.span`
  margin-left: var(--space-2);
  font-size: 11px;
  color: var(--color-text-muted);
`;

const Subtitle = styled.span`
  display: block;
  margin-top: 2px;
  font-size: 13px;
  color: var(--color-text-muted);
`;

const InlineDescription = styled.span`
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

  return (
    <Row>
      {datetime ? <DateColumn>{datetime}</DateColumn> : null}
      <Body>
        <TitleLine>
          {inlineDescription ? <strong>{linkNode}</strong> : linkNode}
          {badge ? <Badge>{badge}</Badge> : null}
        </TitleLine>
        {description ? (
          inlineDescription ? (
            <InlineDescription>: {description}</InlineDescription>
          ) : (
            <Subtitle>{description}</Subtitle>
          )
        ) : null}
      </Body>
    </Row>
  );
};
