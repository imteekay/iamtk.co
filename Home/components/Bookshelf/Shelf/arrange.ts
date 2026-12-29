import type { ShelfBook } from 'data/bookshelf/books';

/** All sizes are percentages of a compartment's width. */
export type Volume = {
  book: ShelfBook;
  index: number;
  thickness: number;
  height: number;
  style: 'bands' | 'label' | 'block' | 'plain';
  font: 'serif' | 'sans' | 'condensed';
};

export type Bay = { upright: Volume[]; stack: Volume[]; leaner?: Volume };

export const LEAN_DEGREES = 14;
export const BAY_WIDTH = 92;
const BAY_HEIGHT = 90;

const STYLES = ['bands', 'label', 'block', 'plain', 'plain'] as const;
const FONTS = ['serif', 'sans', 'serif', 'condensed'] as const;

type Layout = { upright?: number; stack?: number; lean?: boolean };

// One entry per compartment, repeating: rows, flat stacks and leaning books.
const LAYOUTS: Layout[] = [
  { upright: 6, lean: true },
  { stack: 6 },
  { upright: 7 },
  { stack: 5 },
  { upright: 5, lean: true },
  { upright: 7 },
];

export function hash(value: string) {
  return Array.from(value).reduce(
    (sum, char) => (sum * 31 + char.charCodeAt(0)) % 9973,
    7,
  );
}

function volume(book: ShelfBook, index: number): Volume {
  const seed = hash(book.id);
  const thickness = Math.min(13, Math.max(8, book.pages / 32));

  return {
    book,
    index,
    thickness: Math.round(thickness * 10) / 10,
    height: 66 + (seed % 15),
    style: STYLES[seed % STYLES.length],
    font: FONTS[(seed >> 3) % FONTS.length],
  };
}

/** Horizontal room a leaning book takes, including the gap it leans across. */
export function leanFootprint(leaner: Volume, neighbor: Volume) {
  const angle = (LEAN_DEGREES * Math.PI) / 180;
  const gap = Math.min(
    leaner.height * Math.sin(angle),
    neighbor.height * Math.tan(angle),
  );

  return { gap, width: gap + leaner.thickness * Math.cos(angle) };
}

const total = (volumes: Volume[]) =>
  volumes.reduce((sum, item) => sum + item.thickness, 0);

/** Fills the compartments in catalog order. */
export function arrange(books: ShelfBook[]): Bay[] {
  const queue = books.map(volume);
  const bays: Bay[] = [];

  while (queue.length) {
    const layout = LAYOUTS[bays.length % LAYOUTS.length];
    const bay: Bay = { upright: [], stack: [] };
    bays.push(bay);

    const fill = (into: Volume[], count: number, room: number) => {
      while (
        queue[0] &&
        into.length < count &&
        total(into) + queue[0].thickness <= room
      ) {
        into.push(queue.shift()!);
      }
    };

    fill(bay.stack, layout.stack ?? 0, BAY_HEIGHT - 12);
    fill(bay.upright, layout.upright ?? 0, BAY_WIDTH);

    const neighbor = bay.upright[bay.upright.length - 1];
    if (layout.lean && neighbor && queue[0]) {
      const room = BAY_WIDTH - total(bay.upright);
      if (leanFootprint(queue[0], neighbor).width <= room) {
        bay.leaner = queue.shift();
      }
    }
  }

  return bays;
}
