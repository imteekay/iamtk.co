import { describe, expect, it } from 'vitest';

import {
  computeRightRailGeometry,
  computeSidenotePositions,
} from 'Base/components/Sidenotes';

describe('computeRightRailGeometry', () => {
  it('fits a clamped right-margin column on wide desktop viewports', () => {
    // 680px column centered inside 1440px -> left 380, right 1060
    const geom = computeRightRailGeometry({ right: 1060, width: 680 }, 1440);
    expect(geom).toEqual({
      fits: true,
      leftOffset: 712, // 680 + 32 gutter
      width: 260, // clamped to maxWidth
    });
  });

  it('shrinks width proportionally when available space is between min and max', () => {
    // available = 1260 - 970 - 32 - 16 = 242
    const geom = computeRightRailGeometry({ right: 970, width: 680 }, 1260);
    expect(geom).toEqual({
      fits: true,
      leftOffset: 712,
      width: 242,
    });
  });

  it('returns fits: false on narrow viewports or wide reader Page Width settings', () => {
    // 1024px viewport with 680px centered -> right = 852 -> available = 124 < 200
    expect(computeRightRailGeometry({ right: 852, width: 680 }, 1024)).toEqual({
      fits: false,
    });
    // Wide reader setting (1200px column inside 1440px) -> right = 1320
    expect(
      computeRightRailGeometry({ right: 1320, width: 1200 }, 1440),
    ).toEqual({ fits: false });
  });

  it('disables the right rail when printing', () => {
    expect(
      computeRightRailGeometry({ right: 1060, width: 680 }, 1440, {
        isPrint: true,
      }),
    ).toEqual({ fits: false });
  });
});

describe('computeSidenotePositions', () => {
  it('returns an empty map for empty input', () => {
    expect(computeSidenotePositions([])).toEqual({});
  });

  it('preserves exact anchor positions when notes do not collide', () => {
    const positions = computeSidenotePositions(
      [
        { id: 'fn-1', anchorTop: 100, height: 60 },
        { id: 'fn-2', anchorTop: 320, height: 80 },
      ],
      12,
    );
    expect(positions).toEqual({ 'fn-1': 100, 'fn-2': 320 });
  });

  it('pushes colliding consecutive notes downward while maintaining exact gap', () => {
    const positions = computeSidenotePositions(
      [
        { id: 'fn-1', anchorTop: 100, height: 64 },
        { id: 'fn-2', anchorTop: 125, height: 50 },
        { id: 'fn-3', anchorTop: 150, height: 70 },
        { id: 'fn-4', anchorTop: 420, height: 40 },
      ],
      12,
    );

    expect(positions['fn-1']).toBe(100);
    // 100 + 64 + 12 = 176
    expect(positions['fn-2']).toBe(176);
    // 176 + 50 + 12 = 238
    expect(positions['fn-3']).toBe(238);
    // Far enough below 238 + 70 + 12 = 320 -> snaps back to anchor 420
    expect(positions['fn-4']).toBe(420);
  });

  it('handles multiple footnotes sharing the same line in document order', () => {
    const positions = computeSidenotePositions(
      [
        { id: 'fn-a', anchorTop: 200, height: 40 },
        { id: 'fn-b', anchorTop: 200, height: 40 },
      ],
      12,
    );

    expect(positions['fn-a']).toBe(200);
    expect(positions['fn-b']).toBe(252);
  });
});
