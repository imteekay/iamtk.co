// Where a popup goes. Below its link, or above when there is more room there, level
// with the start of the link (or a little left of the pointer), kept inside the
// window; it never covers its own link. A popup opened from a link inside another
// popup goes beside the link (gwern.net: right if it fits, else left), so the chain
// reads across. On a narrow screen every popup is a sheet across the bottom.

export const EDGE = 8; // keep popups this far from the window's edges
const GAP = 8; // between a link and its popup
const SIDE_GAP = 12;
export const SHEET = 720; // below this width popups are sheets

export type Place = {
  left?: number;
  top?: number;
  bottom?: number;
  h: number;
  above: boolean;
  sheet: boolean;
};

export type Point = { x: number; y: number };

const isTouchDevice = () => matchMedia('(pointer: coarse)').matches;

export function place(
  link: HTMLElement,
  wide: boolean,
  pointer: Point | null,
  nested = false,
): Place {
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const sheet = vw < SHEET;
  const rects = Array.from(link.getClientRects());
  let line = rects[0] || link.getBoundingClientRect();
  if (pointer) {
    line =
      rects.find((q) => pointer.y >= q.top - 2 && pointer.y <= q.bottom + 2) ||
      line;
  }
  const width = Math.min(wide ? 800 : 600, vw - 16);
  const bar = isTouchDevice() ? 46 : 32;
  if (sheet) {
    return { h: vh * 0.75 - bar, above: false, sheet };
  }
  const want = Math.min(vh * (wide ? 0.7 : 0.6), wide ? 680 : 560);

  if (nested) {
    const right = line.right + SIDE_GAP;
    const left = line.left - SIDE_GAP - width;
    const x =
      right + width <= vw - EDGE ? right : left >= EDGE ? left : undefined;
    if (x !== undefined) {
      const h = Math.min(want, vh - 2 * EDGE - bar);
      // Level with the link, moved up as far as it must to fit.
      const top = Math.max(EDGE, Math.min(line.top - 40, vh - EDGE - bar - h));
      return { left: x, top, h, above: false, sheet };
    }
  }

  const below = vh - line.bottom - GAP - EDGE;
  const above = line.top - GAP - EDGE;
  const x = pointer ? pointer.x - 40 : line.left - 24;
  const left = Math.max(EDGE, Math.min(x, vw - width - EDGE));
  const down = below >= want + bar || below >= above;
  return down
    ? {
        left,
        top: line.bottom + GAP,
        h: Math.max(120, Math.min(want, below - bar)),
        above: false,
        sheet,
      }
    : {
        left,
        bottom: vh - line.top + GAP,
        h: Math.max(120, Math.min(want, above - bar)),
        above: true,
        sheet,
      };
}
