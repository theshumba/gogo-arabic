// Adila's story can be read from either side of the cloudbank.
// The one red basket travelling on a high line is the link between addresses.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter, rolls } from '../../art/craft/details.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { folio, table, stands } from './folio.js';
import { sitting } from './twilight.js';
import { caseBox, peg } from './wadi.js';
import { wheel } from './hedgerow.js';
import {
  frost,
  fog,
  lookout,
  wall,
  drip,
  lit,
  roof,
  gable,
  spruce,
  living,
  step,
} from './cloudbank.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine } = threads;
function cradle(b, x, y, v = brick) {
  const { l, r, d } = b;
  for (let s of [-1, 1]) l(x, y, x + 14 * s, y + 14, walnut);
  r(x - 2, y - 3, 5, 5, ink);
  r(x - 1, y - 2, 3, 3, gilt);
  r(x - 15, y + 13, 31, 5, ink);
  r(x - 13, y + 17, 27, 13, ink);
  r(x - 14, y + 14, 29, 3, straw);
  r(x - 12, y + 17, 25, 11, cedar);
  for (let j = 0; j < 23; j += 5) r(x - 11 + j, y + 18, 2, 9, oak);
  braid(b, x - 12, y + 19, 25, v, ochre);
  d(x, y + 26, ivory);
}
function chimneys(b, x, y, n, v, day) {
  const { r, d } = b,
    m = frost(day);
  for (let k = 0; k < n; k++) {
    const xx = x + k * 24,
      bot = y - (k % 2) * 5;
    r(xx, bot - 11, 20, 12, m.rock[0]);
    r(xx + 1, bot - 10, 18, 10, m.rock[2]);
    r(xx + 4, bot - 17, 4, 7, ink);
    r(xx + 5, bot - 16, 2, 5, timber);
    for (let j = 0; j < 14; j += 5) {
      r(xx + 3 + j, bot - 7, 3, 4, day ? v[2] : gilt);
      d(xx + 3 + j, bot - 7, ivory);
    }
    for (let i = -1; i <= 20; i++) {
      const top = bot - 17 + Math.floor(Math.abs(i - 10) * 0.57);
      r(xx + i, top, 1, bot - 9 - top, v[1]);
      r(xx + i, top, 1, 2, m.snow[4]);
    }
  }
}
function lower(b, t, j, day) {
  lookout(b, t, day, 1);
  chimneys(b, 88, 50, 7, indigo, day);
  fog(b, 45 + j * 2, day, 2);

  // The painted landing at the foot of a stair that vanishes in mist.
  for (let i = 0; i < 6; i++) step(b, 150 - i * 4, 53 + 6 * i, 44 + i * 7, day);
  fog(b, 41 - j, day, 0, true);
  gable(b, 27, 84, 71, pine, day);
  gable(b, 259, 79, 73, mulberry, day);
  for (let x of [119, 221]) {
    wall(b, x, 40, 14, 47, day, true);
    b.r(x + 3, 45, 8, 36, brick[1]);
    b.r(x + 5, 49, 4, 28, brick[2]);
    sitting.light(b, x + 7, 33, brick);
    b.gem(x + 7, 65, 4, ochre[3]);
  }
  for (let i = 0; i <= 94; i++) {
    const h = 24 + Math.round(Math.sin((i * Math.PI) / 94) * 7);
    b.r(130 + i, h, 1, 2, ink);
    b.d(130 + i, h, straw);
    if (i % 9 === 1) b.r(130 + i, h + 2, 3, 4 + (i % 5), brick[2]);
  }
  for (let x of [16, 318]) spruce(b, x, 106, 48, day);
}
function lane(b, t, j, day) {
  lookout(b, t, day, 0);
  fog(b, 40 - j * 3, day, 2);
  wall(b, 20, 42, 185, 45, day);
  roof(b, 21, 33, 184, 22, brick, day);
  b.r(28, 50, 168, 30, ink);
  b.r(31, 52, 161, 26, walnut);
  table(b, 31, 69, 162, 17, lagoon);
  for (let x of [43, 74, 105, 136, 167]) {
    b.r(x, 52, 1, 8, oak);
    b.oval(x, 60, 7, 4, cedar);
    b.oval(x, 59, 5, 3, straw);
    sitting.basket(b, x + 2, 74, brick);
  }
  for (let x of [26, 191]) {
    b.r(x, 42, 6, 47, timber);
    b.r(x, 43, 2, 44, oak);
    sitting.light(b, x + 3, 54, pine);
  }
  b.l(205, 17, 346, 7, ink);
  b.l(205, 18, 346, 8, straw);
  const xx = 221 + j * 30;
  cradle(b, xx, 17 - j * 2);
  b.r(341, 6, 5, 81, ink);
  b.r(342, 8, 2, 75, timber);
  b.r(201, 14, 5, 75, ink);
  b.r(201, 15, 3, 72, cedar);
  wheel(b, 204, 17, 10, j, brick);
  wall(b, 248, 71, 104, 18, day, true);
  for (let x of [248, 290, 332]) peg(b, x, 71, indigo);
  caseBox(b, 9, 122, lagoon, 62);
  letter(b, 27, 101, plum);
}
function summit(b, t, j, day) {
  lookout(b, t, day, 4);
  chimneys(b, 97, 70, 7, brick, day);
  fog(b, 69 - j * 2, day, 3);
  // Two slits look into the same moving bank. One opens as the other closes.
  for (let i = 0; i < 2; i++) {
    const x = i === 0 ? 24 : 255,
      v = i === 0 ? indigo : pine;
    wall(b, x, 22, 73, 64, day);
    roof(b, x - 2, 17, 77, 12, v, day);
    lit(b, x + 10, 29, 52, 37, v, day);
    const split = (i ? 3 - j : j) * 6 + 3;
    for (let a of [x + 12, x + 60 - split]) {
      b.r(a, 31, split, 33, v[0]);
      b.r(a + 1, 32, split - 1, 31, v[2]);
      for (let y = 34; y < 62; y += 5) b.r(a + 1, y, split - 2, 2, v[1]);
    }
    b.r(x + 9, 70, 56, 10, walnut);
    braid(b, x + 10, 73, 54, v, ochre);
  }
  wall(b, 94, 84, 165, 6, day, true);
  for (let x of [8, 342]) spruce(b, x, 121, 64, day);
}
function lift(b, t, j, day) {
  lookout(b, t, day, 2);
  fog(b, 67 - j, day, 1);
  for (let [x, y, v] of [
    [25, 39, brick],
    [267, 16, lagoon],
  ]) {
    wall(b, x, y + 28, 64, 90 - y - 28, day, true);
    for (let z of [x + 1, x + 57]) {
      b.r(z, y - 4, 7, 35, ink);
      b.r(z + 1, y - 3, 5, 32, cedar);
      b.r(z + 1, y, 2, 30, straw);
    }
    b.r(x - 2, y - 1, 68, 5, walnut);
    b.r(x - 2, y - 2, 68, 3, oak);
    wheel(b, x + 31, y + 11, 15, j, v);
  }
  for (let x = 57; x <= 298; x++) {
    const h = Math.round(38 - (x - 57) * 0.093 + Math.sin(((x - 57) * Math.PI) / 241) * 12);
    b.r(x, h, 1, 2, ink);
    b.d(x, h, straw);
    b.r(x, h + 8, 1, 1, walnut);
  }
  const x = 91 + j * 54;
  cradle(b, x, Math.round(38 - (x - 57) * 0.093 + Math.sin(((x - 57) * Math.PI) / 241) * 12));
  for (let x of [9, 330]) spruce(b, x, 97, 34, day);
  caseBox(b, 261, 118, pine, 67);
  rolls(b, 289, 101, brick);
}
function perch(b, t, j, day) {
  lookout(b, t, day, 5);
  fog(b, 52 + j * 2, day, 3);
  for (let x of [0, 249]) {
    wall(b, x, 64, 103, 26, day, true);
    spruce(b, x + 20, 62, 45, day);
    spruce(b, x + 86, 62, 32, day);
  }
  wall(b, 78, 80, 195, 9, day);
  for (const x of [92, 258]) {
    wall(b, x - 4, 24, 10, 58, day, true);
    sitting.light(b, x + 1, 28, brick);
  }
  b.r(92, 14, 166, 6, ink);
  b.r(93, 15, 164, 3, timber);
  drip(b, 88, 11, 176, day);
  // Half a message on each cloth. The middle gap closes over four nights.
  for (let k = 0; k < 2; k++) {
    const x = k ? 213 - j * 12 : 103 + j * 12,
      v = k ? brick : indigo;
    b.r(x, 17, 2, 12, ink);
    b.r(x + 32, 17, 2, 12, ink);
    b.r(x - 2, 25, 38, 37, ink);
    b.r(x - 1, 26, 36, 35, v[1]);
    b.r(x + 1, 27, 32, 33, v[2]);
    braid(b, x + 1, 53, 32, v, ochre);
    for (let dx = 0; dx < 12; dx++) {
      const h = Math.round(Math.sqrt(144 - dx * dx));
      const at = k ? x - 1 + dx : x + 35 - dx;
      b.r(at, 40 - h, 1, 2 * h, gilt);
      if (dx < 9) {
        const r = Math.round(Math.sqrt(81 - dx * dx));
        b.r(at, 40 - r, 1, 2 * r, v[1]);
      }
    }
  }
}
function bookend(b, t, j, day) {
  lookout(b, t, day, 3);
  chimneys(b, 117, 62, 5, pine, day);
  fog(b, 66, day, j);
  const x = 142 + j * 20;
  b.l(87, 35, 261, 24, shade);
  cradle(b, x, 35 - Math.round(((x - 93) * 11) / 164));
  living(b, day, 89, 173, pine);
  for (let [x, v] of [
    [6, indigo],
    [270, brick],
  ]) {
    stands(b, x + 6, 34, 8, v);
    table(b, x, 71, 75, 19, v);
    letter(b, x + 15, 69, v);
    rolls(b, x + 39, 74, v);
    caseBox(b, x, 124, v, 71);
  }
}
export const { composition, scene } = folio(
  'mist',
  ['Adila', 210],
  [
    ['The stair lost in cloud', lower, 'stone', [116, 24, 120, 65]],
    ['Parcels for a village in a story', lane, 'stone', [21, 10, 189, 79]],
    ['Two windows in a cloud', summit, 'wood', [17, 8, 324, 78]],
    ['The red basket', lift, 'wood', [21, 13, 311, 69]],
    ['Two halves of a sign', perch, 'stone', [83, 6, 180, 79]],
    ['Post for both villages', bookend, 'wood', [87, 4, 181, 84]],
  ],
  { hills: true, mats: [brick, lagoon, plum, pine, indigo, mulberry], trim: ochre, sealed: true }
);
