import { describe, expect, it } from 'vitest';

import { aiming } from 'Base/components/LinkPopup/triangle';

function makeConnectedBox(rect: DOMRect) {
  const el = document.createElement('div');
  document.body.appendChild(el);
  el.getBoundingClientRect = () => rect;
  return el;
}

describe('LinkPopup hover triangle (aiming)', () => {
  it('returns false for null inputs, disconnected elements, or expired aim', () => {
    const el = document.createElement('div');
    expect(aiming(null, { x: 10, y: 10 })).toBe(false);
    expect(aiming({ el, x: 0, y: 0, t: performance.now() }, null)).toBe(false);
    // Disconnected element
    expect(
      aiming({ el, x: 0, y: 0, t: performance.now() }, { x: 5, y: 5 }),
    ).toBe(false);

    const connected = makeConnectedBox(new DOMRect(100, 50, 200, 100));
    expect(
      aiming(
        { el: connected, x: 50, y: 100, t: performance.now() - 500 },
        { x: 75, y: 100 },
      ),
    ).toBe(false);
  });

  it('returns true while moving inside the triangle toward a popup to the right and false outside or inside the popup', () => {
    const popup = makeConnectedBox(new DOMRect(100, 50, 200, 100));
    const now = performance.now();

    // Pointer halfway between link (50, 100) and popup left edge (100, 50..150)
    expect(
      aiming({ el: popup, x: 50, y: 100, t: now }, { x: 75, y: 100 }),
    ).toBe(true);
    // Pointer far above the triangle
    expect(aiming({ el: popup, x: 50, y: 100, t: now }, { x: 75, y: 10 })).toBe(
      false,
    );
    // Pointer already inside the popup box
    expect(
      aiming({ el: popup, x: 50, y: 100, t: now }, { x: 150, y: 100 }),
    ).toBe(false);
  });

  it('handles popups positioned below the link', () => {
    const popup = makeConnectedBox(new DOMRect(100, 200, 200, 100));
    const now = performance.now();

    expect(
      aiming({ el: popup, x: 200, y: 100, t: now }, { x: 200, y: 150 }),
    ).toBe(true);
    expect(
      aiming({ el: popup, x: 200, y: 100, t: now }, { x: 200, y: 50 }),
    ).toBe(false);
  });
});
