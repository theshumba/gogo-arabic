import { palace4 } from './cases/palace4.js';
import { palace3 } from './cases/palace3.js';
import { palace2 } from './cases/palace2.js';
import { palace1 } from './cases/palace1.js';
import { coast4 } from './cases/coast4.js';
import { coast3 } from './cases/coast3.js';
import { coast2 } from './cases/coast2.js';
import { coast1 } from './cases/coast1.js';
import { mountain4 } from './cases/mountain4.js';
import { mountain3 } from './cases/mountain3.js';
import { mountain2 } from './cases/mountain2.js';
import { mountain1 } from './cases/mountain1.js';
import { camp4 } from './cases/camp4.js';
import { camp3 } from './cases/camp3.js';
import { camp2 } from './cases/camp2.js';
import { camp1 } from './cases/camp1.js';
import { farm4 } from './cases/farm4.js';
import { farm3 } from './cases/farm3.js';
import { farm2 } from './cases/farm2.js';
import { farm1 } from './cases/farm1.js';
import { market4 } from './cases/market4.js';
import { market3 } from './cases/market3.js';
import { market2 } from './cases/market2.js';
import { market1 } from './cases/market1.js';
import { library4 } from './cases/library4.js';
import { library3 } from './cases/library3.js';
import { library2 } from './cases/library2.js';
import { library1 } from './cases/library1.js';
import { roadCases } from './cases/roadCases.js';
import { register } from './cases/register.js';
import { stalls } from './cases/stalls.js';
import { oven } from './cases/oven.js';
import { investigation } from './paper.js';
import { first, records as cases, books as records } from './bindings.js';
export { unlocked, area } from './bindings.js';
const texts = {
  ...oven,
  ...stalls,
  ...register,
  ...roadCases,
  ...library1,
  ...library2,
  ...library3,
  ...library4,
  ...market1,
  ...market2,
  ...market3,
  ...market4,
  ...farm1,
  ...farm2,
  ...farm3,
  ...farm4,
  ...camp1,
  ...camp2,
  ...camp3,
  ...camp4,
  ...mountain1,
  ...mountain2,
  ...mountain3,
  ...mountain4,
  ...coast1,
  ...coast2,
  ...coast3,
  ...coast4,
  ...palace1,
  ...palace2,
  ...palace3,
  ...palace4,
};
export const books = [...first, ...cases.map((c) => investigation(c, texts[c.id]))];
export const index = new Map(books.map((b) => [b.id, b]));
// Every signal that can restore a paper on Continue must have a real text.
if (records.length !== books.length || index.size !== books.length)
  throw Error('A reading file is missing');
for (const note of records) {
  const full = index.get(note.id);
  if (
    !full ||
    full.letters.length !== note.letters.length ||
    full.letters.some((l, i) => l.lines.length !== note.letters[i].lines.length)
  )
    throw Error('The witnesses do not match the record for ' + note.id);
}
