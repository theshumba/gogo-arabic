// A short record of each first attempt. No sentence, typed text, timestamp or name.
export const deskKey = 'gogo-revamp:inquiry-v1';
const record = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const exact = (v, fields) =>
  record(v) && Object.keys(v).length === fields.length && fields.every((k) => Object.hasOwn(v, k));
const patternCount = 100;
export const limits = Object.fromEntries(
  Array.from({ length: patternCount }, (_, i) => [
    'PAT-' + String(i + 1).padStart(3, '0'),
    i === 0 ? 22 : i === 20 ? 18 : 16,
  ])
);
export const fresh = () => ({ v: 1, files: {} });
export const resultOf = (log, id) => log.files[id] || { marks: '', now: 0 };
export function isInquiry(l) {
  if (!exact(l, ['v', 'files']) || l.v !== 1 || !record(l.files)) return false;
  return Object.entries(l.files).every(([id, r]) => {
    const length = limits[id];
    return (
      Object.hasOwn(limits, id) &&
      exact(r, ['marks', 'now']) &&
      typeof r.marks === 'string' &&
      r.marks.length <= length &&
      /^[0-3]*$/.test(r.marks) &&
      Number.isInteger(r.now) &&
      r.now >= 0 &&
      r.now <= 3 &&
      (!r.now || r.marks.length < length)
    );
  });
}
export function step(l, id, i, what) {
  if (!Object.hasOwn(limits, id)) return l;
  const f = resultOf(l, id);
  if (i !== f.marks.length || i >= limits[id]) return l;
  const next =
    what === 'right'
      ? { marks: f.marks + f.now, now: 0 }
      : { ...f, now: f.now | (what === 'help' ? 2 : 1) };
  if (f.marks === next.marks && f.now === next.now) return l;
  return { ...l, files: { ...l.files, [id]: next } };
}
export function readDesk(storage) {
  try {
    const raw = (storage || globalThis.localStorage).getItem(deskKey);
    const log = raw === null ? fresh() : JSON.parse(raw);
    if (isInquiry(log)) return { log, raw };
    return { locked: true, raw };
  } catch {
    return { locked: true };
  }
}
export function saveDesk(snapshot, log, storage) {
  if (snapshot.locked || !isInquiry(log)) return { locked: true };
  try {
    const db = storage || globalThis.localStorage;
    if (db.getItem(deskKey) !== snapshot.raw) return { locked: true };
    const raw = JSON.stringify(log);
    db.setItem(deskKey, raw);
    return { log, raw };
  } catch {
    return { locked: true };
  }
}
