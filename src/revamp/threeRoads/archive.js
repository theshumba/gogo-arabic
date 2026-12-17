// Validate commitments without importing the Arabic episodes into the
// keepsake. Each string records a choice index, never typed text.
export const key = 'gogo-revamp:three-roads-v1';
const alternatives = {
  'ROA-TRV-6': [3, 7, 11, 15, 19, 23],
  'ROA-TRV-5': [3, 7, 11, 15, 19, 23],
  'ROA-TRV-4': [3, 7, 11, 15, 19, 23],
  'ROA-TRV-3': [3, 7, 11, 15, 19, 23],
  'ROA-TRV-2': [3, 7, 11, 15, 19, 23],
  'ROA-TRV-1': [3, 7, 11, 15, 19, 23],
  'ROA-TEA-6': [3, 7, 11, 15, 19, 23],
  'ROA-TEA-5': [3, 7, 11, 15, 19, 23],
  'ROA-TEA-4': [3, 7, 11, 15, 19, 23],
  'ROA-TEA-3': [3, 7, 11, 15, 19, 23],
  'ROA-TEA-2': [3, 7, 11, 15, 19, 23],
  'ROA-TEA-1': [3, 7, 11, 19, 23],
  'ROA-TRD-6': [3, 15, 18, 22],
  'ROA-TRD-5': [0, 7, 15, 23],
  'ROA-TRD-4': [3, 7, 11, 19, 23],
  'ROA-TRD-3': [0, 7, 11, 15, 19, 23],
  'ROA-TRD-2': [2, 7, 15, 22],
  'ROA-TRD-1': [3, 11, 15, 17, 23],
};
// Number of real alternatives in the source journal. -1 means no evidence.
export const witnesses = {
  'ROA-TRV-6': 2,
  'ROA-TRV-5': 2,
  'ROA-TRV-4': 2,
  'ROA-TRV-3': 2,
  'ROA-TRV-2': 2,
  'ROA-TRV-1': 2,
  'ROA-TEA-6': 2,
  'ROA-TEA-4': 2,
  'ROA-TEA-3': 8,
  'ROA-TEA-2': 2,
  'ROA-TEA-1': 8,
  'ROA-TRD-6': 2,
  'ROA-TRD-5': 2,
  'ROA-TRD-4': 2,
  'ROA-TRD-3': 3,
};
const endings = {
  'ROA-TRV-6': [1, 2, 0, 1],
  'ROA-TRV-5': [2, 0, 1, 2],
  'ROA-TRV-4': [1, 0, 2, 1],
  'ROA-TRV-3': [0, 2, 1, 2],
  'ROA-TRV-2': [0, 2, 1, 0],
  'ROA-TRV-1': [1, 0, 2, 1],
  'ROA-TEA-6': [2, 0, 1, 0],
  'ROA-TEA-5': [1, 2, 0, 2],
  'ROA-TEA-4': [2, 0, 1, 2],
  'ROA-TEA-3': [1, 0, 2, 1],
  'ROA-TEA-2': [2, 0, 1, 0],
  'ROA-TEA-1': [1, 0, 2, 1],
  'ROA-TRD-6': [1, 2, 0, 1],
  'ROA-TRD-5': [1, 0, 2, 0],
  'ROA-TRD-4': [1, 0, 2, 1],
  'ROA-TRD-3': [0, 1, 2, 0],
  'ROA-TRD-2': [2, 0, 1, 0],
  'ROA-TRD-1': [1, 0, 1, 2],
};
export const ids = Object.keys(endings).reverse();
const obj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const index = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
export const ready = (o) => !!o?.facts?.boundManuscript;
export const lastStep = 48;
export const prefix = (id) => id.slice(0, -1);
export function previous(id) {
  return id.endsWith('1') ? null : prefix(id) + (Number(id.at(-1)) - 1);
}
export function after(id) {
  const next = prefix(id) + (Number(id.at(-1)) + 1);
  return ids.includes(next) ? next : null;
}
export function done(s, id) {
  return ids.includes(id) && s.records[id]?.trail.length === endings[id].length;
}
export function canOpen(s, id) {
  if (!ids.includes(id)) return false;
  const prior = previous(id);
  return !prior || done(s, prior);
}
export function expected(at) {
  return Math.floor(at / 8) * 4 + Math.max(0, Math.min(4, (at % 8) - 3));
}
export function isRoads(s) {
  if (
    !obj(s) ||
    s.v !== 1 ||
    Object.keys(s).length !== 3 ||
    !ids.includes(s.active) ||
    !obj(s.records)
  )
    return false;
  for (const [id, r] of Object.entries(s.records)) {
    if (!ids.includes(id) || !obj(r) || !index(r.at, lastStep)) return false;
    const size = witnesses[id];
    const partial = Object.hasOwn(r, 'fixed');
    if (
      partial &&
      (id !== 'ROA-TEA-5' ||
        r.at % 8 !== 2 ||
        !index(r.fixed, [6, 6, 8, 8, 6, 6][Math.floor(r.at / 8)]) ||
        !r.fixed)
    )
      return false;
    if (Object.keys(r).length !== (size ? 4 : 3) + Number(partial)) return false;
    if (size && r.witness !== -1 && !index(r.witness, size - 1)) return false;
    if (typeof r.picks !== 'string' || r.picks.length !== expected(r.at) || /[^01]/u.test(r.picks))
      return false;
    if ([...r.picks].some((c, i) => c === '1' && !alternatives[id]?.includes(i))) return false;
    if (
      !Array.isArray(r.trail) ||
      r.trail.length > endings[id].length ||
      (r.trail.length && r.at !== lastStep)
    )
      return false;
    if (![...r.trail].every((k, i) => k === endings[id][i])) return false;
  }
  return canOpen(s, s.active) && Object.keys(s.records).every((id) => canOpen(s, id));
}
export const roadsCount = (s) => (isRoads(s) ? ids.filter((id) => done(s, id)).length : 0);
export const empty = () => ({ v: 1, active: ids[0], records: {} });
export const blank = () => ({ at: 0, picks: '', trail: [] });
