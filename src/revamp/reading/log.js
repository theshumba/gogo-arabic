import { books, index } from './catalogue.js';
import { resultFor, accepts } from './compose.js';

import { flag, n, empty, mark, mainCount } from './storage.js';
export { logKey, flag, mark, mainCount, loadLog, saveLog, restoreLog } from './storage.js';
const { help, slip, solved, model, revised, typed, tiles, started, sent, offered } = flag;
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
