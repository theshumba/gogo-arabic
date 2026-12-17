// A storyteller's two accounts share the same place. The left and right
// lights change hands. The wolf is never pictured.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { textile, braid, letter, rolls, fronds } from '../../art/craft/details.js';
import { post, ochre, linen } from '../../art/craft/canvaswork.js';
import { folio, table, lantern, book, closed } from './folio.js';
import { sitting } from './twilight.js';
import { rails } from './hedgerow.js';
import {
  dunes,
  rock,
  cliff,
  palm,
  lining,
  caseBox,
  track,
  camp,
  awning,
  flier,
  rush,
  peg,
} from './wadi.js';
const { ink, shade, walnut, cedar, oak, straw, gilt } = p;
const { brick, plum, indigo, pine, lagoon, mulberry, olive } = threads;
function stage(b, t, j, day) {
  const { r, l, d } = b;
  dunes(b, t, day, 4);
  for (let [x, v] of [
    [54, plum],
    [226, lagoon],
  ]) {
    const peak = x + 36;
    for (let i = 0; i <= 72; i++) {
      const diff = Math.abs(i - 36);
      r(x + i, 19 + Math.floor(diff / 2), 1, 68 - Math.floor(diff / 2), v[0]);
      r(x + i, 19 + Math.floor(diff / 2), 1, 3, v[i % 7 === 0 ? 4 : 2]);
    }
    table(b, x + 6, 71, 61, 16, v);
    for (let m = 0; m <= j; m++) closed(b, x + 16, 65 - m * 7, 37, m % 2 ? v : ochre);
    for (const dx of [1, 70]) post(b, x + dx, 35, 52, v);
    l(peak, 7, peak, 42, walnut);
    sitting.light(b, peak, 42, v);
  }
  lining(b, 0, 42, plum);
  lining(b, 310, 42, lagoon);
  for (let i = 0; i < 352; i++) {
    const k = i < 176 ? i : 351 - i,
      v = i < 176 ? plum : lagoon;
    const h = 9 + Math.round(14 * Math.sin((k * Math.PI) / 176));
    r(i, 0, 1, h, v[k % 11 < 4 ? 2 : 1]);
    r(i, h, 1, 2, ink);
    d(i, h, gilt);
    if (k % 8 === 1) r(i, h + 2, 1, 4, straw);
  }
  for (let x of [17, 265]) textile(b, x, 99, 70, 23, x === 17 ? plum : lagoon, ochre);
  track(b, 159, 72, 199, 90, 5);
}
function well(b, t, j, day) {
  const { r, l, oval } = b;
  dunes(b, t, day, 3, 40, 256);
  palm(b, t, 80, 90, 68, -1);
  palm(b, t, 280, 89, 55, 1);
  for (let x of [127, 222]) post(b, x, 26, 59, pine);
  r(116, 23, 119, 7, ink);
  r(117, 24, 117, 4, cedar);
  r(119, 24, 108, 1, straw);
  for (let i = 0; i < 8; i++) r(159 + i * 4, 21, 3, 11, i % 2 ? straw : oak);
  const y = 37 + j * 7;
  r(174, 28, 2, y - 25, gilt);
  l(175, y, 166, y + 6, walnut);
  l(175, y, 184, y + 6, walnut);
  r(165, y + 6, 20, 14, ink);
  r(166, y + 7, 18, 12, cedar);
  r(166, y + 8, 18, 2, gilt);
  oval(175, 86, 53, 8, shade, 0.43);
  r(124, 68, 102, 18, t.brick[1]);
  oval(175, 86, 50, 6, t.brick[1]);
  for (let a = 0; a < 2; a++) {
    for (let i = 0; i < 7; i++) {
      const y = 67 + a * 8 + Math.round(3 * Math.sin((i * Math.PI) / 6));
      r(126 + 14 * i, y, 13, 7, t.wall[2]);
      r(126 + 14 * i, y, 13, 2, t.wall[3]);
    }
  }
  oval(175, 68, 51, 7, ink);
  oval(175, 67, 50, 7, t.wall[4]);
  oval(175, 66, 44, 5, t.brick[0]);
  oval(175, 68, 39, 3, t.pool[2]);
  rush(b, t, 92, 91);
  rush(b, t, 239, 94);
  for (const x of [17, 271]) {
    caseBox(b, x, 121, pine, 59);
    sitting.roll(b, x + 6, 102, lagoon, 48);
  }
}
function pass(b, t, j, day) {
  const { r, l } = b;
  dunes(b, t, day, 1, 92, 278);
  cliff(b, t, -4, 74, 104, 54, -11);
  cliff(b, t, 258, 72, 96, 57, 20);
  cliff(b, t, 0, 83, 57, 74, 12);
  const trail = j % 2;
  for (const dir of [-1, 1]) {
    const x = 176 + dir * 65;
    track(b, x, 63, x - dir * 50, 89, dir * 9);
    for (let k = 0; k < 4; k++) rock(b, t, x, 92 - k * 9, 21 - k * 4, 11);
  }
  post(b, 176, 27, 63, ochre);
  for (let [i, v] of [brick, pine].entries()) {
    const x = 176 + (i ? 1 : -1) * 31,
      y = 33 + i * 15,
      dir = i ? 1 : -1;
    r(x - 30, y, 61, 12, ink);
    r(x - 29, y + 1, 59, 9, v[1]);
    r(x - 29, y + 1, 59, 1, v[3]);
    for (let k = 0; k < 3; k++) {
      const a = x + dir * (k - 1) * 14;
      l(a - dir * 4, y + 3, a + dir * 2, y + 6, i === trail ? gilt : v[3]);
      l(a - dir * 4, y + 9, a + dir * 2, y + 6, i === trail ? gilt : v[3]);
    }
  }
  lantern(b, 176, 19, brick, 13);
  for (let i = 0; i < 4; i++) rock(b, t, 30 + 14 * i, 97 + i * 6, 11, 7);
  caseBox(b, 269, 119, indigo, 45);
  rolls(b, 286, 102, plum);
}
function yard(b, t, j, day) {
  const { r, l, d } = b;
  dunes(b, t, day, 2);
  for (let i = 0; i < 4; i++) camp(b, 28 + i * 99, 67, i % 2 ? plum : indigo);
  awning(b, 103, 12, 142, 68, pine, ochre, 0);
  for (let x of [3, 226]) rails(b, x, 92, 123, brick, 4, 34);
  for (let s of [-1, 1]) {
    let a = 176 + s * 52;
    const w = s === -1 ? 17 + j * 8 : 42 - j * 7;
    for (let k = 0; k < 2; k++) {
      const y = 63 + k * 18;
      for (let m = 0; m < 6; m++) l(a, y + m, a - s * w, y + m + 7, m === 1 ? oak : walnut);
    }
    peg(b, a - s * w, 98, ochre, 34);
    for (let m = 0; m < 3; m++) l(a, 64 + m, a - s * w, 91 + m, m === 1 ? straw : ink);
  }
  track(b, 180, 76, 177, 101, 1);
  for (let x of [20, 290]) {
    sitting.basket(b, x + 5, 122, true);
    sitting.basket(b, x + 21, 111, false);
    for (let k = 0; k < 8; k++) d(x + k * 4, 126 - (k % 3), straw);
    r(x, 124, 27, 1, t.brick[0], 0.42);
  }
}
function coats(b, t, j, day) {
  const { r, l, d } = b;
  dunes(b, t, day, 5);
  flier(b, 57, 4, 237, 86, mulberry, linen, 1);
  for (let i = 0; i < 4; i++) {
    const x = 104 + i * 47,
      y = 41,
      v = [indigo, plum, pine, brick][i];
    r(x - 1, 29, 2, 11, ink);
    l(x, y - 5, x - 16, y + 4, oak);
    l(x, y - 5, x + 16, y + 4, oak);
    for (let s = -1; s <= 1; s += 2) {
      for (let n = 0; n < 34; n++) {
        const a = Math.floor(n / 6);
        r(x + (s > 0 ? 0 : -11 - a), y + n, 11 + a, 1, v[0]);
        r(x + (s > 0 ? 1 : -10 - a), y + n, 9 + a, 1, v[s === 1 ? 1 : 2]);
        d(x + s * (6 + Math.floor(n / 12)), y + n, v[3]);
        d(x + s * 2, y + n, straw);
      }
    }
    braid(b, x - 15, y + 32, 31, v, ochre);
    if (i === j) letter(b, x + 3, 57, brick);
  }
  for (let x of [14, 278]) {
    caseBox(b, x, 124, plum, 57);
    sitting.roll(b, x + 4, 105, olive, 49);
    fronds(b, x + 22, 91, t.palm);
  }
}
function twoBooks(b, t, j) {
  const { r, l } = b;
  lining(b, 0, 176, plum);
  lining(b, 176, 176, lagoon);
  r(86, 9, 180, 70, ink);
  for (let [i, v] of [plum, lagoon].entries()) {
    const x = 107 + i * 90;
    for (let k = 0; k < 6; k++)
      closed(b, x + (k % 2) * 4, 56 - k * 7, 40 - (k % 3) * 2, k === j ? ochre : v);
    r(x - 10, 64, 66, 5, walnut);
    r(x - 10, 64, 66, 2, straw);
  }
  post(b, 176, 0, 87, ochre);
  post(b, 88, 0, 87, plum);
  post(b, 264, 0, 87, lagoon);
  table(b, 96, 69, 160, 18, ochre);
  book(b, 145, 70, plum, j);
  book(b, 207, 70, lagoon, 3 - j);
  l(146, 68, 158, 56, gilt);
  l(208, 68, 220, 56, gilt);
  for (let [x, v] of [
    [41, lagoon],
    [313, plum],
  ]) {
    lantern(b, x, 46, v);
    table(b, x - 26, 94, 52, 20, v);
    rolls(b, x - 13, 97, v);
    letter(b, x + 6, 93, v);
  }
}
export const { composition, scene } = folio(
  'cousin',
  ['Yusra', 156],
  [
    ['The first and second telling', stage, 'wood', [54, 17, 243, 72]],
    ['A bucket under the palms', well, 'sand', [112, 21, 119, 71]],
    ['One road on either side', pass, 'sand', [86, 20, 183, 74]],
    ['The pen at dusk', yard, 'sand', [118, 57, 118, 41]],
    ['A letter in a coat', coats, 'sand', [80, 33, 189, 51]],
    ['Both accounts kept open', twoBooks, 'wood', [87, 9, 178, 78]],
  ],
  { hills: true, mats: [brick, lagoon, pine, mulberry, indigo, plum], trim: ochre }
);
