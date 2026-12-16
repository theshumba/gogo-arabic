import { course } from './coast.js';
import { athletes } from '../athletes.js';

export const houseStyles = [
  ['Ferry stores', 'On a quick strip, restore one stamina. Allow four beats between refills.'],
  ['Ridge scouts', 'A new post gives two fast beats. In relays it must be new on this lap.'],
  [
    'Banner keepers',
    'Start with cover for two slow patches. Add two effort when defending your own flag.',
  ],
  [
    'Post circuit',
    'The first sprint is ready again at each new post. A complete relay lap earns two extra points.',
  ],
];
export const mechanics = [
  ['Stride', 'Run straight for three steps, then turn a corner for a second step.'],
  ['Sail', 'Sail with the wind for two steps. Turn across the wind to use that speed.'],
  [
    'Lift',
    'A thermal gives three steps of lift. Move through cloud without a delay while it lasts.',
  ],
];
export const duties = ['Team plan', 'Post 1', 'Post 2', 'Post 3', 'Full circuit', 'Return home'];
export const coloursOf = (g, a) => (a.side ? g.rival : g.club);
export function prep(g, a) {
  const shirt = coloursOf(g, a);
  a.meter = 0;
  a.refill = 0;
  a.lap = 0;
  a.laps = 0;
  a.hold = 0;
  a.duty = 0;
  a.shelter = shirt === 2 ? 2 : 0;
}
// Extra motion appears on a change of direction and cannot skip a landing.
export function sweep(g, a, dir) {
  const region = course(g.district).d.region;
  if (region === 2 || (a.meter || 0) < 3) return false;
  const across = region === 1 ? g.wind : a.dir;
  return dir % 2 !== across % 2;
}
export function stride(g, a, dir, from, to, paid) {
  const b = course(g.district),
    region = b.d.region;
  const fast = b.fast.has(to);
  const meter = a.meter || 0;
  if (region === 0) {
    if (paid || a.dir !== dir) a.meter = 1;
    else a.meter = Math.min(3, 1 + meter);
  } else if (region === 1) {
    const along = dir === g.wind;
    a.meter = paid
      ? 0
      : Math.min(3, Math.max(0, meter + (along ? 2 : dir % 2 === g.wind % 2 ? -1 : 0)));
  } else {
    a.meter = fast || b.fast.has(from) ? 3 : Math.max(0, meter - 1);
  }
  if (fast && coloursOf(g, a) === 0 && !(a.refill > 0)) {
    a.energy = Math.min(athletes[a.id].capacity, a.energy + 1);
    a.refill = 4;
  }
}
export function touch(g, a, post) {
  const bit = 1 << post;
  if ((a.lap || 0) & bit) return 0;
  a.lap = (a.lap || 0) | bit;
  const club = coloursOf(g, a);
  if (club === 1) a.surge = Math.max(a.surge, 3);
  if (club === 3) a.cd[0] = 0;
  if (a.lap !== 7 || g.mode !== 'relay') return 0;
  // The closing touch doubles as the opening touch of the next lap.
  a.laps = (a.laps || 0) + 1;
  a.lap = bit;
  return club === 3 ? 11 : 9;
}
export function circuit(g, a, choices) {
  // The lead slot runs an automatic circuit in the default formation.
  // Full control remains available by assigning a post at the crew desk.
  const [next] = choices
    .filter((v) => !((a.lap || 0) & (1 << v.index)))
    .sort((x, y) => {
      const rank = (v) => v.dist - Number(v.index === g.call) * 3;
      return rank(x) - rank(y);
    });
  return next ?? choices[1];
}
