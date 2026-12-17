// The astronomer's neighbour writes from the floor below the observatory.
// Each letter relates a noise to one particular job on the terrace.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, fronds, thread, letter, rolls, textile } from '../../art/craft/details.js';
import { post, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
import { folio, arch, table, lantern } from './folio.js';
const { stool, light, wall, roll, pottery, windowBox } = sitting;
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { azure, indigo, brick, olive, plum, lagoon, pine } = threads;
function chair(b, x, y, t, pad) {
  const { r, d } = b;
  r(x - 15, y - 36, 30, 22, ink);
  r(x - 13, y - 34, 26, 20, timber);
  for (let i = -9; i <= 9; i += 6) {
    r(x + i, y - 30, 4, 12, ink);
    d(x + i + 2, y - 32, gilt);
  }
  for (let i of [-16, 12]) {
    r(x + i, y - 41, 5, 40, ink);
    r(x + i + 1, y - 40, 3, 39, cedar);
    r(x + i + 1, y - 40, 1, 39, straw);
    b.gem(x + i + 2, y - 42, 4, walnut);
    b.gem(x + i + 1, y - 42, 2, gilt);
    if (pad) {
      r(x + i - 1, y - 2, 7, 4, t[1]);
      r(x + i, y - 2, 6, 2, t[3]);
    }
  }
  r(x - 17, y - 17, 35, 7, ink);
  r(x - 15, y - 16, 31, 4, oak);
  roll(b, x - 15, y - 17, t, 31);
}
function tracks(b, t, j) {
  const { r, d } = b;
  wall(b, 2, -6, 126, 100, t, plum);
  arch(b, 62, 35, 36, 57, t.wall, plum);
  for (let i = -2; i <= 2; i++)
    b.gem(62 + i * 8, 24 - Math.abs(i) * 3, 3, i === 0 ? gilt : plum[2]);
  for (let i = 0; i < 8; i++) {
    r(35 + i * 7, 33, 5, 57, timber);
    r(35 + i * 7, 35, 1, 55, oak);
  }
  for (let y of [44, 78]) braid(b, 33, y, 58, plum, brick);
  r(72, 60, 5, 6, walnut);
  b.gem(73, 61, 3, gilt);
  letter(b, 49, 89, brick);
  light(b, 112, 41, indigo);
  for (let a of [0, 1])
    for (let i = 0; i < 34; i++) {
      const x = 253 + i,
        y = 116 + Math.round(i / 5) + a * 6;
      r(x, y, 1, 2, walnut);
      if (i % 3) d(x, y, oak);
    }
  const x = 270 + j * 10;
  chair(b, x, 118, plum, false);
  pottery(b, 332, 109, pine);
  fronds(b, 332, 90, t.palm);
  for (let y of [119, 126]) r(252 + j * 10, y, 5, 1, straw);
  table(b, 27, 106, 64, 25, azure);
  rolls(b, 78, 107, azure);
  letter(b, 47, 106, brick);
}
function water(b, t, j, day) {
  const { r, d, oval } = b;
  for (let x of [57, 308]) {
    table(b, x - 35, 48, 70, 45, azure);
    const v = x === 57 ? azure : lagoon;
    oval(x, 28, 22, 20, ink);
    oval(x, 27, 20, 19, v[1]);
    oval(x - 2, 25, 17, 17, v[2]);
    oval(x, 10, 25, 8, ink);
    oval(x, 10, 24, 6, gilt);
    oval(x, 10, 21, 5, t.pool[2]);
    for (let i = 0; i < 5; i++) r(x - 12 + i * 5, 7 + (i % 3), 4, 1, t.pool[3]);
    r(x - 20, 21, 41, 4, v[0]);
    r(x - 20, 22, 41, 1, v[3]);
    braid(b, x - 16, 31, 33, v, azure);
    for (let k = 0; k < 4; k++) d(x - 11 + 6 * k, 27, ivory);
    r(x - 4, 40, 9, 22, ink);
    r(x - 3, 40, 7, 20, timber);
    r(x - 3, 41, 2, 18, straw);
    const u = x === 57 ? j : 3 - j;
    for (let k = 0; k < 3; k++) oval(x, 63 + k * 8 + u, 1, 2, t.pool[4]);
    oval(x, 89, 23, 7, ink);
    oval(x, 87, 22, 6, cedar);
    oval(x, 87, 18, 4, day ? pine[2] : t.pool[1]);
    oval(x, 87, u * 3 + 4, 2, day ? olive[3] : t.pool[3]);
    d(x, 86, ivory);
  }
  stool(b, 66, 124);
  pottery(b, 66, 112, lagoon);
  for (let i = 0; i < 4; i++) roll(b, 286, 122 - i * 6, [azure, indigo, olive, plum][i], 32);
}
function cords(b, t, j, day) {
  const { r, l, d } = b;
  for (let x of [11, 98, 243, 337]) post(b, x, 7, 105, plum);
  for (let q = 0; q < 2; q++) {
    const x = q ? 243 : 11,
      w = q ? 94 : 87;
    const h = (k) => 15 + Math.round((q ? 10 : 5) * Math.sin((k * Math.PI) / w));
    for (let a = 0; a < w; a++) {
      const y = h(a),
        v = q ? indigo : azure;
      r(x + a, y, 1, 2, walnut);
      d(x + a, y, straw);
      if (a < 6 || a > w - 6 || a % (w / 2) < 3) continue;
      const z = day ? 8 : 26 + Math.round(Math.sin(a / 6) * 4) + j * 3;
      r(x + a, y + 2, 1, z, a % 16 < 3 ? v[4] : a % 12 < 6 ? v[2] : v[1]);
      r(x + a, y + z, 1, 2, v[3]);
      d(x + a, y + z + 2, gilt);
    }
    for (let k = 0; k < 2; k++) {
      const a = x + w * k;
      for (let y of [12, 73, 76, 79]) {
        r(a - 5, y, 11, 3, walnut);
        r(a - 5, y, 10, 1, gilt);
      }
    }
  }
  for (let i = 0; i < 3; i++) l(98, 14 + i, 243, 14 + i, [walnut, straw, ink][i]);
  for (let x of [106, 235]) lantern(b, x, 35, azure, 16);
  for (let x of [51, 296]) {
    stool(b, x, 122);
    thread(b, x - 8, 104, indigo);
    thread(b, x + 1, 101, brick);
    thread(b, x + 6, 108, lagoon);
  }
}
function wind(b, t, j, day) {
  const { r, d, oval, l } = b;
  const x = 85,
    y = 26;
  wall(b, 236, 18, 122, 76, t, azure);
  windowBox(b, 290, 44, t, lagoon);
  post(b, x, 11, 92, indigo);
  for (let s of [-1, 1]) {
    l(x, 63, x + s * 29, 97, walnut);
    l(x, 62, x + s * 29, 96, oak);
    b.gem(x + s * 28, 96, 4, walnut);
    b.gem(x + s * 28, 96, 2, straw);
  }
  const dx = [36, 25, -33, -26][j],
    dy = [9, -13, -8, 11][j];
  for (let i = -1; i <= 2; i++)
    l(x - dx, y - dy + i, x + dx, y + dy + i, [ink, oak, gilt, walnut][i + 1]);
  for (let s of [-1, 1]) {
    const u = x + s * dx,
      v = y + s * dy;
    if (s > 0) {
      oval(u, v, 9, 7, ink);
      oval(u, v, 8, 6, azure[2]);
      b.gem(u, v, 4, straw);
      b.gem(u, v, 2, brick[1]);
    } else {
      r(u - 3, v - 8, 7, 16, ink);
      r(u - 2, v - 7, 5, 14, brick[2]);
      r(u - 2, v - 2, 5, 4, gilt);
    }
  }
  oval(x, y, 7, 7, ink);
  oval(x, y, 6, 6, cedar);
  b.gem(x, y, 4, gilt);
  d(x, y, walnut);
  for (let j = 0; j < 3; j++) r(x - 5, 35 + j * 3, 11, 2, day ? pine[3] : oak);
  table(b, 251, 82, 52, 31, azure);
  rolls(b, 259, 86, plum);
  letter(b, 281, 80, brick);
  roll(b, 245, 119, plum, 53);
  roll(b, 249, 113, indigo, 47);
  for (let u of [20, 320]) {
    pottery(b, u, 122, azure);
    fronds(b, u, 103, t.palm);
  }
}
function chart(b, t, j, day) {
  const { d, l, oval } = b;
  wall(b, -1, -6, 156, 101, t, indigo);
  const x = 75,
    y = 46;
  for (let [radius, c] of [
    [46, ink],
    [45, oak],
    [44, gilt],
    [42, indigo[1]],
    [39, gilt],
    [38, indigo[0]],
    [31, azure[2]],
    [30, indigo[0]],
    [19, azure[2]],
    [18, indigo[0]],
    [8, azure[2]],
    [7, indigo[0]],
  ])
    oval(x, y, radius, radius, c);
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16;
    for (let h = 34; h < 38; h++)
      d(x + Math.round(h * Math.cos(a)), y + Math.round(h * Math.sin(a)), i % 4 ? azure[3] : ivory);
  }
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI) / 9,
      h = 10 + 7 * (i % 4);
    b.gem(x + Math.round(h * Math.cos(a)), y + Math.round(h * Math.sin(a)), i % 3 ? 1 : 2, ivory);
  }
  const phi = (Math.PI * (j - 3)) / 6;
  for (let i = 0; i < 3; i++)
    l(
      x,
      y + i,
      x + Math.round(39 * Math.cos(phi)),
      y + i + Math.round(39 * Math.sin(phi)),
      [ink, gilt, oak][i]
    );
  b.gem(x, y, 5, walnut);
  b.gem(x, y, 4, straw);
  d(x, y, brick[2]);
  table(b, 256, 75, 84, 39, indigo);
  rolls(b, 267, 76, olive);
  letter(b, 308, 73, indigo);
  chair(b, 287, 132, plum, day);
  pottery(b, 17, 116, azure);
  fronds(b, 17, 97, t.palm);
  table(b, 35, 103, 60, 24, indigo);
  letter(b, 46, 103, olive);
  rolls(b, 80, 105, brick);
}
function quiet(b, t, j, day) {
  const { r, l } = b;
  wall(b, 225, -9, 133, 103, t, azure);
  for (let x of [256, 319]) windowBox(b, x, 26, t, azure);
  lantern(b, 289, 54, olive);
  for (let x of [19, 86]) post(b, x, 51, 47);
  for (let k = 0; k < 3; k++) l(19, 57 + k, 86, 57 + k, [ink, straw, walnut][k]);
  for (let i = 0; i < 3; i++) {
    r(33 + i * 14, 59, 1, 8, walnut);
    letter(b, 29 + i * 14, 65 + i, plum);
  }
  textile(b, 5, 105, 92, 33, lagoon, azure);
  textile(b, 256, 105, 90, 33, indigo, plum);
  chair(b, 36, 120, plum, j > 0 || day);
  chair(b, 300, 119, olive, j > 1 || day);
  table(b, 59, 97, 34, 26);
  letter(b, 69, 97, brick);
}
export const { composition, scene } = folio(
  'letters',
  ['Hani', 48],
  [
    ['Scrapes at the roof door', tracks, 'wood', [231, 65, 109, 63]],
    ['Measuring water at night', water, 'stone', [12, 5, 333, 89]],
    ['The wind screens', cords, 'wood', [9, 6, 329, 93]],
    ['A loose weather vane', wind, 'stone', [35, 4, 93, 92]],
    ['The turning sky chart', chart, 'wood', [1, 1, 156, 95]],
    ['Quiet work on the terrace', quiet, 'inlay', [5, 45, 340, 96]],
  ],
  { mats: [plum, azure, olive, indigo, lagoon, pine], trim: linen, sealed: true }
);
