// Sabir follows the signed slips from the council to five workplaces.
// All the progress marks sit on the actual props. Nothing lies loose on the street.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { textile, braid, rolls, letter, fronds, thread } from '../../art/craft/details.js';
import { post, flysheet, flags, ochre, linen } from '../../art/craft/canvaswork.js';
import { folio, book, table, sill, arch, lantern } from './folio.js';
import { sitting } from './twilight.js';
const { wall, roll, windowBox, light, pottery, basket } = sitting;
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { lagoon, brick, azure, olive, indigo, plum, pine } = threads;

function slate({ r, d }, x, y, w, h, v) {
  r(x, y, w, h, ink);
  r(x + 1, y + 1, w - 2, h - 2, cedar);
  r(x + 2, y + 2, w - 4, h - 4, straw);
  r(x + 3, y + 3, w - 6, h - 6, v[0]);
  for (let u of [x + 1, x + w - 2]) for (let q of [y + 1, y + h - 2]) d(u, q, gilt);
}
function scale(b, x, y, j) {
  const { r, l, oval, gem } = b;
  const balance = 3 - j;
  r(x - 12, y - 3, 25, 6, ink);
  r(x - 10, y - 3, 20, 2, oak);
  r(x - 2, y - 41, 5, 39, ink);
  r(x - 1, y - 41, 2, 38, straw);
  for (let i = 0; i < 4; i++)
    l(x - 28, y - 34 + i - balance, x + 28, y - 34 + i + balance, [ink, straw, oak, ink][i]);
  for (let sign of [-1, 1]) {
    const a = x + sign * 24,
      c = y - 31 + sign * balance;
    gem(a, c, 2, gilt);
    for (let k of [-1, 1]) l(a, c, a + k * 10, c + 16, straw);
    oval(a, c + 17, 11, 4, ink);
    oval(a, c + 16, 10, 4, oak);
    oval(a, c + 15, 9, 2, walnut);
    if (sign === -1) {
      for (let u = 0; u <= j; u++) r(a - 7 + u * 4, c + 11, 3, 5, ivory);
    } else {
      r(a - 4, c + 9, 9, 7, ink);
      r(a - 3, c + 9, 7, 6, gilt);
      r(a - 2, c + 8, 5, 2, ivory);
    }
  }
  gem(x, y - 33, 5, ink);
  gem(x, y - 33, 4, gilt);
  gem(x, y - 33, 2, brick[2]);
  gem(x, y - 43, 2, straw);
}
function council(b, t, j, day) {
  const { r, gem } = b;
  wall(b, -3, -9, 358, 105, t, pine);
  for (let x of [23, 82, 270, 329]) windowBox(b, x, 32, t, lagoon);
  for (let x of [51, 299]) {
    post(b, x, -2, 98, brick);
    r(x - 11, 5, 22, 7, ink);
    braid(b, x - 10, 5, 20, ochre, brick);
    gem(x, 20, 7, brick[0]);
    gem(x, 20, 4, straw);
  }
  slate(b, 114, 8, 125, 65, lagoon);
  table(b, 118, 71, 117, 22, lagoon);
  scale(b, 176, 73, day ? Math.min(3, j + 1) : j);
  for (let [x, v] of [
    [7, brick],
    [263, lagoon],
  ]) {
    table(b, x, 90, 82, 31, v);
    letter(b, x + 6, 91, v);
    rolls(b, x + 64, 93, v);
    for (let i = 0; i <= j; i++) letter(b, x + 20 + i * 10, 91, i % 2 ? plum : v);
  }
  for (let x of [110, 242]) lantern(b, x, 56, brick);
}
function loaves(b, x, y, k) {
  const { oval, l } = b;
  for (let i = 0; i < k; i++) {
    const a = x + i * 13;
    oval(a, y, 7, 3, ink);
    oval(a, y - 2, 6, 3, oak);
    oval(a - 1, y - 3, 5, 2, straw);
    for (let j of [-3, 0, 3]) l(a + j, y - 4, a + j + 1, y - 2, cedar);
  }
}
function bake(b, t, j, day) {
  const { r, oval, gem, rand } = b;
  wall(b, -2, 1, 356, 91, t, brick);
  for (let x of [9, 268]) {
    sill(b, x + 12, 20, 50, 33, brick);
    for (let k = 0; k < 5; k++) {
      const a = x + k * 15;
      r(a, 62, 13, 23, timber);
      r(a + 1, 60, 10, 23, straw);
      r(a + 2, 63, 8, 18, oak);
    }
    braid(b, x - 2, 81, 80, brick, ochre);
  }
  for (let i = 0; i < 4; i++) {
    const w = 68 - 2 * i;
    oval(176, 73, w, 61 - i * 2, [ink, t.brick[2], t.wall[3], t.wall[4]][i]);
    r(176 - w, 73, w * 2, 18, [ink, t.brick[2], t.wall[3], t.wall[4]][i]);
  }
  for (let y = 0; y < 4; y++)
    for (let u = -2; u <= 2; u++) {
      const x = 176 + u * 17 + (y % 2) * 6;
      if (Math.abs(u) === 2 && y === 0) continue;
      r(x - 6, 22 + y * 6, 14, 5, t.wall[2], 0.34);
      r(x - 5, 22 + y * 6, 12, 1, t.wall[4]);
    }
  arch(b, 176, 72, 34, 18, t.brick, brick);
  for (let u = -4; u <= 4; u++) {
    const x = 176 + u * 5,
      h = 1 + rand(day ? 3 : 6);
    gem(x, 80 - h, 4 + h, brick[2]);
    gem(x, 81 - h, 2 + h, brick[3]);
    gem(x, 82, 4, straw);
  }
  r(139, 85, 74, 8, ink);
  r(140, 85, 72, 4, oak);
  loaves(b, 156, 86, j + 1);
  for (let x of [5, 261]) {
    table(b, x, 91, 86, 31, brick);
    loaves(b, x + 11, 95, x === 5 ? 5 - j : 3 + j);
    lantern(b, x + 82, 52, lagoon);
  }
}
function figTree(b, x, y, h, v, j) {
  const { r, l, oval, d, rand } = b;
  oval(x + 8, y, 42, 7, ink, 0.32);
  r(x - 6, y - h, 12, h, ink);
  r(x - 5, y - h, 8, h - 1, timber);
  r(x - 4, y - h, 3, h - 2, oak);
  for (let sign of [-1, 1]) {
    for (let i = -2; i < 3; i++)
      l(x + i, y - 32, x + sign * 28 + i, y - h + 9, i < 1 ? walnut : cedar);
    for (let i = 0; i < 3; i++) {
      const a = x + sign * i * 19,
        c = y - h + (i % 2) * 7;
      oval(a, c, 21, 20, v[0]);
      oval(a - 1, c - 1, 20, 17, v[1]);
      oval(a - 3, c - 4, 17, 15, v[2]);
      for (let k = 0; k < 24; k++) {
        const xx = a + rand(24) - 14,
          yy = c + rand(21) - 14;
        oval(xx, yy, 3, 2, v[3]);
        d(xx - 2, yy - 1, v[4]);
        if (k % 8 === 0 && k >= j * 4) {
          oval(xx + 2, yy + 4, 2, 3, plum[0]);
          oval(xx + 1, yy + 3, 2, 2, plum[2]);
          d(xx, yy + 2, ivory);
        }
      }
    }
  }
}
function figs(b, t, j) {
  figTree(b, 50, 106, 72, pine, j);
  figTree(b, 303, 105, 66, olive, j);
  for (let x of [115, 236]) post(b, x, 38, 55, ochre);
  flysheet(b, 97, 12, 157, 27, 69, olive, plum, 1);
  table(b, 123, 69, 105, 25, olive);
  for (let k = 0; k < 3; k++) basket(b, 143 + 32 * k, 72, true);
  for (let i = 0; i < 4; i++) basket(b, 15 + i * 24, 125 - (i % 2) * 6, true);
  table(b, 261, 98, 83, 26, plum);
  for (let i = 0; i <= j; i++) letter(b, 272 + i * 15, 99, plum);
}
function cloth(b, t, j) {
  const { r } = b;
  for (let x of [7, 341]) post(b, x, -4, 101, plum);
  r(6, 3, 337, 7, ink);
  r(7, 4, 335, 3, oak);
  for (let k = 0; k < 7; k++) {
    const x = 17 + 46 * k,
      v = [olive, lagoon, plum, brick, indigo, brick, lagoon][k];
    for (let h of [0, 1]) r(x + 7 + h * 19, 5, 5, 10, v[1]);
    textile(b, x, 12, 39, 50 + ((k + j) % 4) * 9, v, k % 2 ? linen : ochre);
    roll(b, x - 1, 12, v, 41);
  }
  for (let x of [6, 264]) {
    table(b, x, 94, 79, 29, plum);
    roll(b, x + 3, 96, lagoon, 45);
    roll(b, x + 6, 90, brick, 37);
    thread(b, x + 50, 91, plum);
    thread(b, x + 61, 90, indigo);
  }
}
function inkShop(b, t, j, day) {
  const { r, l, oval, d } = b;
  wall(b, -2, -8, 357, 104, t, indigo);
  for (let x of [44, 306]) windowBox(b, x, 22, t, indigo);
  for (let k = 0; k < 5; k++) {
    const x = 90 + k * 36;
    l(x, 12, x, 21, walnut);
    l(x + 24, 12, x + 24, 21, walnut);
    r(x - 2, 20, 29, 56, ink);
    r(x - 1, 20, 27, 54, ivory);
    r(x, 21, 25, 4, indigo[2]);
    braid(b, x, 65, 25, indigo, brick);
    for (let q = 0; q < 7; q++) {
      const a = x + 3,
        y = 30 + q * 5;
      if (k > j && q > j + (day ? 2 : 0)) continue;
      r(a + (q % 2) * 4, y, 19 - (q % 2) * 4, 1, indigo[1]);
      d(a + 13, y + 1, brick[2]);
      d(a + 16, y - 1, brick[2]);
    }
  }
  for (let x of [5, 262]) {
    table(b, x, 89, 83, 32, indigo);
    book(b, x + 39, 91, azure, j);
    rolls(b, x + 63, 91, brick);
    oval(x + 13, 91, 6, 4, ink);
    oval(x + 13, 89, 5, 3, indigo[2]);
    oval(x + 13, 88, 4, 2, ink);
    l(x + 12, 88, x + 9, 75, gilt);
    l(x + 14, 88, x + 16, 73, straw);
  }
  lantern(b, 72, 52, lagoon);
  lantern(b, 285, 56, lagoon);
}
function commons(b, t, j, day) {
  const { r, gem } = b;
  for (let [x, v] of [
    [-2, olive],
    [260, lagoon],
  ]) {
    wall(b, x, 24, 94, 75, t, v);
    windowBox(b, x + 43, 49, t, v);
    for (let a of [x + 17, x + 75]) {
      pottery(b, a, 103, v);
      fronds(b, a, 86, olive);
    }
  }
  wall(b, 99, 9, 153, 84, t, lagoon);
  arch(b, 175, 51, 36, 43, t.wall, lagoon);
  for (let i = 0; i < 6; i++) {
    const w = 26 - i;
    r(175 - w, 87 - i * 4, 2 * w, 4, i % 2 ? oak : cedar);
  }
  for (let x of [121, 230]) {
    post(b, x, 0, 96, lagoon);
    light(b, x, 55, brick);
  }
  flags(b, 9, 7, 337, 9, brick, lagoon);
  for (let x of [6, 259]) {
    table(b, x, 99, 86, 28, brick);
    for (let i = 0; i < 4; i++) {
      const a = x + 9 + i * 19;
      if (j === 3 && day) {
        gem(a + 5, 101, 3, olive[2]);
        gem(a + 5, 101, 1, ivory);
      } else if (i <= j) letter(b, a, 99, brick);
      else rolls(b, a, 102, brick);
    }
  }
}
export const { composition, scene } = folio(
  'council',
  ['Sabir', 93],
  [
    ['The brass balance', council, 'inlay', [114, 8, 125, 84]],
    ['Bread at the oven mouth', bake, 'stone', [107, 9, 138, 85]],
    ['The fig trees', figs, 'sand', [0, 13, 105, 98]],
    ['The carpet yard', cloth, 'wood', [10, 3, 333, 83]],
    ['Ink drying by the window', inkShop, 'wood', [89, 12, 183, 62]],
    ['The open council', commons, 'inlay', [98, 7, 155, 86]],
  ],
  { mats: [lagoon, brick, olive, plum, indigo, azure], trim: linen, sealed: true }
);
