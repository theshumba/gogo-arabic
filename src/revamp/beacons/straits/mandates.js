import { districts } from './coast.js';

export const seasons = [
  ['First harvest', 'Stock three neighbouring gardens before the pressing starts.', 0],
  ['The outer road', 'Keep three neighbouring sea landings open for the summer ferries.', 1],
  [
    'From peak to pier',
    'Open one continuous line from a ridge, through its fields, to its harbour.',
    null,
  ],
  ['Above the mist', 'Connect three neighbouring high stations for the winter shift.', 2],
];
export const grants = [
  ['Carpenters', 'Four building boards.'],
  ['Wayfinders', 'Two passes to play unconnected districts.'],
  ['Mediators', 'Three favours to protect districts with a truce.'],
];
function lines(season) {
  const layer = seasons[season % 4][2];
  return layer === null
    ? Array.from({ length: 6 }, (_, i) => [i + 12, i, i + 6])
    : Array.from({ length: 4 }, (_, i) => [0, 1, 2].map((k) => layer * 6 + i + k));
}
export function mandate(s) {
  const jobs = new Set(
    s.record
      .filter((r) => r.season === s.season && r.mode === 'aid' && r.winner === 0 && r.clean)
      .map((r) => r.district)
  );
  const held = (d) => s.contest && s.areas[d].owner === s.club;
  const options = lines(s.season).map((route) => {
    const missing = route.filter((n) => !jobs.has(n));
    const open = route.filter((n) => !held(n));
    const within = route.includes(s.selected);
    return { route, missing, open, within };
  });
  options.sort(
    (a, b) =>
      Math.min(a.open.length, a.missing.length) - Math.min(b.open.length, b.missing.length) ||
      Number(b.within) - Number(a.within)
  );
  const { route, missing, open } = options[0];
  const won = missing.length === 0 || open.length === 0;
  const claimed = s.lastGrant === s.season;
  return {
    title: seasons[s.season % 4][0],
    detail: seasons[s.season % 4][1],
    won,
    claimed,
    route,
    helped: 3 - missing.length,
    held: 3 - open.length,
    next: missing[0],
  };
}
export function seal(s, choice) {
  if (!s.clubJoined || s.active || !Number.isInteger(choice) || !grants[choice]) return s;
  const event = mandate(s);
  if (!event.won || event.claimed) return s;
  return {
    ...s,
    lastGrant: s.season,
    seals: (s.seals || 0) | (1 << (s.season % 4)),
    boards: s.boards + (choice === 0 ? 4 : 0),
    travel: s.travel + (choice === 1 ? 2 : 0),
    favour: s.favour + (choice === 2 ? 3 : 0),
    message: event.title + ' seal received. ' + grants[choice][1],
  };
}
export function weatherPeriod(g) {
  const region = districts[g.district].region,
    season = g.season % 4;
  return [9, 7, 7][region] + [0, 2, 1, 0][season] - Number(seasons[season][2] === region) * 2;
}
