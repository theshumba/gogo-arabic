// Only compact public choices and position counters are portable. No prose,
// translated hand, typed passages or imported React modules on archive startup.
export const READERS = 'SER-LIB-5';
export const BASIM_BOOK = 'EVE-LIB-21';
export const readerLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskBasim(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[READERS] ||
    log.files?.[BASIM_BOOK] ||
    f?.cataloguePassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const LETTERS = 'SER-LIB-4';
export const HANI_BOOK = 'EVE-LIB-06';
export const letterLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskHani(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[LETTERS] ||
    log.files?.[HANI_BOOK] ||
    f?.metHani ||
    f?.observatoryPassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const VILLAGE = 'SER-LIB-3';
export const TASNIM_BOOK = 'EVE-LIB-22';
export const villageLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskTasnim(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[VILLAGE] ||
    log.files?.[TASNIM_BOOK] ||
    f?.metTasnim ||
    f?.scriptPassed ||
    f?.archivesPassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const DAY = 'SER-LIB-2';
export const FARAH_BOOK = 'EVE-LIB-11';
export const dayLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskFarah(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[DAY] ||
    log.files?.[FARAH_BOOK] ||
    f?.dateRestored ||
    f?.archivesPassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const CARTS = 'SER-LIB-1';
export const DIMA_BOOK = 'EVE-LIB-09';
export const cartLimit = (file) =>
  file.marks.length === 24 ? 48 : Math.floor(file.marks.length / 4) * 4;
export function canAskDima(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[CARTS] ||
    log.files?.[DIMA_BOOK] ||
    f?.metDima ||
    f?.cataloguePassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const DOORSTEP = 'SER-OAS-6';
export const SAFIYA_TENT = 'EVE-OAS-24';
export const guessNights = Object.freeze([4, 8, 12, 16, 20, 23]);
export const sortingLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskSafiya(opening, log) {
  return Boolean(log.series?.[DOORSTEP] || log.files?.[SAFIYA_TENT]);
}
export const HOURS = 'SER-OAS-5';
export const jobLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export const DOORS = 'SER-OAS-4';
export const roomLimit = (file) =>
  file.marks.length === 24 ? 28 : Math.floor(file.marks.length / 3) * 3;
export const SLATE = 'SER-OAS-3';
export const CARAVAN = 'SER-OAS-2';
export const WELL = 'SER-OAS-1';
export const longPages = 50;
export const firstEpisode = () => ({ marks: '', step: 0, summary: 0, long: 0, corrections: 0 });
const indexed = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;
function validEpisodeState(file, id) {
  if (!file || typeof file !== 'object' || Array.isArray(file)) return false;
  const { marks, step, summary, long, corrections } = file;
  if (
    Object.keys(file).some(
      (k) =>
        !Object.hasOwn(firstEpisode(), k) &&
        !(id === READERS && ['dots', 'located'].includes(k)) &&
        !(id === LETTERS && ['scheduled', 'joined'].includes(k)) &&
        !(id === VILLAGE && ['senses', 'filed'].includes(k)) &&
        !(id === DAY && k === 'lined') &&
        !(id === CARTS && ['cart', 'sent'].includes(k)) &&
        !(id === DOORSTEP && ['guesses', 'sorted'].includes(k)) &&
        !(id === HOURS && ['hand', 'jobs'].includes(k)) &&
        !(id === DOORS && ['traces', 'mapped'].includes(k)) &&
        !(id === SLATE && ['quotes', 'written'].includes(k)) &&
        !(id === CARAVAN && k === 'packed')
    ) ||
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
  if (id === READERS) {
    if (Object.hasOwn(file, 'located') && !indexed(file.located, readerLimit(file))) return false;
    const expected = marks.length + Number(step >= 2);
    if (
      Object.hasOwn(file, 'dots')
        ? typeof file.dots !== 'string' ||
          file.dots.length !== expected ||
          !/^[01]{0,24}$/.test(file.dots)
        : expected !== 0
    )
      return false;
  }
  if (id === LETTERS) {
    if (Object.hasOwn(file, 'scheduled') && !indexed(file.scheduled, letterLimit(file)))
      return false;
    if (Object.hasOwn(file, 'joined') && (file.step !== 1 || file.joined !== true)) return false;
  }
  if (id === VILLAGE) {
    const expected = marks.length + Number(step >= 2);
    if (
      Object.hasOwn(file, 'senses')
        ? typeof file.senses !== 'string' ||
          file.senses.length !== expected ||
          !/^[01]{0,24}$/.test(file.senses)
        : expected !== 0
    )
      return false;
    if (Object.hasOwn(file, 'filed') && !indexed(file.filed, villageLimit(file))) return false;
  }
  if (id === DAY && Object.hasOwn(file, 'lined') && !indexed(file.lined, dayLimit(file)))
    return false;
  if (id === CARTS) {
    if (Object.hasOwn(file, 'cart') && (step !== 1 || !indexed(file.cart, 40) || file.cart === 0))
      return false;
    if (Object.hasOwn(file, 'sent') && !indexed(file.sent, cartLimit(file))) return false;
  }
  if (id === DOORSTEP) {
    const through = marks.length + Number(step >= 2);
    const expected = guessNights.filter((n) => n <= through).length;
    if (
      Object.hasOwn(file, 'guesses')
        ? typeof file.guesses !== 'string' ||
          file.guesses.length !== expected ||
          !/^[0-4]{0,6}$/.test(file.guesses)
        : expected !== 0
    )
      return false;
    if (Object.hasOwn(file, 'sorted') && !indexed(file.sorted, sortingLimit(file))) return false;
  }
  if (id === HOURS) {
    if (Object.hasOwn(file, 'hand') && (step !== 1 || !indexed(file.hand, 24))) return false;
    if (Object.hasOwn(file, 'jobs') && !indexed(file.jobs, jobLimit(file))) return false;
  }
  if (id === DOORS) {
    const expected = marks.length + Number(step >= 2);
    if (
      Object.hasOwn(file, 'traces')
        ? typeof file.traces !== 'string' ||
          file.traces.length !== expected ||
          !/^[01]{0,24}$/.test(file.traces)
        : expected !== 0
    )
      return false;
    if (Object.hasOwn(file, 'mapped') && !indexed(file.mapped, roomLimit(file))) return false;
  }
  if (id === SLATE) {
    const expected = marks.length + Number(step >= 2);
    if (
      Object.hasOwn(file, 'quotes')
        ? typeof file.quotes !== 'string' ||
          file.quotes.length !== expected ||
          !/^[0-3]{0,24}$/.test(file.quotes)
        : expected !== 0
    )
      return false;
    if (Object.hasOwn(file, 'written') && !indexed(file.written, Math.floor(marks.length / 6) * 18))
      return false;
  }
  // At every sixth ending a five-part recap comes before the keepsake.
  if (summary && (step !== 12 || marks.length % 6 !== 5)) return false;
  return marks.length < 24 || step === 0;
}
export function validSeries(series) {
  if (!series || typeof series !== 'object' || Array.isArray(series)) return false;
  return Object.entries(series).every(
    ([id, file]) =>
      [
        WELL,
        CARAVAN,
        SLATE,
        DOORS,
        HOURS,
        DOORSTEP,
        CARTS,
        DAY,
        VILLAGE,
        LETTERS,
        READERS,
      ].includes(id) && validEpisodeState(file, id)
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

export function canAskTariq(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[SLATE] ||
    log.files?.['EVE-OAS-09'] ||
    f?.roadOpen ||
    f?.caravanPassed ||
    f?.boundManuscript
  );
}

export function canAskHusna(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[DOORS] ||
    f?.grovesPassed ||
    f?.boundManuscript ||
    [17, 22, 23].some((n) => log.files?.['EVE-OAS-' + n])
  );
}

export function canAskKhadija(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[HOURS] ||
    f?.gaveWater ||
    f?.springPassed ||
    f?.boundManuscript ||
    log.files?.['EVE-OAS-03'] ||
    log.files?.['EVE-OAS-13']
  );
}
