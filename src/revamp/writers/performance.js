import { roleName } from './proofs.js';
import { line } from './forms.js';

// In the writing copy all four closing scenes are available. A sitting
// through "If" has sixteen shared scenes and one pair chosen by the audience.
export const answers = [
  line('هَذَا ثَلْجٌ. اِنْزِلُوا!', 'Hādhā thalj. Inzilū!', 'It’s snow. Come down!'),
  line('هَذَا دَقِيقٌ. اِصْعَدُوا!', 'Hādhā daqīq. Iṣʿadū!', 'It’s flour. Come up!'),
];
export function runningOrder(book, choice) {
  const selected = book.finalPages || book.pages.map((_, i) => i + 1);
  if (!book.fork) return selected;
  const start = selected.slice(0, 16);
  return choice === 0 ? start.concat(17, 18) : choice === 1 ? start.concat(19, 20) : start;
}
export const cueId = (no, line) => (no - 1) * 2 + line;
export function progress(scenes, seen, active) {
  const seenAt = (id) => seen.has(id) || id === active;
  const missed = scenes
    .flatMap((no) => [cueId(no, 0), cueId(no, 1)])
    .findIndex((id) => !seenAt(id));
  const complete = scenes.filter((no) => seenAt(cueId(no, 0)) && seenAt(cueId(no, 1))).length;
  return { missed, complete };
}
export function spoken(book, no, line) {
  return roleName(book, no, line) || (line ? 'The answer' : 'The cue');
}
export function scriptLines(book, i, a, note, b) {
  const read = (row, j) => (row ? [spoken(book, i + 1, j), row.ar, '[' + row.response + ']'] : []);
  const forks =
    book.fork && i === 15 && b
      ? [
          'The audience chooses one ending.',
          answers[0].ar,
          'Play scenes 17 and 18, then close the curtain.',
          answers[1].ar,
          'Play scenes 19 and 20, then close the curtain.',
        ]
      : [];
  return [...read(a, 0), note, ...read(b, 1), ...forks];
}
