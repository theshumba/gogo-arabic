// Archive guard. Do not import the contents of the books into the opening game.
export const key = 'gogo-revamp:writers-v1';
const shelves = {
  BOK: [24, 8],
  PLA: [8, 20],
  PRO: [12, 20],
  'STR-OAS': [12, 1],
  'STR-LIB': [12, 1],
  'STR-MKT': [12, 1],
  'STR-FRM': [12, 1],
  'STR-CMP': [12, 1],
  'STR-MTN': [12, 1],
  'STR-CST': [12, 1],
  'STR-PAL': [12, 1],
  NEW: [52, 2],
};
export const subjects = new Map(
  Object.entries(shelves).flatMap(([prefix, [size, count]]) =>
    Array.from({ length: size }, (_, i) => [
      prefix + '-' + String(i + 1).padStart(prefix === 'PLA' ? 1 : 2, '0'),
      count,
    ])
  )
);
const allowed = (data, names) =>
  !!data &&
  typeof data === 'object' &&
  !Array.isArray(data) &&
  Object.keys(data).every((k) => names.includes(k));
const below = (v, n) => Number.isInteger(v) && v >= 0 && v < n;
const list = (data, length, limit) =>
  Array.isArray(data) && data.length <= length && data.every((v) => below(v, limit));
const draftFields = ['at', 'proof', 'pair', 'tiles', 'written', 'remembered', 'line'];
function validFile(id, file) {
  const size = subjects.get(id);
  if (!size || !allowed(file, ['bound', 'draft'])) return false;
  const { bound, draft: d } = file;
  if (
    !Array.isArray(bound) ||
    bound.length > size ||
    bound.some((pair) => !list(pair, 2, 2) || pair.length !== 2)
  )
    return false;
  if (d === undefined) return true;
  return (
    allowed(d, draftFields) &&
    below(d.at, size) &&
    d.at <= bound.length &&
    !(id.startsWith('STR-') && bound.length) &&
    below(d.proof, 32) &&
    list(d.pair, 2, 2) &&
    list(d.tiles, 64, 64) &&
    new Set(d.tiles).size === d.tiles.length &&
    list(d.written, 2, 2) &&
    new Set(d.written).size === d.written.length &&
    typeof d.remembered === 'boolean' &&
    (d.line === undefined || below(d.line, 2))
  );
}
export function isWriters(data) {
  if (
    !allowed(data, ['v', 'work', 'mode', 'cursor', 'files']) ||
    data.v !== 1 ||
    !subjects.has(data.work)
  )
    return false;
  if (
    !['invite', 'desk', 'read', 'stacks', 'owned'].includes(data.mode) ||
    !below(data.cursor, subjects.get(data.work))
  )
    return false;
  const { files } = data;
  if (
    !files ||
    typeof files !== 'object' ||
    Array.isArray(files) ||
    !Object.keys(files).every((id) => validFile(id, files[id]))
  )
    return false;
  const f = files[data.work];
  if (data.mode === 'read') return !!f && data.cursor < f.bound.length;
  if (data.mode === 'desk') return !!f?.draft;
  return true;
}
