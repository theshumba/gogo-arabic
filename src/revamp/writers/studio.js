// The saved manuscript is a sequence of choices in a published set of lines.
// Personal notes and every keystroke stay outside this model.
import { proofCount } from './cuts.js';
import { WORLDS, isReached } from '../atlas.js';
import { canonical, mix } from '../study/text.js';
import { catalogue, works } from './cases.js';
import { scriptLines } from './performance.js';
import { proofs } from './proofs.js';
import { firstPages } from './bindings.js';
import { printedLines } from './clippings.js';
import { tokens, linesOn, partLabel } from './forms.js';

import { key, isWriters } from './archive.js';
export { key };
const worlds = [
  'Oasis',
  'Library',
  'Marketplace',
  'Farmland',
  'Camp',
  'Mountain',
  'Coast',
  'Palace',
];
export const place = (w) => WORLDS[worlds.indexOf(w.world)] || null;
export function openTo(w, opening, placeId) {
  if (!w || !opening?.facts?.errand) return false;
  const f = opening.facts;
  if (w.id === 'BOK-01') return true;
  if (w.form === 'book') return !!(f.bindersPassed || f.libraryMasterPassed || f.boundManuscript);
  if (w.id === 'PRO-12') return !!(f.boundManuscript && f.heardMumRoad);
  const destination = place(w);
  if (w.requires && !f.boundManuscript && !f[w.requires] && !f[destination?.master.fact])
    return false;
  return (
    !!destination &&
    !!(isReached(destination, opening, placeId) || f[destination.master.fact] || f.boundManuscript)
  );
}
const index = (n, length) => Number.isInteger(n) && n >= 0 && n < length;
const branch = (n) => index(n, 2);
export const initial = () => ({ v: 1, work: works[0].id, mode: 'invite', cursor: 0, files: {} });
const empty = (n) => ({ at: n, proof: 0, pair: [], tiles: [], written: [], remembered: false });
const folder = (s, w) => s.files[w.id] || { bound: [] };
export const ready = (s, w) => folder(s, w).bound.length === w.pages.length;
export const started = (s, w) => !!s.files[w.id];
export const positionOf = (s, w) => folder(s, w).bound.length;
export const total = (s) => Object.values(s.files).reduce((n, f) => n + f.bound.length, 0);
export function choicesFor(source, pos) {
  const values = tokens(source.ar);
  return mix(
    values.map((word, i) => ({ word, i })),
    pos + '|' + source.ar
  );
}
function consistent(tiles, words) {
  if (!Array.isArray(tiles) || tiles.length > words.length || new Set(tiles).size !== tiles.length)
    return false;
  return tiles.every((i) => index(i, words.length));
}
// The critic insists both parts of this player's review are repeated.
// A revision of that review will also change the two recall targets.
function pageAt(w, bound, i) {
  const page = proofs(w, w.pages[i], bound, i);
  if (w.id !== 'NEW-46' || i !== 1 || !bound[0]) return page;
  const [good, bad] = bound[0];
  const [praise, criticism] = w.pages[0].parts;
  return {
    ...page,
    cut: {
      heading: 'An encore for Harun',
      steps: ['Repeat the exact praise you chose.', 'Now repeat your reservation.'],
      order: [good + 2, bad],
      rows: [...criticism, ...praise],
      clue: 'Both lines must be exactly as you printed them. Refer to the earlier review below.',
    },
  };
}
function scrub(w, f) {
  const bound = [];
  for (const row of Array.isArray(f?.bound) ? f.bound.slice(0, w.pages.length) : []) {
    if (!Array.isArray(row) || row.length !== 2 || !row.every(branch)) break;
    bound.push([...row]);
  }
  const src = f?.draft;
  if (
    !src ||
    !index(src.at, w.pages.length) ||
    src.at > bound.length ||
    (w.form === 'visitor' && bound.length)
  )
    return { bound };
  const p = pageAt(w, bound, src.at),
    d = empty(src.at);
  d.remembered = p.recall !== undefined && src.remembered === true;
  if (index(src.proof, proofCount(p) + 1)) d.proof = src.proof;
  if (p.recall !== undefined && !d.remembered) d.proof = 0;
  if (d.proof === proofCount(p) && Array.isArray(src.pair)) {
    for (const choice of src.pair.slice(0, 2)) {
      if (!branch(choice)) break;
      d.pair.push(choice);
    }
  }
  if (d.pair.length === 2) {
    d.written = [0, 1].filter((i) => src.written?.[i] === i || (i === 1 && src.written?.[0] === 1));
    if (branch(src.line) && !d.written.includes(src.line)) {
      d.line = src.line;
      const words = tokens(p.parts[d.line][d.pair[d.line]].ar);
      if (consistent(src.tiles, words)) d.tiles = src.tiles.slice();
    }
  }
  return { bound, draft: d };
}
export function restore(value) {
  const s = initial();
  if (!value || value.v !== 1) return s;
  const w = catalogue.get(value.work) || works[0];
  s.work = w.id;
  for (const k of Object.keys(value.files || {})) {
    const volume = catalogue.get(k);
    if (!volume) continue;
    const f = scrub(volume, value.files[k]);
    if (f.bound.length || f.draft) s.files[k] = f;
  }
  const f = folder(s, w);
  if (index(value.cursor, f.bound.length)) s.cursor = value.cursor;
  if (
    ['invite', 'stacks', 'owned'].includes(value.mode) ||
    (value.mode === 'desk' && f.draft) ||
    (value.mode === 'read' && f.bound.length)
  )
    s.mode = value.mode;
  return s;
}
export function read(storage) {
  try {
    const raw = (storage || globalThis.localStorage).getItem(key);
    if (raw === null) return { state: initial() };
    const parsed = JSON.parse(raw);
    if (!isWriters(parsed)) return { state: initial(), locked: true };
    return { state: restore(parsed) };
  } catch {
    return { state: initial(), locked: true };
  }
}
export function save(s, storage) {
  try {
    (storage || globalThis.localStorage).setItem(key, JSON.stringify(restore(s)));
    return true;
  } catch {
    return false;
  }
}
export function nextBook(s, allowed) {
  const order = works.filter((w) => allowed(w) && !ready(s, w));
  const writing = catalogue.get(s.work);
  if (['book', 'project', 'play'].includes(writing.form)) {
    const follow = order.filter((w) => w.form === writing.form && w !== writing);
    const same =
      follow.find((w) => s.files[w.id]?.draft) ||
      follow.find((w) => w.id > writing.id) ||
      follow[0];
    if (same) return same;
  }
  if (writing.form === 'visitor') {
    const sameWorld = order.find(
      (w) => w.form === 'visitor' && w.world === writing.world && w !== writing
    );
    const nextWorld = order.find((w) => w.form === 'visitor' && w !== writing);
    if (sameWorld || nextWorld) return sameWorld || nextWorld;
  }
  const issue = (w) => w.form === 'news' && s.files[w.id]?.bound?.length === 1;
  if (writing.form === 'news') {
    const nextIssue = order.find((w) => w.form === 'news' && w.id > writing.id);
    const unfinished = order.find((w) => issue(w) && w !== writing);
    if (unfinished || nextIssue) return unfinished || nextIssue;
  }
  return (
    order.find((w) => s.files[w.id]?.draft && w.id !== s.work) ||
    order.find((w) => w.id !== s.work) ||
    order[0]
  );
}
export function view(s) {
  const book = catalogue.get(s.work),
    f = folder(s, book),
    draft = f.draft;
  const i =
    s.mode === 'read' ? s.cursor : (draft?.at ?? Math.min(f.bound.length, book.pages.length - 1));
  const page = pageAt(book, f.bound, i),
    pair = s.mode === 'read' ? f.bound[i] : draft?.pair || [];
  const selected = linesOn(page, pair);
  const recall =
    page.recall !== undefined
      ? { i: page.recall, lines: linesOn(book.pages[page.recall], f.bound[page.recall] || []) }
      : null;
  const write = selected[draft?.line],
    words = write ? tokens(write.ar) : [];
  const stage =
    s.mode !== 'desk'
      ? s.mode
      : recall && !draft.remembered
        ? 'remember'
        : draft.proof < page.proof.length
          ? 'source'
          : draft.proof < proofCount(page)
            ? 'sort'
            : pair.length < 2
              ? 'choose'
              : write
                ? 'write'
                : draft.written.length
                  ? 'proof'
                  : 'line';
  const target =
    { sort: 0, source: 0, remember: 0, choose: 1, line: 1, write: 1, proof: 2, read: 2 }[stage] ??
    3;
  return { book, f, draft, i, page, pair, selected, recall, write, words, stage, target };
}
export function fromTiles(input, words) {
  if (!consistent(input, words)) return -1;
  for (let i = 0; i < words.length; i++) if (words[i] !== words[input[i]]) return i;
  return -1;
}
// Optional marks must agree when provided, with NFC ordering and no
// folding of alef or hamza. Accept missing punctuation and harakat.
function matchesWord(typed, model) {
  const split = (t) => t.normalize('NFC').match(/[^\p{Mark}]\p{Mark}*/gu) || [];
  const left = split(typed),
    right = split(model);
  return (
    left.length === right.length &&
    left.join('') === typed.normalize('NFC') &&
    left.every((w, i) => {
      const marks = Array.from(w.slice(1));
      return (
        w[0] === right[i][0] &&
        marks.length === new Set(marks).size &&
        marks.every((m) => right[i].includes(m))
      );
    })
  );
}
export function checkText(text, words) {
  if (typeof text !== 'string' || text.length > 1000) return 0;
  // A quoted title can carry a joined conjunction before the opening quote.
  const list = canonical(text.replace(/[«»“”"]/gu, '')).split(' ');
  for (let i = 0; i < words.length; i++) if (!list[i] || !matchesWord(list[i], words[i])) return i;
  return list.length === words.length ? -1 : words.length;
}
export function change(s, op, n, allowed = () => true) {
  if (op === 'stacks' || op === 'owned' || op === 'invite') return { ...s, mode: op };
  if (op === 'open') {
    const w = catalogue.get(n);
    if (!w || !allowed(w)) return s;
    const f = folder(s, w),
      done = f.bound.length === w.pages.length;
    return {
      ...s,
      work: w.id,
      mode: f.draft ? 'desk' : done ? 'read' : 'invite',
      cursor: Math.max(0, f.bound.length - 1),
    };
  }
  const { book: w, f, draft: d, stage, page, words, i } = view(s);
  if (!allowed(w)) return s;
  const put = (file, mode = 'desk', cursor = s.cursor) => ({
    ...s,
    mode,
    cursor,
    files: { ...s.files, [w.id]: file },
  });
  const update = (fields) => put({ ...f, draft: { ...d, ...fields } });
  if (op === 'read' && index(n, f.bound.length)) return { ...s, mode: 'read', cursor: n };
  if (op === 'begin') {
    if (d) return { ...s, mode: 'desk' };
    if (f.bound.length < w.pages.length) return put({ ...f, draft: empty(f.bound.length) });
  }
  if (op === 'revise' && stage === 'read' && w.form !== 'visitor' && !d)
    return put({ ...f, draft: empty(i) });
  if (!d || s.mode !== 'desk') return s;
  if (op === 'remember' && stage === 'remember' && n === f.bound[page.recall][0])
    return update({ remembered: true });
  if (op === 'mark' && stage === 'source' && page.proof[d.proof] === n)
    return update({ proof: d.proof + 1 });
  if (op === 'set' && stage === 'sort' && n === page.cut.order[d.proof - page.proof.length])
    return update({ proof: d.proof + 1 });
  if (op === 'choose' && stage === 'choose' && branch(n)) return update({ pair: [...d.pair, n] });
  if (op === 'rewind' && d.pair.length && index(n, d.pair.length))
    return update({
      pair: d.pair.slice(0, n),
      line: undefined,
      tiles: [],
      written: d.written.filter((a) => a < n),
    });
  if (
    op === 'line' &&
    (stage === 'line' || stage === 'proof') &&
    branch(n) &&
    !d.written.includes(n)
  )
    return update({ line: n, tiles: [] });
  if (stage === 'write') {
    if (op === 'tile' && index(n, words.length) && !d.tiles.includes(n))
      return update({ tiles: [...d.tiles, n] });
    if (op === 'lift' && index(n, d.tiles.length))
      return update({ tiles: d.tiles.filter((_v, j) => j !== n) });
    if (op === 'switch') return update({ line: undefined, tiles: [] });
    if (
      op === 'check' &&
      (n === undefined ? fromTiles(d.tiles, words) : checkText(n, words)) === -1
    )
      return update({ written: [...d.written, d.line].sort(), line: undefined, tiles: [] });
  }
  if (op === 'file' && stage === 'proof') {
    const bound = [...f.bound];
    bound[d.at] = [...d.pair];
    return put({ bound }, 'read', d.at);
  }
  return s;
}
export const noteKey = (w, i) => w.id + '/' + i;
export function plainCopy(s, notes = {}, finished = false, reverse = false) {
  const { book: w, f } = view(s),
    sections = [w.title];
  const rows = [...f.bound];
  if (!finished && f.draft?.pair.length) rows[f.draft.at] = f.draft.pair;
  const order =
    w.form === 'book'
      ? firstPages(reverse)
      : finished && w.finalPages
        ? w.finalPages.map((n) => n - 1)
        : w.pages.map((_, j) => j);
  for (const i of order) {
    const note = notes[noteKey(w, i)]?.trim();
    const p = w.pages[i];
    if (!rows[i] && !note) continue;
    const [a, b] = linesOn(p, rows[i] || []);
    sections.push(
      [
        finished && w.finalPages
          ? null
          : partLabel(w, i) + ' · ' + p.title + (!finished && f.draft?.at === i ? ' (draft)' : ''),
        ...(w.form === 'play'
          ? scriptLines(w, i, a, note, b)
          : printedLines(w, p, a?.ar, note, b?.ar)),
      ]
        .filter(Boolean)
        .join('\n')
    );
  }
  return sections.join('\n\n');
}
