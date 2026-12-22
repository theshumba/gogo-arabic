// One signed page number per chapter. Only references to the printed pages travel
// with the journey. A negative mark means "this drags", a positive one means "keep".
export const threadKey = 'gogo-revamp:blue-thread-v1';
// The save reader loads before the story. Keep the counts in sync in blueThread.test.js.
export const packetSizes = [
  8, 8, 8, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 8, 9, 8, 9, 9, 8, 9, 8, 9, 9, 8,
];
const leaves = packetSizes.length;
const blank = () => Array(leaves).fill(0);
export function isThread(x) {
  return (
    Array.isArray(x) &&
    x.length === leaves &&
    Object.keys(x).length === leaves &&
    x.every((v, chapter) => Number.isInteger(v) && Math.abs(v) <= packetSizes[chapter])
  );
}
function stored(storage) {
  const s = (storage ?? globalThis.localStorage).getItem(threadKey);
  if (s === null) return blank();
  const val = JSON.parse(s);
  return isThread(val) ? val : null;
}
export function readThread(storage) {
  try {
    return stored(storage) ?? blank();
  } catch {
    return blank();
  }
}
export function sew(base, chapter, value, storage) {
  if (!isThread(base) || !Number.isInteger(chapter) || chapter < 0 || chapter >= leaves)
    return null;
  try {
    const now = stored(storage);
    if (!now || base[chapter] !== now[chapter]) return null;
    now[chapter] = value;
    if (!isThread(now)) return null;
    (storage ?? globalThis.localStorage).setItem(threadKey, JSON.stringify(now));
    return now;
  } catch {
    return null;
  }
}
