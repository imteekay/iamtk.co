import Link from 'next/link';
import type { FC } from 'react';

import styled from '@emotion/styled';

import { titleStyle } from 'Base/components/Title/style';
import type { UpdateEntry } from 'data/updates';
import { CopyLinkButton } from 'src/design-system';

type UpdatesProps = {
  items: UpdateEntry[];
  limit?: number;
  showAllLink?: boolean;
  showHeading?: boolean;
  showAnchors?: boolean;
};

const Timeline = styled.ul`
  list-style: none;
  margin: var(--space-4) 0 var(--space-3);
  padding: 0;
  border-left: 2px solid var(--color-border);
`;

const TimelineItem = styled.li<{ isLatest: boolean }>`
  position: relative;
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  padding: var(--space-2) 0 var(--space-2) var(--space-4);
  margin-left: -2px;
  border-left: 2px solid
    ${({ isLatest }) => (isLatest ? 'var(--color-accent)' : 'transparent')};
  scroll-margin-top: calc(var(--navbar-height) + var(--space-4));

  @media (max-width: 575px) {
    flex-direction: column;
    gap: var(--space-1);
    padding-left: var(--space-3);
  }
`;

const DateCell = styled.time`
  flex: 0 0 auto;
  min-width: 96px;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const Body = styled.div`
  min-width: 0;
  flex: 1 1 auto;
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-text);
`;

const KindBadge = styled.span`
  display: inline-block;
  margin-right: var(--space-2);
  padding: 0 6px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  vertical-align: baseline;
`;

const InlineActionLink = styled(Link)`
  margin-left: var(--space-2);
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

const AnchorAction = styled.div`
  flex: 0 0 auto;
  align-self: flex-start;
  margin-top: 1px;
`;

const AllLink = styled(Link)`
  color: var(--color-text-muted);
  font-size: 14px;
`;

const KIND_LABELS: Record<UpdateEntry['kind'], string> = {
  'paper-reading': 'paper reading',
  experiment: 'experiment',
  study: 'study',
  code: 'code',
  writing: 'writing',
  milestone: 'milestone',
};

export const Updates: FC<UpdatesProps> = ({
  items,
  limit,
  showAllLink = false,
  showHeading = true,
  showAnchors = false,
}) => {
  const visible = limit ? items.slice(0, limit) : items;

  return (
    <section
      id="updates"
      aria-labelledby={showHeading ? 'updates-heading' : undefined}
    >
      {showHeading ? (
        <h2 id="updates-heading" className={titleStyle}>
          Updates
        </h2>
      ) : null}
      <Timeline>
        {visible.map((entry, idx) => (
          <TimelineItem key={entry.id} id={entry.id} isLatest={idx === 0}>
            <DateCell dateTime={entry.date}>{entry.date}</DateCell>
            <Body>
              <KindBadge>{KIND_LABELS[entry.kind]}</KindBadge>
              <span>{entry.text}</span>
              {entry.href ? (
                <InlineActionLink href={entry.href}>
                  {entry.linkLabel ?? 'read →'}
                </InlineActionLink>
              ) : null}
            </Body>
            {showAnchors ? (
              <AnchorAction>
                <CopyLinkButton
                  path={`/updates#${entry.id}`}
                  label="link"
                  ariaLabel={`Copy link to update from ${entry.date}`}
                />
              </AnchorAction>
            ) : null}
          </TimelineItem>
        ))}
      </Timeline>
      {showAllLink ? <AllLink href="/updates">all updates →</AllLink> : null}
    </section>
  );
};
