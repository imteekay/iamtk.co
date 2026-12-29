import {
  forwardRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
} from 'react';

import styled from '@emotion/styled';

import type { Volume } from './arrange';
import { desktopHover } from './media';

/*
 * The button is the still hit area; only the 3D volume inside it moves, so a
 * book never slides out from under the pointer.
 */
const Button = styled.button`
  --tilt: 0deg;
  position: relative;
  flex: none;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  perspective: 220cqw;
  perspective-origin: 50% -35%;
  transform: rotate(var(--tilt));
  transform-origin: bottom left;

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }

  &[data-pose='flat'] {
    perspective-origin: 50% -250%;
  }

  &:disabled {
    cursor: default;
  }

  &[data-open='true'],
  &[aria-pressed='true'] {
    z-index: 20 !important;
  }

  ${desktopHover} {
    &[data-active='true'] {
      z-index: 20 !important;
    }
  }
`;

const Volume3d = styled.span`
  position: absolute;
  inset: 0;
  display: block;
  pointer-events: none;
  transform-style: preserve-3d;
  transform-origin: left center;
  transform: rotateY(-5deg);
  transition: transform 420ms var(--ease-out);

  [data-pose='flat'] & {
    transform: rotateY(-1deg);
  }

  /* The year filter: its books step forward, the rest fade back. */
  [data-picked='true'] & {
    transform: translate3d(0, -2cqw, 6cqw) rotateY(-9deg);
  }

  button:disabled > & > span {
    filter: saturate(0.2) opacity(0.35);
  }

  [data-open='true'] & {
    transform: translate3d(0, -6cqw, 14cqw) rotateY(-26deg);
  }

  [data-pose='flat'][data-open='true'] & {
    transform: translate3d(3cqw, 0, 18cqw) rotateY(-8deg);
  }

  ${desktopHover} {
    [data-active='true'] & {
      transform: translate3d(0, -6cqw, 16cqw) rotateY(-34deg);
    }

    [data-pose='flat'][data-active='true'] & {
      transform: translate3d(3cqw, 0, 18cqw) rotateY(-10deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Face = styled.span`
  position: absolute;
  display: block;
  backface-visibility: hidden;
`;

const Front = styled(Face)`
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 1.5cqw;
  overflow: hidden;
  padding: 2.5cqw 0;
  border-radius: 1cqw;
  background-image: linear-gradient(
    90deg,
    var(--shade) 0,
    transparent 16%,
    var(--gloss) 34%,
    transparent 60%,
    var(--shade-soft) 88%,
    var(--shade) 100%
  );
  box-shadow: 0 0 1.5cqw var(--shade-soft);

  [data-pose='flat'] & {
    flex-direction: row;
    padding: 0 3cqw;
    background-image: linear-gradient(
      180deg,
      var(--gloss) 0,
      transparent 30%,
      var(--shade-soft) 80%,
      var(--shade) 100%
    );
  }
`;

/* Right-hand face of an upright book: its front cover. */
const Cover = styled(Face)`
  top: 0;
  left: 100%;
  width: var(--depth);
  height: 100%;
  transform-origin: left center;
  transform: rotateY(90deg);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  padding: 5cqw 3.5cqw;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 4.6cqw;
  line-height: 1.2;
  text-align: left;
  background-image: linear-gradient(
    90deg,
    var(--shade) 0,
    transparent 10%,
    var(--gloss) 16%,
    transparent 24%
  );
`;

/* Page block on top of an upright book, or on the right end of a flat one. */
const Pages = styled(Face)`
  bottom: 100%;
  left: 4%;
  width: 92%;
  height: var(--depth);
  transform-origin: bottom center;
  transform: rotateX(90deg);
  background: repeating-linear-gradient(
    90deg,
    var(--page) 0 1px,
    var(--page-edge) 1px 2px
  );

  [data-pose='flat'] & {
    top: 8%;
    bottom: auto;
    left: 100%;
    width: var(--depth);
    height: 84%;
    transform-origin: left center;
    transform: rotateY(90deg);
    background: repeating-linear-gradient(
      0deg,
      var(--page) 0 1px,
      var(--page-edge) 1px 2px
    );
  }
