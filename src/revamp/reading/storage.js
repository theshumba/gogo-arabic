import { index } from './bindings.js';
export const logKey = 'gogo-revamp:library-v1';
const blank = () => ({ v: 1, rev: 0, files: {} });
export const empty = () => ({ turn: 0, open: 0, flags: [], chosen: null, read: 0, write: 0 });
const isObject = (x) => x && typeof x === 'object' && !Array.isArray(x);
export const n = (x, limit) => Number.isSafeInteger(x) && x >= 0 && x <= limit;
const check = (x) => {
  if (!x) throw Error('The reading room needs a different copy of its papers.');
};
export const flag = {
  help: 1,
  slip: 2,
  solved: 4,
  model: 8,
  revised: 16,
  typed: 32,
  tiles: 64,
  started: 128,
  sent: 256,
  offered: 512,
};
const { help, slip, solved, model, revised, typed, tiles, started, sent, offered } = flag;
export const mark = (f, i = f.turn) => f.flags[i] || 0;
export const mainCount = (b) => b.find ?? b.letters.length;
export function restoreLog(data) {
  const out = blank();
  if (data == null) return out;
  const raw = typeof data === 'string' ? JSON.parse(data) : data;
  check(raw?.v === 1 && n(raw.rev, 1e9) && isObject(raw.files));
  out.rev = raw.rev;
  for (const [id, f] of Object.entries(raw.files)) {
    const b = index.get(id);
    check(
      b &&
        isObject(f) &&
        n(f.turn, b.letters.length) &&
        n(f.open, b.letters[f.turn]?.lines.length || 0)
    );
    check(f.chosen === null || n(f.chosen, b.options.length - 1));
    check(f.turn >= mainCount(b) || f.chosen === null);
    check(f.turn <= mainCount(b) || f.chosen !== null);
    check(n(f.read, b.letters.length * 60000) && n(f.write, b.letters.length * 300000));
    check(Array.isArray(f.flags) && f.flags.length <= Math.min(f.turn + 1, b.letters.length));
    for (let i = 0; i < f.flags.length; i++) {
      const m = f.flags[i];
      check(n(m, 1023));
      if (i < f.turn) check(m & sent && m & solved);
      if (m & sent) check(m & solved && !!(m & typed) !== !!(m & tiles));
      if (m & (model | revised | typed | tiles | started | offered)) check(m & solved);
      if (i === f.turn && m & solved) check(f.open === b.letters[i].lines.length);
    }
    check(f.flags.length >= f.turn);
    if (f.turn === mainCount(b) && f.chosen === null) {
      check(f.open === 0 && f.flags.length === f.turn);
    }
    const current = mark(f);
    if (current & help) check(f.open > 0);
    if (current & slip) check(f.open === b.letters[f.turn]?.lines.length);
    if (current & (tiles | typed)) check(current & sent);
    out.files[id] = {
      turn: f.turn,
      open: f.open,
      flags: [...f.flags],
      chosen: f.chosen,
      read: f.read,
      write: f.write,
    };
  }
  return out;
}
export function loadLog(storage) {
  try {
    return restoreLog((storage ?? globalThis.localStorage).getItem(logKey));
  } catch {
    return { ...blank(), locked: true };
  }
}
export function saveLog(next, storage) {
  if (next.locked) return false;
  try {
    const db = storage ?? globalThis.localStorage;
    const previous = JSON.parse(db.getItem(logKey) || 'null');
    if ((previous?.rev ?? 0) !== next.rev - 1) return false;
    db.setItem(logKey, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}
