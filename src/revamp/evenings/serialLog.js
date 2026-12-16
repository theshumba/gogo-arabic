// Only compact public choices and position counters are portable. No prose,
// translated hand, typed passages or imported React modules on archive startup.
export const CARAVAN = 'SER-OAS-2';
export const WELL = 'SER-OAS-1';
export const longPages = 50;
export const firstEpisode = () => ({ marks: '', step: 0, summary: 0, long: 0, corrections: 0 });
const indexed = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;
function validEpisodeState(file, id) {
  if (!file || typeof file !== 'object' || Array.isArray(file)) return false;
  const { marks, step, summary, long, corrections } = file;
  if (
    Object.keys(file).length !== (Object.hasOwn(file, 'packed') ? 6 : 5) ||
    !Object.keys(firstEpisode()).every((k) => Object.hasOwn(file, k)) ||
    typeof marks !== 'string' ||
    !/^[01]{0,24}$/.test(marks) ||
    !indexed(step, 12) ||
    !indexed(summary, 5) ||
    !indexed(long, id === WELL ? longPages : 0) ||
    !indexed(corrections, 65535)
  )
    return false;
  if (
    Object.hasOwn(file, 'packed') &&
    (id !== CARAVAN || !indexed(file.packed, Math.floor(marks.length / 6) * 12))
  )
    return false;
  // At every sixth ending a five-part recap comes before the keepsake.
  if (summary && (step !== 12 || marks.length % 6 !== 5)) return false;
  return marks.length < 24 || step === 0;
}
export function validSeries(series) {
  if (!series || typeof series !== 'object' || Array.isArray(series)) return false;
  return Object.entries(series).every(
    ([id, file]) => (id === WELL || id === CARAVAN) && validEpisodeState(file, id)
  );
}
export function canAskJaddah(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[WELL] ||
    f?.returnedRing ||
    f?.grovesPassed ||
    f?.boundManuscript ||
    [1, 3, 6, 17, 22].some((n) => log.files?.['EVE-OAS-' + String(n).padStart(2, '0')])
  );
}
export function canAskRashid(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[CARAVAN] ||
    f?.metRashid ||
    f?.caravanPassed ||
    f?.boundManuscript ||
    log.files?.['EVE-OAS-07'] ||
    log.files?.['EVE-OAS-16']
  );
}
export const recapDue = (file) =>
  file.step === 12 && file.marks.length % 6 === 5 && file.summary < 5;
