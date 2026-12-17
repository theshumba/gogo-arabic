// A short record of each first attempt. No sentence, typed text, timestamp or name.
export const deskKey = 'gogo-revamp:inquiry-v1';
const record = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const exact = (v, fields) =>
  record(v) && Object.keys(v).length === fields.length && fields.every((k) => Object.hasOwn(v, k));
const patternCount = 120;
export const limits = Object.fromEntries(
  Array.from({ length: patternCount }, (_, i) => [
    'PAT-' + String(i + 1).padStart(3, '0'),
    i === 0 ? 22 : i === 20 ? 18 : 16,
  ])
);
// Three accounts per part. Each has five extracts and a short written
// summary, followed by a single decision at the end of the part.
export const hearings = 45,
  questions = 1;
export const isHearing = (id) => id.startsWith('HRG-');
export const turns = (id) => (isHearing(id) ? 28 : 25);
const counts = (prefix, size, n) =>
  Array.from({ length: size }, (_, i) => [prefix + '-' + String(i + 1).padStart(2, '0'), n]);
export const longLimits = Object.fromEntries([
  ...counts('HRG', hearings, 56),
  ...counts('INQ', questions, 150),
]);
const known = (id) => Object.hasOwn(longLimits, id);
export const fresh = () => ({ v: 1, files: {} });
export const resultOf = (log, id) =>
  log.files[id] || (known(id) ? { marks: '', now: 0, choices: '' } : { marks: '', now: 0 });
export function isInquiry(l) {
  if (!exact(l, ['v', 'files']) || l.v !== 1 || !record(l.files)) return false;
  return Object.entries(l.files).every(([id, r]) => {
    const long = known(id);
    const length = long ? longLimits[id] : limits[id];
    return (
      (long || Object.hasOwn(limits, id)) &&
      exact(r, long ? ['marks', 'now', 'choices'] : ['marks', 'now']) &&
      typeof r.marks === 'string' &&
      r.marks.length <= length &&
      (!long ||
        (typeof r.choices === 'string' &&
          /^[01]*$/.test(r.choices) &&
          r.choices.length === Math.floor(r.marks.length / turns(id)) &&
          Array.from(r.choices).every((_, k) => r.marks[(k + 1) * turns(id) - 1] === '0') &&
          (r.marks.length % turns(id) !== turns(id) - 1 || !r.now))) &&
      /^[0-3]*$/.test(r.marks) &&
      Number.isInteger(r.now) &&
      r.now >= 0 &&
      r.now <= 3 &&
      (!r.now || r.marks.length < length)
    );
  });
}
export function step(l, id, i, what, choice) {
  const long = known(id);
  if (!long && !Object.hasOwn(limits, id)) return l;
  const f = resultOf(l, id);
  if (i !== f.marks.length || i >= (long ? longLimits[id] : limits[id])) return l;
  const picking = long && (i + 1) % turns(id) === 0;
  if (picking ? what !== 'right' || ![0, 1].includes(choice) : choice !== undefined) return l;
  const next =
    what === 'right'
      ? {
          ...f,
          marks: f.marks + f.now,
          now: 0,
          ...(picking ? { choices: f.choices + choice } : {}),
        }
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
