import type { CSSProperties, ReactNode } from 'react';

import styled from '@emotion/styled';

import { type Bay, LEAN_DEGREES, leanFootprint, type Volume } from './arrange';
import { materials } from 'data/bookshelf/materials';

const COLUMNS = 3;
/* Small enough that the books read as objects on a shelf, not as buttons. */
export const CASE_WIDTH = 'clamp(330px, 29vw, 500px)';

/* Open metal shelving: the gaps between compartments are the uprights. */
const Case = styled.div`
  ${materials.shared}
  ${materials.dark}
  display: grid;
  grid-template-columns: repeat(${COLUMNS}, minmax(0, 1fr));
  column-gap: 4px;
  align-self: start;
  width: 100%;
  max-width: ${CASE_WIDTH};
  margin: 0 auto;
  padding: 4px 4px 0;
  border-radius: 2px;
  background: var(--steel);
  box-shadow: 0 18px 40px var(--shade-soft), 0 2px 8px var(--shade-soft);

  [data-theme='light'] & {
    ${materials.light}
  }
`;

const Compartment = styled.div`
  container-type: inline-size;
  background: var(--niche);
`;

const Niche = styled.div`
  display: flex;
  align-items: flex-end;
  height: 88cqw;
  padding: 0 4cqw;
  box-shadow: inset 0 7cqw 9cqw -5cqw var(--niche-shade),
    inset 6cqw 0 8cqw -6cqw var(--niche-shade),
    inset -6cqw 0 8cqw -6cqw var(--niche-shade),
    inset 0 -5cqw 6cqw -5cqw var(--niche-shade);
`;

const Board = styled.div`
  height: 3cqw;
  background: var(--board);
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 0 auto;
`;

type Props = {
  bays: Bay[];
  renderSpine: (
    volume: Volume,
    pose: 'upright' | 'flat' | 'leaning',
    style?: CSSProperties,
  ) => ReactNode;
};

export function Bookcase({ bays, renderSpine }: Props) {
  const empty = (COLUMNS - (bays.length % COLUMNS)) % COLUMNS;
  const compartments: Bay[] = [
    ...bays,
    ...Array.from({ length: empty }, () => ({ upright: [], stack: [] })),
  ];

  return (
    <Case role="group" aria-label="Books">
      {compartments.map((bay, index) => {
        const neighbor = bay.upright[bay.upright.length - 1];

        return (
          <Compartment key={index}>
            <Niche>
              {bay.stack.length > 0 && (
                <Stack>
                  {bay.stack.map((volume, i) =>
                    // Upper books paint over the lids of the books below.
                    renderSpine(volume, 'flat', {
                      marginLeft: `${(volume.index * 3) % 5}cqw`,
                      zIndex: bay.stack.length - i,
                    }),
                  )}
                </Stack>
              )}
              {bay.upright.map((volume) => renderSpine(volume, 'upright'))}
              {bay.leaner &&
                renderSpine(bay.leaner, 'leaning', {
                  '--tilt': `-${LEAN_DEGREES}deg`,
                  marginLeft: `${leanFootprint(bay.leaner, neighbor).gap}cqw`,
                } as CSSProperties)}
            </Niche>
            <Board />
          </Compartment>
        );
      })}
    </Case>
  );
}
