// The animal stays off stage. Follow the blue saddle cloth, from wool
// washed in the troughs to the tall gate where the blankets come back.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { textile, braid, thread } from '../../art/craft/details.js';
import { post, flags, ochre } from '../../art/craft/canvaswork.js';
import { folio, table, lantern } from './folio.js';
import { sitting } from './twilight.js';
import { rails, wheel } from './hedgerow.js';
import {
  lining,
  palm,
  dunes,
  flier,
  caseBox,
  cliff,
  rush,
  track,
  camp,
  fabrics,
  rock,
} from './wadi.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { indigo, azure, brick, lagoon, plum } = threads;
function tassel({ r, gem }, x, y, v) {
  r(x, y, 1, 6, gilt);
  gem(x, y + 6, 2, v[3]);
  r(x - 2, y + 8, 5, 4, v[1]);
  r(x - 2, y + 8, 2, 4, v[3]);
  r(x - 2, y + 8, 5, 1, gilt);
}
function rug(b, x, y, w, h, v) {
  textile(b, x, y, w, h, v, ochre);
  for (let a = x + 7; a < x + w - 4; a += 11) tassel(b, a, y + h, v);
}
function gate(b, t, j, day) {
  const { r } = b;
  dunes(b, t, day, 0);
  for (let i = 0; i < 5; i++) camp(b, 51 + 59 * i, 62, i === j ? azure : brick);
  track(b, 150, 74, 217, 94, 12);
  for (let x of [-4, 203]) rails(b, x, 95, 154, brick, 4, 36);
  for (let x of [147, 205]) post(b, x, 12, 84, ochre);
  r(137, 13, 78, 9, ink);
  r(138, 14, 76, 7, timber);
  r(139, 15, 74, 1, gilt);
  braid(b, 139, 23, 74, azure, ochre);
  for (let x of [154, 198]) tassel(b, x, 30, azure);
  for (let x of [14, 275]) {
    caseBox(b, x, 123, x === 14 ? brick : azure, 62);
    sitting.roll(b, x + 3, 106, indigo, 56);
    sitting.roll(b, x + 6, 99, azure, 50);
  }
}
function dye(b, t, j, day) {
  const { r, oval, rand, d } = b;
  dunes(b, t, day, 1);
  for (let x of [18, 334]) post(b, x, 14, 77, indigo);
  for (let i = 0; i < 316; i++) {
    const y = 19 + Math.round(8 * Math.sin((Math.PI * i) / 316));
    r(18 + i, y, 1, 2, walnut);
    if (i % 2) d(18 + i, y, gilt);
  }
  for (let k = 0; k < 8; k++) {
    const x = 43 + k * 38,
      y = 19 + Math.round(8 * Math.sin((Math.PI * (x - 18)) / 316)),
      v = k > j + 2 ? ochre : azure;
    const h = 21 + (((k + 1) * 7) % 17);
    r(x - 8, y, 17, h, ink);
    r(x - 7, y, 14, h - 1, v[1]);
    r(x - 7, y, 7, h - 1, v[2]);
    r(x - 6, y, 3, h - 1, v[3]);
    r(x - 7, y + h - 5, 15, 2, gilt);
    r(x - 2, y - 2, 4, 6, cedar);
  }
  for (let [i, x] of [72, 176, 280].entries()) {
    const v = [indigo, azure, lagoon][i];
    oval(x + 5, 90, 47, 6, shade, 0.4);
    oval(x, 86, 44, 6, walnut);
    r(x - 44, 69, 89, 18, ink);
    r(x - 43, 69, 87, 18, timber);
    for (let a = x - 41; a < x + 42; a += 8) {
      r(a, 71, 7, 18, cedar);
      r(a, 71, 1, 16, oak);
    }
    r(x - 43, 83, 87, 2, v[0]);
    oval(x, 70, 44, 6, ink);
    oval(x, 70, 42, 5, straw);
    oval(x, 70, 39, 4, v[1]);
    for (let n = 0; n < 17; n++) r(x - 31 + rand(56), 68 + rand(5), 4 + rand(8), 1, v[3]);
    for (let n = 0; n < 4; n++) b.l(x + 15 + n, 69, x + 29 + n, 46, n === 1 ? straw : walnut);
  }
  for (let x of [19, 267]) {
    table(b, x, 102, 67, 21, azure);
    for (let n = 0; n < 5; n++) thread(b, x + 7 + n * 11, 97, n <= j ? azure : ochre);
  }
}
function beam(b, t, j) {
  const { r, l } = b;
  lining(b, 0, 352, plum, ochre);
  for (let x of [96, 255]) post(b, x, 10, 84, ochre);
  r(90, 11, 172, 7, ink);
  r(90, 12, 172, 4, oak);
  r(91, 12, 170, 1, gilt);
  for (let x = 106; x <= 247; x += 4) l(x, 15, x, 78, ivory);
  r(89, 79, 173, 7, ink);
  r(90, 80, 170, 3, oak);
  const y = 46 - j * 9;
  textile(b, 104, y, 143, 79 - y, azure, ochre);
  for (let n = 0; n < 5; n++) b.gem(122 + n * 27, y + 8, 2, gilt);
  for (let x of [12, 280]) {
    table(b, x, 100, 60, 20, indigo);
    for (let k = 0; k < 4; k++) thread(b, x + 9 + k * 11, 96, k % 2 ? indigo : azure);
    wheel(b, x + 30, 70, 22, Math.floor(x / 12) + j, ochre);
    l(x + 9, 73, x + 9, 101, oak);
    l(x + 51, 73, x + 51, 101, oak);
    lantern(b, x + 29, 26, ochre);
  }
}
function ridge(b, t, j, day) {
  const { r, d, l } = b;
  dunes(b, t, day, 3, 125, 288);
  cliff(b, t, -4, 81, 134, 76, 34);
  cliff(b, t, 216, 78, 138, 44, -16);
  cliff(b, t, 284, 80, 74, 74, 0);
  track(b, 159, 67, 138, 91, 41);
  post(b, 75, 21, 76, lagoon);
  for (let n = 0; n < 48; n++) {
    const y = 24 + Math.round(3 * Math.sin((n + j * 2) / 7));
    r(77 + n, y, 1, 18 - Math.floor((n % 16) / 10), azure[0]);
    r(77 + n, y + 1, 1, 15, azure[Math.cos(n / 7) > 0 ? 3 : 2]);
    if (n % 4) d(77 + n, y + 2, ivory);
    if (n === 28) {
      b.gem(98, 32 + Math.round(3 * Math.sin((21 + j * 2) / 7)), 5, gilt);
      b.gem(98, 32 + Math.round(3 * Math.sin((21 + j * 2) / 7)), 3, azure[1]);
    }
  }
  for (let n = 0; n < 4; n++)
    l(116, 24 + n * 5, 132 + j * 2, 26 + n * 4, n === 1 ? gilt : azure[2]);
  for (let [x, y] of [
    [22, 84],
    [42, 93],
    [282, 87],
    [319, 97],
  ])
    rock(b, t, x, y, 17, 12);
  for (let i = 0; i <= j; i++) rock(b, t, 248, 92 - i * 7, 16 - i * 2, 9);
  caseBox(b, 35, 120, indigo, 51);
  sitting.roll(b, 38, 101, azure, 45);
}
function cart(b, t, j, day) {
  const { r, l } = b;
  dunes(b, t, day, 4);
  palm(b, t, 39, 100, 70, 1);
  palm(b, t, 321, 97, 60, -1);
  rush(b, t, 35, 104, 4);
  rush(b, t, 273, 101, 5);
  flier(b, 103, 4, 146, 76, brick, ochre, 2);
  for (let k = 0; k < 4; k++) {
    r(93, 54 + k * 5, 161, 6, walnut);
    r(94, 55 + k * 5, 160, 3, k === 1 ? straw : oak);
  }
  for (let x of [109, 242]) {
    r(x - 4, 45, 8, 31, ink);
    r(x - 3, 46, 6, 28, timber);
    r(x - 3, 46, 1, 27, oak);
  }
  for (let i = 0; i <= j; i++) sitting.roll(b, 134, 34 + i * 6, i === j ? azure : fabrics[i], 84);
  l(253, 68, 303, 60, ink);
  l(253, 67, 303, 59, oak);
  wheel(b, 124, 79, 16, j, brick);
  wheel(b, 226, 79, 16, j, brick);
  rug(b, 151, 50, 52, 29, azure);
}
function returnGate(b, t, j, day) {
  const { r } = b;
  dunes(b, t, day, 5);
  camp(b, 120, 65, indigo);
  camp(b, 225, 65, lagoon);
  for (let x of [15, 87, 265, 337]) post(b, x, 20, 77, brick);
  flags(b, 88, 21, 177, 12, azure, ochre);
  for (let x of [11, 261]) {
    r(x, 24, 80, 5, ink);
    r(x + 1, 24, 78, 2, oak);
    rug(b, x + 10, 26, 60, 47, x === 11 ? azure : indigo);
  }
  for (let [i, x] of [110, 138, 209, 237].entries()) {
    post(b, x, 74, 18, brick);
    if (i <= j) sitting.light(b, x, 68, lagoon);
  }
  track(b, 172, 66, 172, 91, -12);
  caseBox(b, 11, 122, lagoon, 81);
  caseBox(b, 261, 122, indigo, 81);
}
export const { composition, scene } = folio(
  'saddle',
  ['Rafi', 144],
  [
    ['Beyond the herd gate', gate, 'sand', [138, 12, 76, 80]],
    ['Three vats of blue', dye, 'sand', [25, 19, 299, 73]],
    ['The weaver’s last stripe', beam, 'wood', [91, 11, 170, 75]],
    ['A strip of blue on the ridge', ridge, 'sand', [72, 21, 64, 75]],
    ['The road cart', cart, 'sand', [93, 4, 177, 91]],
    ['Two cloths at the tall gate', returnGate, 'sand', [10, 19, 332, 79]],
  ],
  { hills: true, mats: [azure, lagoon, indigo, brick, azure, lagoon], trim: ochre }
);
