import { forwardRef, type ButtonHTMLAttributes } from 'react';

import styled from '@emotion/styled';

import { desktopHover } from './media';
import type { ShelfBook } from 'data/bookshelf/books';

export const ROW_HEIGHT = 236;
export const BOARD_HEIGHT = 12;

const Button = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  overflow: hidden;
  padding: var(--space-3) 0;
  border: 0;
  border-radius: 3px 3px 1px 1px;
  font-family: var(--font-mono);
  cursor: pointer;
  transform-origin: bottom center;
  /* Rounds the spine: shaded edges with a highlight left of center. */
  box-shadow: inset 3px 0 4px -2px rgb(255 255 255 / 35%),
    inset -5px 0 7px -3px rgb(0 0 0 / 45%), 2px 0 4px -1px rgb(0 0 0 / 35%);
  transition: transform var(--duration-base) var(--ease-out),
    box-shadow var(--duration-base) var(--ease-out);

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }

  &[data-open='true'] {
    transform: translateY(-14px);
  }

  ${desktopHover} {
    &[data-active='true'] {
      transform: translateY(-14px) scale(1.04);
      box-shadow: inset 3px 0 4px -2px rgb(255 255 255 / 35%),
        inset -5px 0 7px -3px rgb(0 0 0 / 45%), var(--shadow-float);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Label = styled.span`
  writing-mode: vertical-rl;
  overflow: hidden;
  line-height: 1.2;
`;

const SpineTitle = styled(Label)`
  flex: 1;
  min-height: 0;
  font-size: 11px;
  font-weight: 700;
`;

const SpineAuthor = styled(Label)`
  flex: none;
  max-height: 45%;
  font-size: 9px;
  white-space: nowrap;
  opacity: 0.85;
`;

function hash(value: string) {
  return Array.from(value).reduce(
    (sum, char) => (sum * 31 + char.charCodeAt(0)) % 9973,
    7,
  );
}

const surname = (author: string) => author.split(',')[0].split(' ').pop() ?? '';

/** Deterministic, so server and client render the same spine. */
function spineSize(book: ShelfBook, title: string, author: string) {
  const height = 178 + (hash(book.id) % 33);
  const titleSpace = height - 44 - author.length * 6;
  const lines = Math.ceil((title.length * 7.6) / titleSpace);
  const width = Math.min(
    60,
    Math.max(26, Math.round(16 + book.pages / 14), lines * 14 + 10),
  );

  return { width, height };
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { book: ShelfBook };

export const Spine = forwardRef<HTMLButtonElement, Props>(function Spine(
  { book, ...props },
  ref,
) {
  const title = book.title.split(':')[0];
  const author = book.spineAuthor ?? surname(book.author);

  return (
    <Button
      {...props}
      ref={ref}
      type="button"
      aria-label={`${book.title}, ${book.author}`}
      style={{
        ...spineSize(book, title, author),
        background: book.binding,
        color: book.ink,
      }}
    >
      <SpineTitle aria-hidden="true">{title}</SpineTitle>
      <SpineAuthor aria-hidden="true">{author}</SpineAuthor>
    </Button>
  );
});
