import Link from 'next/link';
import { FC } from 'react';

import styled from '@emotion/styled';

import { TopicPill } from './TopicPill';
import { topicsBySlug } from 'data/commonplace/topics';
import type { Resource } from 'src/lib/commonplace';

const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--color-border-strong);
    }
  }
`;

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
`;

const TitleLine = styled.h3`
  margin: 0;
  font-size: var(--text-base);
  font-weight: 700;
  line-height: 1.45;
  color: var(--color-heading);

  a {
    color: var(--color-heading);
    text-decoration-color: var(--color-link-underline);
  }
`;

const SampleTag = styled.span`
  margin-left: var(--space-2);
  font-size: var(--text-xs);
  font-weight: 400;
  color: var(--color-text-muted);
`;

const TypeBadge = styled.span`
  flex-shrink: 0;
  padding: 2px var(--space-2);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  color: var(--color-text-muted);
  font-size: var(--text-xs);
  line-height: 1.3;
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const Excerpt = styled.p`
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: var(--space-1);
`;

function getExcerpt(resource: Resource): string | null {
  if (resource.notes && !resource.placeholder) {
    return resource.notes;
  }
  if (resource.ideas.length > 0) {
    return resource.ideas[0];
  }
  return null;
}

export const ResourceCard: FC<{ resource: Resource }> = ({ resource }) => {
  const excerpt = getExcerpt(resource);

  return (
    <Card data-preview-off>
      <Header>
        <TitleLine>
          <Link href={`/commonplace/r/${resource.slug}`}>{resource.title}</Link>
          {resource.placeholder ? <SampleTag>(sample)</SampleTag> : null}
        </TitleLine>
        <TypeBadge>{resource.type}</TypeBadge>
      </Header>

      <Meta>
        {resource.author ? <span>{resource.author}</span> : null}
        {resource.author && resource.date ? (
          <span aria-hidden="true">·</span>
        ) : null}
        {resource.date ? (
          <time dateTime={resource.date}>{resource.date}</time>
        ) : null}
        {resource.rating ? (
          <>
            <span aria-hidden="true">·</span>
            <span>{resource.rating}/5</span>
          </>
        ) : null}
        {resource.ideas.length > 0 ? (
          <>
            <span aria-hidden="true">·</span>
            <span>
              {resource.ideas.length}{' '}
              {resource.ideas.length === 1 ? 'idea' : 'ideas'}
            </span>
          </>
        ) : null}
        {resource.quotes.length > 0 ? (
          <>
            <span aria-hidden="true">·</span>
            <span>
              {resource.quotes.length}{' '}
              {resource.quotes.length === 1 ? 'quote' : 'quotes'}
            </span>
          </>
        ) : null}
      </Meta>

      {excerpt ? <Excerpt>{excerpt}</Excerpt> : null}

      {resource.topics.length > 0 ? (
        <Chips>
          {resource.topics.map((slug) => {
            const topic = topicsBySlug[slug];
            return (
              <TopicPill
                key={slug}
                slug={slug}
                name={topic.name}
                color={topic.color}
              />
            );
          })}
        </Chips>
      ) : null}
    </Card>
  );
};
