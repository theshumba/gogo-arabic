// A year measured by the bench of waiting visitors and the sapling.
// People who cannot use words can arrange the same coloured cups and tiles.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter, rolls } from '../../art/craft/details.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { folio, table, lantern, book, stands } from './folio.js';
import { sitting } from './twilight.js';
import { caseBox, cup } from './wadi.js';
import { verge, box, tree } from './hedgerow.js';
import { lookout, wall, lit, roof, spruce, living, step } from './cloudbank.js';
const { ink, walnut, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine, olive } = threads;
const objects = [brick, pine, indigo, mulberry];
function sapling(b, x, y, j) {
  const { l, r, oval } = b;
  if (j < 4) {
    for (let i = -2; i < 3; i++) l(x + i, y, x + i + 3, y - 38, i < 0 ? walnut : oak);
    for (let [i, w] of [-9, 13, -11, 12, 2].entries()) {
      const yy = y - 24 - i * 4;
      l(x + 2, y - 10 - 5 * i, x + w, yy, walnut);
      oval(x + w, yy, 6, 7, pine[0]);
      oval(x + w - 1, yy - 1, 5, 6, pine[2]);
      oval(x + w - 3, yy - 3, 2, 3, pine[3]);
    }
    r(x - 4, y - 13, 9, 3, brick[2]);
    r(x + 4, y - 14, 4, 3, straw);
  } else tree(b, x, y, olive, brick);
}
function courtyard(b, t, j, day, n) {
  const spring = n > 20;
  lookout(b, t, day, 4, !spring);
  wall(b, 0, 41, 352, 45, day, !spring);
  for (let x of [17, 108, 211, 302]) lit(b, x, 52, 32, 22, pine, day);
  for (let x of [58, 257]) {
    wall(b, x, 24, 37, 62, day);
    roof(b, x, 22, 37, 15, pine, day, !spring);
    sitting.light(b, x + 19, 44, pine);
    b.r(x + 12, 56, 13, 28, ink);
    b.r(x + 14, 58, 9, 26, walnut);
  }
  step(b, 0, 84, 352, day);
  sapling(b, 175, 90, spring ? 4 : j);
  if (spring) verge(b, 115, 87, 120, olive, plum);
  for (let x of [14, 266]) {
    table(b, x, 102, 71, 16, pine);
    sitting.roll(b, x + 8, 97, pine, 54);
    if (spring) {
      book(b, x + 34, 100, brick, j);
      letter(b, x + 49, 99, pine);
    } else for (let k = 0; k <= j; k++) cup(b, x + 10 + k * 16, 98, objects[k]);
  }
}
function tiles(b, x, y, j) {
  const { gem, r } = b;
  for (let k = 0; k < 4; k++) {
    const v = objects[k],
      z = x + k * 30;
    r(z, y, 27, 29, ink);
    r(z + 2, y + 2, 23, 25, k <= j ? v[2] : walnut);
    for (let q = 0; q <= k; q++) gem(z + 13 - 3 * k + q * 6, y + 14, 2, k <= j ? ivory : oak);
  }
}
function records(b, t, j, day) {
  lookout(b, t, day, 0, false);
  living(b, day, 168, 93, pine);
  tiles(b, 18, 12, j);
  table(b, 6, 70, 145, 23, pine);
  for (let k = 0; k < 4; k++) sitting.pottery(b, 32 + 30 * k, 74, objects[k]);
  for (let i = 0; i < 3; i++) stands(b, 273, 34 + i * 23, 9, pine);
  caseBox(b, 289, 123, indigo, 42);
  lantern(b, 152, 34, lagoon);
}
function taps(b, t, j, day) {
  lookout(b, t, day, 2, false);
  living(b, day, 19, 106, plum);
  b.r(143, 12, 188, 55, ink);
  b.r(145, 14, 184, 51, walnut);
  for (let i = 0; i < 6; i++) {
    const a = 159 + i * 31;
    b.r(a, 12, 2, 26, oak);
    b.r(a + 1, 15, 1, 15, straw);
    b.oval(a, 34, 10, 11, ink);
    b.oval(a, 33, 9, 10, oak);
    b.oval(a, 32, 8, 8, gilt);
    b.oval(a, 31, 6, 7, objects[(j + i) % 4][2]);
    b.d(a - 2, 28, ivory);
  }
  table(b, 134, 66, 204, 23, brick);
  for (let k = 0; k <= j; k++) {
    cup(b, 158 + k * 38, 70, objects[k]);
    b.oval(170 + k * 38, 69, 5, 2, straw);
  }
  sitting.basket(b, 313, 71, true);
  lantern(b, 124, 27, brick);
  for (let x of [21, 58, 97]) sitting.basket(b, x, 95, true);
}
function sheet(b, t, j, day) {
  lookout(b, t, day, 3, false);
  wall(b, 0, 61, 352, 27, day);
  for (let i = 0; i < 11; i++) {
    const a = 144 + i * 16;
    b.r(a, 24, 13, 48, walnut);
    for (let k = 0; k < 4; k++) {
      b.r(a + 2, 25 + k * 11, 9, 9, k <= j ? ivory : oak);
      if (k <= j) b.gem(a + 6, 29 + k * 11, 2, objects[k][1]);
    }
  }
  for (let y of [20, 69]) {
    b.r(131, y, 202, 6, ink);
    b.r(132, y + 1, 200, 2, oak);
    braid(b, 133, y, 198, pine, ochre);
  }
  tree(b, 47, 96, olive, brick);
  table(b, 78, 78, 68, 15, pine);
  rolls(b, 87, 80, pine);
  letter(b, 115, 78, brick);
}
function tracks(b, t, j, day) {
  lookout(b, t, day, 1);
  for (let k = 0; k < 3; k++) spruce(b, 16 + k * 23, 92, k === 1 ? 61 : 42, day);
  table(b, 73, 65, 201, 22, pine);
  for (let k = 0; k < 4; k++) {
    box(b, 82 + 47 * k, 65, 39, objects[k]);
    if (k <= j) {
      sitting.roll(b, 85 + 47 * k, 38, objects[k], 31);
      letter(b, 95 + 47 * k, 48, brick);
    }
  }
  for (let x of [281, 308, 335]) spruce(b, x, 94, x === 308 ? 81 : 56, day);
  caseBox(b, 266, 128, pine, 54);
}
export const { composition, scene } = folio(
  'apprentice',
  ['Anwar', 181],
  [
    ['The tree beside the bench', courtyard, 'stone', [152, 42, 51, 52]],
    ['The room of four colours', records, 'wood', [11, 11, 129, 68]],
    ['A tap on the pan', taps, 'wood', [143, 12, 188, 55]],
    ['The page on the wall', sheet, 'stone', [131, 20, 202, 55]],
    ['Bundles at the upper shelter', tracks, 'stone', [71, 34, 205, 54]],
    ['A year of listening', courtyard, 'stone', [125, 6, 112, 84]],
  ],
  { hills: true, mats: [pine, lagoon, brick, mulberry, indigo, pine], trim: ochre }
);
