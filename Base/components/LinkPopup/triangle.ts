// The hover triangle (https://mayank.co/blog/hover-triangles/, as in noghartt.dev):
// moving from a link to its popup often crosses other links. While the pointer stays
// inside the triangle between where it left the link and the popup's near edge, and
// keeps moving, nothing else opens and the popup doesn't close.
import type { Point } from './place';

const AIM_IDLE = 400; // ms without moving inside the triangle before it lapses

export type Aim = { el: HTMLElement; x: number; y: number; t: number };

type P = [number, number];

// The point is inside when it is on the same side of all three edges.
const inTriangle = (px: number, py: number, [a, b, c]: [P, P, P]) => {
  const side = (p: P, q: P) =>
    (px - q[0]) * (p[1] - q[1]) - (p[0] - q[0]) * (py - q[1]);
  const s = [side(a, b), side(b, c), side(c, a)];
  return !(s.some((v) => v < 0) && s.some((v) => v > 0));
};

export function aiming(aim: Aim | null, pointer: Point | null): boolean {
  if (!aim || !pointer || !aim.el.isConnected) return false;
  if (performance.now() - aim.t > AIM_IDLE) return false;
  const r = aim.el.getBoundingClientRect();
  const { x, y } = pointer;
  if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return false;
  // Toward the popup's near edge: its side for a popup beside the link, else its
  // top or bottom.
  let a: P;
  let b: P;
  if (r.left >= aim.x)
    [a, b] = [
      [r.left, r.top],
      [r.left, r.bottom],
    ];
  else if (r.right <= aim.x)
    [a, b] = [
      [r.right, r.top],
      [r.right, r.bottom],
    ];
  else {
    const edge = r.top >= aim.y ? r.top : r.bottom;
    [a, b] = [
      [r.left, edge],
      [r.right, edge],
    ];
  }
  return inTriangle(x, y, [[aim.x, aim.y], a, b]);
}
