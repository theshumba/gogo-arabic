// The same eight nights remembered from three jobs. The striped blanket,
// the grain scales and a provision cart meet by the shared winter table.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, textile, letter } from '../../art/craft/details.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { folio, table, lantern } from './folio.js';
import { sitting } from './twilight.js';
import { caseBox, cup } from './wadi.js';
import { wheel, rails } from './hedgerow.js';
import { frost, lookout, wall, drip, gable, spruce, living, step } from './cloudbank.js';
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine } = threads;
function flakes(b, j) {
  for (let i = 0; i < j * 24 + 15; i++) {
    const x = b.rand(352),
      y = b.rand(84);
    b.r(x, y, 1, 1 + (i % 2), ivory, 0.8);
  }
}
function bed(b, x, y, v) {
  const { r, oval } = b;
  oval(x + 18, y + 40, 18, 4, ink, 0.4);
  r(x, y, 30, 43, ink);
  r(x + 2, y + 1, 26, 40, cedar);
  r(x + 2, y + 3, 26, 34, ivory);
  r(x + 4, y + 4, 21, 9, oak);
  r(x + 5, y + 4, 19, 8, gilt);
  r(x + 5, y + 4, 17, 6, ivory);
  textile(b, x + 1, y + 14, 28, 25, v, ochre);
  r(x, y + 38, 30, 6, ink);
  r(x + 1, y + 39, 28, 3, timber);
  r(x + 1, y + 38, 28, 2, oak);
}
function dormitory(b, t, j, day) {
  lookout(b, t, day, 0);
  flakes(b, j);
  living(b, day, 98, 156, mulberry);
  for (const x of [8, 268]) {
    for (let k = 0; k < 2; k++) bed(b, x + 41 * k, 48, k ? brick : pine);
    lantern(b, x + 36, 24, plum);
    table(b, x + 3, 113, 68, 16, plum);
    cup(b, x + 26, 116, pine);
    sitting.pottery(b, x + 52, 116, indigo);
  }
  // The three turned-down blankets leave one place ready for the late visitor.
  for (let i = 0; i <= j; i++) {
    const x = [23, 64, 283, 324][i];
    sitting.roll(b, x - 12, 72, plum, 23);
  }
}
function sled(b, x, y, v, j) {
  const { r, l } = b;
  for (let c of [x + 16, x + 63]) {
    r(c - 4, y - 22, 6, 20, ink);
    r(c - 3, y - 21, 3, 16, cedar);
  }
  r(x - 3, y - 5, 84, 5, ink);
  r(x - 4, y - 6, 84, 3, straw);
  l(x - 6, y - 4, x - 13, y - 11, ink);
  l(x - 6, y - 5, x - 13, y - 12, straw);
  r(x, y - 22, 79, 10, ink);
  r(x + 1, y - 21, 77, 7, cedar);
  braid(b, x + 2, y - 20, 75, v, ochre);
  for (let h = 0; h <= j; h++)
    sitting.roll(b, x + 6 + h * 16, y - 26, [plum, brick, pine, indigo][h], 26);
}
function snowbound(b, t, j, day) {
  lookout(b, t, day, 1);
  gable(b, 31, 85, 92, plum, day);
  for (let i = 0; i < 3; i++) step(b, 52 - i * 4, 86 + i * 6, 48 + i * 9, day);
  for (let x of [6, 144, 311, 340]) spruce(b, x, 84, 42 + (x % 19), day);
  rails(b, 151, 80, 184, pine, 6, 21);
  sled(b, 196, 80, brick, j);
  flakes(b, j);
  for (let x = 0; x < 352; x += 11) {
    const h = Math.max(1, Math.round(Math.sin(x * 0.04) * 4) + j * 3);
    b.oval(x, 89, 19, h + 4, frost(day).snow[3]);
    b.oval(x, 86, 15, h, frost(day).snow[4]);
  }
}
function sack(b, x, y, v) {
  const { oval, r } = b;
  oval(x + 2, y, 14, 3, ink, 0.4);
  oval(x, y - 10, 11, 12, ink);
  oval(x, y - 10, 10, 11, timber);
  oval(x - 2, y - 11, 8, 10, oak);
  oval(x - 5, y - 12, 4, 7, straw);
  r(x - 7, y - 23, 14, 5, ink);
  r(x - 6, y - 22, 12, 3, gilt);
  r(x - 6, y - 18, 12, 3, v[2]);
  b.gem(x, y - 8, 3, v[2]);
}
function scale(b, x, y, d) {
  const { r, l, oval, gem } = b;
  r(x - 4, y - 53, 9, 55, ink);
  r(x - 3, y - 52, 6, 50, timber);
  r(x - 2, y - 52, 2, 50, oak);
  r(x - 20, y - 4, 40, 6, ink);
  r(x - 19, y - 3, 38, 3, cedar);
  for (let h = 0; h < 4; h++)
    l(x - 48, y - 43 - d + h, x + 48, y - 43 + d + h, h === 1 ? straw : walnut);
  gem(x, y - 42, 5, ink);
  gem(x, y - 42, 3, gilt);
  for (let sign of [-1, 1]) {
    const xx = x + sign * 46,
      yy = y - 42 + d * sign;
    for (let i of [-1, 1]) {
      l(xx, yy, xx + i * 15, yy + 25, ink);
      l(xx, yy + 1, xx + i * 15, yy + 26, straw);
    }
    oval(xx, yy + 27, 17, 6, ink);
    oval(xx, yy + 26, 16, 5, cedar);
    oval(xx, yy + 25, 16, 3, gilt);
    oval(xx, yy + 24, 14, 2, sign < 0 ? walnut : ivory);
    if (sign < 0)
      for (let i = 0; i < 3; i++) {
        r(xx - 9 + i * 7, yy + 17, 5, 7, ink);
        r(xx - 9 + i * 7, yy + 17, 3, 6, lagoon[2]);
      }
  }
}
function scales(b, t, j, day) {
  lookout(b, t, day, 3);
  living(b, day, 207, 124, brick);
  table(b, 16, 64, 160, 20, lagoon);
  scale(b, 93, 66, [4, -2, 3, 0][j]);
  for (let i = 0; i < 5; i++) sack(b, 210 + i * 27, 84, i === 2 ? brick : plum);
  caseBox(b, 20, 123, pine, 55);
  letter(b, 43, 102, brick);
}
function storehouse(b, t, j, day) {
  lookout(b, t, day, 4);
  wall(b, 43, 18, 217, 72, day, true);
  b.r(62, 26, 179, 60, ink);
  b.r(65, 28, 173, 58, walnut);
  for (let i = 0; i < 2; i++) {
    const y = 54 + i * 28;
    b.r(62, y, 178, 4, oak);
    for (let n = 0; n < 7 - (i ? j : 0); n++) sack(b, 78 + 24 * n, y, i ? lagoon : brick);
  }
  for (let x of [40, 252]) {
    b.r(x, 14, 9, 73, ink);
    b.r(x + 2, 15, 4, 71, cedar);
    sitting.light(b, x + 4, 47, pine);
  }
  drip(b, 33, 10, 236, day);
  spruce(b, 303, 89, 63, day);
  caseBox(b, 271, 125, pine, 61);
  sack(b, 311, 107, indigo);
  flakes(b, j);
}
function kitchen(b, t, j, day) {
  lookout(b, t, day, 2);
  living(b, day, 18, 110, indigo);
  b.r(140, 20, 143, 59, ink);
  b.r(144, 22, 135, 53, walnut);
  for (let x = 151; x < 275; x += 18) {
    b.r(x, 23, 1, 20, ink);
    b.oval(x, 46, 4 + (x % 3), 5, ink);
    b.oval(x, 45, 3 + (x % 3), 4, oak);
  }
  table(b, 134, 69, 161, 19, brick);
  for (let i = 0; i < 4; i++) {
    const x = 157 + i * 35;
    b.oval(x, 70, 16, 5, ink);
    b.oval(x, 69, 15, 4, ivory);
    if (i <= j) {
      b.oval(x, 67, 10, 4, walnut);
      b.oval(x, 65, 9, 4, oak);
      b.oval(x, 64, 8, 3, straw);
      b.l(x - 3, 62, x - 5, 65, cedar);
      b.l(x + 3, 62, x + 1, 65, cedar);
    }
  }
  table(b, 16, 112, 57, 18, plum);
  sitting.pottery(b, 44, 115, brick);
  lantern(b, 316, 35, brick);
}
function feast(b, t, j, day) {
  lookout(b, t, day, 0);
  flakes(b, 3 - j);
  for (let [x, v] of [
    [8, pine],
    [274, brick],
  ])
    gable(b, x, 83, 67, v, day);
  table(b, 93, 67, 169, 21, plum);
  for (let x of [111, 136, 216, 241]) {
    cup(b, x, 71, pine);
    b.oval(x, 76, 9, 2, gilt);
  }
  for (let x of [111, 135, 217, 241]) sitting.roll(b, x - 12, 89, mulberry, 22);
  b.oval(177, 65, 19, 10, ink);
  b.oval(177, 64, 17, 9, pine[1]);
  b.oval(177, 60, 18, 5, ink);
  b.oval(177, 59, 16, 3, straw);
  for (let i = 0; i < 5; i++)
    b.oval(174 + Math.round(Math.sin(i + j) * 4), 54 - i * 5, 4 + i, 2 + i, ivory, 0.33);
  lantern(b, 148, 31, brick);
  lantern(b, 207, 33, pine);
  for (const [x, v] of [
    [25, brick],
    [301, pine],
  ]) {
    wheel(b, x, 117, 12, j, v);
    wheel(b, x + 24, 117, 12, j, v);
    b.r(x - 13, 101, 50, 9, walnut);
    braid(b, x - 12, 102, 48, v, ochre);
  }
}
const hosts = [
  ['Hana', 176],
  ['Fawzi', 188],
  ['Lubna', 191],
].flatMap((pair) => Array(8).fill(pair));
export const { composition, scene } = folio(
  'winters',
  hosts,
  [
    ['A place left warm', dormitory, 'wood', [4, 45, 344, 49]],
    ['A sledge for blankets', snowbound, 'stone', [181, 44, 110, 39]],
    ['How much bread?', scales, 'wood', [13, 7, 157, 80]],
    ['The shelves before dawn', storehouse, 'stone', [32, 8, 238, 79]],
    ['Four plates for supper', kitchen, 'wood', [132, 25, 165, 64]],
    ['All three at the table', feast, 'stone', [91, 39, 171, 52]],
  ],
  { hills: true, mats: [plum, brick, lagoon, mulberry, pine, brick], trim: ochre }
);
