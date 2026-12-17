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
export function isMumsRoad(data) {
  if (
    !keys(data, ['v', 'active', 'records', 'hand', 'leaves']) ||
    data.v !== 1 ||
    !ids.includes(data.active) ||
    !obj(data.records)
  )
    return false;
  const entries = Object.entries(data.records);
  if (!entries.every(([id, record]) => ids.includes(id) && valid(record))) return false;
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
