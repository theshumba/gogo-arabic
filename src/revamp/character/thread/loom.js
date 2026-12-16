import { merchantWord, waypoints, region } from '../quays.js';
import { makers } from './makers.js';
import { knots } from './patterns.js';

const valid = (k, n) => Number.isInteger(k) && k >= 0 && k < n;
const materials = ['khayt', 'ibra', 'qumash', 'qutn'];
export function order(a) {
  const { id, branch } = a;
  const job = makers[id].jobs[branch];
  return [
    merchantWord(id),
    materials[(id + 2 * branch) % materials.length],
    merchantWord(job.object),
  ];
}
const shift = (k) => ((k % 9) + 9) % 9;
function rotate(row, k) {
  const n = shift(-k);
  return row.slice(n) + row.slice(0, n);
}
export function labels(a) {
  const { id, branch } = a,
    index = a.labels;
  const object = makers[id].jobs[branch].object;
  const list = index === 1 ? materials : waypoints[region(index === 0 ? id : object)].goods;
  const n = (3 * id + branch + index + 1) % 4;
  return [...list.slice(n), ...list.slice(0, n)];
}
export const suit = (id, reverse = 0, spool = makers[id].spool) => ({
  signature: id + 1,
  reverse,
  spool,
});
export const target = (a) => suit(a.id, Number(a.start === 2), a.spool);
export const master = (a) => a.start === 2;
export function pattern(a) {
  const wanted = knots(target(a));
  const rows = wanted.map((line, k) => rotate(line, a.rows[k]));
  const done = wanted.map((line, k) => line === rows[k]);
  return { wanted, rows, done, offsets: a.rows, full: done.every(Boolean) };
}
export function nextPull(a) {
  const { wanted, rows, done } = pattern(a);
  const row = done.indexOf(false);
  if (row < 0) return null;
  for (let n = 1; n < 5; n++)
    for (const move of [-1, 1])
      if (rotate(rows[row], move * n) === wanted[row]) return { row, move, n };
  return null;
}
// Pairing rows from the top makes a reverse cloth possible to finish
// without a search. A pull never disturbs a line above the active one.
export const mechanisms = [
  ['Page fold', 'The row below your pull moves the other way.'],
  ['Canal steps', 'Each pull takes all lower rows with it.'],
  ['Orchard gate', 'A second row moves two places below, in the same direction.'],
  ['Herringbone', 'Lower rows alternate directions. The next one moves against you.'],
  ['Mail train', 'The next row comes along. The one after it moves the other way.'],
  ['Tidal return', 'Every pull above the bottom row turns that last row twice the other way.'],
];
export function linked(a, row) {
  const type = region(a.id);
  if (!master(a)) return [];
  const links = [];
  for (let j = row + 1; j < 5; j++) {
    const d = j - row;
    const delta = [
      d === 1 ? -1 : 0,
      1,
      d === 2 ? 1 : 0,
      d % 2 ? -1 : 1,
      d === 1 ? 1 : d === 2 ? -1 : 0,
      j === 4 ? -2 : 0,
    ][type];
    if (delta) links.push([j, delta]);
  }
  return links;
}
export function cue(a, row) {
  if (!master(a)) return '';
  const links = linked(a, row);
  if (!links.length) return 'This row moves alone.';
  return (
    'Pull right and ' +
    links
      .map(
        ([j, d]) =>
          'row ' +
          (j + 1) +
          ' moves ' +
          (Math.abs(d) === 2 ? 'twice ' : '') +
          (d < 0 ? 'left' : 'right')
      )
      .join(', ') +
    '.'
  );
}
function pull(a, row, move, undo = false) {
  const rows = a.rows.slice();
  rows[row] = shift(rows[row] + move);
  for (const [j, delta] of linked(a, row)) rows[j] = shift(rows[j] + move * delta);
  const code = row * 2 + Number(move === 1);
  const previous = undo ? a.previous.slice(0, -1) : [...a.previous.slice(-47), code];
  return { ...a, rows, moves: Math.min(999999, a.moves + (undo ? -1 : 1)), previous };
}
export function advanced(p, id) {
  return !!(p.work.records[id]?.visits || p.scores[id]);
}
export function project(p, id, branch, spool = makers[id]?.spool) {
  const book = p.sewing,
    old = book.records[id];
  if (!valid(id, 24) || !valid(branch, 2) || book.active) return book;
  const reverse = !!old && old.first !== branch;
  if (reverse && !old.best[branch] && !advanced(p, id)) return book;
  const start = reverse ? 2 : Object.keys(book.records).length === 0 ? 0 : 1;
  const rows = [0, 0, 0, 0, 0];
  if (start === 0) rows[1] = 8;
  else
    for (let i = 0; i < 5; i++) {
      const seed = 3 * id + i * 7 + branch * 2 + i * id;
      if (start === 1 && i === (id + branch) % 5) continue;
      rows[i] = shift((1 + (seed % (start === 2 ? 4 : 2))) * (seed % 2 === 0 ? 1 : -1));
    }
  const active = {
    id,
    branch,
    start,
    spool: valid(spool, 8) ? spool : makers[id].spool,
    labels: 0,
    assisted: false,
    rows,
    moves: 0,
    previous: [],
  };
  return { ...book, active };
}
export function sew(book, event) {
  const a = book.active;
  if (!a) return book;
  const save = (active) => ({ ...book, active });
  if (event.type === 'return') return save(null);
  if (event.type === 'hint') return save({ ...a, assisted: true });
  if (a.labels < 3) {
    if (event.type !== 'pick' || !labels(a).includes(event.word)) return book;
    if (event.word !== order(a)[a.labels]) return save({ ...a, assisted: true });
    return save({ ...a, labels: a.labels + 1 });
  }
  switch (event.type) {
    case 'pull':
      return valid(event.row, 5) && [1, -1].includes(event.move)
        ? save(pull(a, event.row, event.move))
        : book;
    case 'undo': {
      if (!a.previous.length) return book;
      const k = a.previous.at(-1);
      return save(pull(a, Math.floor(k / 2), k % 2 ? -1 : 1, true));
    }
    case 'bind': {
      if (!a.moves || !pattern(a).full) return book;
      const old = book.records[a.id] || { first: a.branch, best: [0, 0], clean: [false, false] };
      const best = old.best.slice(),
        clean = old.clean.slice();
      best[a.branch] = Math.min(best[a.branch] || Infinity, a.moves);
      clean[a.branch] ||= !a.assisted;
      const records = { ...book.records, [a.id]: { ...old, best, clean } };
      return { records, active: null };
    }
    default:
      return book;
  }
}
export function progress(book) {
  const records = Object.values(book.records);
  const total = records.length;
  const pairs = records.filter((r) => r.best.every(Boolean)).length;
  const clean = records.reduce((n, r) => n + r.clean.filter(Boolean).length, 0);
  const steps = [
    [0, 'Apprentice'],
    [1, 'Hem maker'],
    [6, 'Shuttle keeper'],
    [12, 'Border weaver'],
    [24, 'Pattern keeper'],
    [36, 'Double cloth weaver'],
    [48, 'Master of the loom'],
  ];
  const next = steps.find(([n]) => total + pairs < n);
  const rank = steps[next ? steps.indexOf(next) - 1 : steps.length - 1][1];
  return { total, pairs, clean, rank, next };
}
