/**
 * Rebuilds data/bookshelf/goodreads.json from a Goodreads library export:
 *
 *   node scripts/import-goodreads.mjs ~/Downloads/goodreads_library_export.csv
 *
 * Only the fields below are copied. The export also holds private notes,
 * so never commit the CSV itself.
 */
import { readFileSync, writeFileSync } from 'fs';

const MIN_RATING = 4;
const OUTPUT = 'data/bookshelf/goodreads.json';

function parseCsv(text) {
  const rows = [[]];
  let field = '';
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (quoted) {
      if (char !== '"') field += char;
      else if (text[i + 1] === '"') field += text[++i];
      else quoted = false;
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',' || char === '\n') {
      rows[rows.length - 1].push(field);
      field = '';
      if (char === '\n') rows.push([]);
    } else if (char !== '\r') {
      field += char;
    }
  }

  const [header, ...body] = rows.filter((row) => row.length > 1);
  return body.map((row) =>
    Object.fromEntries(header.map((name, i) => [name, row[i] ?? ''])),
  );
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

const plainText = (html) =>
  html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => ENTITIES[name])
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const clean = (value) => value.replace(/\s+/g, ' ').trim();

const path = process.argv[2];
if (!path) {
  console.error('Usage: node scripts/import-goodreads.mjs <export.csv>');
  process.exit(1);
}

const byEdition = new Map();

parseCsv(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''))
  .filter(
    (row) =>
      row['Exclusive Shelf'] === 'read' &&
      Number(row['My Rating']) >= MIN_RATING,
  )
  .forEach((row) => {
    // Drops the series or imprint in trailing parentheses.
    const title = clean(row.Title).replace(/\s*\([^()]*\)$/, '');
    const author = clean(row.Author);
    const year = Number(row['Date Read'].slice(0, 4));
    const review = row.Spoiler ? '' : plainText(row['My Review']);
    const book = {
      goodreadsId: Number(row['Book Id']),
      title,
      author,
      rating: Number(row['My Rating']),
      pages: Number(row['Number of Pages']) || 250,
      ...(year && { year }),
      ...(review && { review }),
      dateRead: row['Date Read'].replaceAll('/', '-'),
    };

    // The same book logged in two editions appears once, preferring the dated.
    const key = `${title}|${author}`.toLowerCase();
    if (!byEdition.get(key)?.year) byEdition.set(key, book);
  });

// Latest reads first; books without a read date go last.
const books = [...byEdition.values()]
  .sort(
    (a, b) =>
      b.dateRead.localeCompare(a.dateRead) || a.title.localeCompare(b.title),
  )
  .map(({ dateRead, ...book }) => book);

writeFileSync(OUTPUT, `${JSON.stringify(books, null, 2)}\n`);
console.log(`Wrote ${books.length} books to ${OUTPUT}`);
