import Link from 'next/link';
import { forwardRef } from 'react';

import styled from '@emotion/styled';

import { desktopHover } from './media';
import type { ShelfBook } from 'data/bookshelf/books';

const Panel = styled.aside`
  display: none;
  position: fixed;
  inset: auto 0 0;
  z-index: 20;
  max-height: 60vh;
  overflow-y: auto;
  padding: var(--space-4) var(--page-padding) var(--space-5);
  background: var(--color-surface);
  border-top: 1px solid var(--color-border-strong);
  box-shadow: var(--shadow-float);

  &[data-open='true'] {
    display: block;
  }

  ${desktopHover} {
    &,
    &[data-open='true'] {
      display: block;
      position: sticky;
      inset: auto;
      top: calc(var(--navbar-height) + var(--space-4));
      z-index: auto;
      align-self: start;
      max-height: calc(100vh - var(--navbar-height) - var(--space-6));
      padding: var(--space-4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      box-shadow: none;
    }
  }
`;

const Close = styled.button`
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  width: var(--tap-size);
  height: var(--tap-size);
  border: 0;
  background: none;
  color: var(--color-text-muted);
  font-size: var(--text-lg);
  cursor: pointer;

  ${desktopHover} {
    display: none;
  }
`;

const Cover = styled.div`
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 112px;
  min-height: 164px;
  padding: var(--space-3) var(--space-2);
  margin-bottom: var(--space-4);
  border-radius: 2px 5px 5px 2px;
  font-size: var(--text-xs);
  line-height: 1.4;
  text-align: center;
  overflow-wrap: anywhere;
  box-shadow: inset 6px 0 6px -3px rgb(0 0 0 / 35%), var(--shadow-float);

  /* The bottom sheet is short, so it goes straight to the text. */
  ${desktopHover} {
    display: flex;
  }
`;

const Heading = styled.h2`
  margin: 0;
  font-size: var(--text-md);
  line-height: 1.35;
`;

const Author = styled.p`
  margin: var(--space-2) 0 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
`;

const Rating = styled.p`
  margin: var(--space-1) 0 0;
  letter-spacing: 0.15em;
  color: var(--color-accent);
`;

const Summary = styled.p`
  margin: var(--space-3) 0 0;
  font-size: var(--text-sm);
`;

const Links = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  margin: var(--space-3) 0 0;
  font-size: var(--text-sm);
`;

type Props = {
  id: string;
  book: ShelfBook;
  open: boolean;
  onClose: () => void;
};

export const BookDetails = forwardRef<HTMLButtonElement, Props>(
  function BookDetails({ id, book, open, onClose }, closeRef) {
    return (
      <Panel id={id} data-open={open} aria-label="Book details">
        <Close
          ref={closeRef}
          type="button"
          aria-label="Close details"
          onClick={onClose}
        >
          ×
        </Close>
        <Cover
          aria-hidden="true"
          style={{ background: book.binding, color: book.ink }}
        >
          <strong>{book.title.split(':')[0]}</strong>
          <span>{book.author.split(',')[0]}</span>
        </Cover>
        <div aria-live="polite">
          <Heading>{book.title}</Heading>
          <Author>{book.author}</Author>
          {book.rating ? (
            <Rating role="img" aria-label={`${book.rating} out of 5 stars`}>
              {'★'.repeat(book.rating) + '☆'.repeat(5 - book.rating)}
            </Rating>
          ) : null}
          {book.summary ? <Summary>{book.summary}</Summary> : null}
          <Links>
            {book.review ? (
              <Link href={book.review.href}>{book.review.label}</Link>
            ) : null}
            {book.goodreadsHref ? (
              <a href={book.goodreadsHref} target="_blank" rel="noreferrer">
                Goodreads
              </a>
            ) : null}
          </Links>
        </div>
      </Panel>
    );
  },
);
