// Convert durable results to lifetime milestones. Never grant experience for
// rendering a panel, looking at a recipe, changing tools or undoing a move.
import { noteTotal } from '../careers/links.js';
import { tasks } from '../life/workshop.js';
const refined = new Set(tasks.map((t) => t.name));
const sum = (o) =>
  Object.values(o || {}).reduce((a, v) => a + (Number.isSafeInteger(v) && v >= 0 ? v : 0), 0);
export function householdMilestones({ market, farm }) {
  const industry = sum(
    Object.fromEntries(Object.entries(farm.projects || {}).filter(([k]) => refined.has(k)))
  );
  return {
    gardening: sum(farm.harvested) + sum(farm.gathered),
    trading: (farm.sold || 0) + (market.sold || 0) + (market.scales?.total || 0),
    crafting: sum(farm.projects) - industry,
    industry,
    cooking: sum(farm.prepared),
  };
}
export function wildlifeMilestones(next) {
  return {
    fishing: sum(Object.values(next.guide || {}).map((f) => f?.count)),
    care: sum(
      [...(next.care || []), ...Object.values(next.reserve?.helpers || {})].map((p) => p?.bond)
    ),
  };
}
export function routeMilestones(next) {
  return {
    scouting: sum(
      Object.values(next.done || {}).map((m) =>
        Number.isInteger(m) ? (m & 31).toString(2).replaceAll('0', '').length : 0
      )
    ),
    riding: next.mountLegs || 0,
  };
}
export function deskMilestones(next) {
  // Once per independently matched item in each skill. No marks for
  // self-report, asking for a model or repeating a still-fresh question.
  return {
    learning:
      next.matched?.length ??
      Object.values(next.seen || {}).filter((v) => v?.[0] === 2 || v?.[1] === 2).length,
  };
}
export function noteMilestones(values, storage) {
  for (const [key, value] of Object.entries(values)) noteTotal(key, value, storage);
}
export const bonus = (n) => (Number.isInteger(n) && n > 0 ? Math.min(2, n) : 0);
