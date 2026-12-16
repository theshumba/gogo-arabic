import { collect } from './slips.js';
import { signed } from './rooms.js';
import { roles, reserves, seasons, placeWords } from './shifts.js';
import { yards, atStop, coursePath, shifts, start } from './yards.js';
import { companionCare, trainee } from './companion.js';
import { maps } from './grounds.js';
import { environment, homeOf, practiceCare } from './wildlife.js';
import { neighbours } from '../town/town.js';
import { completedBanks } from './beds.js';

// All daily limits, rewards, upgrades and run state live inside the shared
// household record. The field guide continues to own sightings and trust.
export const programme = { ...roles, ...reserves };
export const helpers = Object.keys(roles),
  visitors = Object.keys(reserves);
export const trialNames = ['Footpath', 'Changeover', 'Return relay'];
export const pins = ['Bronze', 'Silver', 'Gold'];
const limits = [15, 9, 4];
export const seasonIndex = (t) => Math.floor(t.day / 7) % 4;
export const chosen = (t) => (Object.hasOwn(programme, t.keepers?.lead) ? t.keepers.lead : 'duck');
export const history = (t, id) => t.keepers?.service?.[id] ?? { count: 0, day: -1 };
export const level = (t, id) => Math.min(3, history(t, id).count);
export const stamp = (t, id, i) => t.keepers?.scores?.[id]?.[i] ?? null;
export const won = (t, id, i) => (stamp(t, id, i)?.margin ?? -1) >= 0;
export function shiftOf(t, id) {
  const completed = history(t, id).count;
  return programme[id].shifts[completed] ?? seasons[seasonIndex(t)];
}
export const upgrades = [
  {
    name: 'Yard lanterns',
    cost: 5,
    word: 'fanus',
    hint: 'Light up the shelter windows in every yard.',
  },
  {
    name: 'Rest bench',
    cost: 8,
    word: 'maqad',
    hint: 'Offers one free correction per field trial.',
  },
  {
    name: 'Seed cabinet',
    cost: 12,
    word: 'badhra',
    hint: 'The garden club sends a flower home after each seasonal job.',
  },
];
const patch = (t, p) => ({ ...t, keepers: { ...t.keepers, ...p } });
export const upgraded = (t, i) => !!t.keepers?.upgrades?.[i];
export function buy(t, i) {
  const item = upgrades[i];
  if (!item || t.coins < item.cost || upgraded(t, i) || current(t)) return t;
  return patch(
    { ...t, coins: t.coins - item.cost },
    { upgrades: { ...t.keepers?.upgrades, [i]: true } }
  );
}
export function select(t, id) {
  if (!Object.hasOwn(programme, id) || current(t) || chosen(t) === id) return t;
  return patch(t, { lead: id, last: null });
}
export function status(t, s, id) {
  if (!Object.hasOwn(programme, id)) return 'Unknown assignment.';
  if (roles[id]) {
    if (!companionCare(s, id)) return 'Meet this animal on a trail with the keeper first.';
  } else {
    const entry = s.reserve.book[id];
    if (!entry || (id !== 'mouse' && !entry.rescued))
      return 'Complete the keeper’s report and safe return on the trail first.';
    if (level(t, id) === 3) return 'The watch is complete. You can return to the hide any day.';
    const env = environment({ ...s, site: homeOf(id) });
    if (env.water < 3) return 'Clear the local bank in Trails before the next watch.';
    if (!env.shade && !env.bloom)
      return 'Restore one reed bed or grow a flower here before the watch.';
  }
  if (history(t, id).day >= t.day)
    return 'This shift is finished. Come back on another household day.';
  return '';
}
export const deposit = (t, id) => (level(t, id) === 3 ? 6 : 3);
const localRank = (t) =>
  helpers.reduce((total, id) => total + trialNames.filter((_, i) => won(t, id, i)).length, 0);
