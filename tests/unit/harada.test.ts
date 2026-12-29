import { describe, expect, it } from 'vitest';

import { haradaGoals, techniques } from 'data/life-design/goals';
import { toGrid } from 'src/lib/harada';

// A desktop cell fits 13 characters per line at --text-xs.
const MAX_WORD = 13;
const MAX_CELL = 60;

describe('Harada goal charts', () => {
  it('has 10 goals with unique slugs', () => {
    expect(haradaGoals).toHaveLength(10);
    expect(new Set(haradaGoals.map((g) => g.slug)).size).toBe(10);
  });

  it.each(haradaGoals.map((g) => [g.slug, g] as const))(
    '%s is a complete chart',
    (_slug, goal) => {
      const techniqueIds = new Set(techniques.map((t) => t.id));
      const actions = goal.pillars.flatMap((p) => p.actions);

      expect(goal.pillars).toHaveLength(8);
      expect(new Set(goal.pillars.map((p) => p.id)).size).toBe(8);
      expect(actions).toHaveLength(64);
      expect(new Set(actions).size).toBe(64);

      for (const pillar of goal.pillars) {
        expect(techniqueIds.has(pillar.technique.id)).toBe(true);
      }
      expect(new Set(goal.startHere.map(String)).size).toBe(3);
      for (const [p, a] of goal.startHere) {
        expect(goal.pillars[p]?.actions[a]).toBeTruthy();
      }
    },
  );

  it.each(haradaGoals.map((g) => [g.slug, g] as const))(
    '%s maps to a 9x9 grid with matching pillar positions',
    (_slug, goal) => {
      const blocks = toGrid(goal);
      expect(blocks).toHaveLength(9);
      expect(blocks[4].isCenter).toBe(true);
      expect(blocks[4].cells[4]).toEqual({ kind: 'goal', text: goal.short });

      blocks.forEach((block, i) => {
        expect(block.cells).toHaveLength(9);
        if (i !== 4) expect(block.cells[4]).toEqual(blocks[4].cells[i]);
      });
    },
  );

  it('keeps cell text short enough for the chart', () => {
    const cells = haradaGoals.flatMap((g) =>
      toGrid(g).flatMap((b) => b.cells.map((c) => c.text)),
    );
    expect(cells.filter((t) => t.length > MAX_CELL)).toEqual([]);
    expect(
      cells.filter((t) => t.split(/[\s-]/).some((w) => w.length > MAX_WORD)),
    ).toEqual([]);
  });
});
