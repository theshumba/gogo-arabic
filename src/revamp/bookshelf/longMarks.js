// The original book keeps its old page numbers in bookshelf-v1.
// A second, optional ribbon only holds public chapter positions. No notes,
// player text, answer history, dates or estimated time travel with it.
import { validBook } from './progress.js';
export const longKey = 'gogo-revamp:long-readings-v1';
export const maxLine = 512;
const record = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const chapters = [5, 1, 2, 4, 8, 12, 20, 28];
export function chapterKey(id, n) {
  return id + '/' + (n + 1);
}
function validKey(k) {
  const pair = k.split('/');
  if (pair.length !== 2 || !validBook(pair[0]) || !/^[1-9]\d?$/.test(pair[1])) return false;
  const grade = pair[0].startsWith('CIR-') ? 0 : Number(pair[0][4]);
  return Number(pair[1]) <= chapters[grade];
}
export function isLongMarks(data) {
  if (
    !record(data) ||
    Object.keys(data).length !== 3 ||
    data.v !== 1 ||
    !record(data.pages) ||
    !Object.hasOwn(data, 'latest')
  )
    return false;
  const entries = Object.entries(data.pages);
  if (!entries.length) return data.latest === null;
  if (typeof data.latest !== 'string' || !Object.hasOwn(data.pages, data.latest)) return false;
  return entries.every(
    ([k, n]) => validKey(k) && Number.isSafeInteger(n) && n >= 0 && n <= maxLine
  );
}
const blank = () => ({ v: 1, latest: null, pages: {} });
function fromStore(storage) {
  const raw = (storage ?? globalThis.localStorage).getItem(longKey);
  if (raw === null) return blank();
  const m = JSON.parse(raw);
  return isLongMarks(m) ? m : null;
}
export function readLongMarks(storage) {
  try {
    return fromStore(storage) || blank();
  } catch {
    return blank();
  }
}
export function keepLong(base, id, n, at, storage) {
  if (!isLongMarks(base)) return null;
  const key = chapterKey(id, n);
  try {
    const disk = fromStore(storage);
    if (
      !disk ||
      disk.pages[key] !== base.pages[key] ||
      !Number.isSafeInteger(at) ||
      at < 0 ||
      at > maxLine
    )
      return null;
    const updated = {
      v: 1,
      latest: key,
      pages: { ...disk.pages, [key]: Math.max(at, disk.pages[key] ?? 0) },
    };
    if (!isLongMarks(updated)) return null;
    (storage ?? globalThis.localStorage).setItem(longKey, JSON.stringify(updated));
    return updated;
  } catch {
    return null;
  }
}
