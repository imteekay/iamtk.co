export type ReviewStatus = 'green' | 'yellow' | 'red';

export type ScorecardWeek = {
  week: string; // e.g. 2027-W01
  start: string; // ISO date of Monday
  status: Record<string, ReviewStatus>; // goal id -> status
  decision?: string; // keep / adjust / shrink / swap, plus one line why
  note?: string;
};

export type Scorecard = {
  period: string;
  targets: { tier1: string[]; tier2: string[] };
  weeks: ScorecardWeek[];
};

export const STATUS_EMOJI: Record<ReviewStatus, string> = {
  green: '🟢',
  yellow: '🟡',
  red: '🔴',
};

/** Public docs link to repo files with relative paths; on the site, keep the text only. */
export function stripRelativeLinks(markdown: string): string {
  return markdown.replace(/\[([^\]]+)\]\((?:\.\.?\/)[^)]*\)/g, '$1');
}

/** Status from completion ratio (actual / target): green >= 0.8, yellow >= 0.5, red otherwise. */
export function statusFromRatio(ratio: number): ReviewStatus {
  if (ratio >= 0.8) return 'green';
  if (ratio >= 0.5) return 'yellow';
  return 'red';
}
