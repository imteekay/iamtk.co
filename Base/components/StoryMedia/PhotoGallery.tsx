import { FC } from 'react';

import { useLightbox } from './PhotoLightbox';
import { storiesInJapanMedia } from 'data/stories-in-japan-media';

export type GalleryImageItem =
  | string
  | {
      src: string;
      alt?: string;
      caption?: string;
    };

type PhotoGalleryProps = {
  images: GalleryImageItem[];
  caption?: string;
};

export const PhotoGallery: FC<PhotoGalleryProps> = ({ images, caption }) => {
  const { openPhoto } = useLightbox();

  const items = images.map((entry) =>
    typeof entry === 'string'
      ? { src: entry, alt: '', caption: undefined }
      : { src: entry.src, alt: entry.alt ?? '', caption: entry.caption },
  );

  const orientations = items.map((item) => {
    const dims = storiesInJapanMedia[item.src];
    if (!dims) return 'unknown';
    return dims.height > dims.width ? 'portrait' : 'landscape';
  });

  const allPortrait =
    orientations.length > 0 && orientations.every((o) => o === 'portrait');
  const allLandscape =
    orientations.length > 0 && orientations.every((o) => o === 'landscape');
  const orientationClass = allPortrait
    ? 'is-all-portrait'
    : allLandscape
    ? 'is-all-landscape'
    : 'is-mixed';

  const count = items.length;
  const countClass = `count-${Math.min(count, 4)}`;

  return (
    <figure className={`story-gallery-wrap ${countClass} ${orientationClass}`}>
      <div className="story-gallery">
        {items.map((item) => {
          const dims = storiesInJapanMedia[item.src];
          return (
            <button
              key={item.src}
              type="button"
              className="story-photo-btn story-gallery-tile"
              data-story-photo-src={item.src}
              data-story-photo-alt={item.alt}
              data-story-photo-caption={item.caption ?? ''}
              aria-label={
                item.alt ? `View photo: ${item.alt}` : 'View photo larger'
              }
              onClick={(event) => openPhoto(item.src, event.currentTarget)}
            >
              <img
                src={item.src}
                alt={item.alt}
                width={dims?.width}
                height={dims?.height}
                loading="lazy"
                decoding="async"
              />
            </button>
          );
        })}
      </div>
      {caption && <figcaption className="story-caption">{caption}</figcaption>}
    </figure>
  );
};
