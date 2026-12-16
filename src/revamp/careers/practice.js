// Experience and endorsements belong to the player, not a language test.
// A seal stays on the passport once a commission is finished.
export const domains = {
  gardening: ['Gardening', 'gardenYield', 'produce per ripe bed'],
  cooking: ['Cooking', 'kitchenScraps', 'compost per hands-on dish'],
  crafting: ['Crafting', 'workshopYield', 'workshop yield on first use'],
  trading: ['Trading', 'shopPremium', 'coins per shop sale'],
  learning: ['Learning', 'studyBonus', 'career XP per commission'],
  riding: ['Riding', 'travelDiscount', 'fare discount'],
  scouting: ['Scouting', 'surveyRange', 'survey hazard discount'],
  fishing: ['Fishing', 'surveyRange', 'survey hazard discount'],
  care: ['Care', 'careBonus', 'bond for meeting a need'],
  industry: ['Industry', 'workshopYield', 'workshop yield on first use'],
};
export const allDomains = Object.keys(domains);
export const emptyPerks = () =>
  Object.fromEntries(Object.values(domains).map(([, name]) => [name, 0]));

// Same order as the three specialisms on each trade's existing record.
const links = {
  Baker: 'cooking cooking industry',
  Miller: 'gardening industry trading',
  Cook: 'cooking cooking care',
  'Tea host': 'cooking gardening care',
  Grocer: 'trading gardening industry',
  Caterer: 'cooking crafting trading',
  Beekeeper: 'care gardening crafting',
  Farmer: 'gardening gardening scouting',
  Gardener: 'gardening crafting care',
  'Orchard keeper': 'gardening trading crafting',
  Irrigator: 'industry gardening fishing',
  'Herd keeper': 'care riding scouting',
  'Stable hand': 'care riding crafting',
  'Weather scout': 'scouting gardening fishing',
  Carpenter: 'crafting industry crafting',
  Potter: 'industry crafting care',
  Weaver: 'care gardening crafting',
  Tailor: 'crafting trading care',
  Builder: 'industry crafting care',
  Upholsterer: 'crafting trading care',
  Repairer: 'crafting industry care',
  Bookbinder: 'crafting learning industry',
  Librarian: 'trading learning care',
  Scribe: 'crafting learning trading',
  Teacher: 'learning learning scouting',
  Translator: 'learning scouting care',
  Archivist: 'scouting learning trading',
  Illustrator: 'crafting gardening learning',
  Pilot: 'scouting fishing riding',
  'Sail maker': 'industry fishing crafting',
  Shipwright: 'crafting industry fishing',
  Porter: 'trading industry riding',
  Guide: 'scouting scouting riding',
  Courier: 'learning riding scouting',
  Surveyor: 'industry scouting gardening',
  'Market clerk': 'trading learning industry',
  Trader: 'trading fishing learning',
  Medic: 'learning care care',
  Steward: 'trading care riding',
  Planner: 'riding industry scouting',
  Coordinator: 'care riding trading',
  Storekeeper: 'industry crafting trading',
};
export const domainFor = (career, spec) => links[career.title].split(' ')[spec];
export const validCount = (n) => Number.isSafeInteger(n) && n >= 0;
export function mastery(units) {
  const rank = Math.min(10, Math.floor(Math.sqrt(units)));
  return { rank, next: rank === 10 ? null : (rank + 1) ** 2 };
}
export function entitlement(state, domain, total) {
  return Math.max(0, Math.floor(total / 3) - (state.claimed?.[domain] || 0));
}
export const invested = (record, spec) =>
  record.ranks.slice(4 * spec, 4 * spec + 4).reduce((a, b) => a + b, 0);
export function endorsement(record, spec) {
  if (!record) return 0;
  const completed = record.completed?.[spec] || 0;
  const spent = invested(record, spec);
  if (!completed) return 0;
  if (completed >= 5 && (spent >= 20 || record.prestige)) return 2;
  return completed >= 2 || spent >= 4 ? 1 : 0;
}
export function playerPerks(state, careers) {
  const out = emptyPerks();
  if (state.background === null) return out;
  for (const [i, b] of Object.entries(state.books)) {
    const trade = careers[i];
    if (!trade) continue;
    trade.specs.forEach((_, spec) => {
      const [, key] = domains[domainFor(trade, spec)];
      out[key] = Math.max(out[key], endorsement(b, spec));
    });
  }
  return out;
}
