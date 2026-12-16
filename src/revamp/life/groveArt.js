// A 48x52 plot holds one fruit tree. The short row along its foot stays
// clear for a 16px walker. Fruit size and branch habit use the base crop.
import { inks } from './pixels.js';
import { foodGroup } from './nursery.js';
const {
  ink,
  edge,
  oak,
  ochre,
  cream,
  glint,
  gold,
  rust,
  red,
  leaf,
  pine,
  green,
  lime,
  jade,
  blush,
  sand,
  plum,
  violet,
  linen,
  deepShade,
  shade,
} = inks;
const skins = {
  Fig: violet,
  Plum: plum,
  Peach: blush,
  Apple: red,
  Cherry: red,
  Mulberry: ink,
  Pear: lime,
  Persimmon: rust,
  Nectarine: rust,
  Pomegranate: red,
  'Crab apple': blush,
  Lemon: gold,
  Citron: lime,
  Lime: lime,
  Grapefruit: blush,
  'Finger lime': lime,
  'Sweet lime': lime,
  Date: ochre,
  Jujube: edge,
  Quince: gold,
  Pluot: plum,
};
const round = [
  [18, 23, 12],
  [30, 24, 11],
  [12, 17, 8],
  [34, 16, 8],
  [23, 11, 10],
  [23, 21, 7],
];
const spire = [
  [18, 25, 11],
  [29, 25, 11],
  [16, 19, 9],
  [30, 18, 8],
  [23, 15, 9],
  [23, 9, 7],
];
const crown = [
  [11, 23, 8],
  [31, 22, 11],
  [37, 14, 7],
  [13, 15, 8],
  [24, 19, 10],
  [21, 10, 9],
];
const split = [
  [14, 22, 9],
  [30, 23, 10],
  [10, 16, 7],
  [36, 16, 8],
  [28, 10, 8],
  [17, 10, 8],
];
const broad = [
  [13, 24, 9],
  [34, 23, 10],
  [10, 17, 7],
  [29, 14, 11],
  [17, 15, 10],
  [21, 22, 8],
];
const shapes = {
  Pear: spire,
  Quince: spire,
  Pomegranate: split,
  Fig: broad,
  Plum: crown,
  Peach: broad,
  Apricot: crown,
  Mulberry: broad,
  Cherry: split,
  Lemon: crown,
  Nectarine: split,
  Jujube: spire,
  Loquat: crown,
};
export const defaultRind = '#f98a24';
export function fruitSkin(name) {
  const base = foodGroup(name);
  if (/granny smith|greengage|green zebra|green pepper/i.test(name)) return lime;
  if (/golden|mirabelle|sun gold|yellow|rainier/i.test(name)) return gold;
  if (/(^| )black /i.test(name)) return ink;
  if (/white |ivory/i.test(name)) return cream;
  if (/pink|blush|gala/i.test(name)) return blush;
  if (/purple|violet/i.test(name)) return violet;
  if (/red |blood|braeburn|ruby|san marzano/i.test(name)) return red;
  return skins[base] || defaultRind;
}
export function pickFruit(t, name, x, y, tone = fruitSkin(name)) {
  const { r, dot, line, oval, gem } = t,
    kind = foodGroup(name);
  if (kind === 'Cherry') {
    for (const dir of [-1, 1]) {
      line(x, y - 4, x + dir * 2, y, pine);
      gem(x + dir * 2, y, ink);
      r(x + dir * 2, y - 1, 2, 2, tone);
      dot(x + dir * 2, y - 1, blush);
    }
    dot(x + 1, y - 4, lime);
    return;
  }
  if (kind === 'Mulberry' || kind === 'Date') {
    line(x - 1, y - 4, x, y, pine);
    for (let j = 0; j < 3; j++) {
      r(x - 2 + j, y - 1 + j * 2, 5 - j * 2, 2, ink);
      r(x - 2 + j, y - 1 + j * 2, 4 - j, 1, tone);
      dot(x - 1, y - 1 + j * 2, kind === 'Date' ? sand : violet);
    }
    return;
  }
  const pear = ['Fig', 'Pear', 'Quince'].includes(kind),
    key = kind === 'Lemon' || kind === 'Lime';
  oval(x, y, 2, 2, ink);
  oval(x, y - 1, 2, 2, tone);
  if (pear) {
    r(x - 1, y - 4, 3, 3, edge);
    r(x - 1, y - 4, 2, 3, tone);
  } else if (key) {
    dot(x - 3, y, edge);
    dot(x + 3, y - 2, tone);
  } else if (kind === 'Pomegranate') {
    r(x - 2, y - 4, 5, 2, edge);
    dot(x, y - 4, red);
  } else if (kind === 'Peach' || kind === 'Nectarine') {
    r(x + 1, y - 1, 1, 2, rust);
  }
  dot(x - 1, y - 2, glint);
  dot(x, pear ? y - 5 : y - 3, edge);
  r(x + 1, pear ? y - 6 : y - 4, 2, 1, lime);
}
function palm(t, quantity) {
  const { line, r, dot, oval } = t;
  for (let y = 13; y <= 41; y++) {
    const x = 22 + Math.round(2 * Math.sin((y - 15) / 8));
    r(x - 3, y, 7, 1, edge);
    r(x - 2, y, 4, 1, y % 4 === 0 ? oak : ochre);
    if (y % 4 === 1) r(x - 3, y, 4, 1, sand);
    if (y % 3 === 0) dot(x + 2, y, oak);
  }
  for (const side of [1, -1])
    for (let j = 0; j < 4; j++) {
      const rise = [11, 8, 6, 3][j],
        span = [10, 18, 20, 15][j];
      const down = [-7, -1, 7, 14][j];
      for (let k = 0; k < 14; k++) {
        const u = k / 13;
        const x = Math.round(23 + span * u * side);
        const y = Math.round(14 - rise * Math.sin(Math.PI * u) * 0.66 + u * down);
        const length = Math.ceil((1 - u) * 5);
        line(x, y, x + side * 2, y + length + 2, pine);
        line(x, y - 1, x + side * 2, y + length - 1, j === 3 ? leaf : green);
        if (k % 3) dot(x, y - 1, j === 3 ? green : lime);
      }
    }
  for (const side of [-1, 1]) {
    line(23, 15, 23 + side * 7, 22, pine);
    if (!quantity) continue;
    oval(23 + side * 7, 22, 4, 5, edge);
    for (let i = 0; i < quantity + 3; i++) {
      const x = 21 + side * 7 + 2 * (i % 3),
        y = 19 + 3 * Math.floor(i / 3);
      r(x, y, 2, 3, oak);
      r(x, y, 1, 2, i % 3 ? rust : ochre);
      dot(x, y, sand);
    }
  }
}
function cluster(t, x, y, radius, tones, seed, blossom) {
  const { oval, r, dot } = t;
  const [border, base, top, light] = tones;
  oval(x, y, radius, radius - 1, border);
  oval(x, y - 1, radius - 1, radius - 2, base);
  oval(x - 1, y - 2, radius - 2, radius - 3, top);
  for (let j = 0; j < 18; j++) {
    const dx = Math.floor(Math.sin(4.1 * j + seed) * (radius - 2)),
      dy = Math.floor(Math.cos(4.1 * j + seed) * (radius - 2));
    const h = dx + dy;
    const a = x + dx,
      b = y + dy;
    const c = h < 0 ? top : base;
    r(a - 2, b, 5, 2, border);
    r(a - 2, b - 1, 4, 2, c);
    if (h < 1) r(a - 1, b - 2, 2, 1, light);
    if (j % 4 === 0) dot(a, b + 1, h < 0 ? light : border);
  }
  for (let j = 0; j < 12; j++) {
    const u = x - 4 + ((seed * 3 + j * 7) % 9),
      v = y - 4 + ((j * j + seed * 7) % 8);
    if (blossom && j % 4 === 0) {
      t.gem(u, v, cream);
      dot(u, v, blush);
    } else r(u, v, 1 + (j % 2), 1, j % 3 ? light : base);
  }
}
export function paintFruitTree(t, name, phase, count, i = 0) {
  const { r, oval, line, dot } = t;
  const kind = foodGroup(name);
  const branches = shapes[kind] || round;
  const evergreen =
    /orange|lemon|lime|loquat|citron|mandarin|grapefruit|pomelo|tangerine|clementine|satsuma|kumquat|yuzu|calamansi|tangelo/i.test(
      kind
    );
  const bare = !evergreen && phase === 3 && !count;
  const tones = evergreen
    ? [pine, jade, leaf, green]
    : [
        [pine, leaf, green, lime],
        [pine, leaf, '#62953b', '#a3ca54'],
        [edge, '#b25d2f', '#e29c3d', '#ffda79'],
        [jade, '#446f57', '#668d61', '#c2dabb'],
      ][phase];
  oval(26, 40, 16, 4, shade);
  oval(25, 41, 8, 2, deepShade);
  if (kind === 'Date') {
    palm(t, count);
    return;
  }
  r(20, 22, 8, 20, ink);
  r(21, 23, 6, 18, edge);
  r(21, 23, 3, 17, oak);
  r(22, 33, 1, 6, ochre);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) line(23 + j, 37, 23 + j + 7 * s, 41, j === 2 ? ink : oak);
    line(23, 39, 23 + 6 * s, 41, edge);
  }
  for (const [x, y] of branches) {
    for (let z = 0; z < 4; z++) line(22 + z, 36, x, y + z, z === 1 ? oak : edge);
    if (bare) {
      line(x, y + 3, x - 5, y - 5, oak);
      line(x, y, x + 4, y - 6, edge);
      r(x - 4, y - 5, 3, 1, linen);
      dot(x + 4, y - 6, cream);
      oval(x + 1, y + 2, 4, 2, pine);
      r(x - 2, y, 6, 2, tones[3]);
      dot(x - 3, y + 1, cream);
    }
  }
  if (bare) return;
  for (const [j, [x, y, w]] of branches.entries()) {
    cluster(t, x, y, w, tones, j * 13 + i, !count && phase === 0);
  }
  if (count)
    for (const [j, [x, y]] of branches.entries()) {
      if (j > count) break;
      pickFruit(t, name, x, y + 3);
    }
}
