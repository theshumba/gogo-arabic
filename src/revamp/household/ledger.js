// One household, one clock, one atomic storage write. Older saves remain untouched.
// Farm day one and town day zero are the same morning.
import { key as farmKey, normalizeFarm, step } from '../life/farm.js';
import { key as townKey, initial, nextDay, neighbours } from '../town/town.js';
import { settlement, readMarket } from './market.js';

export const bookKey = 'gogo-revamp:household-v1';
const record = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const amount = (v) => Number.isSafeInteger(v) && v >= 0;
const parse = (storage, k) => JSON.parse(storage.getItem(k) || 'null');

export function normalizeTown(raw) {
  const base = initial();
  if (!record(raw)) return base;
  const s = { ...base, ...raw };
  if (!amount(s.day)) s.day = base.day;
  if (!amount(s.period) || s.period >= 3) s.period = 0;
  if (!amount(s.coins)) s.coins = base.coins;
  if (!amount(s.id) || !neighbours[s.id]) s.id = 0;
  if (!amount(s.score) || s.score > 5) s.score = 0;
  if (!Array.isArray(s.inventory) || s.inventory.length !== 8 || !s.inventory.every(amount))
    s.inventory = base.inventory;
  if (!Array.isArray(s.stamps)) s.stamps = [];
  if (!record(s.designs)) s.designs = {};
  if (!record(s.friends)) s.friends = {};
  s.friends = Object.fromEntries(
    Object.entries(s.friends).filter(([id, r]) => neighbours[id] && record(r) && amount(r.points))
  );
  return s;
}

export function reconcile(h) {
  if (!amount(h.coins) || !amount(h.day) || h.day < 1 || !h.town || !h.farm)
    throw Error('Household amounts are invalid.');
  return {
    ...h,
    farm: { ...h.farm, day: h.day, coins: h.coins },
    town: { ...h.town, day: h.day - 1, coins: h.coins },
  };
}
export function joinHousehold(olderFarm, olderTown) {
  const farm = normalizeFarm(olderFarm);
  const town = normalizeTown(olderTown);
  const day = Math.max(farm.day, town.day + 1);
  // Never simulate all the missing days, which could damage crops or duplicate sales.
  // Align personal visits and already collected items to the new morning.
  if (town.day !== day - 1) {
    const offset = day - 1 - town.day;
    town.friends = Object.fromEntries(
      Object.entries(town.friends).map(([id, history]) => {
        const h = { ...history };
        for (const key of ['gift', 'talk']) if (amount(h[key])) h[key] += offset;
        return [id, h];
      })
    );
  }
  if (day !== farm.day) {
    const previous = farm.day;
    for (const key of ['picked', 'stationDay']) {
      farm[key] = Object.fromEntries(
        Object.entries(farm[key] || {}).map(([k, n]) => [k, n === previous ? day : n])
      );
    }
    for (const area of ['Garden', 'Orchards', 'Pasture', 'Apiary', 'Wilds']) {
      for (const [i, cell] of Object.entries(farm[area])) {
        const moved = { ...cell };
        for (const k of ['brushed', 'gathered']) if (moved[k] === previous) moved[k] = day;
        farm[area][i] = moved;
      }
    }
  }
  return reconcile({
    v: 1,
    rev: 0,
    day,
    coins: farm.coins + town.coins,
    farm,
    town,
    market: readMarket(null),
  });
}
export function decodeHousehold(raw) {
  if (
    !record(raw) ||
    raw.v !== 1 ||
    !amount(raw.rev) ||
    !record(raw.town) ||
    !record(raw.farm) ||
    !record(raw.market)
  )
    throw Error('This household belongs to another version.');
  return reconcile({
    ...raw,
    farm: normalizeFarm(raw.farm),
    town: normalizeTown(raw.town),
    market: readMarket(raw.market, raw.day),
  });
}
export function readHousehold(storage) {
  const db = storage ?? globalThis.localStorage;
  const raw = parse(db, bookKey);
  return raw ? decodeHousehold(raw) : joinHousehold(parse(db, farmKey), parse(db, townKey));
}
export function saveHousehold(previous, update, storage) {
  const db = storage ?? globalThis.localStorage;
  const current = parse(db, bookKey);
  if ((current?.rev ?? 0) !== previous.rev || (current?.stamp ?? null) !== (previous.stamp ?? null))
    throw Error('Another visit changed this household. Reopen it to see those changes.');
  const stamp = globalThis.crypto?.randomUUID?.() || String(Date.now());
  const next = reconcile({ ...update, rev: previous.rev + 1, stamp });
  db.setItem(bookKey, JSON.stringify(next));
  return next;
}
// Farm, town and store commands stay pure for restoration, undo and future co-op.
export function updateHousehold(s, part, next) {
  if (!['farm', 'town'].includes(part) || !next || next === s[part]) return s;
  const elapsed = next.day - s[part].day;
  if (!amount(next.coins) || ![0, 1].includes(elapsed)) return s;
  const updated = { ...s, [part]: next, coins: next.coins };
  if (!elapsed) return reconcile(updated);
  const farm = part === 'farm' ? structuredClone(next) : step(s.farm, { type: 'day' })[0];
  const town = part === 'town' ? next : nextDay(s.town);
  return reconcile(settlement(updated, farm, town));
}
