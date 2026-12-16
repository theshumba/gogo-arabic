// An index into public pages only. Draft replies and private notes stay in memory.
export const lastBookPage = 4095;
export const bookshelfKey = 'gogo-revamp:bookshelf-v1';
export const validBook = (id) =>
  typeof id === 'string' && /^(SHE-[1-7]-(0[1-9]|1\d|20)|CIR-(0[1-9]|1\d|2[0-4]))$/.test(id);
const object = (o) => o != null && typeof o === 'object' && !Array.isArray(o);
const bit = (v) => v === 0 || v === 1;
const bookmark = (v) =>
  Array.isArray(v) &&
  v.length === 4 &&
  Number.isInteger(v[0]) &&
  v[0] >= 0 &&
  v[0] <= lastBookPage &&
  [0, 1, 2].includes(v[1]) &&
  bit(v[2]) &&
  (v[1] !== 0 || !v[2]) &&
  bit(v[3]);
export function isBookshelf(v) {
  if (
    !object(v) ||
    Object.keys(v).length !== 2 ||
    !Object.hasOwn(v, 'last') ||
    !Object.hasOwn(v, 'marks') ||
    !object(v.marks)
  )
    return false;
  if (v.last !== null && (!validBook(v.last) || !Object.hasOwn(v.marks, v.last))) return false;
  const keys = Object.keys(v.marks);
  return keys.length <= 164 && keys.every((id) => validBook(id) && bookmark(v.marks[id]));
}
export function cleanBookshelf(v) {
  const marks = {};
  if (object(v?.marks))
    for (const [id, value] of Object.entries(v.marks))
      if (validBook(id) && bookmark(value)) marks[id] = value.slice();
  const last = validBook(v?.last) && Object.hasOwn(marks, v.last) ? v.last : null;
  return { last, marks };
}
export function readBookshelf(store) {
  try {
    return cleanBookshelf(JSON.parse((store ?? globalThis.localStorage).getItem(bookshelfKey)));
  } catch {
    return cleanBookshelf(null);
  }
}
// Merge other books and a separately starred copy. Reject a stale page turn.
export function changeMark(base, id, mark, store) {
  if (!isBookshelf(base) || !validBook(id) || !bookmark(mark)) return null;
  try {
    const storage = store ?? globalThis.localStorage;
    const raw = storage.getItem(bookshelfKey);
    const disk = raw === null ? cleanBookshelf(null) : JSON.parse(raw);
    if (!isBookshelf(disk)) return null;
    const before = base.marks[id] || [0, 0, 0, 0],
      current = disk.marks[id] || [0, 0, 0, 0];
    if (before.slice(0, 3).some((n, i) => current[i] !== n)) return null;
    const copy = mark.slice();
    if (mark[3] === before[3]) copy[3] = current[3];
    const saved = { last: id, marks: { ...disk.marks, [id]: copy } };
    storage.setItem(bookshelfKey, JSON.stringify(saved));
    return saved;
  } catch {
    return null;
  }
}
