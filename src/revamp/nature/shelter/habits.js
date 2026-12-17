// Two marks make a game pedigree for preferred surroundings. It is not
// a genetics lesson. Names, age and coat in an existing save never change.
export const features = ['Water bowl', 'Covered light', 'Flower box', 'Reed screen'];
export const outlooks = ['Water', 'Lamp', 'Flowers', 'Tree'];
export const finishes = ['Lagoon', 'Pomegranate', 'Juniper', 'Saffron'];
const range = (n, limit) => Number.isInteger(n) && n >= 0 && n < limit;
const valid = (x, fallback = 0) => (range(x, 4) ? x : fallback);
const fold = (n) => {
  n = Math.imul(n ^ (n >>> 16), 0x21f0aaad);
  n = Math.imul(n ^ (n >>> 15), 0x735a2d97);
  return (n ^ (n >>> 15)) >>> 0;
};
export function pedigree(p, kind) {
  const rows = [];
  for (let a of p.herd) {
    const id = a.id;
    const seed = fold((kind + 1) * 131071 + id * 5869 + a.born * 137);
    const parents = (a.parents || []).map((x) => rows[x]).filter(Boolean);
    const pair = parents.length === 2;
    const raw = pair
      ? parents.map((o, i) => o.marks[(seed >> i) & 1])
      : [valid(a.trait), (id + 1 + (kind % 3)) % 4];
    const marks = raw.slice();
    // A rare variation in a family preference. A new mark can be passed on.
    const variation = pair && (seed >>> 9) % 17 === 0;
    if (variation) marks[1] = (marks[1] + 1 + ((seed >>> 6) % 3)) % 4;
    const same = marks[0] === marks[1];
    const shows = pair ? marks[(seed >> 3) & 1] : marks[0];
    rows[id] = { id, marks, raw, shows, variation, same };
  }
  return rows;
}
export function recordOf(p, a) {
  const stats = a?.nights || {};
  const last = range(stats.last, p.day + 1) ? stats.last : -1;
  const count = last < 0 ? 0 : range(stats.count, last + 2) ? stats.count : 1;
  const badges = (n) => (count && range(n, 16) ? n : 0);
  return {
    last,
    count,
    seasons: badges(stats.seasons),
    kept: badges(stats.kept),
    atHome: last === p.day,
  };
}
export const tomorrowBonus = (p, a) => {
  const n = recordOf(p, a);
  if (!n.count || n.last !== p.day - 1) return 0;
  return n.seasons === 15 ? 2 : 1;
};
export const comfort = (p, a) =>
  a.needs[0]
    ? 'Ready to eat'
    : a.needs[1]
      ? 'Ready for a wash'
      : a.needs[2]
        ? 'Needs a fresh bed'
        : recordOf(p, a).atHome
          ? 'Settled in'
          : p.day - a.born < 3
            ? 'Looking for family'
            : a.restUntil > p.day
              ? 'Resting after the arrival'
              : a.trust >= 24
                ? 'At ease'
                : a.trust >= 9
                  ? 'Curious'
                  : 'Watching quietly';
export function preference(p, kind, a) {
  const card = pedigree(p, kind)[a.id];
  const young = p.day - a.born < 3;
  const next = a.parents?.[0];
  const seat = planBeds(p, kind)[a.id];
  const age = p.day - a.born;
  const chapter = young
    ? 0
    : a.restUntil > p.day || p.expecting?.parents.includes(a.id)
      ? 1
      : age >= 15 && a.trust >= 18
        ? 3
        : 2;
  return { seat, feature: card.shows, young, next, chapter, card };
}
// Place families first. A newborn and its mother share a view on
// opposite sides of the walkway. A free view always has a free bed.
export function roundSeason(p) {
  if (p.loft?.day === p.day && range(p.loft.rotation, 4)) return p.loft.rotation;
  return Math.floor(Number.isInteger(p.houseDay) ? p.houseDay / 7 : p.day / 3) % 4;
}
export function planBeds(p, kind) {
  const cards = pedigree(p, kind);
  const places = [],
    used = new Set();
  const season = roundSeason(p);
  const preferred = (a) => [cards[a.id].shows, valid(a.trait), ...cards[a.id].marks, 0, 1, 2, 3];
  const book = (a, seat) => {
    places[a.id] = seat;
    used.add(seat);
  };
  const young = p.herd.filter((a) => p.day - a.born < 3 && p.herd[a.parents?.[0]]);
  for (const a of young) {
    const parent = p.herd[a.parents[0]];
    if (places[parent.id] != null) continue;
    const col = preferred(parent).find((x) => !used.has(x) && !used.has(x + 4));
    if (col == null) continue;
    book(parent, col + 4);
    book(a, col);
  }
  for (const a of p.herd) {
    if (places[a.id] != null) continue;
    const row = (season + a.id + Math.floor(p.day / 2) + kind + 1) % 2;
    const options = preferred(a).flatMap((x) => [x + row * 4, x + (1 - row) * 4]);
    book(
      a,
      options.find((i) => !used.has(i))
    );
  }
  return places;
}
export function countBadges(bits) {
  return [1, 2, 4, 8].filter((b) => bits & b).length;
}
