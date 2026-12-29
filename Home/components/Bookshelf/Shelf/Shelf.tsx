import {
  type KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import styled from '@emotion/styled';
import { flushSync } from 'react-dom';

import { BookDetails } from './BookDetails';
import { Bookcase, CASE_WIDTH } from './Bookcase';
import { Sidebar } from './Sidebar';
import { Spine } from './Spine';
import { arrange } from './arrange';
import { desktopHover, desktopHoverQuery } from './media';
import type { ShelfBook } from 'data/bookshelf/books';

const DETAILS_ID = 'book-details';

const Layout = styled.section`
  /* Room to scroll the last row above the bottom sheet. */
  &[data-open='true'] {
    padding-bottom: 60vh;
  }

  ${desktopHover} {
    /* Equal side columns keep the bookcase in the middle of the page. */
    --side: clamp(190px, 20vw, 270px);
    display: grid;
    grid-template-columns: var(--side) minmax(0, ${CASE_WIDTH}) var(--side);
    justify-content: center;
    column-gap: clamp(32px, 5vw, 96px);

    &[data-open='true'] {
      padding-bottom: 0;
    }
  }
`;

const isDesktopHover = () => window.matchMedia(desktopHoverQuery).matches;

export function Shelf({ books }: { books: ShelfBook[] }) {
  const bays = useMemo(() => arrange(books), [books]);
  const years = useMemo(
    () =>
      Array.from(new Set(books.flatMap((book) => book.year ?? []))).sort(
        (a, b) => b - a,
      ),
    [books],
  );
  const [year, setYear] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [open, setOpen] = useState(false);
  const spines = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButton = useRef<HTMLButtonElement>(null);

  /** Positions of the books the year filter lets through. */
  const shown = books.flatMap((book, index) =>
    year === null || book.year === year ? [index] : [],
  );

  // The year lives in the URL hash, so a filtered shelf can be shared.
  useEffect(() => {
    function readHash() {
      const hash = Number(window.location.hash.slice(1));
      const next = years.includes(hash) ? hash : null;

      setYear(next);
      setPinned(false);
      setOpen(false);
      setActive(
        Math.max(
          0,
          books.findIndex((book) => next === null || book.year === next),
        ),
      );
    }

    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, [books, years]);

  function selectYear(next: number | null) {
    window.location.hash = next === null ? '' : String(next);
  }

  /** The neighbor among the shown books, wrapping at both ends. */
  function step(from: number, by: number) {
    const position = shown.indexOf(from) + by;
    return shown[(position + shown.length) % shown.length];
  }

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

    const moves: Record<string, (() => number) | undefined> = {
      ArrowLeft: () => step(current, -1),
      ArrowRight: () => step(current, 1),
      Home: () => shown[0],
      End: () => shown[shown.length - 1],
    };
    const index = moves[event.key]?.();
    if (index === undefined) return;

    event.preventDefault();
    setActive(index);
    setPinned(false);
    spines.current[index]?.focus();
  }

  return (
    <Layout aria-label="Bookshelf" data-open={open} onKeyDown={onKeyDown}>
      <Sidebar years={years} selected={year} onSelect={selectYear} />
      <Bookcase
        bays={bays}
        renderSpine={(volume, pose, style) => {
          const { book, index } = volume;
          const filteredOut = year !== null && book.year !== year;

          return (
            <Spine
              key={book.id}
              volume={volume}
              pose={pose}
              style={style}
              ref={(element) => {
                spines.current[index] = element;
              }}
              tabIndex={active === index ? 0 : -1}
              disabled={filteredOut}
              data-picked={year !== null && !filteredOut}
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
          );
        }}
      />
      <BookDetails
        id={DETAILS_ID}
        ref={closeButton}
        book={books[active]}
        open={open}
        onClose={dismiss}
        position={[
          year ?? books[active].year,
          `${shown.indexOf(active) + 1} / ${shown.length}`,
        ]
          .filter(Boolean)
          .join(' · ')}
        onStep={(by) => {
          setPinned(false);
          setActive(step(active, by));
        }}
      />
    </Layout>
  );
}
