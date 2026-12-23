import type { FC } from 'react';

import styled from '@emotion/styled';

type PaperFigureProps = {
  src: string;
  alt: string;
  caption?: string;
  /** Wrap light-canvas sketches (e.g. Excalidraw PNGs) in an archival paper frame in dark mode. */
  lightSurface?: boolean;
};

const Figure = styled.figure`
  margin: var(--space-5) 0;
`;

const Frame = styled.div<{ lightSurface?: boolean }>`
  padding: ${({ lightSurface }) => (lightSurface ? 'var(--space-3)' : '0')};
  background: ${({ lightSurface }) =>
    lightSurface ? 'var(--color-diagram-surface)' : 'var(--color-surface)'};
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    height: auto;
    margin: 0;
    border-radius: calc(var(--radius) - 2px);
  }
`;

const Caption = styled.figcaption`
  margin-top: var(--space-2);
  font-size: var(--text-xs);
  line-height: 1.55;
  color: var(--color-text-muted);
`;

export const PaperFigure: FC<PaperFigureProps> = ({
  src,
  alt,
  caption,
  lightSurface = false,
}) => (
  <Figure>
    <Frame lightSurface={lightSurface}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
    </Frame>
    {caption ? <Caption>{caption}</Caption> : null}
  </Figure>
);
