import { mix } from '../study/text.js';
import { comparison, plainWords } from './script.js';
import { occasions } from './archive.js';
import { accountById } from './accounts/index.js';
export const witnessCount = (marks = []) => marks.filter((n) => n >= 6).length;
export const caseStep = (marks = []) => Math.floor((((marks.at(-1) ?? -2) + 2) % 8) / 2);
export const held = (marks, i) => (marks?.[i] == null ? null : marks[i] % 2);
export const witnessesFor = (s) =>
  Object.keys(occasions).filter((id) => s.records[occasions[id]]?.answers.length === 12);
export function candidates(w, k) {
  return mix([0, 1], w.id + '-' + k);
}
export function wordsAt(w, k) {
  const row = w.body[k],
    goal = plainWords(row[5][2]),
    line = plainWords(row[1]);
  const first = line.findIndex((_, i) => goal.every((part, j) => line[i + j] === part));
  return [first, first + goal.length - 1];
}
// Completion advances in order. Revisiting a question changes only its
// answer. A different choice never makes a later copy disappear.
export function hear(s, id, k, op, value) {
  const w = accountById.get(id);
  if (!w || !witnessesFor(s).includes(id) || !Number.isInteger(k) || k < 0 || k >= 4) return s;
  const marks = s.witnesses?.[id] || [],
    n = witnessCount(marks),
    r = marks[k],
    row = w.body[k];
  const step = caseStep(marks);
  let code;
  if (op === 'ask' && (value === 0 || value === 1) && k <= n)
    code = r === undefined ? value : r - (r % 2) + value;
  else if (k !== n) return s;
  else if (
    op === 'point' &&
    step === 1 &&
    Array.isArray(value) &&
    value.length === 2 &&
    wordsAt(w, k).every((v, i) => v === value[i])
  )
    code = r + 2;
  else if (op === 'weigh' && step === 2 && value === 0) code = r + 2;
  else if (
    op === 'pen' &&
    step === 3 &&
    typeof value === 'string' &&
    comparison(value, row[6][0]) === -1
  )
    code = r + 2;
  if (code === undefined || code === r) return s;
  const copy = marks.slice();
  copy[k] = code;
  return { ...s, witnesses: { ...s.witnesses, [id]: copy } };
}
export function report(w, marks = []) {
  const lines = [w.title];
  for (let i = 0; i < witnessCount(marks); i++) {
    const row = w.body[i],
      question = row[3 + held(marks, i)];
    lines.push('', row[0], row[6][0], row[6][1], '', ...question);
  }
  return lines.join('\n');
}
