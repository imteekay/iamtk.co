import Link from 'next/link';
import type { FC } from 'react';

import styled from '@emotion/styled';

import { techniqueById } from 'data/life-design/goals/techniques';
import type { Pillar } from 'data/life-design/goals/types';

const Section = styled.section`
  margin-top: var(--space-7);
  scroll-margin-top: calc(var(--navbar-height) + var(--space-4));
`;

const Example = styled.div`
  margin: var(--space-4) 0;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);

  p {
    margin: 0;
  }
`;

type Props = { pillar: Pillar; index: number };

export const PillarSection: FC<Props> = ({ pillar, index }) => {
  const technique = techniqueById[pillar.technique.id];
  const headingId = `${pillar.id}-title`;
  return (
    <Section id={pillar.id} aria-labelledby={headingId}>
      <h3 id={headingId}>
        {index + 1}. {pillar.title}
      </h3>
      <p>{pillar.why}</p>
      <p>
        <strong>How to approach it.</strong> {pillar.approach}
      </p>
      <ul>
        {pillar.actions.map((action) => (
          <li key={action}>{action}</li>
        ))}
      </ul>
      <Example>
        <p>
          <strong>Example.</strong> {pillar.example}
        </p>
      </Example>
      <p>
        <strong>
          Technique:{' '}
          <Link href={`/life-design/goals#${technique.id}`}>
            {technique.name}
          </Link>
          .
        </strong>{' '}
        {pillar.technique.apply}
      </p>
    </Section>
  );
};
