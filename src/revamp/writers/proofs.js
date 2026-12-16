import { tokens, linesOn } from './forms.js';
export function wordInventory(book, bound) {
  const counts = new Map();
  for (const no of book.finalPages) {
    const i = no - 1;
    for (const row of linesOn(book.pages[i], bound[i])) {
      for (const word of tokens(row.ar)) counts.set(word, (counts.get(word) || 0) + 1);
    }
  }
  return counts;
}
// Actor numbers stay stable when the roles change or the other actor speaks first.
export function roleSlot(book, no, index) {
  const reverse = book.reverse?.includes(no) || (book.id === 'PRO-08' && no !== 18 && no !== 17);
  return reverse ? 1 - index : index;
}
export function roleName(book, no, index) {
  if (!book.voices || (book.finalPages && !book.finalPages.includes(no))) return '';
  const slot = roleSlot(book, no, index);
  if (book.company && slot === 1) return book.pages[no - 1].person;
  if (book.cast) return book.cast[Math.floor((no - 1) / 5)][slot];
  if (book.id === 'PLA-5') {
    if (!slot) return no < 9 ? 'Narrator · The camel’s movements' : 'The first girl';
    if (no >= 10 && no < 20) return 'The second girl';
  }
  return book.voices[slot];
}
// A late edit has to use the lines this writer actually chose. The
// first guide keeps its original proofs to preserve partially written saves.
export function proofs(book, page, bound, i) {
  if (book.form !== 'project' || book.id === 'PRO-01' || i !== 18 || !book.finalPages) return page;
  const chosen = (j, k) => book.pages[j].parts[k][bound[j][k]];
  const middle = book.finalPages.find((no) => no > 1 && no < 17) - 1;
  if (![6, 17, middle, 16].every((no) => bound[no])) return page;
  // Readers meet these slips eleven times. Keep each edition's order stable through
  // a reload and let the bound text influence where the printer put each slip.
  const sample = [17, middle, 16, 6].map((j) => ({
    title: book.pages[j].title,
    text: chosen(j, j === 16 ? 1 : 0),
  }));
  let mark = Number(book.id.slice(-2));
  for (const slip of sample)
    for (const ch of slip.text.ar) mark = (mark * 31 + ch.charCodeAt(0)) >>> 0;
  const orderIds = [0, 1, 2, 3];
  for (let k = 3; k > 0; k--) {
    const j = mark % (k + 1);
    [orderIds[k], orderIds[j]] = [orderIds[j], orderIds[k]];
    mark = Math.floor(mark / (k + 1));
  }
  return {
    ...page,
    cut: {
      heading: 'Three leaves at the press',
      steps: [
        'Find your revised opening. Leave the first attempt out.',
        'Find a line from “' + book.pages[middle].title + '”.',
        'Find your closing line from “' + book.pages[16].title + '”.',
      ],
      clue: 'One of the four slips belongs to the first opening, which stays in your notes. You can unfold the saved lines below.',
      rows: orderIds.map((k) => sample[k].text),
      order: [0, 1, 2].map((n) => orderIds.indexOf(n)),
      sample,
    },
  };
}
