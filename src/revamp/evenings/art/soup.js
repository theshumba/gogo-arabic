// A shallow blue bowl disappears into the swirls of snow and comes back
// with a different gift on each table. Harun keeps a red string for each row.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter } from '../../art/craft/details.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { folio, table, lantern, stands } from './folio.js';
import { sitting } from './twilight.js';
import { cup, caseBox } from './wadi.js';
import { wheel, rails } from './hedgerow.js';
import { lookout, wall, lit, roof, gable, spruce, living } from './cloudbank.js';
const { ink, walnut, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine } = threads;
const guests = [indigo, brick, pine, plum];
function bowl(b, x, y, v, full) {
  const { oval, r, d } = b;
  oval(x + 1, y, 11, 2, ink, 0.4);
  oval(x, y - 5, 8, 6, ink);
  oval(x, y - 6, 7, 6, v[2]);
  r(x - 5, y - 2, 11, 2, v[3]);
  oval(x, y - 8, 9, 3, v[0]);
  oval(x, y - 9, 8, 2, ivory);
  oval(x, y - 9, 7, 1, full ? gilt : v[1]);
  if (full) for (let k = 0; k < 3; k++) d(x + 3 * k - 3, y - 9 + (k % 2), pine[2]);
}
function cauldron(b, x, y, j) {
  const { oval, r, l } = b;
  oval(x + 2, y, 43, 5, ink, 0.6);
  r(x - 44, y - 12, 89, 13, ink);
  for (let k = 0; k < 5; k++) {
    r(x - 42 + 17 * k, y - 11, 16, 9, brick[1]);
    r(x - 42 + 17 * k, y - 11, 16, 3, brick[3]);
  }
  for (let s of [-1, 1]) {
    oval(x + 32 * s, y - 29, 8, 5, ink);
    oval(x + 32 * s, y - 30, 6, 3, oak);
  }
  oval(x, y - 24, 33, 17, ink);
  oval(x, y - 25, 31, 15, lagoon[0]);
  oval(x - 4, y - 26, 26, 14, lagoon[1]);
  oval(x, y - 32, 36, 9, ink);
  oval(x, y - 33, 35, 7, oak);
  oval(x, y - 34, 32, 6, straw);
  oval(x, y - 34, 30, 5, gilt);
  for (let i = 0; i < 18; i++)
    r(x - 21 + b.rand(42), y - 36 + b.rand(5), 3, 2, i % 2 ? pine[2] : brick[2]);
  for (let k = 0; k < 4; k++) l(x + 22 + k, y - 34, x + 38 + k, y - 57, k === 2 ? oak : walnut);
  for (let i = 0; i < 7; i++)
    oval(x - 6 + Math.round(Math.sin(j + i) * 6), y - 42 - i * 6, 4 + i, 2 + i, ivory, 0.33);
}
function kitchen(b, t, j, day, n) {
  const late = n > 16;
  lookout(b, t, day, 1);
  living(b, day, 84, 184, late ? brick : pine);
  if (!late) cauldron(b, 176, 88, j);
  else {
    table(b, 82, 68, 187, 23, brick);
    for (let i = 0; i < 8; i++) {
      const x = 98 + i * 22;
      bowl(b, x, 71, guests[i % 4], i % 4 <= j);
      b.r(x - 5, 76, 12, 4, guests[i % 4][2]);
    }
    b.r(100, 20, 155, 4, walnut);
    braid(b, 100, 16, 155, brick, ochre);
    for (let i = 0; i <= j; i++) {
      const x = 118 + 39 * i;
      b.r(x, 20, 2, 21, walnut);
      letter(b, x - 5, 38, pine);
    }
  }
  for (let x of [6, 276]) {
    lantern(b, x + 32, 22, brick);
    table(b, x, 68, 69, 22, pine);
    for (let i = 0; i < 3; i++) {
      if (!late) bowl(b, x + 13 + i * 21, 70, guests[i], i <= j);
      else sitting.pottery(b, x + 13 + i * 21, 70, guests[i]);
    }
    sitting.basket(b, x + 20, 108, true);
    sitting.basket(b, x + 44, 115, late);
  }
}
function stall(b, t, j, day) {
  lookout(b, t, day, 3);
  gable(b, 12, 89, 93, plum, day);
  wall(b, 141, 30, 191, 59, day);
  roof(b, 141, 29, 191, 22, brick, day);
  for (let x of [155, 289]) lit(b, x, 44, 29, 29, lagoon, day);
  b.r(190, 39, 95, 40, ink);
  b.r(192, 41, 91, 38, walnut);
  table(b, 184, 67, 106, 23, pine);
  for (let i = 0; i < 4; i++) bowl(b, 201 + i * 24, 69, guests[i], i <= j);
  sitting.light(b, 118, 59, brick);
  b.r(117, 66, 3, 26, walnut);
  for (let i = 0; i < 19; i++)
    b.r(33 + 15 * i, 89 + Math.round(Math.sin(0.4 * i) * 2), 4, 1, ivory);
}
function snow(b, t, j, day) {
  lookout(b, t, day, 1);
  for (let i = 0; i < 150; i++) b.r(b.rand(352), b.rand(84), 2, 1, ivory, 0.85);
  for (let [x, h] of [
    [13, 69],
    [45, 83],
    [75, 48],
    [281, 64],
    [314, 74],
    [339, 45],
  ])
    spruce(b, x, 91, h, day);
  rails(b, 65, 76, 225, indigo, 6, 20);
  for (let x of [126, 165, 213, 246]) wheel(b, x, 79, 13, j, brick);
  b.r(101, 54, 164, 16, ink);
  b.r(103, 55, 160, 13, oak);
  braid(b, 104, 57, 158, brick, ochre);
  for (let i = 0; i < 4; i++) {
    const x = 125 + i * 39;
    if (i <= j) {
      sitting.pottery(b, x, 55, guests[i]);
      bowl(b, x + 10, 58, guests[i], false);
    }
  }
}
function beds(b, t, j, day) {
  lookout(b, t, day, 2);
  living(b, day, 17, 117, mulberry);
  for (let i = 0; i < 4; i++) {
    const x = 155 + i * 47;
    b.r(x, 18, 37, 61, ink);
    b.r(x + 2, 20, 33, 57, walnut);
    sitting.roll(b, x + 4, 24, guests[i], 30);
    sitting.roll(b, x + 4, 36, guests[i], 30);
    braid(b, x + 4, 48, 30, guests[i], ochre);
    table(b, x - 1, 69, 39, 20, guests[i]);
    if (i <= j) bowl(b, x + 13, 70, guests[i], true);
    cup(b, x + 25, 71, brick);
  }
  lantern(b, 78, 31, pine);
  caseBox(b, 29, 119, indigo, 50);
}
function account(b, t, j, day) {
  lookout(b, t, day, 5);
  living(b, day, 217, 115, indigo);
  b.r(23, 10, 168, 63, ink);
  b.r(25, 12, 164, 59, oak);
  b.r(27, 14, 160, 55, ivory);
  for (let k = 0; k < 4; k++) {
    const y = 21 + k * 13;
    b.r(34, y, 147, 2, guests[k][2]);
    for (let i = 0; i < 6; i++) {
      const x = 40 + i * 27;
      b.oval(x, y, 5, 5, ink);
      b.oval(x, y - 1, 4, 4, k <= j ? guests[k][2] : straw);
      b.d(x - 1, y - 2, ivory);
    }
  }
  table(b, 12, 72, 191, 19, brick);
  stands(b, 132, 73, 8, pine);
  bowl(b, 45, 73, indigo, true);
  letter(b, 81, 73, brick);
  lantern(b, 275, 32, mulberry);
  caseBox(b, 271, 114, pine, 63);
}
export const { composition, scene } = folio(
  'soup',
  ['Harun', 187],
  [
    ['A bowl of blue clay', kitchen, 'wood', [126, 22, 96, 68]],
    ['Supper at the hatch', stall, 'stone', [182, 37, 110, 53]],
    ['The cart in the snow', snow, 'stone', [101, 36, 164, 56]],
    ['Bedside bowls', beds, 'wood', [154, 18, 181, 72]],
    ['Eight places at supper', kitchen, 'wood', [82, 16, 187, 74]],
    ['The cook’s account', account, 'wood', [21, 9, 172, 67]],
  ],
  { hills: true, mats: [lagoon, brick, indigo, mulberry, pine, plum], trim: ochre }
);
