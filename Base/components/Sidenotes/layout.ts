export type RightRailOptions = {
  minWidth?: number;
  maxWidth?: number;
  gutter?: number;
  edgePadding?: number;
  isPrint?: boolean;
};

export type RightRailGeometry =
  | { fits: false }
  | { fits: true; leftOffset: number; width: number };

export type SidenoteMeasure = {
  id: string;
  anchorTop: number;
  height: number;
};

const DEFAULT_MIN_WIDTH = 200;
const DEFAULT_MAX_WIDTH = 260;
const DEFAULT_GUTTER = 32;
const DEFAULT_EDGE_PADDING = 16;

/**
 * Computes whether a right-margin sidenote column fits beside `article.post`
 * given the current viewport width and the article's bounding rect (which
 * also adapts automatically when the reader changes Page Width in Settings).
 */
export function computeRightRailGeometry(
  articleRect: { right: number; width: number },
  viewportWidth: number,
  options: RightRailOptions = {},
): RightRailGeometry {
  const {
    minWidth = DEFAULT_MIN_WIDTH,
    maxWidth = DEFAULT_MAX_WIDTH,
    gutter = DEFAULT_GUTTER,
    edgePadding = DEFAULT_EDGE_PADDING,
    isPrint = false,
  } = options;

  if (isPrint) return { fits: false };

  const available = viewportWidth - articleRect.right - gutter - edgePadding;
  if (available < minWidth) {
    return { fits: false };
  }

  return {
    fits: true,
    leftOffset: Math.round(articleRect.width + gutter),
    width: Math.min(maxWidth, Math.floor(available)),
  };
}

/**
 * Deterministic single-pass vertical layout solver that aligns each sidenote
 * with its superscript reference while guaranteeing at least `gap` pixels of
 * vertical breathing room between consecutive notes.
 */
export function computeSidenotePositions(
  items: SidenoteMeasure[],
  gap = 12,
): Record<string, number> {
  if (items.length === 0) return {};

  const indexed = items.map((item, order) => ({ ...item, order }));
  indexed.sort((a, b) => a.anchorTop - b.anchorTop || a.order - b.order);

  const positions: Record<string, number> = {};
  let minNextTop = 0;

  for (const item of indexed) {
    const desired = Math.max(0, Math.round(item.anchorTop));
    const top = Math.max(desired, minNextTop);
    positions[item.id] = top;
    minNextTop = top + Math.ceil(item.height) + gap;
  }

  return positions;
}
