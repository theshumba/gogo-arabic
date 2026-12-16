import { validSeries } from './serialLog.js';
// The save and its validator are deliberately separate from the story text.
// Files hold small indices, never typed replies, personal names or audio.
export const logKey = 'gogo-revamp:evenings-v1';
export const counts = Object.freeze({
  OAS: 24,
  LIB: 24,
  MKT: 24,
  FRM: 24,
  CMP: 24,
  MTN: 24,
  CST: 24,
  PAL: 24,
  HOM: 24,
});
export const storyId = (n, world = 'OAS') => 'EVE-' + world + '-' + String(n).padStart(2, '0');
const natural = (x, n) => Number.isSafeInteger(x) && x >= 0 && x <= n;
export function validId(id) {
  if (typeof id !== 'string') return false;
  const m = /^EVE-([A-Z]{3})-([0-9]{2})$/.exec(id);
  return !!m && Number(m[2]) > 0 && Number(m[2]) <= counts[m[1]];
}
export const blank = () => ({ v: 1, rev: 0, current: null, files: {} });
export const fresh = () => ({
  page: 0,
  turn: 0,
  slate: '',
  help: 0,
  repair: 0,
  typed: 0,
  ending: null,
});
const plain = (x) => x && typeof x === 'object' && !Array.isArray(x);
const fields = (x, y) =>
  Object.keys(x).length === Object.keys(y).length &&
  Object.keys(y).every((k) => Object.hasOwn(x, k));
export const asksForLine = (id) => !id?.startsWith('EVE-OAS-');
function validStory(file, id) {
  if (!plain(file)) return false;
  const proven = asksForLine(id) && file.turn === 6 && file.proven === true;

  const alternate = id === 'EVE-CST-09' && file.page === 8 && file.audience === 'Shakir';
  const expected = fresh();
  if (alternate) expected.audience = 'Shakir';
  if (proven) expected.proven = true;
  if (!fields(file, expected)) return false;
  if (asksForLine(id) && !proven && file.ending !== null) return false;
  const { page, turn, slate, help, repair, typed, ending } = file;
  if (
    !natural(page, 8) ||
    !natural(turn, 6) ||
    !natural(help, 65535) ||
    !natural(typed, (1 << turn) - 1) ||
    !natural(repair, (1 << (turn < 6 ? turn + 1 : turn)) - 1)
  )
    return false;
  if (typeof slate !== 'string' || (page < 8 && (turn || slate || repair || typed))) return false;
  // Three held pieces before a retelling, an ordered set for field notes,
  // or a strict prefix of the steps already completed in a longer task.
  if (turn < 6) {
    if (!/^[0-3]{0,3}$/.test(slate) || new Set(slate).size !== slate.length) return false;
  } else if (slate) {
    if (proven) return false;
    if (id.startsWith('EVE-FRM-')) {
      if (!/^[0-2]{1,3}$/.test(slate) || new Set(slate).size !== slate.length) return false;
    } else {
      const prefix = { CMP: '01', MTN: '01', CST: '012', PAL: '01234', HOM: '01' }[id.slice(4, 7)];
      if (!prefix?.startsWith(slate)) return false;
    }
  }
  return ending === null || (turn === 6 && natural(ending, 1));
}
export function isEvenings(data) {
  if (
    !plain(data) ||
    !fields(data, Object.hasOwn(data, 'series') ? { ...blank(), series: {} } : blank()) ||
    (Object.hasOwn(data, 'series') && !validSeries(data.series)) ||
    data.v !== 1 ||
    !natural(data.rev, 1e9) ||
    !plain(data.files)
  )
    return false;
  if (data.current !== null && (!validId(data.current) || !Object.hasOwn(data.files, data.current)))
    return false;
  return Object.entries(data.files).every(([k, v]) => validId(k) && validStory(v, k));
}
export function loadLog(storage) {
  try {
    const value = (storage ?? globalThis.localStorage).getItem(logKey);
    if (value === null) return blank();
    const data = JSON.parse(value);
    if (isEvenings(data)) return data;
    return { ...blank(), locked: true };
  } catch {
    return { ...blank(), locked: true };
  }
}
export function saveLog(data, previous, storage) {
  try {
    const store = storage ?? globalThis.localStorage,
      old = loadLog(store);
    if (
      old.locked ||
      !isEvenings(data) ||
      data.rev !== previous.rev + 1 ||
      old.rev !== previous.rev
    )
      return false;
    store.setItem(logKey, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
