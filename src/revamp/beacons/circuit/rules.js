import { lanes, tile, episode, gameLength } from '../court.js';
import { courses, runners } from '../match.js';
import { mix } from '../../expedition/routes.js';

export const defaults = { gates: 1, events: 1, income: 1, lights: 1, second: 0 };
export const options = [
  ['gates', 'Clock gates', ['Off', 'One lane', 'Two lanes']],
  [
    'events',
    'Field events',
    ['Off', 'Six events', 'Delivery relay', 'Paired switches', 'Time trials'],
  ],
  ['income', 'Supply fund', ['Lean', 'Standard', 'Generous']],
  ['lights', 'Beacon value', ['Flat', 'Double', 'Treble']],
  ['second', 'Second keyboard', ['Off', 'Same team', 'Opposing side']],
];
export const secondSeat = (config) =>
  config.circuit === 2 && config.rules?.second
    ? config.rules.second === 1
      ? 1
      : config.format === 'large'
        ? 5
        : config.format === 'small'
          ? 3
          : 1
    : -1;
export function validRules(config) {
  if (config?.grounds != null && (config.grounds !== 1 || config.circuit !== 2)) return false;
  if (
    config?.away != null &&
    (config.away !== 1 ||
      config.grounds !== 1 ||
      config.ranked ||
      config.watching ||
      config.format === 'open' ||
      config.rules?.second)
  )
    return false;
  if (config?.circuit == null) return true;
  if (config.circuit !== 2 || !config.rules) return false;
  return (
    options.every(
      ([key, , values]) =>
        Number.isInteger(config.rules[key]) && values[config.rules[key]] !== undefined
    ) &&
    !(config.rules.second === 1 && config.format === 'open') &&
    !(config.rules.second && (config.ranked || config.watching)) &&
    (!config.ranked || Object.keys(defaults).every((k) => config.rules[k] === defaults[k]))
  );
}
export function standardise(config) {
  const rules = { ...defaults };
  if (!config.ranked)
    for (const [key, , values] of options) {
      const n = config.rules?.[key];
      if (Number.isInteger(n) && values[n] !== undefined) rules[key] = n;
    }
  if (config.watching || (config.format === 'open' && rules.second === 1)) rules.second = 0;
  return { ...config, circuit: 2, rules };
}
export const budgets = [
  { start: 10, interval: 24, market: 15 },
  { start: 25, interval: 18, market: 20 },
  { start: 40, interval: 12, market: 25 },
];
export function budget(config) {
  return budgets[config.circuit === 2 ? config.rules.income : 1];
}
export const stage = (g) => Math.floor(Math.min(g.tick, gameLength - 1) / episode);
export const bonusValue = (g) => (g.config.circuit === 2 ? 1 + g.config.rules.lights : 2);
export const advantage = {
  Baker: ['Early batch', 'First ordinary allowance includes five extra tokens.'],
  Gardener: ['Fresh air', 'A spring restores two extra stamina.'],
  Beekeeper: [
    'Shared crate',
    'Sprinting close to a teammate also restores one stamina to that teammate. In a solo race, restore one yourself.',
  ],
  Dyer: ['Bright ribbon', 'Two extra strength on the highlighted lane.'],
  Courier: ['Express', 'Finishing a field event starts a five-beat sprint.'],
  Potter: ['Spare cup', 'Restore one stamina when lighting a tower.'],
  'Tea seller': ['Tea break', 'Restore one stamina every fourteenth beat.'],
  Weaver: ['Fine fit', 'Pay five fewer tokens for the first item.'],
  Bookbinder: [
    'Clean copy',
    'Answering a signal or stepping on the decoder awards five more tokens.',
  ],
  Carpenter: ['Smooth hinges', 'Using the third skill also refreshes your sprint.'],
};
export const trade = (p) => runners[p.id].job;
export const venues = [
  ['Apple terraces', 'Pressed clay and grass', 'olive', 'brick'],
  ['River stands', 'Reed mats and teak', 'pine', 'lagoon'],
  ['Salt stadium', 'Limestone and copper', 'lagoon', 'mulberry'],
  ['Pass pavilion', 'Blue stone and snow', 'azure', 'indigo'],
];
// The older course names remain fixed to keep tapes and settings readable.
export const groundAt = (config) => Math.floor(courses[config.course].id / 25);
export const kinds = [
  ['Post relay', 'Collect a letter, then carry it to the marked ring.', 'risala', 8],
  [
    'Two switches',
    'Touch the first plate, then the second. Either teammate can finish the pair.',
    'miftah',
    7,
  ],
  ['Time trial', 'Stay on the marked tile for three consecutive beats.', 'waqt', 6],
  ['Water run', 'Pick up a flask at a spring and reach the marked ring.', 'maa', 8],
  ['Gate check', 'Visit a market, then a spring, in that order.', 'suq', 7],
  ['Final circuit', 'Touch both marks, then bring the pennant into the marked ring.', 'alam', 12],
];
const cell = (x, y) => [tile(x, y), tile(24 - x, 14 - y)];
// Symmetric scoring on either half. No runners, towers or water are targets.
export function eventFor(g) {
  const period = stage(g),
    { config } = g;
  if (config.circuit !== 2 || !config.rules.events) return null;
  const seed = mix(config.seed + config.course * 101 + g.season * 313);
  const k = config.rules.events === 1 ? period : config.rules.events - 2;
  const lane = (period + seed) % 3;
  const high = (period + seed) % 2 === 0;
  const first = cell(7, high ? 4 : 10),
    second = cell(7, high ? 10 : 4),
    market = cell(6, 9),
    spring = cell(6, 5);
  const stops = [
    [first],
    [first, second],
    [cell(5, high ? 6 : 8)],
    [spring],
    [market, spring],
    [second, first],
  ][k];
  const destination = [0, 3, 5].includes(k) ? lane : -1;
  const [name, description, word, points] = kinds[k];
  return {
    period,
    k,
    name,
    description,
    word,
    points,
    stops,
    destination,
    remaining: Math.min(gameLength - g.tick, episode - (g.tick % episode)),
    lane: lanes[destination]?.name,
  };
}
// Missing a change never traps someone already standing in the gate.
export function gateMap(g) {
  if (g.config.circuit !== 2 || !g.config.rules.gates) return [];
  const pivot = (Math.floor(g.tick / 10) + g.config.course + g.config.seed) % 3;
  const buckets = [];
  for (let i = 0; i < g.config.rules.gates; i++) {
    const lane = (pivot + i) % 3;
    for (const x of [8, 16])
      buckets.push({ cell: tile(x, 3 + 4 * lane), lane, remain: 10 - (g.tick % 10) });
  }
  return buckets;
}
export function closed(g) {
  return gateMap(g)
    .filter((gate) => !g.people.some((p) => p.pos === gate.cell))
    .map((o) => o.cell);
}
