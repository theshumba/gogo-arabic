import { works } from './cases.js';
import { ideas, linesOn } from './forms.js';
import { printedLines } from './clippings.js';

// A new reading order is a way of looking at the book. The draft, page
// numbers, memories, note keys and saved editions retain their original order.
export const firstPages = (reverse) =>
  reverse ? [7, 0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5, 6, 7];
export const homeShelf = (s, allowed = () => true) =>
  works.filter(
    (w) => w.form === 'book' && allowed(w) && s.files[w.id]?.bound?.length === w.pages.length
  );

export const lenses = [
  'What words helped the reader find a place?',
  'Which line corrected the record?',
  'What happened if the arrangement fell through?',
  'What did the reader need to do next?',
  'What could the reader see, hear or smell?',
  'What did you promise to do?',
  'What did the other witness remember?',
  'Why did that moment belong at the beginning?',
];

export function pairPages(s, books, kind, at) {
  const pageAt = (w) => {
    const p = w.pages[kind];
    const [first, last] = linesOn(p, s.files[w.id].bound[kind]);
    return { book: w.id, title: w.title, subtitle: p.title, first, last, reader: p.person };
  };
  const own = pageAt(books[at]);
  // Present the other page with its true provenance on a miss. Never
  // invent a line for an unfinished or inaccessible volume.
  const other = books
    .slice(at + 1)
    .concat(books.slice(0, at))
    .find((w) => pageAt(w).last.ar !== own.last.ar);
  if (!other) return null;
  const options = [own, pageAt(other)];
  const correct = (at + kind + s.files[own.book].bound[kind][0]) % 2;
  if (correct) options.reverse();
  return { ...own, options, correct, question: lenses[kind] };
}
export function anthology(s, notes, allowed, kind) {
  const all = homeShelf(s, allowed);
  if (ideas[kind] === undefined || !Number.isInteger(kind)) return '';
  return [
    ideas[kind],
    ...all.map((w) => {
      const p = w.pages[kind],
        pair = s.files[w.id].bound[kind];
      const [a, b] = linesOn(p, pair);
      return [
        w.title + ' · ' + p.title,
        ...printedLines(w, p, a.ar, notes[w.id + '/' + kind]?.trim(), b.ar),
      ].join('\n');
    }),
  ].join('\n\n');
}
