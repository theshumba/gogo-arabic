import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { books, byId } from '../../../src/revamp/bookshelf/catalogue.js';
let index = null;
if (process.env.GOGO_SHELF_INDEX)
  index = new Map(
    readFileSync(process.env.GOGO_SHELF_INDEX, 'utf8')
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((r) => {
        const [id, region, title, , units, access] = r.split('\t');
        return [id, { region, title, units: Number(units), access }];
      })
  );
assert.equal(books.length, byId.size);
const seen = new Set();
for (const t of books) {
  if (index) {
    const proposal = index.get(t.id);
    assert.equal(proposal?.region, t.place, t.id);
    assert.equal(proposal?.access, t.find ? 'find' : 'comes', t.id);
    if (t.isCircle) assert.equal(t.chapters.length, proposal.units);
  }
  if (t.grade === 1) assert(t.wordCount >= 60, t.id);
  for (const page of t.pages.filter((p) => p.pair)) {
    const line = page.pair.ar;
    if (seen.has(line)) console.log('Repeated page', t.id, line);
    seen.add(line);
  }
}
for (let i = 0; i <= 7; i++) {
  const rows = books.filter((t) => t.grade === i);
  if (!rows.length) continue;
  console.log(i ? 'Grade ' + i : 'Circle', {
    titles: rows.length,
    sections: rows.flatMap((t) => t.chapters).length,
    passages: rows.flatMap((t) => t.pages.filter((p) => p.pair)).length,
    words: rows.reduce((n, t) => n + t.wordCount, 0),
    min: Math.min(...rows.map((t) => t.wordCount)),
    max: Math.max(...rows.map((t) => t.wordCount)),
  });
}
console.log({
  titles: books.length,
  unique: seen.size,
  finds: books.filter((t) => t.find).length,
  readingWords: books.reduce((n, t) => n + t.wordCount, 0),
});
