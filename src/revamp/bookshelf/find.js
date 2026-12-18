import { canonical } from '../study/text.js';

// Move complete titles to the front before cutting the list into shelves.
// Keep the player's old order within each group, including pinned books.
const plain = (s) => canonical(s.toLowerCase(), false).replace(/\s+/gu, ' ').trim();
export function findOnShelf(list, query, region = null, grade = 0) {
  const q = plain(query);
  const exact = [],
    other = [];
  for (const t of list) {
    if ((region && region !== t.place) || (grade && grade !== t.grade)) continue;
    if (!q) other.push(t);
    else {
      const names = [plain(t.title), plain(t.ar)];
      if (names.includes(q)) exact.push(t);
      else if ([...names, plain(t.reader), plain(t.place)].join(' ').includes(q)) other.push(t);
    }
  }
  return exact.concat(other);
}
