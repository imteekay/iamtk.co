import dynamic from 'next/dynamic';
import { useState } from 'react';

import styled from '@emotion/styled';

import { reviewedBooks } from 'data/bookshelf/sampleBooks';

const BookshelfScene = dynamic(() => import('./BookshelfScene'), {
  ssr: false,
});

const View = styled.div`
  position: relative;
  height: clamp(280px, 51vw, 350px);
  overflow: hidden;
  border: 1px solid var(--color-border-default);
  border-radius: 6px;
  background: radial-gradient(
    ellipse at 50% 46%,
    #27262b,
    var(--color-canvas-default) 82%
  );

  [data-theme='light'] & {
    background: radial-gradient(ellipse at 50% 48%, #f9f4e9, #eeebe5 88%);
  }

  canvas {
    display: block;
    width: 100%;
    height: 100%;
    touch-action: pan-y;

    &:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: -3px;
    }

    &[data-cursor='book'] {
      cursor: pointer;
    }

    &[data-cursor='pan'] {
      cursor: grab;
    }

    &[data-cursor='drag'] {
      cursor: grabbing;
    }
  }
`;

const Loading = styled.p`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0;
  pointer-events: none;
`;

const Hint = styled.p`
  font-size: 0.8rem;
  margin: 0.65rem 0 0.85rem;
`;

const Announcer = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

const Detail = styled.aside`
  padding: 1rem;
  margin-top: 0.75rem;
  border: 1px solid var(--color-border-default);
  border-radius: 6px;
  background: var(--color-canvas-default);
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1.2rem;
  line-height: 1.3;
`;

const Author = styled.p`
  margin: 0.35rem 0 0.7rem;
  font-size: 0.75rem;
`;

const Summary = styled.p`
  margin: 0 0 0.8rem;
`;

const ReviewLink = styled.a`
  display: block;
  width: fit-content;
  margin-bottom: 0.8rem;
`;

const Button = styled.button`
  border: 1px solid var(--color-border-default);
  border-radius: 4px;
  padding: 0.35rem 0.55rem;
  background: var(--color-canvas-subtle);
  color: inherit;
  font: inherit;
  font-size: 0.8rem;
  text-align: left;
  cursor: pointer;

  &:hover,
  &[aria-pressed='true'] {
    border-color: currentColor;
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`;

const BookIndex = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;

  ${Button} {
    width: 100%;
    height: 100%;
  }
`;

export function Bookshelf() {
  const [selected, setSelected] = useState<number | null>(null);
  const [highlighted, setHighlighted] = useState<number | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>(
    'loading',
  );
  const book = selected === null ? null : reviewedBooks[selected];
  const unavailable = status === 'unavailable';

  function returnBook(section: HTMLElement | null) {
    if (selected === null) return;
    const target =
      section?.querySelector<HTMLButtonElement>(
        'button[aria-pressed="true"]',
      ) ?? section?.querySelector<HTMLCanvasElement>('canvas');
    target?.focus({ preventScroll: true });
    setSelected(null);
  }

  return (
    <section
      aria-label="Interactive bookshelf"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && book) {
          event.preventDefault();
          returnBook(event.currentTarget);
        }
      }}
    >
      {unavailable ? (
        <>
          <Hint>
            The 3D shelf is unavailable. Choose a book to preview its review.
          </Hint>
          <BookIndex aria-label="Books">
            {reviewedBooks.map((entry, index) => (
              <li key={entry.id}>
                <Button
                  type="button"
                  aria-pressed={selected === index}
                  onClick={() => setSelected(selected === index ? null : index)}
                >
                  {entry.title}
                </Button>
              </li>
            ))}
          </BookIndex>
        </>
      ) : (
        <>
          <View>
            <BookshelfScene
              books={reviewedBooks}
              selected={selected}
              onSelect={setSelected}
              onHighlight={setHighlighted}
              onStatus={setStatus}
            />
            {status === 'loading' && (
              <Loading role="status">Setting out the books…</Loading>
            )}
          </View>
          <Announcer id="bookshelf-controls">
            Use the arrow keys to pick a book and Enter to open it. Escape puts
            it back.
          </Announcer>
          <Announcer role="status">
            {highlighted === null ? '' : reviewedBooks[highlighted].title}
          </Announcer>
        </>
      )}
      <div aria-live="polite">
        {book ? (
          <Detail aria-labelledby="selected-book">
            <Title id="selected-book">{book.title}</Title>
            <Author>{book.author}</Author>
            <Summary>{book.summary}</Summary>
            <ReviewLink
              href={book.readingLink?.href ?? `/bookshelf/${book.id}`}
            >
              {book.readingLink?.label ?? 'Read the full review'}
            </ReviewLink>
            <Button
              type="button"
              onClick={(event) =>
                returnBook(event.currentTarget.closest('section'))
              }
            >
              Return to shelf
            </Button>
          </Detail>
        ) : !unavailable ? (
          <Hint>Select a book to preview its review.</Hint>
        ) : null}
      </div>
    </section>
  );
}
