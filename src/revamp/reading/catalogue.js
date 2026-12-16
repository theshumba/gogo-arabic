import { key } from './cases/key.js';
import { soap } from './cases/soap.js';
import { evening } from './cases/evening.js';
import { hen } from './cases/hen.js';
import { ladder } from './cases/ladder.js';
import { WORLDS } from '../atlas.js';

export const books = [ladder, hen, key, soap, evening];
export const index = new Map(books.map((b) => [b.id, b]));
if (index.size !== books.length) throw Error('Duplicate entry in the reading room');
export const area = (b) => WORLDS.find((w) => w.id === b.world);
export function unlocked(book, f = {}) {
  if (!book || !f.errand) return false;
  if (book.need) return !!f[book.need];
  const w = area(book);
  return w && (!w.readyFact || f[w.readyFact] || f[w.master.fact] || f.boundManuscript);
}
