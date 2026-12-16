import { cards } from './patterns.js';
// No dependency on React or game progress for character-v1 decoding before the shell loads.
const valid = (v, limit) => Number.isSafeInteger(v) && v >= 0 && v < limit;
export const blankBook = () => ({ records: {}, active: null });
export function readBook(raw) {
  const book = blankBook();
  for (let i = 0; i < 24; i++) {
    const r = raw?.records?.[i];
    if (!valid(r?.first, 2)) continue;
    const best = [0, 1].map((k) => (valid(r.best?.[k], 1000000) ? r.best[k] : 0));
    if (!best[r.first]) continue;
    const clean = [0, 1].map((k) => !!best[k] && r.clean?.[k] === true);
    book.records[i] = { first: r.first, best, clean };
  }
  const a = raw?.active;
  if (
    !valid(a?.id, 24) ||
    !valid(a.branch, 2) ||
    !valid(a.labels, 4) ||
    !valid(a.moves, 1000000) ||
    !valid(a.spool, 8) ||
    !valid(a.start, 3)
  )
    return book;
  if (
    !Array.isArray(a.rows) ||
    a.rows.length !== 5 ||
    !Array.from(a.rows).every((n) => valid(n, 9)) ||
    (!a.moves &&
      cards[a.id].rows.every(
        (line, j) => line.slice(a.rows[j]) + line.slice(0, a.rows[j]) === line
      )) ||
    (a.moves && a.labels < 3)
  )
    return book;
  const previous =
    Array.isArray(a.previous) &&
    a.previous.length <= Math.min(a.moves, 48) &&
    Array.from(a.previous).every((k) => valid(k, 10))
      ? a.previous.slice()
      : [];
  const old = book.records[a.id];
  if ((a.start === 2) !== !!(old && a.branch !== old.first)) return book;
  book.active = {
    id: a.id,
    branch: a.branch,
    start: a.start,
    spool: a.spool,
    labels: a.labels,
    assisted: a.assisted === true,
    rows: a.rows.slice(),
    moves: a.moves,
    previous,
  };
  return book;
}
export function validCut(fit, book) {
  const record = book.records[fit.signature - 1];
  if (!record) fit.signature = 0;
  if (!record?.best.every(Boolean)) fit.reverse = 0;
  return fit;
}
export function threadChoice(p) {
  const id = p.fit?.signature - 1,
    record = p.sewing?.records?.[id];
  if (!record) return null;
  const branch = p.fit.reverse && record.best.every(Boolean) ? 1 - record.first : record.first;
  return { id, branch, field: branch ? 'secondary' : 'primary' };
}
