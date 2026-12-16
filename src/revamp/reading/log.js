import { books, index } from './catalogue.js';
import { resultFor, accepts } from './compose.js';

export const logKey = 'gogo-revamp:library-v1';
const blank = () => ({ v: 1, rev: 0, files: {} });
const empty = () => ({ turn: 0, open: 0, flags: [], chosen: null, read: 0, write: 0 });
const isObject = (x) => x && typeof x === 'object' && !Array.isArray(x);
const n = (x, limit) => Number.isSafeInteger(x) && x >= 0 && x <= limit;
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
export function pageAt(state, book) {
  const f = state.files[book.id] || empty();
  const l = book.letters[f.turn];
  const bits = mark(f);
  const done = f.turn >= mainCount(book);
  const phase =
    done && f.chosen === null
      ? 'decision'
      : !l
        ? 'closed'
        : bits & sent
          ? 'result'
          : bits & solved
            ? 'compose'
            : f.open < l.lines.length
              ? 'read'
              : 'ask';
  return { f, l, bits, done, phase, book };
}
// All actions are tied to a particular paper. An old click after a page turn
// can never answer the next letter. Store outcomes only, never personal prose.
export function act(state, id, turn, kind, value, ms = 0) {
  const book = index.get(id);
  if (!book || state.locked) return state;
  const page = pageAt(state, book);
  if (page.f.turn !== turn) return state;
  const { l, bits, phase } = page;
  const f = { ...page.f, flags: page.f.flags.slice() };
  const add = (m) => {
    f.flags[turn] = bits | m;
  };
  const span = Number.isFinite(ms) ? Math.max(0, Math.floor(ms)) : 0;
  switch (kind) {
    case 'open':
      if (phase !== 'read' || value !== f.open) return state;
      f.open++;
      break;
    case 'help':
      if (!['read', 'ask'].includes(phase) || !f.open || bits & help) return state;
      add(help);
      break;
    case 'reply':
      if (phase !== 'ask' || !n(value, l.replies.length - 1)) return state;
      if (!(bits & slip)) f.read += Math.min(span, Math.min(60000, l.lines.length * 3500));
      add(value === 0 ? solved : slip);
      break;
    case 'tray':
      if (phase !== 'compose' || bits & offered) return state;
      add(offered);
      break;
    case 'draft':
      if (phase !== 'compose' || bits & started) return state;
      add(started);
      break;
    case 'model':
      if (phase !== 'compose' || bits & model) return state;
      add(model);
      break;
    case 'send': {
      if (
        phase !== 'compose' ||
        typeof value?.answer !== 'string' ||
        !value.answer.trim() ||
        !['type', 'tray'].includes(value.mode)
      )
        return state;
      const result = resultFor(l, value.answer);
      if (!(bits & revised) && bits & started) f.write += Math.min(span, 300000);
      add(accepts(result) ? sent | (value.mode === 'type' ? typed : tiles) : revised);
      break;
    }
    case 'next':
      if (phase !== 'result') return state;
      f.turn++;
      f.open = 0;
      break;
    case 'choose':
      if (phase !== 'decision' || !n(value, book.options.length - 1)) return state;
      f.chosen = value;
      break;
    default:
      return state;
  }
  return { ...state, rev: state.rev + 1, files: { ...state.files, [id]: f } };
}
export function record(state) {
  const out = {
    cases: 0,
    sent: 0,
    readAlone: 0,
    written: 0,
    arranged: 0,
    assisted: 0,
    read: 0,
    write: 0,
  };
  for (const f of Object.values(state.files)) {
    if (f.chosen !== null) out.cases++;
    for (const m of f.flags) {
      if (m & sent) out.sent++;
      if (m & solved && !(m & (help | slip))) out.readAlone++;
      if (m & tiles) out.arranged++;
      if (m & typed && !(m & (model | revised | offered))) out.written++;
      if (m & sent && (m & (model | revised | help | slip) || (m & typed && m & offered)))
        out.assisted++;
    }
    out.read += f.read;
    out.write += f.write;
  }
  return out;
}
export function inTheRoom(state) {
  return books.filter((b) => {
    const f = state.files[b.id];
    return f && (f.chosen === null || f.turn < b.letters.length);
  });
}
