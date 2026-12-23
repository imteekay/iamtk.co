import React, {
  createContext,
  CSSProperties,
  FC,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { createPortal } from 'react-dom';

import {
  computeFittedRect,
  computeFlipTransform,
  isRectInViewport,
  type ZoomMode,
} from './zoomGeometry';

export type LightboxPhoto = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  originEl?: HTMLImageElement | null;
};

type ZoomPhase = 'closed' | 'opening' | 'open' | 'closing';

type CloseOptions = {
  fromScroll?: boolean;
  instant?: boolean;
};

type LightboxContextValue = {
  openPhoto: (src: string, trigger?: HTMLElement | null) => void;
};

const LightboxContext = createContext<LightboxContextValue>({
  openPhoto: () => {},
});

export const useLightbox = () => useContext(LightboxContext);

const SWIPE_THRESHOLD = 48;
const SCROLL_DISMISS_THRESHOLD = 40;
const ZOOM_DURATION_MS = 240;

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function prefersReducedMotion(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function parseBorderRadius(el: HTMLElement | null | undefined): number {
  if (!el || typeof window === 'undefined') return 0;
  const parse = (node: HTMLElement) => {
    const raw = window.getComputedStyle(node).borderTopLeftRadius;
    const val = parseFloat(raw);
    return Number.isFinite(val) ? val : 0;
  };
  const own = parse(el);
  if (own > 0) return own;
  const frame = el.closest<HTMLElement>('.story-photo-btn');
  return frame ? parse(frame) : 0;
}

function isEligibleArticleImage(img: HTMLImageElement): boolean {
  if (img.closest('.story-photo-btn')) return false;
  if (img.closest('a')) return false;
  if (img.hasAttribute('data-no-zoom') || img.closest('[data-no-zoom]')) {
    return false;
  }
  return Boolean(img.getAttribute('src'));
}

function decorateZoomableImages(root: HTMLElement) {
  const images = root.querySelectorAll<HTMLImageElement>('img');
  images.forEach((img) => {
    if (!isEligibleArticleImage(img)) {
      if (img.dataset.zoomableImage === 'true') {
        delete img.dataset.zoomableImage;
      }
      return;
    }

    img.dataset.zoomableImage = 'true';
    if (!img.hasAttribute('tabindex')) {
      img.tabIndex = 0;
    }
    if (!img.hasAttribute('role')) {
      img.setAttribute('role', 'button');
    }
    if (!img.hasAttribute('aria-label')) {
      img.setAttribute(
        'aria-label',
        img.alt ? `Zoom image: ${img.alt}` : 'Zoom image',
      );
    }
  });
}

function clearImageAnimationStyles(img: HTMLImageElement | null) {
  if (!img) return;
  img.style.transition = '';
  img.style.transform = '';
  img.style.clipPath = '';
  img.style.opacity = '';
}

export const PhotoLightboxProvider: FC<PropsWithChildren> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const stageImgRef = useRef<HTMLImageElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const hiddenOriginRef = useRef<HTMLImageElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const scrollStartYRef = useRef<number>(0);
  const openRafRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const closeTransitionCleanupRef = useRef<(() => void) | null>(null);
  const phaseRef = useRef<ZoomPhase>('closed');

  const [mode, setMode] = useState<ZoomMode>('gallery');
  const [photos, setPhotos] = useState<LightboxPhoto[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [phase, setPhase] = useState<ZoomPhase>('closed');
  const [mounted, setMounted] = useState(false);

  phaseRef.current = phase;

  const setHiddenOrigin = useCallback((el: HTMLImageElement | null) => {
    if (hiddenOriginRef.current && hiddenOriginRef.current !== el) {
      hiddenOriginRef.current.style.visibility = '';
    }
    hiddenOriginRef.current = el;
    if (el) {
      el.style.visibility = 'hidden';
    }
  }, []);

  const cancelPendingAnimations = useCallback(() => {
    if (openRafRef.current !== null) {
      cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (closeTransitionCleanupRef.current) {
      closeTransitionCleanupRef.current();
      closeTransitionCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    return () => {
      cancelPendingAnimations();
      setHiddenOrigin(null);
    };
  }, [cancelPendingAnimations, setHiddenOrigin]);

  // Mark all standard article body images (raw MDX <img>, Markdown images,
  // SideBySideImages) as keyboard-focusable zoom triggers.
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;

    decorateZoomableImages(root);

    if (typeof MutationObserver === 'undefined') return undefined;
    const observer = new MutationObserver(() => decorateZoomableImages(root));
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [children]);

  const activePhoto =
    activeIndex !== null && photos[activeIndex] ? photos[activeIndex] : null;

  const finalizeClose = useCallback(
    (fromScroll: boolean) => {
      cancelPendingAnimations();
      clearImageAnimationStyles(stageImgRef.current);
      setHiddenOrigin(null);
      setPhase('closed');
      setActiveIndex(null);
      setPhotos([]);

      const trigger = triggerRef.current;
      triggerRef.current = null;
      if (!fromScroll && trigger && typeof trigger.focus === 'function') {
        requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
      }
    },
    [cancelPendingAnimations, setHiddenOrigin],
  );

  const close = useCallback(
    (options: CloseOptions = {}) => {
      const { fromScroll = false, instant = false } = options;
      if (phaseRef.current === 'closed' || phaseRef.current === 'closing') {
        return;
      }

      cancelPendingAnimations();

      if (instant || prefersReducedMotion()) {
        finalizeClose(fromScroll);
        return;
      }

      const targetImg = stageImgRef.current;
      const originEl = activePhoto?.originEl ?? null;
      const targetRect = targetImg?.getBoundingClientRect();

      if (!targetImg || !targetRect || targetRect.width <= 0) {
        finalizeClose(fromScroll);
        return;
      }

      setPhase('closing');

      const originRect = originEl?.getBoundingClientRect();
      const canFlyBack = Boolean(
        originRect &&
          isRectInViewport(originRect, window.innerWidth, window.innerHeight),
      );

      const flip =
        canFlyBack && originRect
          ? computeFlipTransform(
              originRect,
              targetRect,
              parseBorderRadius(originEl),
              parseBorderRadius(targetImg),
            )
          : null;

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        finalizeClose(fromScroll);
      };

      const onTransitionEnd = (event: TransitionEvent) => {
        if (
          event.target === targetImg &&
          (event.propertyName === 'transform' ||
            event.propertyName === 'opacity')
        ) {
          done();
        }
      };

      targetImg.addEventListener('transitionend', onTransitionEnd);
      closeTransitionCleanupRef.current = () => {
        targetImg.removeEventListener('transitionend', onTransitionEnd);
      };

      if (flip) {
        // Seed settled clip-path before animating back so CSS interpolates cleanly.
        targetImg.style.transition = 'none';
        targetImg.style.clipPath = flip.settledClipPath;
        void targetImg.offsetWidth;
        targetImg.style.transition = '';
        targetImg.style.transform = flip.transform;
        targetImg.style.clipPath = flip.clipPath;
      } else {
        targetImg.style.transition = '';
        targetImg.style.transform = 'scale(0.95)';
        targetImg.style.opacity = '0';
      }

      closeTimerRef.current = window.setTimeout(done, ZOOM_DURATION_MS + 60);
    },
    [activePhoto, cancelPendingAnimations, finalizeClose],
  );

  const openPhoto = useCallback(
    (src: string, trigger?: HTMLElement | null) => {
      cancelPendingAnimations();
      setHiddenOrigin(null);
      triggerRef.current = trigger ?? null;
      scrollStartYRef.current =
        typeof window !== 'undefined' ? window.scrollY : 0;

      const root = containerRef.current;
      const nextPhase: ZoomPhase = prefersReducedMotion() ? 'open' : 'opening';

      if (!root) {
        setMode('gallery');
        setPhotos([{ src, alt: '' }]);
        setActiveIndex(0);
        setPhase(nextPhase);
        return;
      }

      const nodes = Array.from(
        root.querySelectorAll<HTMLElement>('[data-story-photo-src]'),
      );
      const list: LightboxPhoto[] = nodes.map((el) => {
        const img = el.querySelector<HTMLImageElement>('img');
        const attrW = img ? Number(img.getAttribute('width')) : 0;
        const attrH = img ? Number(img.getAttribute('height')) : 0;
        return {
          src: el.dataset.storyPhotoSrc || '',
          alt: el.dataset.storyPhotoAlt || '',
          caption: el.dataset.storyPhotoCaption || undefined,
          width: img?.naturalWidth || attrW || img?.clientWidth || undefined,
          height: img?.naturalHeight || attrH || img?.clientHeight || undefined,
          originEl: img,
        };
      });

      const triggerIdx = trigger ? nodes.indexOf(trigger) : -1;
      const idx =
        triggerIdx >= 0
          ? triggerIdx
          : list.findIndex((item) => item.src === src);

      setMode('gallery');
      if (idx >= 0) {
        setPhotos(list);
        setActiveIndex(idx);
      } else {
        const fallbackImg =
          trigger?.querySelector<HTMLImageElement>('img') ?? null;
        setPhotos([{ src, alt: '', originEl: fallbackImg }]);
        setActiveIndex(0);
      }
      setPhase(nextPhase);
    },
    [cancelPendingAnimations, setHiddenOrigin],
  );

  const openSingleImage = useCallback(
    (img: HTMLImageElement) => {
      const src = img.currentSrc || img.getAttribute('src') || '';
      if (!src) return;

      cancelPendingAnimations();
      setHiddenOrigin(null);
      triggerRef.current = img;
      scrollStartYRef.current =
        typeof window !== 'undefined' ? window.scrollY : 0;

      const attrW = Number(img.getAttribute('width'));
      const attrH = Number(img.getAttribute('height'));
      const width = img.naturalWidth || attrW || img.clientWidth || undefined;
      const height =
        img.naturalHeight || attrH || img.clientHeight || undefined;

      setMode('single');
      setPhotos([
        {
          src,
          alt: img.alt || '',
          width,
          height,
          originEl: img,
        },
      ]);
      setActiveIndex(0);
      setPhase(prefersReducedMotion() ? 'open' : 'opening');
    },
    [cancelPendingAnimations, setHiddenOrigin],
  );

  const showPrev = useCallback(() => {
    clearImageAnimationStyles(stageImgRef.current);
    setActiveIndex((prev) => {
      if (prev === null || photos.length === 0) return prev;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    clearImageAnimationStyles(stageImgRef.current);
    setActiveIndex((prev) => {
      if (prev === null || photos.length === 0) return prev;
      return (prev + 1) % photos.length;
    });
  }, [photos.length]);

  // Keep hidden inline origin synced when navigating between gallery photos.
  useEffect(() => {
    if (phase === 'open' && activePhoto) {
      setHiddenOrigin(activePhoto.originEl ?? null);
    }
  }, [activePhoto, phase, setHiddenOrigin]);

  // FLIP zoom-in animation from the inline image's exact bounding rect.
  useIsomorphicLayoutEffect(() => {
    if (phase !== 'opening' || !activePhoto) return undefined;

    const targetImg = stageImgRef.current;
    const originEl = activePhoto.originEl ?? null;
    setHiddenOrigin(originEl);

    if (!targetImg || !originEl) {
      setPhase('open');
      return undefined;
    }

    const originRect = originEl.getBoundingClientRect();
    const targetRect = targetImg.getBoundingClientRect();
    const flip = computeFlipTransform(
      originRect,
      targetRect,
      parseBorderRadius(originEl),
      parseBorderRadius(targetImg),
    );

    if (!flip) {
      setPhase('open');
      return undefined;
    }

    targetImg.style.transition = 'none';
    targetImg.style.transform = flip.transform;
    targetImg.style.clipPath = flip.clipPath;
    // Commit inverse frame before starting the GPU transition to identity.
    void targetImg.offsetWidth;

    openRafRef.current = requestAnimationFrame(() => {
      openRafRef.current = null;
      targetImg.style.transition = '';
      targetImg.style.transform = 'translate3d(0, 0, 0) scale(1)';
      targetImg.style.clipPath = flip.settledClipPath;
      setPhase('open');
    });

    return () => {
      if (openRafRef.current !== null) {
        cancelAnimationFrame(openRafRef.current);
        openRafRef.current = null;
      }
    };
  }, [activePhoto, phase, setHiddenOrigin]);

  // Keyboard, scroll-to-dismiss, resize, and focus management while zoomed.
  useEffect(() => {
    if (phase === 'closed' || phase === 'closing' || activeIndex === null) {
      return undefined;
    }

    if (mode === 'gallery') {
      closeButtonRef.current?.focus({ preventScroll: true });
    } else {
      dialogRef.current?.focus({ preventScroll: true });
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      } else if (mode === 'gallery' && event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      } else if (mode === 'gallery' && event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      }
    };

    const onScroll = () => {
      if (
        Math.abs(window.scrollY - scrollStartYRef.current) >
        SCROLL_DISMISS_THRESHOLD
      ) {
        close({ fromScroll: true });
      }
    };

    const onResize = () => {
      close();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [activeIndex, close, mode, phase, showNext, showPrev]);

  const handleContainerClick = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>) => {
      const target = event.target;
      if (
        target instanceof HTMLImageElement &&
        target.dataset.zoomableImage === 'true'
      ) {
        openSingleImage(target);
      }
    },
    [openSingleImage],
  );

  const handleContainerKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const target = event.target;
      if (
        target instanceof HTMLImageElement &&
        target.dataset.zoomableImage === 'true'
      ) {
        event.preventDefault();
        openSingleImage(target);
      }
    },
    [openSingleImage],
  );

  const fittedStyle = useMemo<CSSProperties | undefined>(() => {
    if (
      !activePhoto ||
      !activePhoto.width ||
      !activePhoto.height ||
      typeof window === 'undefined'
    ) {
      return undefined;
    }
    const fitted = computeFittedRect(
      activePhoto.width,
      activePhoto.height,
      window.innerWidth,
      window.innerHeight,
      mode,
    );
    if (!fitted) return undefined;
    return {
      width: `${fitted.width}px`,
      height: `${fitted.height}px`,
    };
  }, [activePhoto, mode]);

  const isGallery = mode === 'gallery';
  const showOverlay =
    mounted &&
    phase !== 'closed' &&
    activePhoto !== null &&
    activeIndex !== null;

  const lightboxClasses = [
    'story-lightbox',
    isGallery ? 'story-lightbox--gallery' : 'story-lightbox--single',
    phase === 'open' ? 'is-open' : '',
    phase === 'closing' ? 'is-closing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <LightboxContext.Provider value={{ openPhoto }}>
      <>
        <div
          ref={containerRef}
          className="mdx-content"
          onClick={handleContainerClick}
          onKeyDown={handleContainerKeyDown}
        >
          {children}
        </div>
        {showOverlay &&
          createPortal(
            <div
              ref={dialogRef}
              tabIndex={-1}
              className={lightboxClasses}
              role="dialog"
              aria-modal="true"
              aria-label={isGallery ? 'Photo viewer' : 'Zoomed image'}
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
              onTouchStart={(event) => {
                if (!isGallery) return;
                const touch = event.touches[0];
                touchStartRef.current = touch
                  ? { x: touch.clientX, y: touch.clientY }
                  : null;
              }}
              onTouchEnd={(event) => {
                if (!isGallery || !touchStartRef.current) return;
                const touch = event.changedTouches[0];
                if (!touch) return;
                const dx = touch.clientX - touchStartRef.current.x;
                const dy = touch.clientY - touchStartRef.current.y;
                touchStartRef.current = null;
                if (
                  Math.abs(dx) >= SWIPE_THRESHOLD &&
                  Math.abs(dx) > Math.abs(dy)
                ) {
                  if (dx < 0) showNext();
                  else showPrev();
                }
              }}
            >
              <div
                className="story-lightbox-backdrop"
                aria-hidden="true"
                onClick={() => close()}
              />
              {isGallery && (
                <div className="story-lightbox-bar">
                  <span className="story-lightbox-counter" aria-live="polite">
                    {activeIndex + 1} / {photos.length}
                  </span>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    className="story-lightbox-btn"
                    aria-label="Close photo viewer"
                    onClick={() => close()}
                  >
                    ×
                  </button>
                </div>
              )}

              <div
                className="story-lightbox-stage"
                onClick={(event) => {
                  if (event.target === event.currentTarget) close();
                }}
              >
                {isGallery && photos.length > 1 && (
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
                    ref={stageImgRef}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    className="story-lightbox-img"
                    style={fittedStyle}
                    onClick={() => close()}
                  />
                  {isGallery && (activePhoto.caption || activePhoto.alt) && (
                    <figcaption className="story-lightbox-caption">
                      {activePhoto.caption || activePhoto.alt}
                    </figcaption>
                  )}
                </figure>

                {isGallery && photos.length > 1 && (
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

              {isGallery && photos.length > 1 && (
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
