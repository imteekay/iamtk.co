import Link from 'next/link';
import type { FC } from 'react';
import { Fragment } from 'react';

import styled from '@emotion/styled';

import { titleStyle } from 'Base/components/Title/style';
import {
  openResearchIntro,
  researchDirections,
  startHerePath,
} from 'data/research';

const Intro = styled.p`
  margin: var(--space-3) 0 var(--space-5);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  line-height: 1.7;
`;

const DirectionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

const DirectionBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
`;

const Eyebrow = styled.h3`
  margin: 0;
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const Question = styled.p`
  margin: 0;
  font-size: var(--text-base);
  line-height: 1.65;
  color: var(--color-text);
`;

const ExplorationsRow = styled.p`
  margin: 2px 0 0;
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-text-muted);
`;

const ExplorationsLabel = styled.span`
  margin-right: var(--space-2);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const ExplorationLink = styled(Link)`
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

const Separator = styled.span`
  margin: 0 var(--space-2);
  color: var(--color-border-strong);
`;

const StartHereBlock = styled.div`
  margin-top: var(--space-5);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
`;

const Subheading = styled.h3`
  margin: 0 0 var(--space-3);
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
`;

const OrderedList = styled.ol`
  list-style: none;
  margin: 0 0 var(--space-3);
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
`;

const OrderedItem = styled.li`
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  padding: 3px 8px;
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
    gap: var(--space-2);
  }
`;

const StepNumber = styled.span`
  flex: 0 0 auto;
  min-width: 24px;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const StepContent = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const StepNote = styled.span`
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  line-height: 1.5;
`;

const FooterLink = styled(Link)`
  color: var(--color-text-muted);
  font-size: 14px;
`;

export const ResearchFocus: FC = () => (
  <section id="open-research" aria-labelledby="open-research-heading">
    <h2 id="open-research-heading" className={titleStyle}>
      Open Research
    </h2>
    <Intro>{openResearchIntro}</Intro>

    <DirectionsList>
      {researchDirections.map((direction) => (
        <DirectionBlock key={direction.index}>
          <Eyebrow>
            {direction.index} · {direction.eyebrow}
          </Eyebrow>
          <Question>{direction.question}</Question>
          <ExplorationsRow>
            <ExplorationsLabel>Notes &amp; builds:</ExplorationsLabel>
            {direction.explorations.map((item, idx) => (
              <Fragment key={item.href}>
                {idx > 0 ? <Separator aria-hidden="true">·</Separator> : null}
                <ExplorationLink href={item.href}>{item.label}</ExplorationLink>
              </Fragment>
            ))}
          </ExplorationsRow>
        </DirectionBlock>
      ))}
    </DirectionsList>

    <StartHereBlock>
      <Subheading>start here · read in order</Subheading>
      <OrderedList>
        {startHerePath.map((item, index) => (
          <OrderedItem key={item.href}>
            <StepNumber aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </StepNumber>
            <StepContent>
              <Link href={item.href}>{item.title}</Link>
              <StepNote>{item.note}</StepNote>
            </StepContent>
          </OrderedItem>
        ))}
      </OrderedList>
      <FooterLink href="/syllabi">all reading syllabi →</FooterLink>
    </StartHereBlock>
  </section>
);
