import dynamic from 'next/dynamic';
import { useState } from 'react';

import styled from '@emotion/styled';

import { sampleBooks } from 'data/bookshelf/sampleBooks';

const BookshelfScene = dynamic(() => import('./BookshelfScene'), {
  ssr: false,
});

const Stage = styled.div`
  position: relative;
  container-type: inline-size;
`;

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

  /* Match the renderer's side-by-side breakpoint (the view has a 1px border). */
  @container (min-width: 562px) {
    &[data-overlay='true'] {
      position: absolute;
      inset: 1rem 1rem 1rem auto;
      width: 41%;
      margin: auto 0;
      align-content: center;
      height: fit-content;
      max-height: calc(100% - 2rem);
      overflow: auto;
    }
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 0.4rem;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
`;

const Title = styled.h2`
  margin: 0;
  font: normal 1.65rem/1.1 Georgia, serif;
`;

const Author = styled.p`
  margin: 0.35rem 0 0.7rem;
  font-size: 0.75rem;
`;

const Synopsis = styled.p`
  margin: 0 0 0.8rem;
  font: 1rem/1.45 Georgia, serif;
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

const BookIndex = styled.details`
  summary {
    width: fit-content;
    font-size: 0.85rem;
    cursor: pointer;
  }

  ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
    gap: 0.5rem;
    list-style: none;
    margin: 0.75rem 0 0;
    padding: 0;
  }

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
  const book = selected === null ? null : sampleBooks[selected];
  const ready = status === 'ready';
  const unavailable = status === 'unavailable';

  function returnBook(section: HTMLElement | null) {
    if (selected === null) return;
    const target =
      section?.querySelector<HTMLButtonElement>(
        'details[open] [aria-pressed="true"]',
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
      <Stage>
        {!unavailable && (
          <View>
            <BookshelfScene
              books={sampleBooks}
              selected={selected}
              onSelect={setSelected}
              onHighlight={setHighlighted}
              onStatus={setStatus}
            />
            {status === 'loading' && (
              <Loading role="status">Setting out the books…</Loading>
            )}
          </View>
        )}
        <Announcer role="status">
          {highlighted === null ? '' : sampleBooks[highlighted].title}
        </Announcer>
        <div aria-live="polite">
          {book && (
            <Detail data-overlay={ready} aria-labelledby="selected-book">
              <Eyebrow>Book summary</Eyebrow>
              <Title id="selected-book">{book.title}</Title>
              <Author>{book.author}</Author>
              <Synopsis>{book.summary}</Synopsis>
              <Button
                type="button"
                onClick={(event) =>
                  returnBook(event.currentTarget.closest('section'))
                }
              >
                Return to shelf
              </Button>
            </Detail>
          )}
        </div>
      </Stage>
      <Hint id="bookshelf-controls">
        {unavailable
          ? 'The 3D shelf is unavailable. Choose a book below to read its summary.'
          : 'Pick a book to read its summary. Drag to browse or turn it. On the keyboard, use ←/→ and Enter; Esc puts it back.'}
      </Hint>
      <BookIndex
        key={unavailable ? 'fallback' : 'interactive'}
        open={unavailable || undefined}
      >
        <summary>Browse book titles</summary>
        <ul>
          {sampleBooks.map((entry, index) => (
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
        </ul>
      </BookIndex>
    </section>
  );
}
