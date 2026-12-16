import { dispatch, linesOn } from './forms.js';
import { catalogue, works } from './cases.js';

// Stories stand on their own, but Luay can go back to the exact article
// from this player's archive. Unwritten copy is never guessed.
// Only completed editions can enter the portable newspaper. Drafts and
// individual personal notes remain available from each piece as before.
export function issues(s) {
  return works.filter((w) => w.form === 'news' && s.files[w.id]?.bound?.length === w.pages.length);
}
export function printedLines(w, p, first, note, last) {
  const middle =
    w.id === 'NEW-51' && !note && first && last ? [first + ' ' + last] : [first, note, last];
  return [...dispatch(p).map((l) => l.ar), ...middle].filter(Boolean);
}
export function newspaper(s, notes = {}) {
  return issues(s)
    .map((w) => {
      const copy = w.pages.map((p, i) => {
        const pair = s.files[w.id].bound[i];
        const [a, b] = linesOn(p, pair);
        return [p.title, ...printedLines(w, p, a.ar, notes[w.id + '/' + i]?.trim(), b.ar)].join(
          '\n'
        );
      });
      return [w.id.slice(-2) + ' · ' + w.title, ...copy].join('\n\n');
    })
    .join('\n\n\n');
}
const related = {
  'NEW-16': [
    'NEW-15',
    'Compare the yard report with the figures at the scales. Which sentence would you keep now?',
  ],
  'NEW-19': [
    'NEW-18',
    'Did you promise a sailing or report a plan? Check the first line of your own announcement.',
  ],
  'NEW-31': ['NEW-30', 'Was your warning a promise? A reader has kept the words you used.'],
  'NEW-42': ['NEW-39', 'Trace the claim back to the speech you covered three weeks earlier.'],
  'NEW-52': [
    'NEW-51',
    'The letter is about your year on the quay. Take another look at your last headline.',
  ],
};
export function clipping(s, w) {
  const pair = related[w.id];
  if (!pair) return null;
  const [id, question] = pair;
  const earlier = catalogue.get(id);
  if (!earlier) return null;
  const rows = (s.files[id]?.bound || []).map((choice, i) => {
    const p = earlier.pages[i];
    return { name: p.title, lines: [...dispatch(p), ...linesOn(p, choice)] };
  });
  return { id, title: earlier.title, question, rows };
}
