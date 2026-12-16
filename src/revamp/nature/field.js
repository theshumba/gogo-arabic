import { SPECIES } from './species.js';

export const storageKey = 'gogo-revamp:field-guide-v1';
export const sites = [
  'The reed beds',
  'The painted pier',
  'Sandy shallows',
  'The outer buoys',
  'The stone steps',
  'The old ferry',
];
export const poles = ['Bamboo', 'Cork', 'Ash'];
export const baits = ['Bread', 'Peas', 'Corn'];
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
export const insects = [
  'Honey bee',
  'Bumblebee',
  'Mason bee',
  'Leafcutter bee',
  'Painted lady',
  'Red admiral',
  'Swallowtail',
  'Small white',
];
export const fossils = ['Ammonite', 'Trilobite', 'Brachiopod', 'Crinoid', 'Sea urchin', 'Coral'];
export const gear = (id) => ({
  site: Math.floor(id / 50),
  pole: id % 3,
  bait: Math.floor(id / 3) % 3,
});

export function fresh() {
  return {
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
export function loadField() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (
      data &&
      sites[data.site] &&
      friends[data.friend] &&
      Array.isArray(data.care) &&
      data.care.length === 3
    )
      return { ...fresh(), ...data };
  } catch {
    /* unavailable or corrupt */
  }
  return fresh();
}
export const conditions = (s) => ({
  tide: ['Low', 'Rising', 'High', 'Falling'][(s.turn + s.site) % 4],
  weather: ['shams', 'rih', 'sahab', 'matar', 'shams', 'sahab', 'rih'][(s.turn * 3 + s.site) % 7],
});
export const activeFriend = (s) =>
  s.care[s.friend].bond > 0 && s.care[s.friend].needs.every((value) => value < 6);
export const track = (s, id) =>
  SPECIES[id]
    ? { ...s, ...gear(id), target: id, contest: gear(id).site === s.site ? s.contest : null }
    : s;
export function encounter(s, bug = false) {
  const { tide, weather } = conditions(s);
  const matches = (id) =>
    gear(id).pole === s.pole && gear(id).bait === s.bait && gear(id).site === s.site;
  const pool = SPECIES.map((_, i) => i).filter(matches);
  const first = pool.find((id) => !s.guide[id]);
  const id = bug
    ? (s.turn + s.site * 3) % insects.length
    : s.target != null && matches(s.target)
      ? s.target
      : (first ?? pool[s.turn % pool.length]);
  const centre = 22 + ((id * 19 + s.turn * 7 + s.site) % 57);
  const speed =
    [1, 1.1, 0.88][s.pole] *
    (weather === 'rih' ? 1.2 : 1) *
    (bug && s.friend === 1 && activeFriend(s) ? 0.75 : 1);
  const tolerance =
    10 +
    (tide === 'High' ? 3 : 0) +
    (weather === 'matar' ? 2 : 0) +
    Math.min(4, s.tended[s.site]) +
    (!bug && s.friend === 0 && activeFriend(s) ? 5 : 0);
  return { id, bug, centre, speed, tolerance };
}
export function sweep(ms, round) {
  const phase = ((ms * round.speed) / 20) % 200;
  return Math.round(100 - Math.abs(100 - phase));
}
export function land(s, round, pos) {
  const { id, bug, centre, tolerance } = round;
  const miss = Math.abs(pos - centre) > tolerance;
  const next = {
    ...s,
    turn: s.turn + 1,
    care: s.care.map((pet, i) =>
      i !== s.friend
        ? pet
        : {
            ...pet,
            needs: pet.needs.map((n, k) => Math.min(6, n + Number(s.turn % (k + 1) === 0))),
          }
    ),
  };
  if (!bug && s.contest && s.contest.length < 3) {
    const score = miss
      ? 0
      : Math.max(1, Math.round(100 * (1 - Math.abs(pos - centre) / tolerance)));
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
    return [
      next,
      insects[id] +
        ' · ' +
        (known ? 'Spotted again' : 'New museum record') +
        '. Released among the reeds.',
    ];
  }
  // Game units. The target centre is the highest possible measurement for each species.
  const length = 10 + ((id * 11) % 72) + Math.round(10 * (1 - Math.abs(pos - centre) / tolerance));
  const old = s.guide[id];
  const trophy = old?.trophy || Math.abs(pos - centre) <= 2;
  next.guide = {
    ...s.guide,
    [id]: { count: (old?.count || 0) + 1, best: Math.max(old?.best || 0, length), trophy },
  };
  next.target = null;
  if (!old && s.tank.length < 6) next.tank = [...s.tank, id];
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
      ' Released.',
  ];
}
export function careFor(s, task) {
  const pet = s.care[s.friend];
  if (!pet.needs[task]) return s;
  return {
    ...s,
    care: s.care.map((p, i) =>
      i === s.friend
        ? {
            bond: Math.min(p.bond + 1, 30),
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
      i === s.site ? Math.min(4, n + (s.friend === 2 && activeFriend(s) ? 2 : 1)) : n
    ),
  };
}
export function displayFish(s, id) {
  if (!s.guide[id]) return s;
  const tank = s.tank.includes(id) ? s.tank.filter((n) => n !== id) : [...s.tank, id].slice(-6);
  return { ...s, tank };
}
const hidden = [5, 14, 3, 10, 8, 7];
export function excavate(s, tile) {
  if (s.excavated.length === hidden.length || s.dig.includes(tile))
    return [s, 'Choose fresh sand.'];
  const f = s.excavated.length,
    spot = hidden[f];
  if (spot === tile)
    return [
      { ...s, dig: [], excavated: [...s.excavated, f] },
      fossils[f] + ' added to the museum.',
    ];
  const distance =
    Math.abs(Math.floor(spot / 4) - Math.floor(tile / 4)) + Math.abs((spot % 4) - (tile % 4));
  return [
    { ...s, dig: [...s.dig, tile] },
    distance + ' steps to the fossil. Count across and down.',
  ];
}
