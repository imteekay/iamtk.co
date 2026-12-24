import type { FC } from 'react';

import styled from '@emotion/styled';

export type MaturityStatus = 'seedling' | 'growing' | 'evergreen';

export const MATURITY_STATUSES: {
  id: MaturityStatus;
  label: string;
  description: string;
}[] = [
  {
    id: 'seedling',
    label: 'seedling',
    description: 'Rough initial note, early experiment, or unpolished log.',
  },
  {
    id: 'growing',
    label: 'growing',
    description: 'Actively revised as reading and experiments deepen.',
  },
  {
    id: 'evergreen',
    label: 'evergreen',
    description: 'Settled reference kept coherent and worth revisiting.',
  },
];

const Pill = styled.span<{ status: MaturityStatus }>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 1px var(--space-2);
  border-radius: var(--radius-pill);
  border: 1px solid
    ${({ status }) =>
      status === 'evergreen' ? 'var(--color-accent)' : 'var(--color-border)'};
  background: ${({ status }) =>
    status === 'evergreen' ? 'var(--color-accent-soft)' : 'var(--color-bg)'};
  color: ${({ status }) =>
    status === 'evergreen'
      ? 'var(--color-heading)'
      : 'var(--color-text-muted)'};
  font-size: var(--text-xs);
  line-height: 1.4;
  vertical-align: baseline;
  white-space: nowrap;
`;

const Dot = styled.span<{ status: MaturityStatus }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ status }) =>
    status === 'evergreen'
      ? 'var(--color-accent)'
      : status === 'growing'
      ? 'var(--color-text-muted)'
      : 'transparent'};
  border: 1px solid
    ${({ status }) =>
      status === 'evergreen'
        ? 'var(--color-accent)'
        : 'var(--color-border-strong)'};
`;

type StatusBadgeProps = {
  status: MaturityStatus;
};

export const StatusBadge: FC<StatusBadgeProps> = ({ status }) => (
  <Pill status={status} title={`maturity: ${status}`}>
    <Dot status={status} aria-hidden="true" />
    <span>{status}</span>
  </Pill>
);
