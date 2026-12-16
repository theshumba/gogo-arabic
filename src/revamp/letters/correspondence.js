// Save only a trail through the published branches. No free text, rehearsal
// or reader settings leave memory. IDs are stable across writing batches.
export const correspondenceKey = 'gogo-revamp:correspondence-v1';
const valid = /^LET-(KHA|SAM|HUD|MAZ|SAN|RID|AKR|SIH|LAT|LUB|ZAK|SAK)-(0[1-9]|1[0-5])$/;
const id = (k) => typeof k === 'string' && k.length === 10 && valid.test(k);
const object = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const trail = (v) =>
  Array.isArray(v) &&
  v.length > 0 &&
  v.length <= 4 &&
  Array.from(v).every((n) => n === 0 || n === 1);
export function isCorrespondence(raw) {
  if (
    !object(raw) ||
    !object(raw.threads) ||
    Object.keys(raw).length !== 2 ||
    !Object.hasOwn(raw, 'last') ||
    !Object.hasOwn(raw, 'threads')
  )
    return false;
  if (raw.last !== null && (!id(raw.last) || !Object.hasOwn(raw.threads, raw.last))) return false;
  const keys = Object.keys(raw.threads);
  return keys.length <= 180 && keys.every((k) => id(k) && trail(raw.threads[k]));
}
export function cleanCorrespondence(raw) {
  const threads = {};
  if (object(raw?.threads))
    for (const [k, v] of Object.entries(raw.threads)) if (id(k) && trail(v)) threads[k] = v.slice();
  return { last: id(raw?.last) && Object.hasOwn(threads, raw.last) ? raw.last : null, threads };
}
export function readCorrespondence(store) {
  try {
    return cleanCorrespondence(
      JSON.parse((store ?? globalThis.localStorage).getItem(correspondenceKey))
    );
  } catch {
    return cleanCorrespondence(null);
  }
}
export function sendChoice(book, key, pick, store) {
  const before = book?.threads?.[key] ?? [];
  if (!id(key) || !isCorrespondence(book) || !trail([...before, pick])) return null;
  try {
    const memory = store ?? globalThis.localStorage;
    const text = memory.getItem(correspondenceKey);
    const current = text == null ? cleanCorrespondence({}) : JSON.parse(text);
    if (
      !isCorrespondence(current) ||
      JSON.stringify(before) !== JSON.stringify(current.threads[key] ?? [])
    )
      return null;
    const next = { last: key, threads: { ...current.threads, [key]: [...before, pick] } };
    memory.setItem(correspondenceKey, JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}
