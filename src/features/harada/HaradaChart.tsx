import type { FC } from 'react';

import styled from '@emotion/styled';

import type { HaradaGoal } from 'data/life-design/goals/types';
import { toGrid, type ChartCell } from 'src/lib/harada';

const Chart = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-2);
  margin: var(--space-5) 0;

  @media (max-width: 991px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }
`;

const Block = styled.div<{ isCenter: boolean }>`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: minmax(92px, auto);
  gap: 1px;
  border: 1px solid
    ${({ isCenter }) =>
      isCenter ? 'var(--color-accent)' : 'var(--color-border-strong)'};
  border-radius: var(--radius-sm);
  background: var(--color-border);
  overflow: hidden;

  @media (max-width: 991px) {
    order: ${({ isCenter }) => (isCenter ? 0 : 1)};
  }
`;

const Cell = styled.div<{ kind: ChartCell['kind'] }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-1);
  font-size: var(--text-xs);
  line-height: 1.4;
  text-align: center;
  overflow-wrap: break-word;
  background: ${({ kind }) =>
    kind === 'goal' ? 'var(--color-accent)' : 'var(--color-bg)'};
  color: ${({ kind }) =>
    kind === 'goal'
      ? 'var(--color-bg)'
      : kind === 'pillar'
      ? 'var(--color-heading)'
      : 'var(--color-text)'};
  font-weight: ${({ kind }) => (kind === 'action' ? 400 : 700)};
  background-image: ${({ kind }) =>
    kind === 'pillar'
      ? 'linear-gradient(var(--color-accent-soft), var(--color-accent-soft))'
      : 'none'};

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    color: inherit;
  }

  a:focus-visible {
    outline-offset: -2px;
  }
`;

export const HaradaChart: FC<{ goal: HaradaGoal }> = ({ goal }) => (
  <Chart role="group" aria-label={`Open Window 64 chart: ${goal.name}`}>
    {toGrid(goal).map((block) => (
      <Block
        key={block.label}
        isCenter={block.isCenter}
        role="group"
        aria-label={block.label}
      >
        {block.cells.map((cell) => (
          <Cell key={cell.text} kind={cell.kind} data-cell={cell.kind}>
            {block.isCenter && cell.pillarId ? (
              <a href={`#${cell.pillarId}`}>{cell.text}</a>
            ) : (
              cell.text
            )}
          </Cell>
        ))}
      </Block>
    ))}
  </Chart>
);
