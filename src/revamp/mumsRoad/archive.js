// Keep the optional keepsake check independent of every evening's text and artwork.
export const key = 'gogo-revamp:mums-road-v1';
export const places = ['OAS', 'LIB', 'MKT', 'FRM', 'CMP', 'MTN', 'CST', 'PAL'];
// Only complete, playable evenings. Increase the relevant count at each release.
const told = [6, 6, 6, 6, 6, 6, 6, 6];
export const ids = places.flatMap((place, k) =>
  Array.from({ length: told[k] }, (_, j) => 'MUM-' + place + '-' + (j + 1))
);
export const whole = 48;
const obj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const keys = (v, only) => obj(v) && Object.keys(v).every((k) => only.includes(k));
const below = (n, max) => Number.isInteger(n) && n >= 0 && n < max;
function valid(record) {
  if (!keys(record, ['at', 'answers', 'written'])) return false;
  const { at, answers, written } = record;
  return (
    Array.isArray(answers) &&
    answers.length <= 12 &&
    answers.every((a) => below(a, 3)) &&
    below(at, answers.length + 1) &&
    below(written, 2 ** Math.floor(answers.length / 2))
  );
}
export function validLeaves(rows) {
  return (
    Array.isArray(rows) &&
    rows.length === places.length &&
    places.every((_, i) => below(rows[i], 6))
  );
}
// Witness statements are optional. One number per account retains the
// question chosen and the last task reached. Nothing typed is stored.
export const occasions = {
  'WIT-OAS-1': 'MUM-OAS-5',
  'WIT-OAS-2': 'MUM-OAS-2',
  'WIT-OAS-3': 'MUM-OAS-4',
  'WIT-LIB-1': 'MUM-LIB-2',
  'WIT-LIB-2': 'MUM-LIB-3',
  'WIT-LIB-3': 'MUM-LIB-1',
  'WIT-MKT-1': 'MUM-MKT-4',
  'WIT-MKT-2': 'MUM-MKT-3',
  'WIT-MKT-3': 'MUM-MKT-6',
  'WIT-FRM-1': 'MUM-FRM-2',
  'WIT-FRM-2': 'MUM-FRM-5',
  'WIT-FRM-3': 'MUM-FRM-1',
  'WIT-CMP-1': 'MUM-CMP-1',
  'WIT-CMP-2': 'MUM-CMP-2',
  'WIT-CMP-3': 'MUM-CMP-6',
  'WIT-MTN-1': 'MUM-MTN-1',
  'WIT-MTN-2': 'MUM-MTN-3',
  'WIT-MTN-3': 'MUM-MTN-5',
  'WIT-CST-1': 'MUM-CST-4',
  'WIT-CST-2': 'MUM-CST-3',
  'WIT-CST-3': 'MUM-CST-5',
  'WIT-PAL-1': 'MUM-PAL-2',
  'WIT-PAL-2': 'MUM-PAL-4',
  'WIT-PAL-3': 'MUM-PAL-3',
};
function witnessEntries(data) {
  if (data.witnesses === undefined) return true;
  return (
    obj(data.witnesses) &&
    Object.entries(data.witnesses).every(
      ([id, rows]) =>
        Object.hasOwn(occasions, id) &&
        data.records[occasions[id]]?.answers.length === 12 &&
        Array.isArray(rows) &&
        rows.length > 0 &&
        rows.length <= 4 &&
        rows.every((n, k) => below(n, 8) && (k === rows.length - 1 || n >= 6))
    )
  );
}
export function isMumsRoad(data) {
  if (
    !keys(data, ['v', 'active', 'records', 'hand', 'leaves', 'witnesses']) ||
    data.v !== 1 ||
    !ids.includes(data.active) ||
    !obj(data.records)
  )
    return false;
  const entries = Object.entries(data.records);
  if (!entries.every(([id, record]) => ids.includes(id) && valid(record)) || !witnessEntries(data))
    return false;
  return (
    (data.hand === undefined && data.leaves === undefined) ||
    (below(data.hand, 2) &&
      (data.leaves === undefined || validLeaves(data.leaves)) &&
      entries.length === whole &&
      entries.every(([, r]) => r.answers.length === 12))
  );
}
function saved(storage) {
  try {
    const s = JSON.parse((storage || globalThis.localStorage).getItem(key));
    return isMumsRoad(s) ? s : null;
  } catch {
    return null;
  }
}
export const hasSeaAnswer = (storage) =>
  saved(storage)?.records['MUM-CST-4']?.answers.length === 12;
export const hasEighthPage = (storage) => saved(storage)?.hand !== undefined;
