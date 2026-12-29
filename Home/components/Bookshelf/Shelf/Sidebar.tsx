import styled from '@emotion/styled';

import { desktopHover } from './media';
import { BackLink } from 'Base/components/BackLink';

const Wrapper = styled.header`
  ${desktopHover} {
    position: sticky;
    top: calc(var(--navbar-height) + var(--space-4));
    align-self: start;

    /* Starts on the same line as the bookcase and the details. */
    > :first-child {
      margin-top: 0;
    }
  }
`;

const Heading = styled.h1`
  margin: var(--space-5) 0;
  font-size: var(--text-xl);
`;

const Years = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-3);
  margin: 0 0 var(--space-5);
  padding: 0;
  list-style: none;

  ${desktopHover} {
    flex-direction: column;
    margin: 0;
  }
`;

const Year = styled.button`
  position: relative;
  padding: var(--space-1) 0 var(--space-1) var(--space-4);
  border: 0;
  background: none;
  color: var(--color-text-muted);
  font: inherit;
  font-size: var(--text-sm);
  font-variant-numeric: tabular-nums;
  cursor: pointer;

  &:hover,
  &[aria-pressed='true'] {
    color: var(--color-heading);
  }

  &[aria-pressed='true']::before {
    content: '';
    position: absolute;
    left: 0;
    top: calc(50% - 3px);
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-accent);
  }
`;

type Props = {
  years: number[];
  selected: number | null;
  onSelect: (year: number | null) => void;
};

export function Sidebar({ years, selected, onSelect }: Props) {
  return (
    <Wrapper>
      <BackLink href="/library" label="Library" />
      <Heading>Bookshelf</Heading>
      {years.length > 0 && (
        <nav aria-label="Filter by reading year">
          <Years>
            {[null, ...years].map((year) => (
              <li key={year ?? 'all'}>
                <Year
                  type="button"
                  aria-pressed={selected === year}
                  onClick={() => onSelect(year)}
                >
                  {year ?? 'All years'}
                </Year>
              </li>
            ))}
          </Years>
        </nav>
      )}
    </Wrapper>
  );
}
