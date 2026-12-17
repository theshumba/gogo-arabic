import { lensCount } from './circuit/lensBenefit.js';
import { licensed } from './benefits.js';
import { bonus } from '../progress/trades.js';
import { SPECIES } from './catalogue.js';

import { storageKey, getTrailBonuses, core } from './companion.js';
import { newReserve, zone, tide, travelNeeds, environment } from './wildlife.js';
import { maps } from './grounds.js';
import { insects, nextInsect, insectRoute } from './insects.js';
import { selectedTank, setTank } from './aquarium.js';
import { cups, finishRound, currentEvent } from './contests.js';
export { storageKey, insects };
export const sites = maps.map((m) => m.name);
export { poles, baits, baitEffects } from './beds.js';
export const friends = [
  {
    name: 'Duck',
    image: 'duck/duck-01',
    role: 'Scout',
    gift: 'Widens the fishing window.',
    home: 'Reed shelter',
    care: ['Scatter grain', 'Refresh water', 'Line the nest'],
  },
  {
    name: 'Horse',
    image: 'horse/horse-01',
    role: 'Mount',
    gift: 'Slows the insect chase.',
    home: 'Stable',
    care: ['Bring hay', 'Brush coat', 'Refresh bedding'],
  },
  {
    name: 'Sheep',
    image: 'sheep/sheep-01',
    role: 'Grazer',
    gift: 'Restores twice as many meadow plots.',
    home: 'Fold',
    care: ['Bring grass', 'Brush fleece', 'Refresh straw'],
  },
];
export const fossils = ['Ammonite', 'Trilobite', 'Brachiopod', 'Crinoid', 'Sea urchin', 'Coral'];
import { gear, recordSurvey, surveyRule } from './beds.js';
export { gear };
export function fresh() {
  return {
    reserve: newReserve(),
    site: 0,
    pole: 0,
    bait: 0,
    turn: 0,
    guide: {},
    tank: [],
    bugs: [],
    dig: [],
    excavated: [],
    tended: [0, 0, 0, 0, 0, 0],
    friend: 0,
    care: friends.map(() => ({ bond: 0, needs: [0, 0, 0] })),
    target: null,
    contest: null,
    records: [0, 0, 0, 0, 0, 0],
  };
}
export function loadField(storage) {
  try {
    const data = JSON.parse((storage ?? globalThis.localStorage).getItem(storageKey));
    if (
      data &&
      sites[data.site] &&
      friends[data.friend] &&
      Array.isArray(data.care) &&
      data.care.length === 3
    )
      return drawerState({ ...fresh(), ...data, reserve: { ...newReserve(), ...data.reserve } });
  } catch {
    /* unavailable or corrupt */
  }
  return fresh();
}
export const conditions = (s) => ({
  tide: ['Low', 'Rising', 'High', 'Falling'][(s.turn + s.site) % 4],
  weather: ['shams', 'rih', 'sahab', 'matar', 'shams', 'sahab', 'rih'][(s.turn * 3 + s.site) % 7],
});
export const activeFriend = (s) => getTrailBonuses(s).id === core[s.friend];
export const nextTide = (s) => tide(s, { rain: conditions(s).weather === 'matar' });
export const track = (s, id) =>
  SPECIES[id] && !s.reserve.cup
    ? {
        ...s,
        ...gear(id),
        target: id,
        contest: gear(id).site === s.site ? s.contest : null,
        reserve: { ...s.reserve, bugTarget: null },
      }
    : s;
