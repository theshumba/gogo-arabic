// A hearth kept in turn. The stone circle returns at different heights,
// sizes and times of day. The last scene looks back at the empty ground.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { textile, braid, rolls, letter } from '../../art/craft/details.js';
import { post, flags, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
import { folio, table, lantern, arch } from './folio.js';
import { pile } from './hedgerow.js';
import {
  dunes,
  cliff,
  flier,
  caseBox,
  tea,
  cup,
  camp,
  hearth,
  track,
  rush,
  fabrics,
  peg,
} from './wadi.js';
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, indigo, mulberry, pine, lagoon, olive } = threads;
function ring(b, t, j, day) {
  const { r, oval } = b;
  dunes(b, t, day, 5);
  for (let i = 0; i < 6; i++) {
    const x = 28 + i * 59,
      y = 69 - ((i * 10) % 12);
    camp(b, x, y, fabrics[i]);
    if (i === j) sitting.light(b, x, y - 4, brick);
  }
  for (let x of [32, 271]) {
    textile(b, x, 95, 57, 25, brick, ochre);
    sitting.roll(b, x + 4, 89, indigo, 46);
    sitting.roll(b, x + 8, 83, plum, 40);
  }
  oval(176, 78, 59, 11, ink, 0.47);
  for (let k = 0; k < 10; k++) {
    const a = (k * Math.PI) / 5,
      x = 176 + Math.round(52 * Math.cos(a)),
      y = 76 + Math.round(10 * Math.sin(a));
    oval(x, y, 11, 3, ink);
    r(x - 8, y - 2, 17, 4, t.wall[1]);
    r(x - 8, y - 3, 14, 2, t.wall[4]);
  }
  hearth(b, 176, 75, j, day);
}
function ovens(b, t, j, day) {
  const { r, oval, rand } = b;
  sitting.wall(b, 0, 0, 352, 92, t, mulberry);
  for (const [i, x] of [46, 176, 306].entries()) {
    const a = i === 1 ? 52 : 32,
      y = i === 1 ? 50 : 57;
    r(x - a, y, a * 2, 92 - y, t.brick[1]);
    oval(x, y, a, a - 5, ink);
    oval(x, y, a - 1, a - 6, t.brick[2]);
    for (let j = 0; j < 11; j++) {
      const k = (Math.PI * j) / 10;
      oval(
        x + Math.round((a - 6) * Math.cos(k)),
        y - Math.round((a - 12) * Math.sin(k)),
        6,
        5,
        t.brick[1]
      );
      oval(
        x - 1 + Math.round((a - 6) * Math.cos(k)),
        y - 1 - Math.round((a - 12) * Math.sin(k)),
        5,
        4,
        t.wall[3]
      );
    }
    const w = a - 14;
    r(x - w, y, w * 2, 88 - y, ink);
    oval(x, y, w, w - 5, ink);
    r(x - a - 2, 86, 2 * a + 4, 7, walnut);
    r(x - a - 2, 86, 2 * a + 4, 2, oak);
    if (i === 1) hearth(b, x, 77, j, day);
    else
      for (let m = 0; m <= j; m++) {
        const u = x + (m % 2 ? 7 : -7),
          v = 79 - Math.floor(m / 2) * 9;
        oval(u, v, 9, 4, timber);
        oval(u - 1, v - 1, 8, 3, straw);
        for (let k = 0; k < 4; k++) b.d(u + rand(10) - 5, v + rand(4) - 2, cedar);
      }
  }
  for (let x of [97, 255]) lantern(b, x, 38, brick);
  for (let x of [16, 262]) {
    table(b, x, 100, 73, 22, brick);
    sitting.basket(b, x + 21, 104, true);
    sitting.basket(b, x + 52, 104, true);
  }
}
function wall(b, t, j, day) {
  const { r, d } = b;
  dunes(b, t, day, 3);
  for (let x of [-2, 240]) {
    sitting.wall(b, x, 0, 114, 94, t, pine);
    arch(b, x + 56, 49, 32, 43, t.wall, plum);
    table(b, x + 33, 69, 45, 19, plum);
    tea(b, x + 56, 72, brick);
    for (let i = 0; i < 4; i++) cup(b, x + 37 + 12 * i, 73, linen);
    lantern(b, x + 56, 37, ochre, 18);
  }
  for (let x of [112, 240]) post(b, x, 4, 89, ochre);
  flags(b, 112, 6, 128, 10, pine, brick);
  track(b, 143, 72, 155, 89, -13);
  hearth(b, 183, 81, j, day);
  for (let i = 0; i <= j; i++) {
    const x = 112 + i * 12;
    r(x, 88, 7, 4, brick[0]);
    d(x + 1, 89, gilt);
  }
  for (let x of [14, 266]) {
    caseBox(b, x, 125, brick, 68);
    sitting.roll(b, x + 7, 105, plum, 55);
  }
}
function rain(b, t, j, day) {
  const { r, l, oval, rand } = b;
  dunes(b, t, day, 4);
  for (let k = 0; k < 10; k++) {
    const x = rand(352),
      y = rand(17);
    oval(x, y, 23 + rand(45), rand(12) + 6, t.sky[0]);
  }
  r(0, 0, 352, 144, indigo[0], 0.22);
  for (let x of [51, 302]) {
    oval(x, 96, 43, 7, t.pool[0]);
    oval(x, 95, 40, 6, t.pool[2]);
    for (let i = 0; i < 18; i++) r(x - 29 + rand(51), 92 + rand(6), 8, 1, t.pool[4]);
  }
  for (let i = 0; i < 142; i++) {
    const x = rand(352),
      y = rand(90);
    if (x > 90 && x < 258) continue;
    l(x, y, x - 3, y + 7, t.pool[4], 0.64);
  }
  for (let x of [85, 236]) {
    r(x, 27, 33, 65, ink);
    for (let i = 0; i < 5; i++) {
      r(x + 1 + i * 6, 28, 5, 63, plum[1]);
      r(x + 2 + i * 6, 28, 2, 63, plum[2]);
    }
    braid(b, x, 71, 33, brick, ochre);
  }
  flier(b, 79, 7, 196, 83, indigo, linen, 2);
  hearth(b, 176, 80, j, day);
  for (let x of [21, 264]) pile(b, x, 126, 65, 2);
}
function relief(b, t, j, day) {
  const { r, oval, l, d } = b;
  dunes(b, t, day, 1);
  cliff(b, t, -3, 68, 99, 49, 13);
  cliff(b, t, 265, 70, 91, 36, -12);
  for (let i = 0; i < 6; i++) camp(b, i * 61 + 24, 79, fabrics[i]);
  const x = 176;
  for (let v of [-1, 1])
    for (let n = 0; n < 4; n++) l(x + v * 42 + n, 85, x + v * 5 + n, 22, n === 1 ? oak : walnut);
  r(155, 28, 42, 5, ink);
  r(157, 28, 38, 2, straw);
  r(x, 29, 1, 19, ink);
  l(x, 45, x - 13, 57, ink);
  l(x, 45, x + 13, 57, ink);
  hearth(b, x, 79, j, day);
  oval(x, 61, 17, 11, ink);
  oval(x, 61, 15, 9, timber);
  oval(x - 3, 59, 10, 7, cedar);
  r(x - 19, 52, 38, 6, ink);
  r(x - 17, 53, 34, 2, straw);
  for (let i = 0; i < 6; i++) d(x - 11 + i * 4, 62, gilt);
  for (let [x, v] of [
    [12, brick],
    [262, lagoon],
  ]) {
    table(b, x, 97, 78, 27, v);
    tea(b, x + 17, 100, v);
    for (let k = 0; k <= j; k++) cup(b, x + 34 + k * 11, 100, ochre);
  }
}
function empty(b, t, j, day) {
  const { r, oval, d, rand } = b;
  dunes(b, t, day, 0, 36, 298);
  if (!day) for (let i = 0; i < 4; i++) camp(b, 28 + i * 97, 65, i % 2 ? plum : lagoon);
  for (let i = 0; i < 8; i++) {
    const x = 17 + 44 * i;
    if (day) {
      r(x, 78, 12, 2, t.wall[1]);
      d(x + 6, 78, t.wall[4]);
    } else peg(b, x, 90, brick, 15);
  }
  track(b, 262, 103, 244, 60, 19);
  oval(176, 83, 44, 9, ink, 0.7);
  if (day) {
    oval(176, 81, 39, 7, walnut);
    oval(176, 81, 31, 6, ink);
    for (let i = 0; i < 56; i++) {
      const x = 152 + rand(48),
        y = 77 + rand(8);
      r(x, y, rand(6) + 1, 1, i % 2 ? ivory : t.wall[1], 0.52);
    }
  } else hearth(b, 176, 81, j, false);
  for (let x of [13, 274]) {
    if (!day) {
      caseBox(b, x, 123, lagoon, 64);
      if (x === 13) letter(b, x + 28, 103, brick);
      else rolls(b, x + 28, 106, brick);
    } else track(b, x + 10, 133, x + 39, 85, -6);
    rush(b, t, x + 10, 93, 4);
  }
}
export const { composition, scene } = folio(
  'embers',
  ['Khalida', 167],
  [
    ['The circle of families', ring, 'sand', [112, 38, 126, 51]],
    ['The bread ovens', ovens, 'stone', [120, 2, 112, 88]],
    ['A hearth in the gate', wall, 'sand', [107, 4, 136, 86]],
    ['Shelter in the rain', rain, 'sand', [78, 5, 196, 88]],
    ['The pot at the last stop', relief, 'sand', [129, 21, 95, 69]],
    ['What the sand kept', empty, 'sand', [131, 42, 90, 51]],
  ],
  { hills: true, mats: [indigo, mulberry, olive, plum, pine, lagoon], trim: ochre }
);
