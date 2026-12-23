export type ZoomMode = 'single' | 'gallery';

export type RectLike = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type FittedDimensions = {
  width: number;
  height: number;
};

export type FlipGeometry = {
  transform: string;
  clipPath: string;
  settledClipPath: string;
};

const MAX_UPSCALE = 2.5;
const EPSILON = 0.25;

function roundPx(value: number): number {
  return Math.abs(value) < EPSILON ? 0 : Math.round(value * 100) / 100;
}

/**
 * Computes the viewport-fitted dimensions for a zoomed image while preserving
 * its natural aspect ratio. Mirrors the CSS stage limits for both pure Medium
 * single-image zoom and gallery lightbox mode.
 */
export function computeFittedRect(
  naturalWidth: number,
  naturalHeight: number,
  viewportWidth: number,
  viewportHeight: number,
  mode: ZoomMode,
): FittedDimensions | null {
  if (
    naturalWidth <= 0 ||
    naturalHeight <= 0 ||
    viewportWidth <= 0 ||
    viewportHeight <= 0
  ) {
    return null;
  }

  const isDesktop = viewportWidth >= 768;
  const maxWidth =
    mode === 'single'
      ? Math.min(viewportWidth * 0.92, 1280)
      : Math.min(viewportWidth * (isDesktop ? 0.8 : 0.92), 1180);
  const maxHeight =
    mode === 'single'
      ? viewportHeight * 0.88
      : viewportHeight * (isDesktop ? 0.8 : 0.76);

  const fitScale = Math.min(
    maxWidth / naturalWidth,
    maxHeight / naturalHeight,
    MAX_UPSCALE,
  );

  return {
    width: Math.round(naturalWidth * fitScale),
    height: Math.round(naturalHeight * fitScale),
  };
}

/**
 * Computes the inverse FLIP transform and clip-path needed to place the
 * centered zoomed image directly over its inline origin bounding box.
 *
 * Using the cover scale (`Math.max(sx, sy)`) combined with `clip-path: inset(...)`
 * makes both uncropped images and `object-fit: cover` cropped gallery tiles
 * animate smoothly without aspect-ratio distortion.
 */
export function computeFlipTransform(
  originRect: RectLike,
  targetRect: RectLike,
  originRadius = 0,
  targetRadius = 8,
): FlipGeometry | null {
  if (
    originRect.width <= 0 ||
    originRect.height <= 0 ||
    targetRect.width <= 0 ||
    targetRect.height <= 0
  ) {
    return null;
  }

  const originCenterX = originRect.left + originRect.width / 2;
  const originCenterY = originRect.top + originRect.height / 2;
  const targetCenterX = targetRect.left + targetRect.width / 2;
  const targetCenterY = targetRect.top + targetRect.height / 2;

  const dx = roundPx(originCenterX - targetCenterX);
  const dy = roundPx(originCenterY - targetCenterY);

  const sx = originRect.width / targetRect.width;
  const sy = originRect.height / targetRect.height;
  const scale = Math.max(sx, sy);

  if (!Number.isFinite(scale) || scale <= 0) {
    return null;
  }

  const insetX = roundPx(
    Math.max(0, (targetRect.width - originRect.width / scale) / 2),
  );
  const insetY = roundPx(
    Math.max(0, (targetRect.height - originRect.height / scale) / 2),
  );

  const initialRadius = roundPx(Math.max(0, originRadius) / scale);
  const settledRadius = roundPx(Math.max(0, targetRadius));

  return {
    transform: `translate3d(${dx}px, ${dy}px, 0) scale(${Number(
      scale.toFixed(4),
    )})`,
    clipPath: `inset(${insetY}px ${insetX}px ${insetY}px ${insetX}px round ${initialRadius}px)`,
    settledClipPath: `inset(0px 0px 0px 0px round ${settledRadius}px)`,
  };
}

/**
 * Returns true when at least part of `rect` intersects the visible viewport.
 */
export function isRectInViewport(
  rect: RectLike,
  viewportWidth: number,
  viewportHeight: number,
): boolean {
  if (rect.width <= 0 || rect.height <= 0) return false;
  const right = rect.left + rect.width;
  const bottom = rect.top + rect.height;
  return (
    right > 0 &&
    rect.left < viewportWidth &&
    bottom > 0 &&
    rect.top < viewportHeight
  );
}
