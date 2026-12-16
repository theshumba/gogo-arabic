// The other activity panels only need these functions. Never write their
// saves or assign language points. Earned totals may be reported repeatedly.
import { careers } from './guilds.js';
import { readPassport, key } from './passport.js';
import { domains, allDomains, validCount, playerPerks, emptyPerks } from './practice.js';

export const practiceKey = 'gogo-revamp:practice-v1';
export const practiceEvent = 'gogo:trade-practice';
const sums = (raw) =>
  Object.fromEntries(allDomains.map((k) => [k, validCount(raw?.[k]) ? raw[k] : 0]));
function decode(storage) {
  const raw = JSON.parse((storage ?? globalThis.localStorage).getItem(practiceKey) || 'null');
  return { units: sums(raw?.units), seen: sums(raw?.seen) };
}
export function readPractice(storage) {
  try {
    return decode(storage).units;
  } catch {
    return sums(null);
  }
}
function record(domain, value, storage, cumulative) {
  if (!Object.hasOwn(domains, domain) || !validCount(value) || !value) return false;
  try {
    const db = storage ?? globalThis.localStorage;
    const data = decode(db);
    const delta = cumulative ? value - data.seen[domain] : value;
    if (delta <= 0) return false;
    if (cumulative) data.seen[domain] = value;
    const total = data.units[domain] + delta;
    if (!validCount(total)) return false;
    data.units[domain] = total;
    db.setItem(practiceKey, JSON.stringify(data));
    if (!storage && typeof window !== 'undefined')
      window.dispatchEvent(new CustomEvent(practiceEvent, { detail: { domain, total } }));
    return true;
  } catch {
    return false;
  }
}
export function notePractice(domain, units = 1, storage) {
  return record(domain, units, storage, false);
}
export function noteTotal(domain, total, storage) {
  return record(domain, total, storage, true);
}
export function readPerks(storage) {
  try {
    return playerPerks(readPassport((storage ?? globalThis.localStorage).getItem(key)), careers);
  } catch {
    return emptyPerks();
  }
}
