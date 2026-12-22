import { FC } from 'react';

import { useLightbox } from './PhotoLightbox';
import { storiesInJapanMedia } from 'data/stories-in-japan-media';

type StoryImageProps = {
  src: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
  wide?: boolean;
};

export const StoryImage: FC<StoryImageProps> = ({
  src,
  alt = '',
  caption,
  width,
  height,
  wide = false,
}) => {
  const { openPhoto } = useLightbox();
  const dims = storiesInJapanMedia[src];
  const resolvedWidth = width ?? dims?.width;
  const resolvedHeight = height ?? dims?.height;
  const isPortrait =
    resolvedWidth !== undefined &&
    resolvedHeight !== undefined &&
    resolvedHeight > resolvedWidth;

  const classes = [
    'story-figure',
    isPortrait ? 'is-portrait' : 'is-landscape',
    wide && !isPortrait ? 'is-wide' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={classes}>
      <button
        type="button"
        className="story-photo-btn"
        data-story-photo-src={src}
        data-story-photo-alt={alt}
        data-story-photo-caption={caption ?? ''}
        aria-label={alt ? `View photo: ${alt}` : 'View photo larger'}
        onClick={(event) => openPhoto(src, event.currentTarget)}
      >
        <img
          src={src}
          alt={alt}
          width={resolvedWidth}
          height={resolvedHeight}
          loading="lazy"
          decoding="async"
        />
      </button>
      {caption && <figcaption className="story-caption">{caption}</figcaption>}
    </figure>
  );
};
