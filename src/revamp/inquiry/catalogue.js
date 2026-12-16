import { canonical, mix } from '../study/text.js';
import { match } from '../reading/compose.js';

import { source } from './folders.js';
// The harbour and the jug each begin with one job for every space.
// Keep their supplementary slips separate so that no heading gets skipped.
function dealt(id, sort, count) {
  const seed = id + 'slips';
  return count
    ? [...mix(sort.slice(0, count), seed), ...mix(sort.slice(count), seed + 'more')]
    : mix(sort, seed);
}
export function rackCount(id) {
  return id === 'PAT-080' ? 5 : id === 'PAT-089' ? 6 : 0;
}
export function sortedRack({ id, tasks, bins }, through) {
  const count = rackCount(id) || tasks.length;
  const done = tasks.filter((t) => t.kind === 'sort' && t.n <= count && t.n <= through);
  return bins.map((label, i) => ({ label, rows: done.filter((t) => t.answer === i) }));
}
// Keep spelling, hamza, quotes and punctuation when covering vocalisation.
export function unpointed(ar) {
  return ar.normalize('NFC').replace(/[\u064b-\u0652\u0670]/gu, '');
}
const plan = (row) => {
  const { id, options, question, sort, bins, ink } = row;
  const [letter, meaning, prompt, yes, second, third, clue] = row.note;
  const tasks = [
    {
      kind: 'notice',
      prompt: row.ask,
      labels: options,
      answer: 0,
      clue: row.tip,
      explain: row.why,
    },
    ...dealt(id, sort, rackCount(id)).map(([answer, ar, en, clue], j) => ({
      kind: 'sort',
      n: j + 1,
      length: sort.length,
      prompt: question,
      ar,
      en,
      cover:
        id === 'PAT-120'
          ? unpointed(ar)
          : id === 'PAT-010'
            ? canonical(ar.split(' ')[0], false) + ' ' + ar.slice(ar.indexOf(' ') + 1)
            : null,
      labels: bins,
      answer,
      clue: clue || row.tip,
    })),
    ...ink.map(([prompt, ar, ...extras], j) => ({
      kind: 'ink',
      n: j + 1,
      length: ink.length,
      prompt,
      ar,
      extras,
      clue: row.tip,
    })),
    {
      kind: 'post',
      ar: letter,
      cover: id === 'PAT-120' ? unpointed(letter) : null,
      en: meaning,
      prompt,
      answer: 0,
      labels: [yes, second, third],
      clue,
    },
  ];
  return { ...row, room: 'school', tasks };
};
export const lessons = source
  .slice()
  .sort((a, b) => a.id.localeCompare(b.id))
  .map(plan);
export const index = Object.fromEntries(lessons.map((l) => [l.id, l]));
export function optionsFor(id, i) {
  const t = index[id].tasks[i];
  if (!t.labels) return [];
  // A stable shelf. On reload the same slip goes back into the same column.
  return t.kind === 'sort' ? t.labels : mix(t.labels, id + ':' + i);
}
export function pieces(id, i) {
  const t = index[id].tasks[i];
  if (t.kind !== 'ink') return [];
  const words = canonical(t.ar).split(' ');
  const distractors = t.extras.flatMap((x) => canonical(x).split(' '));
  const mixed = mix([...words, ...distractors], id + ':' + i);
  if (mixed.slice(0, words.length).join(' ') === words.join(' ')) mixed.unshift(mixed.pop());
  return mixed;
}
export function response(t, answer) {
  if (t.kind !== 'ink') return t.labels[t.answer] === answer ? 'right' : 'try';
  const result = match(answer, t.ar);
  // Omitting short vowels cannot erase the specific mark being contrasted.
  if (result === 'letters') {
    const target = canonical(t.ar).split(' '),
      submitted = canonical(answer).split(' ');
    const decoys = t.extras.flatMap((x) => canonical(x).split(' '));
    if (
      target.some((w, i) =>
        decoys.some(
          (d) =>
            canonical(w, false) === canonical(d, false) &&
            w !== d &&
            ['letters', 'exact'].includes(match(submitted[i], d))
        )
      )
    )
      return 'ambiguous';
  }
  return ['exact', 'letters'].includes(result) ? 'right' : result;
}
export function compareWords(ar, answer) {
  const words = canonical(ar).split(' '),
    guess = canonical(answer).split(' ');
  return (
    guess.findIndex((w, i) => !words[i] || !['exact', 'letters'].includes(match(w, words[i]))) +
      1 || Math.min(guess.length + 1, words.length)
  );
}
