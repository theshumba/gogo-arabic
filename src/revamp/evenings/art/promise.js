// Three bridges in Imad's book: an old model, a shadow described in a
// letter and the completed span. The little copper plate endures in all three.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter, rolls } from '../../art/craft/details.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { folio, table, lantern, book, stands } from './folio.js';
import { sitting } from './twilight.js';
import { caseBox } from './wadi.js';
import { river, post, pile } from './hedgerow.js';
import { frost, fog, lookout, wall, drip, gable, spruce, living } from './cloudbank.js';
const { ink, walnut, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine } = threads;
function plate(b, x, y, j) {
  b.r(x - 10, y - 6, 21, 13, ink);
  b.r(x - 9, y - 5, 19, 11, oak);
  b.r(x - 9, y - 5, 19, 9, gilt);
  for (let i = 0; i <= j; i++) b.gem(x - 6 + 4 * i, y, 1, walnut);
  b.d(x - 8, y - 4, ivory);
}
function arch(b, x, y, w, h, day, j) {
  const { r } = b,
    s = frost(day);
  for (let z = 0; z <= w; z++) {
    const u = (2 * z) / w - 1,
      H = Math.round(h * Math.sqrt(Math.max(0, 1 - u * u)));
    const v = h - H + 6,
      gap = z % 11 === 0;
    r(x + z, y - h - 6, 1, v, ink);
    r(x + z, y - h - 5, 1, v - 2, s.rock[gap ? 1 : 3]);
    r(x + z, y - H - 2, 1, 2, s.snow[gap ? 2 : 4]);
  }
  const v = y - h - 6;
  r(x - 4, v - 2, w + 9, 5, ink);
  r(x - 3, v - 1, w + 7, 1, oak);
  for (let i = 0; i <= 8; i++) {
    const xx = x + Math.round((w * i) / 8);
    r(xx - 2, v - 9, 5, 10, ink);
    r(xx - 1, v - 8, 3, 9, cedar);
    r(xx - 1, v - 7, 1, 7, oak);
  }
  r(x - 3, v - 11, w + 7, 4, ink);
  r(x - 3, v - 10, w + 7, 2, straw);
  plate(b, x + Math.floor(w / 2), v + 3, j);
}
function model(b, t, j, day) {
  lookout(b, t, day, 1);
  living(b, day, 73, 199, brick);
  table(b, 61, 67, 217, 22, pine);
  arch(b, 108, 68, 120, 21, day, j);
  for (let x of [11, 286]) {
    pile(b, x, 84, 53, 3);
    lantern(b, x + 23, 25, lagoon);
  }
  for (let i = 0; i <= j; i++) rolls(b, 74 + 57 * i, 71, pine);
}
function banks(b, t, j, day, n) {
  const done = n > 20;
  lookout(b, t, day, 5, !done);
  if (!done) fog(b, 52, day, 2, true);
  river(b, t, 65, 23);
  if (done) arch(b, 80, 88, 192, 31, day, j);
  for (let x of [0, 271]) {
    wall(b, x, 51, 81, 37, day, !done);
    if (!done) {
      drip(b, x, 49, 81, day);
      spruce(b, x + 40, 70, 58, day);
    } else gable(b, x + 10, 66, 60, x ? pine : brick, day);
    post(b, x ? x + 3 : x + 77, 65, 42, brick);
    if (done) sitting.light(b, x ? x + 3 : x + 77, 27, brick);
  }
  if (!done) {
    for (let k = 0; k < 3; k++) {
      b.l(76, 42 + k, 273, 42 + k, k === 1 ? straw : walnut);
      if (k <= j) b.r(106 + k * 64, 45, 4, 11, brick[2]);
    }
    plate(b, 74, 56, j);
  } else {
    for (let x of [116, 176, 236]) {
      b.r(x, 20, 2, 21, walnut);
      sitting.light(b, x, 24, lagoon);
    }
  }
}
function contracts(b, t, j, day) {
  lookout(b, t, day, 0);
  living(b, day, 185, 107, indigo);
  for (let x of [9, 93]) {
    stands(b, x, 24, 10, pine);
    stands(b, x, 45, 10, pine);
  }
  table(b, 8, 68, 161, 21, indigo);
  for (let i = 0; i < 4; i++) {
    const x = 28 + i * 41;
    if (i === j) {
      book(b, x, 69, brick, j);
      plate(b, x, 77, j);
    } else letter(b, x - 6, 69, brick);
  }
  caseBox(b, 283, 118, brick, 56);
  lantern(b, 317, 37, pine);
}
function shadow(b, t, j, day) {
  lookout(b, t, day, 1);
  living(b, day, 218, 111, lagoon);
  const { r, oval } = b;
  r(10, 11, 184, 64, ink);
  r(12, 13, 180, 60, cedar);
  r(15, 16, 174, 54, walnut);
  const tone = day ? indigo[3] : gilt;
  r(23, 20, 158, 45, tone);
  r(23, 44, 158, 21, indigo[0]);
  oval(103, 65, 53, 17, tone);
  r(39, 65, 124, 5, walnut);
  r(39, 70, 124, 3, cedar);
  r(39, 73, 124, 2, ink);
  r(39, 75, 124, 7, walnut);
  for (let k = 0; k < 11; k++) r(25 + k * 15, 37, 4, 7, ink);
  r(23, 35, 158, 3, ink);
  plate(b, 104, 45, j);
  lantern(b, 201, 25, pine);
  table(b, 35, 77, 141, 16, lagoon);
  for (let k = 0; k <= j; k++) rolls(b, 55 + k * 30, 83, pine);
}
function promise(b, t, j, day) {
  lookout(b, t, day, 2, false);
  gable(b, 227, 82, 99, indigo, day);
  for (let k = 0; k < 4; k++) {
    const x = 11 + k * 52;
    wall(b, x, 51 - k * 7, 46, 38 + k * 7, day);
    if (k <= j) plate(b, x + 23, 69, k);
    braid(b, x + 3, 56 - k * 7, 40, k <= j ? pine : brick, ochre);
  }
  pile(b, 272, 123, 61, 4);
  pile(b, 12, 116, 70, 2);
}
export const { composition, scene } = folio(
  'promise',
  ['Imad', 200],
  [
    ['The model in the workshop', model, 'wood', [94, 22, 155, 47]],
    ['A line across the gap', banks, 'stone', [70, 23, 211, 54]],
    ['Four signatures', contracts, 'wood', [8, 45, 161, 44]],
    ['The shadow on the cloth', shadow, 'wood', [12, 12, 182, 63]],
    ['Whose stone came first?', promise, 'stone', [9, 30, 203, 59]],
    ['Four marks on the bridge', banks, 'stone', [75, 16, 203, 72]],
  ],
  { hills: true, mats: [pine, brick, lagoon, mulberry, plum, indigo], trim: ochre }
);
