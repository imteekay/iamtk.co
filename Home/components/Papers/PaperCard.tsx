import Link from 'next/link';
import type { FC } from 'react';

import styled from '@emotion/styled';

import { StatusBadge } from 'src/design-system';
import type { PaperSummary } from 'src/lib/papers';

const CardLink = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  text-decoration: none;
  color: inherit;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--color-border-strong);
      background: var(--color-surface-hover);
    }
  }
`;

const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const CardTitle = styled.h2`
  margin: 0;
  font-size: var(--text-md);
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-heading);
`;

const Description = styled.p`
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-text-muted);
`;

const TopicsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: var(--space-1);
`;

const TopicTag = styled.span`
  padding: 1px var(--space-2);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
`;

export const PaperCard: FC<{ item: PaperSummary }> = ({ item }) => (
  <CardLink href={item.href}>
    <MetaRow>
      <time dateTime={item.date}>{item.date}</time>
      <span aria-hidden="true">·</span>
      <span>
        {item.paper.venue} ({item.paper.year})
      </span>
      {item.paper.arxiv ? (
        <>
          <span aria-hidden="true">·</span>
          <span>arXiv:{item.paper.arxiv}</span>
        </>
      ) : null}
      <span aria-hidden="true">·</span>
      <span>{item.minutes} min read</span>
      {item.status ? <StatusBadge status={item.status} /> : null}
    </MetaRow>
    <CardTitle>{item.title}</CardTitle>
    {item.description ? <Description>{item.description}</Description> : null}
    {item.paper.topics.length > 0 ? (
      <TopicsRow>
        {item.paper.topics.map((topic) => (
          <TopicTag key={topic}>{topic}</TopicTag>
        ))}
      </TopicsRow>
    ) : null}
  </CardLink>
);
