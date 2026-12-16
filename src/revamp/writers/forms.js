// Every guided line here is a draft. A star marks the words the reader
// wants carried into the margin. It is stripped before display.
export function line(ar, tr, en) {
  return { ar, tr, en };
}
export const ideas = [
  'Place',
  'Correction',
  'Terms',
  'Directions',
  'Description',
  'Promise',
  'Two accounts',
  'Beginning',
];
export const jobs = [
  'Audience',
  'What you know',
  'Open questions',
  'One witness',
  'A different account',
  'Plan',
  'A first opening',
  'An easy passage',
  'A difficult passage',
  'Bridge',
  'Read-through',
  'The reader asks',
  'A shorter cut',
  'What’s missing',
  'Evidence',
  'Particulars',
  'An ending',
  'A new opening',
  'Final copy',
  'Handover',
];
export const labels = {
  book: 'My books',
  visitor: 'Visitors',
  news: 'Harbour paper',
  play: 'Rehearsals',
  project: 'Long projects',
};
export function edition(id, world, title, about, pages, other = {}) {
  const form = { BOK: 'book', STR: 'visitor', NEW: 'news', PLA: 'play', PRO: 'project' }[
    id.split('-')[0]
  ];
  return { id, form, world, title, about, pages, ...other };
}
export function page(
  title,
  person,
  word,
  context,
  question,
  source,
  first,
  second,
  third,
  fourth,
  recall
) {
  const ar = source.ar.split(' ');
  const proof = ar.flatMap((w, i) => (w.startsWith('*') ? [i] : []));
  return {
    title,
    person,
    word,
    context,
    question,
    witness: { ...source, ar: source.ar.replace(/\*/gu, '') },
    proof,
    parts: [
      [first, second],
      [third, fourth],
    ],
    recall,
  };
}
export function ink(ar, tr, en, response) {
  return { ...line(ar, tr, en), response };
}
export function partLabel(book, i) {
  return {
    book: ideas[i],
    visitor: 'First meeting',
    play: 'Scene ' + (i + 1),
    news: i ? 'The following week' : 'First edition',
    project: jobs[i],
  }[book.form];
}
export const spine = (id) => id[0] + id.slice(-2);
export const linesOn = (p, selection) => p.parts.map((pair, i) => pair[selection[i]]);
export const dispatch = (p) => (p.cut?.printed ? p.cut.order.map((i) => p.cut.rows[i]) : []);
export const sentences = (p) => [p.witness, ...p.parts.flat()];
export const tokens = (ar) =>
  ar
    .replace(/[؟،.!؛«»]/gu, '')
    .trim()
    .split(/\s+/u);
export const publication = (book, i) =>
  ({
    book: i === 7 ? 'Bind my book' : 'Keep this page',
    visitor: 'Hand over my note',
    news: i ? 'Print my follow-up' : 'Post on the quay',
    play: i === 19 ? 'Open the curtain' : 'Give the cue',
    project: i === 19 ? 'Give the finished work' : 'Keep this draft',
  })[book.form];
