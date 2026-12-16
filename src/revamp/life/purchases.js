// Flag only actual retail purchases. A label can age off the picker’s
// shelf without converting home produce into purchased stock. Plain stock
// from an earlier save keeps its value, as we have no older purchase ledger.
import { seedBank, pantryPrices } from './catalog.js';
const amount = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
function good(name) {
  return Object.hasOwn(seedBank, name) || Object.hasOwn(pantryPrices, name);
}
export function bought(farm, name) {
  return Math.min(amount(farm.bought?.[name]), amount(farm.crops[name]));
}
export function homeCount(farm, name) {
  return amount(farm.crops[name]) - bought(farm, name);
}
export function recordPurchase(farm, name, count) {
  if (!amount(count) || !good(name)) return;
  farm.bought ||= {};
  farm.bought[name] = Math.min(amount(farm.bought[name]) + count, amount(farm.crops[name]));
}
export function settlePurchases(farm) {
  if (farm.bought === undefined) return;
  const clean = {};
  for (const name of Object.keys(farm.bought || {})) {
    const n = bought(farm, name);
    if (good(name) && n) clean[name] = n;
  }
  farm.bought = clean;
}
