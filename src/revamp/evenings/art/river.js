// Two accounts of the channel after a night of rain. The gauge shows
// successive marks. The two pegs return as posts for the shared steps.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter, rolls, textile } from '../../art/craft/details.js';
import { folio, arch, table, lantern } from './folio.js';
import { sitting } from './twilight.js';
import { land, river, tree, verge, post, waterline, rails } from './hedgerow.js';
const { ink, walnut, timber, cedar, oak, straw, ivory } = p;
const { lagoon, pine, azure, brick, olive } = threads;
const { wall, light, windowBox, basket } = sitting;
function bend(b, t, j) {
  const { r, d, l } = b;
  land(b, t, 2);
  river(b, t, 59, 31);
  for (let x of [32, 291]) waterline(b, x, 90, 58, j);
  for (let i = -1; i <= 1; i++) {
    const x = 176 + i * 68;
    post(b, x, 87, 26, brick);
    for (let j = -1; j <= 1; j++) {
      if (i > -1) l(x - 34, 46 + j, x, 80 + j, j === 0 ? oak : timber);
      if (i < 1) l(x + 34, 46 + j, x, 80 + j, j === 0 ? oak : timber);
    }
  }
  for (let i = 0; i < 2; i++) {
    const x = 108 + i * 68;
    for (let k = 0; k <= 68; k++) {
      const y = 43 + Math.round(13 * Math.pow((k - 34) / 34, 2));
      r(x + k, y, 1, 7, walnut);
      r(x + k, y, 1, 3, oak);
      d(x + k, y, straw);
      if (k % 6 === 0) r(x + k, y - 9, 2, 11, ink);
      r(x + k, y - 10, 1, 2, cedar);
    }
  }
  for (const x of [108, 244]) {
    post(b, x, 78, 64, pine);
    light(b, x, 22, pine);
  }
  for (const x of [1, 265]) verge(b, x, 94, 87, pine);
}
function island(b, t, j) {
  const { oval, r, l } = b;
  land(b, t, 0);
  river(b, t, 58, 31);
  oval(176, 74, 81, 12, ink);
  oval(176, 72, 82, 12, cedar);
  oval(176, 70, 82, 11, olive[3]);
  tree(b, 176, 77, pine, brick);
  for (let x of [115, 235]) {
    post(b, x, 76, 30, brick);
    r(x - 4, 54, 9, 2, ivory);
  }
  r(115, 56, 120, 1, straw);
  l(117, 53, 134 + j * 7, 43, ivory);
  l(134 + j * 7, 43, 235, 53, ivory);
  tree(b, 28, 99, olive);
  tree(b, 324, 99, olive);
  rails(b, 48, 109, 49, brick, 2);
  rails(b, 257, 109, 49, pine, 2);
}
function gate(b, t, j) {
  const { r, l, d } = b;
  wall(b, -4, 6, 360, 89, t, lagoon);
  for (let x of [43, 308]) windowBox(b, x, 32, t, lagoon);
  arch(b, 176, 46, 43, 44, t.wall, lagoon);
  river(b, t, 73, 15);
  for (let x of [116, 236]) {
    post(b, x, 93, 84, pine);
    light(b, x, 47, pine);
  }
  r(112, 8, 129, 6, ink);
  r(113, 9, 127, 3, oak);
  const y = 53 - 9 * j;
  for (let x of [148, 204]) r(x, 10, 3, y, oak);
  for (let k = 0; k < 5; k++) {
    r(130, y + 6 * k, 93, 6, walnut);
    r(130, y + 6 * k, 93, 4, cedar);
    r(131, y + 6 * k, 90, 1, straw);
    d(133, y + 6 * k + 2, ivory);
  }
  for (let x of [138, 211]) r(x, y, 5, 30, ink);
  for (let i = 0; i < j; i++) l(152 + i * 22, 84, 158 + i * 22, 75, ivory);
  for (let x of [57, 291]) waterline(b, x, 104, 46, 3 - j, t.pool);
}
function chart(b, t, j) {
  const { r, l, d } = b;
  land(b, t, 3);
  for (let x of [26, 313]) tree(b, x, 99, pine);
  for (let x of [113, 239]) post(b, x, 93, 85, brick);
  r(98, 11, 156, 67, ink);
  r(100, 13, 152, 63, oak);
  r(103, 16, 146, 57, ivory);
  for (let i = 0; i < 5; i++) {
    r(124 + i * 24, 17, 1, 55, straw);
    r(104, 27 + i * 9, 144, 1, straw);
  }
  for (let i = 104; i < 248; i++) {
    const y = 40 + 13 * Math.sin(i * 0.083);
    if (i % 6 < 3) d(i, y, brick[2]);
    r(i, y + j * 3 + 6, 1, 3, lagoon[2]);
  }
  for (let i = 0; i <= j; i++) {
    const x = 120 + i * 33;
    l(x, 26, x + 8, 52, ink);
    b.gem(x, 26, 3, brick[2]);
    b.gem(x + 8, 52, 3, pine[2]);
  }
  for (let x of [19, 263]) {
    table(b, x, 100, 72, 22, brick);
    rolls(b, x + 11, 103, azure);
    letter(b, x + 39, 103, olive);
  }
}
function bowls(b, t, j) {
  const { r, oval } = b;
  wall(b, -4, 0, 360, 96, t, brick);
  for (let x of [53, 176, 298]) arch(b, x, 43, 38, 49, t.wall, pine);
  for (let x of [105, 247]) {
    lantern(b, x, 47, brick);
    r(x - 12, 69, 24, 3, walnut);
  }
  textile(b, 148, 21, 56, 57, azure, pine);
  for (let x of [11, 262]) {
    table(b, x, 94, 81, 24, pine);
    for (let k = 0; k < 3; k++) {
      const y = 96 - (x === 11 ? j : 3 - j),
        a = x + 15 + 25 * k;
      oval(a, 94, 11, 6, ink);
      oval(a, 92, 10, 5, cedar);
      oval(a, y - 5, 10, 3, straw);
      oval(a, y - 5, 8, 2, lagoon[3]);
    }
  }
}
function steps(b, t, j) {
  const { r, d } = b;
  land(b, t, 1);
  river(b, t, 58, 32);
  for (let x of [28, 313]) tree(b, x, 103, olive, brick);
  for (let x of [122, 230]) {
    post(b, x, 92, 59, brick);
    light(b, x, 43, brick);
  }
  for (let k = 0; k < 5; k++) {
    const x = 128 + k * 3,
      y = 84 - 6 * k;
    r(x, y, 96 - 6 * k, 6, ink);
    r(x + 1, y, 94 - 6 * k, 5, t.brick[2]);
    r(x + 1, y, 94 - 6 * k, 3, t.wall[4]);
    for (let a = x + 12; a < 220 - 3 * k; a += 18) d(a, y + 1, t.brick[2]);
  }
  for (let i = 0; i <= j; i++) basket(b, i % 2 ? 259 + i * 9 : 87 - i * 12, 112, true);
}
export const { composition, scene } = folio(
  'river',
  [
    ['Shafi', 110],
    ['Hanan', 109],
  ],
  [
    ['Where the bank gave way', bend, 'wood', [98, 14, 154, 71]],
    ['Two stakes on the island', island, 'sand', [95, 1, 164, 85]],
    ['The lifted sluice', gate, 'wood', [110, 7, 133, 79]],
    ['The winter map', chart, 'sand', [98, 11, 156, 67]],
    ['Counting by bowls', bowls, 'stone', [11, 82, 332, 39]],
    ['Steps for both banks', steps, 'stone', [119, 32, 117, 58]],
  ],
  { hills: true, mats: [azure, pine, lagoon, brick, pine, azure], trim: brick, sealed: true }
);