export const tideNames = ['Low', 'Rising', 'High', 'Falling'];
export const primeTide = (id) => tideNames[(Math.floor(id / 9) + id) % 4];
export const sizeBand = (n) => (n >= 75 ? 'Large' : n >= 40 ? 'Medium' : 'Small');
export function encounter(s, bug = false) {
  const { tide, weather } = conditions(s);
  const cup = s.reserve.cup ? cups[s.site] : null;
  if (cup) bug = currentEvent(s) === 'b';
  const pet = getTrailBonuses(s);
  const partner = licensed(s, pet);
  const { water, bloom } = environment(s);
  const matches = (id) =>
    gear(id).pole === s.pole && gear(id).bait === s.bait && gear(id).site === s.site;
  const pool = SPECIES.map((_, i) => i).filter(matches);
  const first =
    pool.find((id) => primeTide(id) === tide && !s.guide[id]) ?? pool.find((id) => !s.guide[id]);
  const id = bug
    ? nextInsect(s)
    : s.target != null && matches(s.target)
      ? s.target
      : (first ?? pool[s.turn % pool.length]);
  const centre = 22 + ((id * 19 + s.turn * 7 + s.site) % 57);
  const prime = bug
    ? zone(s).plots.some((p) => p?.[1] === 2 && p[0] === insectRoute(id).plant)
    : primeTide(id) === tide;
  const rule = bug ? { spread: 0, pace: 1, size: 0 } : surveyRule(s, id, weather === 'rih', tide);
  const speed =
    (bug ? 1 : [1, 1.1, 0.88, 1.02][s.pole]) *
    rule.pace *
    (weather === 'rih' && !(bug && partner === 'horse') ? 1.2 : 1) *
    (bug && pet.mount ? 0.75 : 1) *
    (!bug && s.bait === 1 ? 0.85 : 1) *
    (cup?.speed ?? 1) *
    (pet.trait === 'Calm' ? 0.9 : 1);
  const tolerance = Math.min(
    21,
    Math.max(
      6,
      9 +
        rule.spread +
        (tide === 'High' ? 3 : 0) +
        (weather === 'matar' ? 2 : 0) +
        Math.min(4, s.tended[s.site]) +
        (!bug && pet.scout ? 5 : 0) +
        ((bug && partner === 'chicken') || (!bug && partner === 'duck' && tide === 'Low') ? 2 : 0) +
        (bug ? Math.min(bloom, 2) : s.bait === 0 ? 2 : 0) +
        (prime ? 2 : 0) +
        Number(s.reserve.exhibits.length >= 3) +
        Number(!bug && lensCount(s, id) >= 3) +
        (pet.trait === 'Watchful' ? 2 : 0) -
        (water <= 1 ? 2 : 0) -
        (cup?.tight ?? 0)
    )
  );
  return {
    id,
    bug,
    centre,
    speed,
    tolerance,
    prime,
    ...rule,
    wave: !!cup?.wave,
    bonus: bug
      ? 0
      : rule.size +
        (prime && partner === 'goose' ? 3 : 0) +
        (prime ? 6 : 0) +
        (s.bait === 2 ? 4 : 0) +
        (water === 4 ? 2 : 0),
  };
}
export function sweep(ms, round) {
  const phase = ((ms * round.speed) / 20 + (round.wave ? 5 * Math.sin(ms / 190) : 0)) % 200;
  return Math.round(100 - Math.abs(100 - phase));
}
export function land(s, round, pos) {
  const { id, bug, centre, tolerance } = round;
  const miss = Math.abs(pos - centre) > tolerance;
  const score = miss ? 0 : Math.max(1, Math.round(100 * (1 - Math.abs(pos - centre) / tolerance)));
  let next = tide(travelNeeds(s), { rain: conditions(s).weather === 'matar', outing: true });
  if (s.reserve.cup) next = finishRound(next, score);
  if (!bug && s.contest && s.contest.length < 3) {
    const casts = [...s.contest, score];
    next.contest = casts;
    if (casts.length === 3) {
      const total = casts.reduce((sum, n) => sum + n, 0);
      next.records = s.records.map((best, i) => (i === s.site ? Math.max(best, total) : best));
    }
  }
  if (miss) return [next, 'It slipped away. Try lifting the net inside the gold ring.'];
  if (bug) {
    const known = s.bugs.includes(id);
    next.bugs = known ? s.bugs : [...s.bugs, id];
    const prev = s.reserve.bugLog[id];
    next.reserve = {
      ...next.reserve,
      bugTarget: null,
      bugLog: {
        ...s.reserve.bugLog,
        [id]: {
          count: (prev?.count ?? Number(known)) + 1,
          best: Math.max(prev?.best ?? 0, score),
          site: s.site,
        },
      },
    };
    return [
      next,
      insects[id] +
        ' · ' +
        (known ? 'Spotted again' : 'New museum record') +
        '. Released among the reeds.',
    ];
  }
  // Game units. The target centre is the highest possible measurement for each species.
  const length =
    10 +
    (round.bonus ?? 0) +
    ((id * 11) % 72) +
    Math.round(10 * (1 - Math.abs(pos - centre) / tolerance));
  const old = s.guide[id];
  const trophy = old?.trophy || Math.abs(pos - centre) <= 2;
  const { tide: lastTide, weather } = conditions(s);
  const last = { tide: lastTide, weather, rig: s.reserve.rig ?? 0, score, length };
  next.guide = {
    ...s.guide,
    [id]: {
      ...(old?.rod && { rod: old.rod }),
      count: (old?.count || 0) + 1,
      best: Math.max(old?.best || 0, length),
      trophy,
      last,
    },
  };
  next.target = null;
  if (!old && selectedTank(s).length < 6) next = setTank(next, [...selectedTank(s), id]);
  next = recordSurvey(s, next, round, score, lastTide, weather);
  const award = !old ? 'New entry' : old.best < length ? 'Personal best' : 'Recorded again';
  return [
    next,
    SPECIES[id][0] +
      ' · ' +
      length +
      ' marks. ' +
      award +
      '.' +
      (!old?.trophy && trophy ? ' Trophy size!' : '') +
      ' Released. ' +
      score +
      '/100.',
  ];
}
export function careFor(s, task, careBonus) {
  const pet = s.care[s.friend];
  if (!pet.needs[task]) return s;
  return {
    ...s,
    care: s.care.map((p, i) =>
      i === s.friend
        ? {
            bond: Math.min(p.bond + 1 + bonus(careBonus), 30),
            needs: p.needs.map((n, k) => (k === task ? 0 : n)),
          }
        : p
    ),
  };
}
export function restore(s) {
  return {
    ...s,
    tended: s.tended.map((n, i) =>
      i === s.site ? Math.min(4, n + (getTrailBonuses(s).graze ? 2 : 1)) : n
    ),
  };
}
export function displayFish(s, id) {
  if (!s.guide[id]) return s;
  const list = selectedTank(s);
  const tank = list.includes(id) ? list.filter((n) => n !== id) : [...list, id].slice(-6);
  return setTank(s, tank);
}
const hidden = [5, 14, 3, 10, 8, 7];
function drawerState(s) {
  const unique = (values, max) =>
    [...new Set(Array.isArray(values) ? values : [])].filter(
      (n) => Number.isInteger(n) && n >= 0 && n < max
    );
  s.bugs = unique(s.bugs, insects.length);
  const found = unique(s.excavated, fossils.length);
  s.excavated = [];
  for (let i = 0; i < fossils.length && found.includes(i); i++) s.excavated.push(i);
  const spot = hidden[s.excavated.length];
  s.dig = spot === undefined ? [] : unique(s.dig, 16).filter((n) => n !== spot);
  const reserve = s.reserve;
  if (reserve.rubbings !== undefined)
    reserve.rubbings = unique(reserve.rubbings, s.excavated.length);
  if (reserve.turns !== undefined)
    reserve.turns = Object.fromEntries(
      s.excavated.flatMap((i) => {
        const part = reserve.turns?.[i];
        return Array.isArray(part) &&
          part.length === 4 &&
          part.every((k) => Number.isInteger(k) && k >= 0 && k <= 3)
          ? [[i, part]]
          : [];
      })
    );
  return s;
}
export function sandClues(s) {
  const spot = hidden[s.excavated.length];
  const clues = {};
  if (spot === undefined) return clues;
  for (const tile of s.dig)
    if (Number.isInteger(tile) && tile >= 0 && tile < 16 && tile !== spot)
      clues[tile] = distanceTo(tile, spot);
  return clues;
}
function distanceTo(tile, spot) {
  return Math.abs(Math.floor(spot / 4) - Math.floor(tile / 4)) + Math.abs((spot % 4) - (tile % 4));
}
export function sandCandidates(s) {
  const clues = Object.entries(sandClues(s));
  return Array.from({ length: 16 }, (_, i) => i).filter((i) =>
    clues.every(([k, n]) => distanceTo(i, Number(k)) === n)
  );
}
export function excavate(s, tile) {
  if (
    !Number.isInteger(tile) ||
    tile < 0 ||
    tile > 15 ||
    s.excavated.length >= hidden.length ||
    s.dig.includes(tile)
  )
    return [s, 'Choose fresh sand.'];
  const f = s.excavated.length,
    spot = hidden[f];
  if (spot === tile)
    return [
      { ...s, dig: [], excavated: [...s.excavated, f] },
      fossils[f] + ' added to the museum.',
    ];
  const distance = distanceTo(tile, spot);
  return [
    { ...s, dig: [...s.dig, tile] },
    distance + (distance === 1 ? ' step' : ' steps') + ' to the fossil. Count across and down.',
  ];
}
