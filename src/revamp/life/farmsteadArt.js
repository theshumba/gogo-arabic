// Shared 48px working plots. Paths meet exactly at the edge of each plot.
// The top edge is a wall in the garden and hive yard, and a low split rail
// in the meadow and orchard. Water and glass footprints are painted last.
import { inks } from './pixels.js';
import { foodGroup } from './nursery.js';
import { pickFruit } from './groveArt.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  rust,
  red,
  blush,
  gold,
  cream,
  glint,
  stone,
  linen,
  shade,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  violet,
  plum,
} = inks;
const meadows = [
  ['#8ab755', '#6d9d46', '#b0d060', '#517e3b'],
  ['#9cb449', '#7b9f45', '#c8ce59', '#507b32'],
  ['#c4984c', '#ac7d3d', '#e2b354', '#866537'],
  ['#9cb38d', '#789979', '#bfd0ad', '#668168'],
];
const paths = [
  [linen, sand, ochre],
  [sand, '#d38c44', oak],
  ['#edb767', '#c97a3f', oak],
  ['#daceb3', '#bfb492', '#927767'],
];
function random(i) {
  let n = (i + 7) * 4978;
  return (size) => {
    n = (Math.imul(n, 22695477) + 1) >>> 0;
    return Math.floor((n / 4294967296) * size);
  };
}
export function softGround(t, place, phase, sky, index, empty) {
  const { r, line, dot, oval, box, gem } = t;
  const next = random(index),
    rain = sky === 'Rain',
    hue = meadows[phase],
    cobble = paths[phase];
  const wall = place === 'Garden' || place === 'Apiary';
  r(0, 0, 48, 52, hue[0]);
  for (let k = 0; k < 16; k++) {
    const x = 6 + next(36),
      y = 4 + next(37);
    oval(x, y, 4 + next(3), 1 + next(2), k % 3 === 0 ? hue[1] : k % 3 === 1 ? hue[2] : hue[0]);
    if (k % 4 === 0) r(x - 3, y - 2, 5, 1, hue[2]);
  }
  if (empty && place !== 'Garden') {
    for (let j = 0; j < 5; j++) {
      const x = 9 + next(30),
        y = 15 + next(25);
      oval(x, y, 8, 3, hue[0]);
      r(x, y, 5, 1, hue[2]);
    }
  }
  for (let k = 0; k < 80; k++) {
    const x = 1 + next(45),
      y = 2 + next(42);
    if (k % 12 === 0) {
      line(x - 1, y - 2, x, y, hue[3]);
      line(x + 1, y - 1, x, y, hue[1]);
      dot(x, y - 2, hue[2]);
    } else if (k % 17 === 0) {
      dot(x, y, phase === 2 ? rust : glint);
      dot(x - 1, y + 1, hue[1]);
    } else r(x, y, 1 + next(2), 1, k % 2 ? hue[2] : hue[1]);
  }
  for (let x = 0; x < 48; x++) {
    const top = 44 + Math.round(Math.cos((x % 48) / 7)) + next(2);
    r(x, top, 1, 52 - top, cobble[1]);
    r(x, top + 1, 1, 50 - top, cobble[0]);
    if (x % 7 === 0) dot(x, top, cobble[2]);
  }
  if (wall) {
    for (let x = 0; x < 48; x += 12) {
      const y = 46 + next(2);
      r(x + 2, y, 9, 3, cobble[1]);
      r(x + 2, y, 8, 2, linen);
      r(x + 3, y, 4, 1, cream);
    }
  }
  for (let j = 0; j < 11; j++) {
    const x = 1 + next(44),
      y = 45 + next(7);
    r(x, y, 1 + next(3), 1, j % 2 ? cobble[2] : cream);
  }
  if (index < 5) {
    r(0, 2, 48, 9, shade);
    if (wall) {
      r(0, 0, 48, 8, edge);
      r(0, 0, 48, 7, oak);
      for (let x = 0; x < 48; x += 12) {
        r(x, 0, 11, 3, sand);
        r(x, 0, 8, 1, cream);
        r(x + 6, 4, 6, 2, ochre);
        r(x, 4, 5, 2, ochre);
        if (x % 24 === 0) {
          r(x, 4, 5, 2, jade);
          dot(x + 1, 4, water);
          dot(x + 3, 5, water);
        }
      }
    } else {
      for (const y of [0, 5]) {
        r(0, y, 48, 3, edge);
        r(0, y, 48, 1, sand);
        r(0, y + 1, 48, 1, ochre);
      }
      for (const x of [5, 39]) {
        r(x, 0, 4, 10, edge);
        r(x + 1, 0, 2, 9, oak);
        r(x, 0, 4, 1, linen);
        dot(x + 2, 3, ink);
      }
    }
  }
  if (phase === 2)
    for (let n = 0; n < 5; n++) {
      const x = 1 + next(44),
        y = 11 + next(39);
      r(x, y, 3, 1, n % 2 ? ochre : rust);
      dot(x + 1, y - 1, gold);
      dot(x, y + 1, edge);
    }
  if (phase === 3)
    for (let n = 0; n < 5; n++) {
      const x = 3 + next(42),
        y = 8 + next(35);
      r(x - 2, y, 5, 1, glint);
      r(x + 1, y + 1, 2, 1, cream);
    }
  if (rain && index % 3 !== 0) {
    const x = 9 + next(29),
      y = 48;
    oval(x, y, 7, 2, cobble[1]);
    oval(x, y, 6, 1, sea);
    r(x - 3, y - 1, 6, 1, air);
    dot(x + 3, y, glint);
  }
  if (index % 5 === 0 || index % 5 === 4) {
    const offset = index % 5 === 0 ? 0 : 42;
    for (let n = 0; n < 6; n++) {
      const y = 11 + 5 * n;
      oval(offset + 2, y, 2, 3, pine);
      r(offset + 1, y - 2, 3, 4, leaf);
      r(offset + 1, y - 1, 2, 1, green);
      if (next(4) === 2) gem(offset + 3, y, [blush, gold, red, cream][phase]);
    }
  }
  if (empty && place === 'Garden') {
    box(3, 9, 42, 34, ochre, edge);
    r(5, 12, 38, 27, oak);
    for (let j = 0; j < 4; j++) {
      r(6, 14 + 6 * j, 36, 4, edge);
      r(7, 15 + 6 * j, 34, 3, ochre);
      for (let k = 0; k < 6; k++) dot(9 + k * 6, 15 + 6 * j, sand);
    }
  }
}
const flowerPalettes = {
  Rose: [plum, red, blush],
  Lavender: [ink, violet, '#ca96ea'],
  Clover: [green, linen, glint],
  Herb: [pine, leaf, lime],
  Wildflower: [rust, blush, cream],
  Sunflower: [ochre, gold, cream],
};
export function flowerBorder(t, kind, cut, sky, phase) {
  const { r, oval, line, box, dot, gem } = t;
  const hues = flowerPalettes[kind];
  const rows = kind === 'Herb' ? 2 : 1;
  t.shadow(7, 41, 34);
  if (kind === 'Rose') {
    for (let x = 7; x <= 40; x += 8) box(x, 16, 3, 23, ochre);
    for (let y = 19; y < 34; y += 6) r(7, y, 35, 2, oak);
  }
  if (kind === 'Herb' || kind === 'Lavender') {
    for (let n = 0; n < rows; n++) {
      const y = 36 - 14 * n;
      box(5, y - 5, 38, 11, ochre);
      r(6, y - 4, 36, 4, edge);
      r(9, y + 1, 30, 1, sand);
    }
  }
  const sun = kind === 'Sunflower';
  for (let j = 0; j < (sun ? 7 : kind === 'Rose' ? 12 : 24); j++) {
    const x = sun ? (j < 3 ? 11 + j * 13 : 8 + (j - 3) * 11) : 8 + ((j * 7 + (j % 3)) % 32);
    const y =
      kind === 'Herb'
        ? (j < 12 ? 17 : 31) + (j % 2)
        : kind === 'Lavender'
          ? 32 + (j % 3)
          : sun
            ? j < 3
              ? 29
              : 41
            : kind === 'Rose'
              ? j < 5
                ? 26
                : 40
              : 16 + Math.floor(j * 1.1);
    const h = sun
      ? 14 + (j % 5)
      : kind === 'Rose'
        ? 11 + (j % 4)
        : kind === 'Lavender'
          ? 9 + ((j * 3) % 11)
          : kind === 'Herb'
            ? 4 + (j % 3)
            : 3 + ((j * 5) % 6);
    const v = y - h;
    const u = x + (sky === 'Breeze' ? 2 : 0);
    oval(x, y, 3, 1, pine);
    line(x, y, u, v, pine);
    for (let k = 0; k < 3; k++) {
      const s = k === 1 ? 1 : -1;
      const vy = y - 1 - k * Math.floor(h / 4);
      oval(x + 2 * s, vy, 2, 1, leaf);
      r(x + 2 * s - 1, vy - 1, 2, 1, green);
    }
    if (cut && j % 5 !== 0) continue;
    if (sun) {
      oval(u, v, 5, 4, edge);
      oval(u, v - 1, 4, 4, gold);
      oval(u, v, 3, 3, ochre);
      oval(u, v, 2, 2, edge);
      r(u - 2, v - 4, 3, 1, cream);
      dot(u + 1, v, sand);
    } else if (kind === 'Rose') {
      oval(u, v, 4, 3, ink);
      oval(u, v - 1, 3, 3, hues[0]);
      oval(u - 1, v - 1, 2, 2, hues[1]);
      r(u - 2, v - 3, 3, 1, hues[2]);
      r(u, v, 2, 1, blush);
      dot(u - 1, v - 2, cream);
    } else if (kind === 'Lavender') {
      r(u - 1, v - 3, 3, 6, hues[1]);
      r(u - 1, v - 3, 2, 2, hues[2]);
      dot(u, v, hues[2]);
      dot(u, v - 4, cream);
    } else if (kind === 'Herb') {
      r(u - 2, v, 5, 2, hues[1]);
      r(u - 2, v, 3, 1, hues[2]);
    } else {
      gem(u, v, kind === 'Wildflower' ? [glint, blush, gold, violet][(j + phase) % 4] : hues[2]);
      dot(u, v, gold);
    }
  }
}
function roof(t, x, y, w, layers, top, mid, dark) {
  const { r, dot } = t;
  for (let j = layers - 1; j >= 0; j--) {
    const a = x + j,
      b = y - j,
      c = w - j * 2;
    r(a, b, c, 3, ink);
    r(a + 1, b, c - 2, 2, mid);
    r(a + 1, b, c - 2, 1, j % 3 === 1 ? dark : top);
    if (j % 3 !== 1) for (let p = a + 4; p < a + c - 1; p += 6) dot(p, b, dark);
  }
  r(x + 2, y + 2, w - 4, 2, edge);
  r(x + 3, y + 2, w - 6, 1, oak);
}
export function beeHouse(t, cell, source) {
  const { r, dot, box, oval, gem } = t;
  t.shadow(7, 41, 35);
  for (const x of [11, 32]) box(x, 32, 5, 10, oak);
  box(9, 16, 30, 23, ochre);
  for (let y = 19; y < 34; y += 5) {
    r(9, y, 30, 1, edge);
    r(10, y + 1, 28, 1, cream);
    r(10, y + 2, 28, 2, sand);
    r(12, y + 3, 3, 1, oak);
    r(33, y + 3, 3, 1, oak);
  }
  r(17, 34, 14, 3, ink);
  box(11, 36, 26, 4, sand);
  roof(t, 5, 15, 38, 8, cream, ochre, oak);
  r(13, 7, 22, 2, edge);
  r(14, 7, 20, 1, sand);
  const petals = flowerPalettes[source];
  const tag = petals?.[2] || glint;
  box(17, 10, 14, 14, jade);
  oval(24, 17, 5, 5, pine);
  for (const [x, y] of [
    [24, 14],
    [21, 16],
    [27, 16],
    [22, 19],
    [26, 19],
  ])
    gem(x, y, tag);
  gem(24, 17, gold);
  dot(24, 17, edge);
  for (let i = 0; i < 4; i++) {
    const x = 14 + i * 6;
    r(x - 1, 26, 5, 5, edge);
    r(x, 27, 3, 3, i < cell.output ? gold : oak);
    if (i < cell.output) r(x, 27, 2, 1, cream);
  }
  for (const x of [5, 42]) {
    t.sprig(x, 41, 4);
    gem(x, 35, tag);
    dot(x, 35, gold);
  }
}
export function barn(t, phase) {
  const { r, dot, box, line, oval } = t;
  t.shadow(6, 41, 36);
  box(5, 19, 38, 24, sand);
  for (let k = 0; k < 6; k++) {
    const x = 7 + 6 * k;
    r(x, 21, 1, 19, oak);
    r(x + 1, 21, 1, 18, cream);
  }
  box(13, 23, 22, 19, edge);
  r(15, 25, 18, 16, ink);
  for (let j = 0; j < 16; j++) {
    const x = 14 + (j % 12),
      y = 38 + (j % 3);
    line(x, y, x + 3, y - 2, j % 2 ? gold : ochre);
  }
  roof(t, 2, 20, 44, 12, phase === 3 ? linen : blush, rust, red);
  r(12, 8, 24, 2, edge);
  r(13, 8, 22, 1, sand);
  box(19, 12, 10, 8, edge);
  r(21, 14, 6, 3, ink);
  for (let x = 22; x <= 26; x += 2) dot(x, 16, glint);
  for (const x of [4, 36]) {
    box(x, 33, 9, 9, ochre);
    r(x + 1, 35, 7, 1, gold);
    r(x + 1, 38, 7, 1, gold);
    r(x + 3, 34, 2, 7, edge);
  }
  oval(39, 28, 3, 3, edge);
  r(38, 26, 3, 4, gold);
  dot(39, 26, glint);
}
export function glasshouse(t, vertical, sky, vent = false) {
  const { r, box, line, dot, gem } = t;
  t.shadow(4, 41, 39);
  box(4, 17, 40, 26, jade);
  for (let k = 0; k < 5; k++) {
    const x = 6 + 7 * k;
    r(x, 21, 6, 17, sea);
    r(x, 22, 6, 3, water);
    line(x, 28, x + 4, 24, air);
    r(x, 37, 6, 2, edge);
    if (k !== 2) {
      t.sprig(x + 3, 37, 4);
      gem(x + 2, 31, sky === 'Heat' ? gold : blush);
      dot(x + 2, 30, cream);
    }
  }
  for (let j = 0; j < 10; j++) {
    const x = 2 + j,
      y = 20 - j;
    r(x, y, 44 - 2 * j, 1, j % 4 ? water : jade);
    dot(x, y, ink);
    dot(47 - x, y, ink);
  }
  for (const x of [11, 19, 27, 35]) line(x, 11, x - 6, 19, glint);
  r(11, 9, 26, 2, edge);
  r(12, 9, 24, 1, cream);
  r(2, 20, 44, 2, ink);
  r(3, 20, 42, 1, air);
  if (vent) {
    box(18, 5, 12, 6, jade);
    r(19, 7, 10, 3, ink);
    r(17, 4, 14, 2, sea);
  }
  box(17, 24, 14, 19, oak);
  box(19, 25, 10, 15, jade);
  r(21, 27, 6, 10, pine);
  if (vertical) {
    r(23, 28, 2, 8, cream);
    line(21, 32, 23, 35, glint);
    line(26, 32, 24, 35, glint);
  } else {
    r(20, 31, 8, 2, cream);
    line(24, 29, 27, 31, glint);
    line(24, 34, 27, 32, glint);
  }
  r(15, 41, 18, 2, edge);
  r(16, 41, 16, 1, linen);
}
export function harvestCrate(t, cell, name, count) {
  if (!count) return;
  const { r, box, dot, oval } = t;
  const x = 8,
    base = foodGroup(name);
  t.shadow(3, 42, 12);
  if (base === 'Milk') {
    box(x - 3, 34, 8, 9, linen);
    box(x - 2, 31, 6, 4, glint);
    r(x - 2, 36, 6, 2, sea);
    r(x - 3, 32, 8, 1, stone);
  } else {
    box(x - 5, 36, 13, 7, ochre);
    if (base === 'Wool') {
      for (let j = 0; j < 3; j++) oval(x - 2 + j * 2, 34, 3, 3, j % 2 ? linen : cream);
    } else if (base === 'Egg') {
      for (let j = 0; j < Math.min(count, 3); j++) {
        oval(x - 2 + j * 3, 35, 2, 3, edge);
        oval(x - 2 + j * 3, 35, 1, 2, glint);
      }
    } else {
      pickFruit(t, name, x - 2, 36);
      if (count > 1) pickFruit(t, name, x + 3, 35);
    }
    r(x - 4, 37, 11, 2, sand);
    r(x - 4, 40, 11, 1, edge);
    dot(x + 4, 39, cream);
  }
}
