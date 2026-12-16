import { palaceFiles } from './cases/palaceFiles.js';
import { coastFiles } from './cases/coastFiles.js';
import { mountainFiles } from './cases/mountainFiles.js';
import { campFiles } from './cases/campFiles.js';
import { farmFiles } from './cases/farmFiles.js';
import { marketFiles } from './cases/marketFiles.js';
import { libraryFiles } from './cases/libraryFiles.js';
import { ovenFiles, soukFiles, schoolFiles, roadFiles } from './cases/oasisFiles.js';
import { key } from './cases/key.js';
import { soap } from './cases/soap.js';
import { evening } from './cases/evening.js';
import { hen } from './cases/hen.js';
import { ladder } from './cases/ladder.js';
import { WORLDS } from '../atlas.js';

// A paper carries just the number of notes, its decision and the memory
// left at a real place. The larger texts stay out of the opening scene.
export function docket(card) {
  const count = card.notes || '22222222';
  if (!/^[2-9]{8}$/.test(count)) throw Error('Invalid witnesses for ' + card.id);
  return { ...card, find: 7, letters: [...count].map((n) => ({ lines: { length: Number(n) } })) };
}
export const first = [ladder, hen, key, soap, evening];
export const records = [
  ...ovenFiles,
  ...soukFiles,
  ...schoolFiles,
  ...roadFiles,
  ...libraryFiles,
  ...marketFiles,
  ...farmFiles,
  ...campFiles,
  ...mountainFiles,
  ...coastFiles,
  ...palaceFiles,
];
export const books = [...first, ...records.map(docket)];
export const index = new Map(books.map((b) => [b.id, b]));
if (index.size !== books.length) throw Error('Duplicate entry in the reading room');
export const area = (b) => WORLDS.find((w) => w.id === b.world);
export function unlocked(book, f = {}) {
  if (!book || !f.errand) return false;
  if (book.need) return !!f[book.need];
  const w = area(book);
  return w && (!w.readyFact || f[w.readyFact] || f[w.master.fact] || f.boundManuscript);
}
