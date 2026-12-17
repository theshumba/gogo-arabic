// One bookmark on each path. Nothing a learner writes, records or says
// enters this file. A finished first visit cannot be overwritten by practice.
export const key = 'gogo-revamp:balcony-v1';
export const mark = (lane, stop) => String(lane * 56 + stop);
export const fresh = (lane = 0, start = 0) => ({
  v: 1,
  lane,
  at: [start, start],
  inside: false,
  rows: {},
  mail: {},
});
export const current = (s) => mark(s.lane, s.at[s.lane]);
export const row = (s) => s.rows[current(s)] || [0, 0, 0];
export const earned = (s, lane, id) => s.rows[mark(lane, id)]?.[0] === 4;
export function finished(s, lane, world) {
  return Array.from({ length: 7 }, (_, i) => i).filter((i) => earned(s, lane, world * 7 + i));
}
const obj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const num = (x, n) => Number.isSafeInteger(x) && x >= 0 && x < n;
const index = (k, n) => String(+k) === k && num(+k, n);
export function isBalcony(s) {
  if (
    !obj(s) ||
    s.v !== 1 ||
    Object.keys(s).length !== 6 ||
    !num(s.lane, 2) ||
    !Array.isArray(s.at) ||
    s.at.length !== 2 ||
    !num(s.at[0], 56) ||
    !num(s.at[1], 56) ||
    typeof s.inside !== 'boolean' ||
    !obj(s.rows) ||
    !obj(s.mail)
  )
    return false;
  for (const [k, val] of Object.entries(s.rows)) {
    if (!index(k, 112) || !Array.isArray(val) || val.length !== 3 || !num(val[0], 5)) return false;
    const n = 1 << Math.min(val[0], 3);
    if (!num(val[1], n) || !num(val[2], n)) return false;
  }
  for (const [k, choice] of Object.entries(s.mail)) {
    if (!index(k, 16) || !num(choice, 2) || finished(s, Math.floor(k / 8), k % 8).length !== 7)
      return false;
  }
  return true;
}
export function readBalcony(seed, storage) {
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(key);
    if (raw === null) return { book: seed };
    const book = JSON.parse(raw);
    if (isBalcony(book)) return { book };
  } catch {
    /* Preserve unreadable entries instead of replacing them on a fresh visit. */
  }
  return { book: seed, protected: true };
}
export function keep(book, storage) {
  if (!isBalcony(book)) return false;
  try {
    (storage ?? globalThis.localStorage).setItem(key, JSON.stringify(book));
    return true;
  } catch {
    return false;
  }
}
export function note(s, action) {
  const [stage, help, miss] = row(s);
  if (
    stage === 4 ||
    !['help', 'miss', 'next'].includes(action) ||
    (stage === 0 && action !== 'next')
  )
    return s;
  const flag = 1 << (stage - 1);
  const after =
    action === 'next'
      ? [stage + 1, help, miss]
      : action === 'miss'
        ? [stage, help, miss | flag]
        : [stage, help | flag, miss];
  return { ...s, rows: { ...s.rows, [current(s)]: after } };
}
export function send(s, choice) {
  const w = Math.floor(s.at[s.lane] / 7),
    k = s.lane * 8 + w;
  if (!num(choice, 2) || s.mail[k] != null || finished(s, s.lane, w).length !== 7) return s;
  return { ...s, mail: { ...s.mail, [k]: choice } };
}
