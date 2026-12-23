import Link from 'next/link';
import type { FC } from 'react';

import styled from '@emotion/styled';

import type { PaperSource } from 'src/lib/papers';

const Card = styled.section`
  margin: var(--space-5) 0 var(--space-6);
  padding: var(--space-4);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
`;

const List = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);

  @media (min-width: 576px) {
    grid-template-columns: 88px minmax(0, 1fr);
    gap: var(--space-2) var(--space-4);
  }
`;

const Label = styled.dt`
  margin: 0;
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
`;

const Value = styled.dd`
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-text);
  font-variant-numeric: tabular-nums;
`;

const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
  font-size: var(--text-xs);
`;

const ExternalLink = styled.a`
  color: var(--color-heading);
  text-decoration: none;
  border-bottom: 1px solid var(--color-link-underline);
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-accent);
      border-color: var(--color-accent);
    }
  }
`;

const TopicsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const TopicLink = styled(Link)`
  padding: 1px var(--space-2);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-text);
      border-color: var(--color-border-strong);
    }
  }
`;

export const PaperMetaCard: FC<{ paper: PaperSource }> = ({ paper }) => (
  <Card aria-label="Paper bibliographic details">
    <List>
      <Label>Paper</Label>
      <Value>{paper.title}</Value>

      <Label>Authors</Label>
      <Value>{paper.authors}</Value>

      <Label>Venue</Label>
      <Value>
        {paper.venue} · {paper.year}
      </Value>

      {paper.topics.length > 0 ? (
        <>
          <Label>Topics</Label>
          <Value>
            <TopicsRow>
              {paper.topics.map((topic) => (
                <TopicLink
                  key={topic}
                  href={`/papers?topic=${encodeURIComponent(topic)}`}
                  data-preview-off
                >
                  {topic}
                </TopicLink>
              ))}
            </TopicsRow>
          </Value>
        </>
      ) : null}
    </List>

    <ActionsRow>
      <ExternalLink href={paper.url} target="_blank" rel="noopener noreferrer">
        {paper.arxiv ? `arXiv:${paper.arxiv} ↗` : 'Read paper ↗'}
      </ExternalLink>
      {paper.codeUrl ? (
        <ExternalLink
          href={paper.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Code ↗
        </ExternalLink>
      ) : null}
      {paper.threadUrl ? (
        <ExternalLink
          href={paper.threadUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          X thread ↗
        </ExternalLink>
      ) : null}
    </ActionsRow>
  </Card>
);
