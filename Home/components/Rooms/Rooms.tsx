import Link from 'next/link';
import { FC } from 'react';

import styled from '@emotion/styled';

import { titleStyle } from 'Base/components/Title/style';

const ROOMS = [
  {
    href: '/stories',
    name: 'Stories',
    description: 'Travel photo-essays and personal narratives.',
  },
  {
    href: '/library',
    name: 'Library',
    description: 'Bookshelf, commonplace book, habit tracker, and essays.',
  },
  {
    href: '/projects',
    name: 'Projects',
    description: 'Open-source studies, compilers, and engineering repos.',
  },
  {
    href: '/experiments',
    name: 'Experiments',
    description: 'Interactive prototypes, sidenotes, and links graph.',
  },
];

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  margin-top: var(--space-4);

  @media (min-width: 576px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const RoomCard = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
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

const RoomTitle = styled.span`
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--color-heading);
`;

const RoomDescription = styled.span`
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-text-muted);
`;

export const Rooms: FC = () => (
  <section id="explore" aria-labelledby="explore-heading">
    <h2 id="explore-heading" className={titleStyle}>
      Explore
    </h2>
    <Grid>
      {ROOMS.map((room) => (
        <RoomCard key={room.href} href={room.href}>
          <RoomTitle>{room.name}</RoomTitle>
          <RoomDescription>{room.description}</RoomDescription>
        </RoomCard>
      ))}
    </Grid>
  </section>
);
