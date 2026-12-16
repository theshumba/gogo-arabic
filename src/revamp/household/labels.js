// A tray is still one stock count. Its optional divisions record the real
// source of each portion. No division ever grants additional goods. Plain
// trays in earlier households continue to work without requiring any fields.
import { cleanPlate, plateSummary, counterPlate } from '../life/dishLabels.js';
import { validLots, fromCrop, settlePickings, specialPick } from '../life/pickings.js';
import { bought, homeCount, recordPurchase, settlePurchases } from '../life/purchases.js';
import { gain } from '../life/workshop.js';
import { markFresh, settleHarvest } from '../life/counter.js';
import { batchKey } from '../life/dayMarket.js';
const count = (n) => (Number.isSafeInteger(n) && n >= 1 ? n : 0);
const maxLots = 128;
const unit = (p) => ({ ...p, count: 1 });

export function sourceKey(lot) {
  const p = lot?.plate;
  if (p) return JSON.stringify([p.name, p.day, p.style, p.picking && batchKey(p.picking)]);
  if (lot?.bought) return 'retail';
  return JSON.stringify([lot?.fresh || 0, lot?.picking && batchKey(lot.picking)]);
}
export function ingredientSource(lot) {
  return lot?.picking || lot?.plate?.picking;
}
export function featured(lot) {
  return specialPick(ingredientSource(lot));
}
export function sourceText(lot) {
  if (lot?.plate) return plateSummary(lot.plate);
  if (lot?.bought) return 'Shop purchase';
  const p = lot?.picking;
  if (p)
    return fromCrop(p) + ' · ' + p.label + ' · ' + p.place + ' ' + (p.i + 1) + ' · Day ' + p.day;
  if (lot?.fresh) return 'Harvest · Day ' + lot.fresh;
  return 'Pantry';
}
function plain(lot) {
  return !(lot.plate || lot.picking || lot.bought || lot.fresh);
}
function add(list, lot, first = false) {
  if (!count(lot.count)) return;
  const key = sourceKey(lot),
    i = list.findIndex((p) => sourceKey(p) === key);
  if (i >= 0) {
    list[i].count += lot.count;
    if (first && i > 0) list.unshift(...list.splice(i, 1));
  } else if (first) list.unshift(lot);
  else list.push(lot);
}
export function pantryBatches(farm, kind, name) {
  const list = [];
  let n = count(farm[kind]?.[name]);
  if (kind === 'dishes') {
    for (const plate of farm.plates || []) {
      if (!n) break;
      if (plate.name === name) {
        add(list, { count: 1, plate });
        n--;
      }
    }
  } else if (kind === 'crops') {
    n = homeCount(farm, name);
    let fresh = Math.min(n, count(farm.fresh?.[name]));
    for (const p of farm.pickings || []) {
      if (!n) break;
      if (p.name !== name || !count(p.count)) continue;
      const qty = Math.min(n, p.count);
      const picked = p.day === farm.day ? Math.min(qty, fresh) : 0;
      if (picked) add(list, { count: picked, picking: unit(p), fresh: farm.day });
      if (qty > picked) add(list, { count: qty - picked, picking: unit(p) });
      n -= qty;
      fresh -= picked;
    }
    if (fresh && n) {
      fresh = Math.min(fresh, n);
      add(list, { count: fresh, fresh: farm.day });
      n -= fresh;
    }
  }
  if (n) add(list, { count: n });
  if (kind === 'crops' && bought(farm, name))
    add(list, { count: bought(farm, name), bought: true });
  return list;
}
// Called on the next draft after all availability and capacity checks.
export function drawFromHome(farm, kind, name, lot) {
  if (!count(farm[kind]?.[name])) return false;
  if (lot.plate) {
    const i = farm.plates?.findIndex((plate) => sourceKey({ plate }) === sourceKey(lot)) ?? -1;
    if (i < 0) return false;
    farm.plates.splice(i, 1);
  }
  if (lot.picking) {
    const p = farm.pickings?.find((r) => batchKey(lot.picking) === batchKey(r) && r.count > 0);
    if (!p) return false;
    p.count--;
  }
  if (lot.bought) gain(farm.bought, name, -1);
  if (lot.fresh === farm.day && farm.fresh?.[name]) gain(farm.fresh, name, -1);
  gain(farm[kind], name, -1);
  if (kind === 'crops') {
    settlePurchases(farm);
    settlePickings(farm);
    settleHarvest(farm);
  }
  return true;
}
export function returnToHome(farm, kind, name, lot) {
  gain(farm[kind], name);
  if (lot.bought) recordPurchase(farm, name, 1);
  if (lot.fresh === farm.day) markFresh(farm, name, 1);
  if (lot.plate) {
    farm.plates ||= [];
    farm.plates.unshift(structuredClone(lot.plate));
    if (farm.plates.length > 100) farm.plates.length = 100;
  }
  if (lot.picking) {
    farm.pickings ||= [];
    const p = farm.pickings.find((r) => batchKey(lot.picking) === batchKey(r));
    if (p) p.count++;
    else farm.pickings.unshift(unit(lot.picking));
    settlePickings(farm);
  }
}
// Quick sales have always used older stock before labelled portions.
// Their receipt must describe exactly the portion trimmed by the sale.
export function quickLot(farm, kind, name) {
  if (kind === 'dishes') {
    const plate = counterPlate(farm, name);
    return plate ? { plate } : {};
  }
  const available = homeCount(farm, name);
  if (!available) return bought(farm, name) ? { bought: true } : {};
  const lots = (farm.pickings || []).filter((p) => p.name === name && p.count);
  const picking = lots.reduce((n, p) => n + p.count, 0) === available ? lots.at(-1) : null;
  return {
    ...(picking ? { picking: unit(picking) } : {}),
    ...(farm.fresh?.[name] === available ? { fresh: farm.day } : {}),
  };
}
export function cleanSource(value, kind, name, day = Number.MAX_SAFE_INTEGER) {
  if (!value || typeof value !== 'object') return {};
  if (kind === 'dishes') {
    const plate = cleanPlate(value.plate, day);
    return plate?.name === name ? { plate } : {};
  }
  if (value.bought === true) return { bought: true };
  const result = {};
  if (value.picking?.name === name) {
    const p = validLots({ day, crops: { [name]: 1 }, pickings: [value.picking] })[0];
    if (p) result.picking = p;
  }
  if (
    count(value.fresh) &&
    value.fresh <= day &&
    (!result.picking || result.picking.day === value.fresh)
  )
    result.fresh = value.fresh;
  return result;
}
export function portions(item) {
  if (!item?.count) return [];
  return item.lots || [{ count: item.count }];
}
export function frontLot(item) {
  return portions(item)[0];
}
export function sourceOf(item) {
  const p = frontLot(item);
  if (!p || plain(p)) return {};
  const detail = { ...p };
  delete detail.count;
  return { origin: structuredClone(detail) };
}
function rebuild(item, list) {
  const next = { ...item };
  delete next.lots;
  if (list.length > 1 || (list.length === 1 && !plain(list[0]))) next.lots = list;
  return next;
}
export function cleanTray(t, day) {
  const base = { kind: t.kind, name: t.name, count: t.count, rate: t.rate };
  if (!Array.isArray(t.lots)) return base;
  const list = [];
  let left = count(t.count);
  for (const lot of t.lots.slice(0, maxLots)) {
    const n = Math.min(left, count(lot?.count));
    if (!n) continue;
    add(list, { count: n, ...cleanSource(lot, t.kind, t.name, day) });
    left -= n;
  }
  if (left) add(list, { count: left });
  return rebuild(base, list);
}
export function loadPortion(item, lot) {
  const list = portions(item).map((p) => ({ ...p }));
  add(list, unit(lot), true);
  if (list.length > maxLots || !Number.isSafeInteger(item.count + 1)) return null;
  return rebuild({ ...item, count: item.count + 1 }, list);
}
export function rotatePortions(item, key) {
  const list = portions(item).slice(),
    i = list.findIndex((p) => sourceKey(p) === key);
  if (i <= 0) return item;
  list.unshift(...list.splice(i, 1));
  return rebuild(item, list);
}
export function takeFront(trays, i) {
  const item = trays[i],
    list = portions(item).map((p) => ({ ...p }));
  const head = unit(list[0]);
  if (--list[0].count === 0) list.shift();
  if (item.count === 1) trays.splice(i, 1);
  else trays[i] = rebuild({ ...item, count: item.count - 1 }, list);
  return head;
}
