// The questions in Mariam's tale move between a model ridge and the pass.
// The guide's pupil leaves a white strip on every marker that points home.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, rolls } from '../../art/craft/details.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { folio, table, lantern, closed } from './folio.js';
import { sitting } from './twilight.js';
import { caseBox, flier } from './wadi.js';
import { rails, post } from './hedgerow.js';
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
const { ink, walnut, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine } = threads;
function arm(b, x, y, v, s = 1) {
  const { r, d } = b;
  for (let i = -4; i <= 31; i++) {
    const h = i < 26 ? 5 : 31 - i;
    r(x + i * s, y - h, 1, h * 2 + 1, ink);
    if (h > 0) r(x + i * s, y - h + 1, 1, h * 2 - 1, v[i === 0 ? 1 : 2]);
    if (h > 2) d(x + i * s, y - h + 1, v[4]);
  }
  b.gem(x + 4 * s, y, 2, straw);
  d(x + 4 * s, y, ivory);
  for (let j = 9; j < 23; j += 4) r(x + s * j, y - 2, 1, (j % 3) + 2, ivory);
}
function stick(b, x, y, j) {
  post(b, x, y, 61, ochre);
  arm(b, x, y - 46, brick, j === 1 ? -1 : 1);
  arm(b, x, y - 31, pine, j === 2 ? 1 : -1);
  if (j > 2) b.r(x - 4, y - 22, 9, 4, ivory);
}
function gap(b, t, j, day) {
  lookout(b, t, day, 1);
  for (const [i, x] of [0, 223].entries()) {
    wall(b, x, 45, 129, 46, day, true);
    const a = i ? x : x + 85;
    wall(b, a, 27, 44, 64, day);
    roof(b, a, 23, 44, 18, i ? pine : brick, day);
    lit(b, a + 12, 37, 20, 26, lagoon, day);
    for (let z of [0, 1, 2]) step(b, i ? a + 44 : a - 85, 63 + 7 * z, 85, day);
  }
  stick(b, 176, 86, j);
  for (const [x, h] of [
    [12, 74],
    [33, 45],
    [320, 64],
    [341, 75],
  ])
    spruce(b, x, 101, h, day);
}
function board(b, x, y, j) {
  const { r, d, oval, l } = b;
  r(x, y, 161, 70, ink);
  r(x + 2, y + 2, 157, 66, oak);
  r(x + 5, y + 5, 151, 60, walnut);
  r(x + 7, y + 6, 147, 56, straw);
  r(x + 7, y + 6, 147, 53, ivory);
  for (let k = 0; k < 4; k++) {
    const xx = x + 21 + 37 * k,
      yy = y + 32 - Math.round(Math.cos(1.8 * k) * 7);
    for (let z = 0; z < 13; z++) r(xx - z, yy - 13 + z, 1 + 2 * z, 1, z < 4 ? indigo[3] : cedar);
    l(xx, yy - 11, xx + 10, yy - 1, oak);
    oval(xx, yy + 6, 6, 3, lagoon[3]);
    d(xx, yy + 6, ivory);
    b.gem(xx, yy + 12, 2, k <= j ? brick[2] : gilt);
    if (k < j)
      l(xx + 2, yy + 13, xx + 35, y + 44 - Math.round(Math.cos(1.8 * (k + 1)) * 7), brick[2]);
  }
  braid(b, x + 4, y + 61, 153, lagoon, ochre);
}
function model(b, t, j, day) {
  lookout(b, t, day, 2);
  living(b, day, 211, 125, lagoon);
  board(b, 24, 6, j);
  table(b, 12, 73, 184, 20, lagoon);
  for (let k = 0; k < 4; k++) {
    const x = 36 + k * 44;
    closed(b, x - 14, 70, 25, indigo);
    if (k <= j) rolls(b, x - 6, 69, brick);
  }
  lantern(b, 196, 30, pine);
  caseBox(b, 284, 121, pine, 50);
}
function arrows(b, t, j, day) {
  lookout(b, t, day, 2);
  gable(b, 13, 86, 84, brick, day);
  for (let i = 0; i < 4; i++) {
    const x = 143 + i * 56,
      y = 87 - (i % 2) * 10;
    post(b, x, y, 54, ochre);
    arm(b, x, y - 44, i <= j ? pine : brick, i <= j ? -1 : 1);
    if (i <= j) b.r(x - 4, y - 29, 9, 4, ivory);
  }
  rails(b, 107, 91, 235, lagoon, 7, 20);
  for (let x of [14, 279]) {
    table(b, x, 104, 58, 17, pine);
    rolls(b, x + 19, 105, brick);
  }
}
function winds(b, t, j, day) {
  lookout(b, t, day, 4);
  fog(b, 65, day, j, true);
  for (let [x, h] of [
    [35, 52],
    [86, 59],
    [144, 72],
    [239, 59],
    [299, 54],
  ]) {
    post(b, x, 84, h, ochre);
    flier(b, x + 2, 86 - h, 32, 14, x < 80 + j * 58 ? brick : indigo, ochre, 1);
    sitting.light(b, x, 57, pine);
  }
  wall(b, 0, 78, 352, 15, day, true);
  stick(b, 184, 96, j);
}
function cairn(b, x, y, n, day, iv) {
  const { r, oval } = b,
    s = frost(day).rock;
  oval(x + 3, y, 19, 4, ink, 0.46);
  for (let k = 0; k < n; k++) {
    let w = 15 - 2 * k,
      xx = x + (k % 3) - 2,
      yy = y - k * 7;
    oval(xx, yy - 3, w, 5, ink);
    oval(xx, yy - 4, w - 1, 4, s[2]);
    oval(xx - 1, yy - 6, w - 2, 2, s[3]);
    r(xx - w + 3, yy - 7, w + 1, 1, s[4]);
  }
  if (iv) r(x - 7, y - n * 7, 13, 4, ivory);
}
function stones(b, t, j, day) {
  lookout(b, t, day, 5);
  wall(b, 0, 36, 98, 52, day, true);
  wall(b, 269, 26, 83, 60, day, true);
  for (let k = 0; k < 4; k++) {
    const x = 116 + k * 44;
    step(b, x - 22, 81, 43, day);
    cairn(b, x, 80, 2 + k, day, k <= j);
  }
  for (let [x, h] of [
    [14, 77],
    [82, 64],
    [287, 60],
    [333, 88],
  ])
    spruce(b, x, 103, h, day);
  caseBox(b, 23, 128, brick, 55);
}
function handover(b, t, j, day) {
  lookout(b, t, day, 0);
  for (let x of [0, 264]) {
    wall(b, x, 27, 88, 62, day);
    drip(b, x, 24, 88, day);
    for (let a of [x + 8, x + 53]) lit(b, a, 44, 26, 28, pine, day);
    spruce(b, x + 44, 98, 67, day);
  }
  for (let x of [99, 253]) {
    post(b, x, 90, 75, ochre);
    arm(b, x, 42, x < 176 ? pine : brick, x < 176 ? 1 : -1);
    b.r(x - 4, 54, 9, 4, ivory);
  }
  for (let k = 0; k < 4; k++) {
    b.l(99 + k, 14, 253 - k, 14, k === 0 ? oak : walnut);
    lantern(b, 122 + k * 36, 30, k > j ? indigo : brick, 15);
  }
  for (let a = 0; a < 5; a++) step(b, 139 - a * 7, 60 + 6 * a, 74 + a * 14, day);
  for (let a = 0; a < 7; a++) b.r(133 + 13 * a, 88, 8, 2, ivory);
}
export const { composition, scene } = folio(
  'guide',
  ['Mariam', 207],
  [
    ['The sign with two arms', gap, 'stone', [135, 19, 76, 68]],
    ['Four peaks on paper', model, 'wood', [24, 6, 161, 70]],
    ['All the way home', arrows, 'stone', [110, 18, 231, 67]],
    ['The wind at the five posts', winds, 'stone', [30, 8, 304, 63]],
    ['A little white cloth', stones, 'stone', [98, 39, 166, 50]],
    ['The younger guide', handover, 'stone', [92, 10, 171, 82]],
  ],
  { hills: true, mats: [lagoon, mulberry, brick, indigo, pine, plum], trim: ochre }
);