`;

/* Top cover of a flat book. */
const Lid = styled(Face)`
  bottom: 100%;
  left: 0;
  width: 100%;
  height: var(--depth);
  transform-origin: bottom center;
  transform: rotateX(90deg);
  background-image: linear-gradient(var(--shade-soft), var(--gloss));
`;

const Title = styled.span`
  flex: 1;
  min-width: 0;
  min-height: 0;
  max-width: 100%;
  overflow: hidden;
  font-size: 4.6cqw;
  font-weight: 700;
  line-height: 1.1;
  text-align: center;
  writing-mode: vertical-rl;

  [data-font='serif'] & {
    font-family: Georgia, 'Times New Roman', serif;
    font-weight: 400;
  }

  [data-font='sans'] &,
  [data-font='condensed'] & {
    font-family: 'Helvetica Neue', Arial, sans-serif;
  }

  [data-font='condensed'] & {
    text-transform: uppercase;
    font-size: 4cqw;
  }

  [data-font] > span > span > &[data-long='true'] {
    font-size: 3.5cqw;
    text-transform: none;
  }

  [data-style='label'] & {
    width: 100%;
    padding: 2cqw 0;
    background: var(--page);
    color: var(--ink-on-page);
  }

  [data-pose='flat'] & {
    writing-mode: horizontal-tb;
    max-height: 100%;
    font-size: 4cqw;
  }
`;

const Author = styled.span`
  flex: none;
  max-height: 34%;
  overflow: hidden;
  font-family: Arial, sans-serif;
  font-size: 3cqw;
  text-transform: uppercase;
  white-space: nowrap;
  writing-mode: vertical-rl;

  [data-pose='flat'] & {
    order: 1;
    writing-mode: horizontal-tb;
    max-height: none;
    max-width: 34%;
  }
`;

/* The publisher's mark at the foot, with a color block on some spines. */
const Mark = styled.span`
  order: 2;
  flex: none;
  width: 3.2cqw;
  height: 3.2cqw;
  border: 0.5cqw solid currentColor;
  border-radius: 50%;
  opacity: 0.75;

  [data-style='bands'] & {
    height: 2.4cqw;
    border-width: 0.6cqw 0;
    border-radius: 0;
  }

  [data-style='block'] & {
    border: 0;
    border-radius: 0;
    height: 6cqw;
    width: 100%;
    background: var(--page);
    opacity: 0.9;
  }

  [data-pose='flat'][data-style='block'] & {
    width: 6cqw;
    height: 100%;
  }
`;

const surname = (author: string) => author.split(',')[0].split(' ').pop() ?? '';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  volume: Volume;
  pose: 'upright' | 'flat' | 'leaning';
};

export const Spine = forwardRef<HTMLButtonElement, Props>(function Spine(
  { volume, pose, style, ...props },
  ref,
) {
  const { book, thickness, height } = volume;
  const flat = pose === 'flat';
  // Subtitles and romanizations stay in the details panel.
  const title = book.title.split(/[:[]/)[0].trim();
  // Thin spines can't fit two lines at full size.
  const isLong = title.length > (thickness < 10 ? 16 : 24);
  const author = book.spineAuthor ?? surname(book.author);
  const colors = { backgroundColor: book.binding, color: book.ink };

  return (
    <Button
      {...props}
      ref={ref}
      type="button"
      aria-label={`${book.title}, ${book.author}`}
      data-pose={pose}
      data-style={volume.style}
      data-font={volume.font}
      style={
        {
          width: `${flat ? height : thickness}cqw`,
          height: `${flat ? thickness : height}cqw`,
          '--depth': `${Math.round(height * 0.62)}cqw`,
          ...style,
        } as CSSProperties
      }
    >
      <Volume3d aria-hidden="true">
        {flat ? (
          <Lid style={{ backgroundColor: book.binding }} />
        ) : (
          <Cover style={colors}>
            <strong>{title}</strong>
            <span>{book.author.split(',')[0]}</span>
          </Cover>
        )}
        <Pages />
        <Front data-face style={colors}>
          <Author>{author}</Author>
          <Title data-long={isLong}>{title}</Title>
          <Mark />
        </Front>
      </Volume3d>
    </Button>
  );
});
