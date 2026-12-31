// Usage: node scripts/life-design/log.mjs [--date YYYY-MM-DD] habit1 habit2 ...
import { addEntry, iso, resolveHabit } from './lib.mjs';

const args = process.argv.slice(2);
const di = args.indexOf('--date');
const date = di >= 0 ? args.splice(di, 2)[1] : iso(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Bad date ${date}`);
const out = [];
for (const name of args) {
  const id = resolveHabit(name);
  out.push({ habit: id, date, result: addEntry(id, date) });
}
console.log(JSON.stringify(out, null, 2));
