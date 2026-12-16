import { advance, canRest, pasture } from './herd.js';

// Pastures keep their own count of completed care rounds. Calendar days
// come from the household. No animal acquires unmet needs for time offline.
export function attach(p, day) {
  if (p.houseDay === day) return p;
  const ready = Number.isInteger(p.houseDay) && day > p.houseDay && canRest(p);
  const current = { ...p, houseDay: day };
  return ready ? { ...advance(current), houseDay: day } : current;
}
export const penOn = (s, kind, day) => attach(s.pastures?.[kind] ?? pasture(), day);
export function align(s, day) {
  if (!s.pastures || !Number.isInteger(day) || day < 0) return s;
  const pens = Object.entries(s.pastures);
  if (pens.every(([, p]) => p.houseDay === day)) return s;
  return { ...s, pastures: Object.fromEntries(pens.map(([id, p]) => [id, attach(p, day)])) };
}
