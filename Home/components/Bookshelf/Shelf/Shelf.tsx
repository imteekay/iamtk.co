import { type KeyboardEvent, useRef, useState } from 'react';

import styled from '@emotion/styled';
import { flushSync } from 'react-dom';

import { BookDetails } from './BookDetails';
import { BOARD_HEIGHT, ROW_HEIGHT, Spine } from './Spine';
import { desktopHover, desktopHoverQuery } from './media';
import { books } from 'data/bookshelf/books';

const DETAILS_ID = 'book-details';
const BOARD_TOP = ROW_HEIGHT - BOARD_HEIGHT;

const Layout = styled.section`
  /* Room to scroll the last row above the bottom sheet. */
  &[data-open='true'] {
    padding-bottom: 60vh;
  }

  ${desktopHover} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
    gap: var(--space-5);

    &[data-open='true'] {
      padding-bottom: 0;
    }
  }
`;

// Each item is exactly one row tall, so the repeating background draws a board
// under every row however the spines wrap.
const Books = styled.ul`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  align-self: start;
  column-gap: 2px;
  margin: 0;
  padding: 0 var(--space-3);
  list-style: none;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: repeating-linear-gradient(
    to bottom,
    transparent 0,
    var(--color-surface) ${BOARD_TOP}px,
    var(--color-border-strong) ${BOARD_TOP}px,
    var(--color-border-strong) ${BOARD_TOP + 3}px,
    var(--color-surface-hover) ${BOARD_TOP + 3}px,
    var(--color-surface-hover) ${ROW_HEIGHT}px
  );
`;

const Slot = styled.li`
  display: flex;
  align-items: flex-end;
  height: ${ROW_HEIGHT}px;
  margin: 0;
  padding-bottom: ${BOARD_HEIGHT}px;
`;

const isDesktopHover = () => window.matchMedia(desktopHoverQuery).matches;

export function Shelf() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [open, setOpen] = useState(false);
  const spines = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButton = useRef<HTMLButtonElement>(null);

  function dismiss() {
    setPinned(false);
    setOpen(false);
    spines.current[active]?.focus({ preventScroll: true });
  }

  function select(index: number, fromKeyboard: boolean) {
    if (isDesktopHover()) {
      setPinned(!(pinned && active === index));
      setActive(index);
      return;
    }

    flushSync(() => {
      setActive(index);
      setOpen(true);
    });
    scrollAboveSheet(index);
    if (fromKeyboard) closeButton.current?.focus({ preventScroll: true });
  }

  /** Keeps the tapped spine visible above the bottom sheet. */
  function scrollAboveSheet(index: number) {
    const spine = spines.current[index]?.getBoundingClientRect();
    const sheet = closeButton.current?.parentElement?.getBoundingClientRect();
    if (!spine || !sheet) return;

    const hidden = spine.bottom - sheet.top + 16;
    if (hidden > 0) window.scrollBy({ top: hidden });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      dismiss();
      return;
    }

    const current = spines.current.indexOf(event.target as HTMLButtonElement);
    if (current === -1) return;

    const next = {
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: 0,
      End: books.length - 1,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    const index = (next + books.length) % books.length;
    setActive(index);
    setPinned(false);
    spines.current[index]?.focus();
  }

  return (
    <Layout aria-label="Bookshelf" data-open={open} onKeyDown={onKeyDown}>
      <Books aria-label="Books">
        {books.map((book, index) => (
          <Slot key={book.id}>
            <Spine
              book={book}
              ref={(element) => {
                spines.current[index] = element;
              }}
              tabIndex={active === index ? 0 : -1}
              data-active={active === index}
              data-open={open && active === index}
              aria-pressed={(pinned || open) && active === index}
              aria-controls={DETAILS_ID}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'mouse' || pinned) return;
                if (isDesktopHover()) setActive(index);
              }}
              onFocus={(event) => {
                if (!event.currentTarget.matches(':focus-visible')) return;
                setActive(index);
                setPinned(false);
              }}
              onClick={(event) => select(index, event.detail === 0)}
            />
          </Slot>
        ))}
      </Books>
      <BookDetails
        id={DETAILS_ID}
        ref={closeButton}
        book={books[active]}
        open={open}
        onClose={dismiss}
      />
    </Layout>
  );
}
