import Link from 'next/link';
import { FC } from 'react';

import styled from '@emotion/styled';

const PillLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 2px var(--space-2);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  color: var(--color-text-muted);
  font-size: var(--text-xs);
  line-height: 1.3;
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
      border-color: var(--color-border-strong);
      background: var(--color-surface-hover);
    }
  }
`;

export const TopicDot = styled.span<{ color: string; muted?: boolean }>`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ color }) => color};
  opacity: ${({ muted }) => (muted ? 0.45 : 1)};
`;

const Count = styled.span`
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

type TopicPillProps = {
  slug: string;
  name: string;
  color: string;
  count?: number;
};

export const TopicPill: FC<TopicPillProps> = ({ slug, name, color, count }) => (
  <PillLink href={`/commonplace/${slug}`}>
    <TopicDot color={color} aria-hidden="true" />
    <span>{name}</span>
    {typeof count === 'number' ? <Count>{count}</Count> : null}
  </PillLink>
);