export function ranking(t, s) {
  const work = helpers.filter((id) => level(t, id) === 3).length;
  const protectedSites = visitors.filter((id) => level(t, id) === 3).length;
  const trials = localRank(t);
  const surveyed = completedBanks(s);
  const steps = [
    [
      1,
      Object.values(t.keepers?.service ?? {}).filter((e) => e.count > 0).length,
      'Yard hand',
      'Finish any shift',
    ],
    [1, work, 'Route keeper', 'Qualify one companion'],
    [1, protectedSites, 'Hide guide', 'Complete one return watch'],
    [3, trials, 'Marshal', 'Beat three trial routes'],
    [6, surveyed, 'Survey captain', 'Protect six survey areas'],
    [7, work, 'Ranch steward', 'Qualify every companion'],
    [5, protectedSites, 'Reserve steward', 'Complete all five watches'],
    [21, trials, 'Field champion', 'Beat all trial routes'],
    [24, surveyed, 'Coast warden', 'Protect all survey areas'],
  ];
  let rank = 'Visitor',
    next = null;
  for (const [target, count, title, ask] of steps) {
    if (count < target) {
      next = { target, count, title, ask };
      break;
    }
    rank = title;
  }
  return { rank, next, work, protectedSites, trials, surveyed };
}
export const trialRival = (id, round = 0) =>
  neighbours[roles[id].rival + 20 * (round * 7 + helpers.indexOf(id))];
