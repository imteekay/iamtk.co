import fs from 'fs';
import path from 'path';

export const ROOT = process.cwd();
export const HABIT_DIR = path.join(ROOT, 'data/habit-tracker');
export const targets = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'data/life-design/targets.json'), 'utf8'),
);
const ROW = /\{ date: '(\d{4}-\d{2}-\d{2})', count: (\d+), level: (\d) \}/g;

export const habitFile = (id) => path.join(HABIT_DIR, `${id}.ts`);
export function readDates(id) {
  const f = habitFile(id);
  if (!fs.existsSync(f)) throw new Error(`No habit file for "${id}"`);
  const src = fs.readFileSync(f, 'utf8');
  return [...src.matchAll(ROW)]
    .filter((m) => Number(m[2]) > 0)
    .map((m) => m[1]);
}
export function resolveHabit(name) {
  const key = name.trim().toLowerCase();
  const id = targets.aliases[key] ?? key;
  if (!fs.existsSync(habitFile(id))) throw new Error(`Unknown habit "${name}"`);
  return id;
}
export function addEntry(id, date) {
  const f = habitFile(id);
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  if (readDates(id).includes(date)) return 'exists';
  const idxs = lines
    .map((l, i) => (l.match(/^\s*\{ date: '/) ? i : -1))
    .filter((i) => i >= 0);
  const year = date.slice(0, 4);
  const row = `  { date: '${date}', count: 1, level: 4 },`;
  // insert before the first row of this file that is later than `date`, else after the last row
  const dateOf = (i) => lines[i].match(/date: '(\d{4}-\d{2}-\d{2})'/)[1];
  const later = idxs.find((i) => dateOf(i) > date);
  if (later !== undefined) lines.splice(later, 0, row);
  else lines.splice(idxs[idxs.length - 1] + 1, 0, row);
  fs.writeFileSync(f, lines.join('\n'));
  return 'added';
}
export const iso = (d) => d.toISOString().slice(0, 10);
export const addDays = (s, n) => {
  const d = new Date(`${s}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
};
export function mondayOf(s) {
  const d = new Date(`${s}T00:00:00Z`);
  return addDays(s, -((d.getUTCDay() + 6) % 7));
}
export function isoWeekLabel(monday) {
  const d = new Date(`${monday}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 3); // Thursday decides the ISO year
  const year = d.getUTCFullYear();
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const w1 = mondayOf(iso(jan4));
  const week =
    Math.floor(
      (new Date(`${monday}T00:00:00Z`) - new Date(`${w1}T00:00:00Z`)) / 6048e5,
    ) + 1;
  return `${year}-W${String(week).padStart(2, '0')}`;
}
export function researchLogEntries(from, to) {
  const f = path.resolve(ROOT, targets.researchLog);
  if (!fs.existsSync(f)) return null;
  const dates = [
    ...fs.readFileSync(f, 'utf8').matchAll(/^## (\d{4}-\d{2}-\d{2})/gm),
  ].map((m) => m[1]);
  return dates.filter((d) => d >= from && d <= to).length;
}
export const status = (ratio) =>
  ratio >= 0.8 ? 'green' : ratio >= 0.5 ? 'yellow' : 'red';
