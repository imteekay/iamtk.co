import React, {
  createContext,
  FC,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import { createPortal } from 'react-dom';

export type LightboxPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

type LightboxContextValue = {
  openPhoto: (src: string, trigger?: HTMLElement | null) => void;
};

const LightboxContext = createContext<LightboxContextValue>({
  openPhoto: () => {},
});

export const useLightbox = () => useContext(LightboxContext);

const SWIPE_THRESHOLD = 48;

export const PhotoLightboxProvider: FC<PropsWithChildren> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [photos, setPhotos] = useState<LightboxPhoto[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => {
    setActiveIndex(null);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const openPhoto = useCallback((src: string, trigger?: HTMLElement | null) => {
    triggerRef.current = trigger ?? null;
    const root = containerRef.current;
    if (!root) {
      setPhotos([{ src, alt: '' }]);
      setActiveIndex(0);
      return;
    }

    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>('[data-story-photo-src]'),
    );
    const list: LightboxPhoto[] = nodes.map((el) => ({
      src: el.dataset.storyPhotoSrc || '',
      alt: el.dataset.storyPhotoAlt || '',
      caption: el.dataset.storyPhotoCaption || undefined,
    }));

    const idx = list.findIndex((item) => item.src === src);
    if (idx >= 0) {
      setPhotos(list);
      setActiveIndex(idx);
    } else {
      setPhotos([{ src, alt: '' }]);
      setActiveIndex(0);
    }
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || photos.length === 0) return prev;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || photos.length === 0) return prev;
      return (prev + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, close, showNext, showPrev]);

  const activePhoto =
    activeIndex !== null && photos[activeIndex] ? photos[activeIndex] : null;

  return (
    <LightboxContext.Provider value={{ openPhoto }}>
      <>
        <div ref={containerRef}>{children}</div>
        {mounted &&
          activePhoto &&
          activeIndex !== null &&
          createPortal(
            <div
              className="story-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label="Photo viewer"
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
              onTouchStart={(event) => {
                touchStartX.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                if (touchStartX.current === null) return;
                const endX = event.changedTouches[0]?.clientX ?? null;
                if (endX === null) return;
                const delta = endX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(delta) >= SWIPE_THRESHOLD) {
                  if (delta < 0) showNext();
                  else showPrev();
                }
              }}
            >
              <div className="story-lightbox-bar">
                <span className="story-lightbox-counter" aria-live="polite">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="story-lightbox-btn"
                  aria-label="Close photo viewer"
                  onClick={close}
                >
                  ×
                </button>
              </div>

              <div
                className="story-lightbox-stage"
                onClick={(event) => {
                  if (event.target === event.currentTarget) close();
                }}
              >
                {photos.length > 1 && (
                  <button
                    type="button"
                    className="story-lightbox-btn story-lightbox-nav story-lightbox-prev"
                    aria-label="Previous photo"
                    onClick={showPrev}
                  >
                    ←
                  </button>
                )}

                <figure className="story-lightbox-figure">
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    className="story-lightbox-img"
                  />
                  {(activePhoto.caption || activePhoto.alt) && (
                    <figcaption className="story-lightbox-caption">
                      {activePhoto.caption || activePhoto.alt}
                    </figcaption>
                  )}
                </figure>

                {photos.length > 1 && (
                  <button
                    type="button"
                    className="story-lightbox-btn story-lightbox-nav story-lightbox-next"
                    aria-label="Next photo"
                    onClick={showNext}
                  >
                    →
                  </button>
                )}
              </div>

              {photos.length > 1 && (
                <div className="story-lightbox-mobile-controls">
                  <button
                    type="button"
                    className="story-lightbox-btn"
                    aria-label="Previous photo"
                    onClick={showPrev}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="story-lightbox-btn"
                    aria-label="Next photo"
                    onClick={showNext}
                  >
                    →
                  </button>
                </div>
              )}
            </div>,
            document.body,
          )}
      </>
    </LightboxContext.Provider>
  );
};