export function trialRule(t, s, id, round) {
  if (!roles[id] || !trialNames[round]) return 'Only domestic partners enter the yard trials.';
  if (!companionCare(s, id)?.bond || level(t, id) < round + 1)
    return 'Finish shift ' + (round + 1) + ' with this partner first.';
  if (companionCare(s, id).needs.some((n) => n > 0))
    return 'Meet your partner’s needs in Sanctuary first.';
  if (round > 0 && !won(t, id, round - 1)) return 'Beat the previous course to open this one.';
  return '';
}
export function routeFor(run) {
  const { id, shift, season, round } = run;
  const sets = programme[id].shifts;
  if (round == null) return sets[shift] ?? seasons[season];
  const today = sets[round],
    review =
      round === 0
        ? []
        : sets[round - 1].stops.filter((r) => r.station !== today.stops.at(-1).station);
  const stops = [...today.stops, ...review.slice(0, round)];
  if (round === 2)
    stops.push(seasons[season].stops.find((row) => row.station !== stops.at(-1).station));
  return {
    name: trialNames[round],
    reason:
      'Race on foot. Match the keeper’s route and bring back the right slips. Your partner waits at the shelter.',
    ending: 'The keeper signs the route card.',
    stops,
  };
}
export const station = (run, i = run.index) => routeFor(run).stops[i];
export function current(t) {
  const r = t.keepers?.active;
  if (
    !r ||
    !Object.hasOwn(programme, r.id) ||
    !yards[r.id].open.has(r.pos) ||
    ![0, 1, 2, 3].includes(r.season) ||
    !Number.isInteger(r.shift) ||
    r.shift < 0 ||
    r.shift > 3 ||
    (r.round != null && !roles[r.id]) ||
    (r.round != null && ![0, 1, 2].includes(r.round)) ||
    !Number.isInteger(r.index) ||
    r.index < 0 ||
    r.index > routeFor(r).stops.length
  )
    return null;
  return r;
}
export function begin(t, s, id, round = null) {
  if (
    current(t) ||
    !Object.hasOwn(programme, id) ||
    (round == null ? status(t, s, id) : trialRule(t, s, id, round))
  )
    return t;
  const active = {
    id,
    shift: level(t, id),
    season: seasonIndex(t),
    round,
    pos: start,
    day: t.day,
    index: 0,
    steps: 0,
    misses: 0,
    assisted: false,
    bench: upgraded(t, 1),
    expert: !!trainee(s, id),
    prepared: signed(s, id, t.day),
  };
  return patch(t, { active, lead: id, last: null });
}
export function abandon(t) {
  return current(t) ? patch(t, { active: null }) : t;
}
export function walkRoute(t, route) {
  const r = current(t);
  if (!r || !Array.isArray(route) || !route.length || !station(r)) return t;
  let p = r.pos;
  for (const next of route) {
    if (!yards[r.id].open.has(next) || !Object.values(shifts).includes(next - p)) return t;
    p = next;
  }
  return patch(t, { active: { ...r, pos: p, steps: r.steps + route.length } });
}
export const slowed = (run) => Math.max(0, run.misses - Number(run.bench)) * 3;
export function trialPace(run) {
  const map = yards[run.id];
  const route = coursePath(
    map,
    routeFor(run).stops.map((row) => row.station)
  );
  const best = route.length - 1;
  const allowance = limits[run.round ?? 0] + Number(!!run.expert) * 2 + Number(!!run.prepared) * 2;
  const rivalTurns = best + allowance;
  const used = run.steps + slowed(run);
  const ghost = route[Math.min(best, Math.floor((best * used) / rivalTurns))];
  return { best, used, rivalTurns, ghost, margin: rivalTurns - used };
}
export function help(t) {
  const r = current(t);
  return r && !r.assisted ? patch(t, { active: { ...r, assisted: true } }) : t;
}
export function options(r) {
  const task = station(r);
  if (!task) return [];
  const pool = placeWords[task.station].filter((k) => k !== task.word);
  const n =
    (r.day + r.index * 7 + r.shift * 3 + Object.keys(programme).indexOf(r.id)) % pool.length;
  const o = [task.word, pool[n], pool[(n + 1) % pool.length]];
  const cut = (n + r.index + r.season) % 3;
  return o.slice(cut).concat(o.slice(0, cut));
}
export function match(t, word) {
  const r = current(t);
  if (
    !r ||
    !station(r) ||
    atStop(yards[r.id], r.pos) !== station(r).station ||
    !options(r).includes(word)
  )
    return t;
  const correct = station(r).word === word;
  const filed = collect(t, station(r).word, { correct, assisted: r.assisted });
  return patch(filed, {
    active: { ...r, index: r.index + Number(correct), misses: r.misses + Number(!correct) },
  });
}
// The keeper checks one last card inside the shelter before applying any
// household reward. A repeated click cannot present a finished run again.
export function closeWords(r) {
  const stops = routeFor(r).stops;
  const result = [];
  for (const step of stops) if (!result.includes(step.word)) result.push(step.word);
  for (const key of ['maa', 'salla', 'malja'])
    if (!result.includes(key) && result.length < 3) result.push(key);
  const option = result.slice(0, 3),
    cut = (r.index + r.shift + r.season) % 3;
  return option.slice(cut).concat(option.slice(0, cut));
}
export function closeWord(run) {
  const words = closeWords(run);
  const attended = routeFor(run).stops.filter((row) => words.includes(row.word));
  return attended[(run.day + run.shift) % attended.length].word;
}
export function handIn(t, word) {
  const r = current(t);
  if (!r || station(r) || !closeWords(r).includes(word)) return t;
  if (closeWord(r) !== word) return patch(t, { active: { ...r, misses: r.misses + 1 } });
  const { id } = r;
  const last = { ...r, finished: t.day };
  if (r.round != null) {
    const { margin, used } = trialPace(r);
    const old = stamp(t, id, r.round);
    const marks = t.keepers?.scores?.[id];
    const scores =
      old && (old.margin > margin || (old.margin === margin && (!old.assisted || r.assisted)))
        ? t.keepers?.scores
        : {
            ...t.keepers?.scores,
            [id]: { ...marks, [r.round]: { margin, used, day: t.day, assisted: r.assisted } },
          };
    return patch(t, { last: { ...last, margin, used }, active: null, scores });
  }
  const previous = history(t, id);
  if (previous.day >= t.day || r.shift !== level(t, id)) return t;
  const service = {
    ...t.keepers?.service,
    [id]: { count: previous.count + 1, day: t.day, assisted: r.assisted },
  };
  const paid = deposit(t, id);
  const gifts = roles[id] && r.shift >= 2 ? [roles[id].goods] : [];
  if (r.shift === 3 && upgraded(t, 2)) gifts.push(4);
  const inventory = t.inventory.map((n, i) => n + gifts.filter((k) => i === k).length);
  return patch(
    { ...t, inventory, coins: t.coins + paid },
    { service, active: null, last: { ...last, paid, gifts } }
  );
}
export function applyCare(s, run) {
  if (!run || run.round != null) return s;
  const next = roles[run.id] ? practiceCare(s, run.id) : s;
  return run.shift === 2
    ? { ...next, reserve: { ...next.reserve, badges: { ...next.reserve.badges, [run.id]: true } } }
    : next;
}
export const origin = (id) => maps[homeOf(id)].name;
