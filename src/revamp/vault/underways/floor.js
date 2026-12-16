// Letters are the mooring points of each engineer's drawing.
//
//          a   b   c   d   e
//          f   g   h   i   j
//          k   l   m   n   o
//
// The first and last landings have shore connections. Each space lifts
// the pencil. Crews can add missing spans but can never retract one
// under the traveller. The same spans supply collision and painted depth.
import { tile, xy, path } from '../works.js';
import { mix } from '../../expedition/routes.js';
export const blueprints = [
  ['klmhide bgl gh bcd', 'fghij lghm klmni kfa abcde', 'abcdi hmni bglkf ch ije'],
  ['fabcde klghij fk ch', 'klghmno fgbcde ij ej kfa', 'klmno bgl din hmni afghij'],
  ['abcde fghij af ej hm klm', 'fgbcdinm klghij mlk', 'klmhide fghmno bgl ej'],
  ['klgbcdij afk', 'afghide glmni', 'klmno afk gl chij edcba'],
  ['klghide mhg fghij', 'fabcde ch mlghm ije', 'abcde fk af bgl klmni mhij'],
  ['fghij abc bg lmhid ino', 'klgbcdij ghmno kfa', 'klmno afghije kf ch cdin'],
  ['abcdi ghij fgb', 'klghide mni hgb', 'afghmno bcd ch bg gl'],
  ['fghije kfgbcd hi', 'klmno gl ghij', 'abcde fghij klmno afk gl ch din ej'],
  ['klmhij bcd ch in', 'fabcde fglmni', 'afghide klmno gl ch in'],
  ['fabcdij klmhi lmno', 'klghide bcd bg lmno', 'klmno fghij abcde kfa bg mhc in ej'],
];
export function spanPoint(letter) {
  const n = letter.charCodeAt(0) - 97;
  return tile(5 + 4 * (n % 5), 6 + 3 * Math.floor(n / 5));
}
const maps = new Map();
export function drawing(c, phase) {
  const shape = c.machine % 10,
    key = [shape, c.course, c.variant, phase].join('/');
  if (maps.has(key)) return maps.get(key);
  const lines = blueprints[shape][phase].split(' '),
    nodes = new Set(),
    joins = new Set(),
    open = new Set(),
    planks = new Set();
  const name = (a, b) => [a, b].sort().join('');
  const span = (a, b, target) => {
    const p = spanPoint(a),
      q = spanPoint(b),
      d = (q - p) / (Math.abs(q - p) > 4 ? 3 : 4);
    if (![1, -1, 27, -27].includes(d)) throw new Error('Broken span ' + a + b);
    for (let v = p + d; v !== q; v += d) target.add(v);
  };
  for (const row of lines)
    for (let i = 0; i < row.length; i++) {
      const l = row[i],
        p = spanPoint(l);
      nodes.add(l);
      open.add(p);
      if (i > 0) {
        joins.add(name(row[i - 1], l));
        span(row[i - 1], l, planks);
      }
    }
  const seed = mix(c.course * 2101 + c.variant * 888 + phase * 731 + shape * 3);
  const west = lines[0][0];
  const exits = [...nodes].filter((l) => 'ejo'.includes(l));
  const east = exits[seed % exits.length];
  if (!east || !'afk'.includes(west)) throw new Error('Missing landing ' + shape + '/' + phase);
  const start = spanPoint(west) - 3,
    exit = spanPoint(east) + 3;
  for (let i = 0; i < 4; i++) {
    open.add(start + i);
    open.add(exit - i);
  }
  for (const p of planks) open.add(p);
  // Raised islands vary with the foundations under each district.
  const footing = new Set();
  for (const l of nodes) {
    const p = spanPoint(l),
      [x, y] = xy(p);
    const wide = mix(seed + p) % 5;
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        if ((i && j && wide < 3) || (wide === 0 && i) || (wide === 1 && j)) continue;
        const cell = tile(x + i, y + j);
        if (y + j >= 6 && y + j <= 13) {
          footing.add(cell);
          open.add(cell);
        }
      }
  }
  const links = [];
  for (const a of nodes)
    for (const b of nodes) {
      if (a >= b || joins.has(name(a, b))) continue;
      if (![4, 81].includes(spanPoint(b) - spanPoint(a))) continue;
      const side = new Set();
      span(a, b, side);
      if ([...side].some((v) => !open.has(v))) links.push([...side]);
    }
  const sites = [...nodes]
    .filter((n) => n !== east)
    .sort((a, b) => mix(seed + spanPoint(a)) - mix(seed + spanPoint(b)));
  const consoles = [west, ...sites.filter((l) => l !== west).slice(0, 3)].map(spanPoint);
  const desk = spanPoint(sites.find((l) => !consoles.includes(spanPoint(l))));
  const bridges = links.sort((a, b) => mix(seed + a[0]) - mix(seed + b[0]));
  const groups = [...joins].map(([a, b]) => {
    const s = new Set();
    span(a, b, s);
    return [...s];
  });
  const map = { links: groups, open, start, exit, consoles, desk, bridges, planks, footing, seed };
  if (!path(open, start, exit)) throw new Error('Stranded route ' + shape + '/' + phase);
  if (maps.size > 96) maps.clear();
  maps.set(key, map);
  return map;
}
export function deck(r) {
  const floor = drawing(r.config, r.phase);
  const open = new Set(floor.open);
  const extensions = floor.bridges.slice(0, r.spans).flat();
  for (const p of extensions) open.add(p);
  return { ...floor, open, extensions };
}
