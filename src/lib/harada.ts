import type { HaradaGoal } from 'data/life-design/goals/types';

export type ChartCell = {
  kind: 'goal' | 'pillar' | 'action';
  text: string;
  pillarId?: string;
};

export type ChartBlock = {
  label: string;
  isCenter: boolean;
  cells: ChartCell[]; // 9 cells, row by row
};

/** Put the center item in the middle of 8 surrounding ones (row by row). */
function surround<T>(center: T, around: T[]): T[] {
  return [...around.slice(0, 4), center, ...around.slice(4)];
}

/**
 * Open Window 64: 9 blocks of 9 cells, row by row. A pillar sits in the center
 * block at the same position its own block has in the chart.
 */
export function toGrid(goal: HaradaGoal): ChartBlock[] {
  const center: ChartBlock = {
    label: `Main goal: ${goal.name}`,
    isCenter: true,
    cells: surround<ChartCell>(
      { kind: 'goal', text: goal.short },
      goal.pillars.map((p) => ({
        kind: 'pillar',
        text: p.title,
        pillarId: p.id,
      })),
    ),
  };
  const outer = goal.pillars.map<ChartBlock>((p) => ({
    label: `Pillar: ${p.title}`,
    isCenter: false,
    cells: surround<ChartCell>(
      { kind: 'pillar', text: p.title, pillarId: p.id },
      p.actions.map((text) => ({ kind: 'action', text })),
    ),
  }));
  return surround(center, outer);
}
