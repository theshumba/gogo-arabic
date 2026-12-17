import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter, rolls, thread, fronds, smallShip } from '../../art/craft/details.js';
import { post, ochre, flysheet } from '../../art/craft/canvaswork.js';
import { table } from './folio.js';
import { sitting } from './twilight.js';
import { caseBox } from './wadi.js';
import { coil, cliff, beam, inside } from './harbour.js';
import { voyage, colours, coast, pier, pole, lines, skiff } from './shoal.js';
const { ink, walnut, timber, oak, ivory } = p;
const { brick, plum, lagoon, indigo, pine, azure, olive } = threads;

// Mays learns to recognise the owner of a thing from the trace of its
// repair. A striped bench travels out, comes apart and returns as a gate.
function palm(b, x, y, h, v) {
  const { r, l, d } = b;
  for (let i = 0; i < h; i++) {
    const z = x + Math.round(5 * Math.cos(i * 0.1));
    r(z - 3, y - h + i, 7, 1, ink);
    r(z - 2, y - h + i, 5, 1, i % 5 ? timber : walnut);
    d(z - 1, y - h + i, oak);
  }
  for (let k = -3; k <= 3; k++)
    for (let a = 0; a < 24; a++) {
      const dx = Math.round(k * a * 0.47),
        dy = Math.round(-15 * Math.sin(a * 0.087) + a * a * 0.033 + 0.36 * Math.abs(dx));
      const z = x + 5 + dx,
        hi = y - h + dy;
      const n = Math.round(3 * Math.sin(a / 9) + 1);
      r(z, hi, 3, n + 2, ink);
      r(z, hi, 2, n, v[a % 4 ? 2 : 1]);
      d(z, hi, v[4]);
    }
  l(x + 1, y - h, x + 5, y - h + 2, v[2]);
  fronds(b, x + 4, y - h + 4, v);
}
function bench(b, x, y, n = 4) {
  for (let a of [x, x + 59]) post(b, a, y - 35, 44, brick);
  for (let i = 0; i < n; i++) {
    beam(b, x + 1, y - 34 + 7 * i, 57, azure);
    b.r(x + 23, y - 34 + 7 * i, 6, 6, brick[2]);
    b.d(x + 23, y - 33 + 7 * i, ivory);
  }
  beam(b, x - 5, y - 8, 68, pine);
}
function beach(b, t, j) {
  cliff(b, 42, 44, 194, 18, t);
  palm(b, 119, 50, 31, pine);
  palm(b, 151, 47, 29, olive);
  for (let i = 0; i < 4; i++) {
    const x = 174 + 40 * i - j * 42,
      y = 67 + i * 6 + Math.round(Math.sin(j) * 3);
    b.oval(x, y, 16, 3, indigo[0]);
    beam(b, x - 16, y - 4, 33, lagoon);
    b.r(x - 4, y - 4, 6, 6, brick[2]);
    b.r(x - 12, y + 3, 26, 1, t.sea[4], 0.65);
  }
  for (let x of [14, 320]) {
    palm(b, x, 101, 72, olive);
    fronds(b, x, 103, olive);
  }
  coil(b, 54, 118, 19);
  sitting.basket(b, 277, 108, plum);
}
function settlers(b, t, j) {
  cliff(b, 25, 53, 290, 22, t);
  for (let [x, v] of [
    [34, brick],
    [134, azure],
    [222, plum],
  ]) {
    for (let a of [x + 8, x + 78]) post(b, a, 32, 36, v);
    flysheet(b, x, 20, 88, 18, 42, v, ochre, 1);
    sitting.basket(b, x + 26, 66, brick);
  }
  skiff(b, 52 + 39 * j, 86, 77, lagoon, 1);
  for (let x of [22, 327]) palm(b, x, 101, 73, pine);
  caseBox(b, 269, 127, azure, 64);
  coil(b, 42, 121, 25);
}
function shelves(b, t, j) {
  inside(b, t);
  for (let x of [9, 243]) {
    for (let i = 0; i < 3; i++) {
      const y = 32 + 23 * i;
      beam(b, x, y, 98, indigo);
      for (let k = 0; k < 3; k++) {
        const z = x + 15 + k * 30;
        if ((i + k) % 3 === 0) coil(b, z, y, 11);
        else if ((i + k) % 3 === 1) smallShip(b, z, y - 4, brick);
        else sitting.basket(b, z, y);
      }
    }
  }
  bench(b, 146, 91, j + 1);
  skiff(b, 133, 55, 68, pine);
}
function yard(b, t, j) {
  pole(b, 89, 97, 88, azure);
  pole(b, 264, 95, 88, plum);
  lines(b, 90, 14, 175, 21, j, brick);
  for (let x of [7, 270]) {
    bench(b, x + 9, 85, x === 7 ? 4 - j : 1 + j);
    table(b, x, 89, 75, 17, lagoon);
    thread(b, x + 17, 89, plum);
    rolls(b, x + 51, 92, brick);
  }
  skiff(b, 110 + j * 15, 81, 87, pine, 2);
}
function owners(b, t, j, day) {
  coast(b, t, 109, 43, 128, 21, day);
  for (let [x, v] of [
    [14, azure],
    [255, brick],
  ]) {
    pier(b, x, 78, 73, v);
    post(b, x + 13, 14, 78, azure);
    post(b, x + 70, 14, 78, azure);
    beam(b, x + 6, 14, 72, v);
    for (let k = 0; k < 4; k++) {
      const a = x + 18 + k * 12;
      b.r(a, 20, 1, 16, ink);
      letter(b, a - 3, 34, colours[k]);
    }
  }
  skiff(b, 92 + 18 * j, 80, 94, lagoon, 4 - j);
  for (let k = 0; k < j; k++) sitting.basket(b, 315 - k * 25, 103, plum);
  caseBox(b, 21, 117, pine, 59);
}
function together(b, t, j) {
  cliff(b, 58, 39, 231, 18, t);
  for (let x of [110, 234]) palm(b, x, 46, 27, pine);
  for (let x of [73, 270]) post(b, x, 12, 86, lagoon);
  lines(b, 73, 11, 196, 9, j, plum);
  for (let x of [9, 274]) bench(b, x + 4, 96);
  for (let x of [14, 333]) {
    fronds(b, x, 108, olive);
    fronds(b, x + 7, 105, pine);
  }
  skiff(b, 128, 79, 83, pine, 2);
  for (let x of [30, 312]) fronds(b, x, 112, olive);
  for (let i = 0; i <= j; i++) smallShip(b, 48 + 13 * i, 108, colours[i]);
}
export const { composition, scene } = voyage(
  'island',
  ['Mays', 238],
  [
    ['Four striped planks', beach, 'sand', [45, 45, 274, 45]],
    ['A little town of awnings', settlers, 'sand', [34, 15, 273, 55]],
    ['Identical things', shelves, 'wood', [7, 14, 103, 79]],
    ['One bench becomes another', yard, 'sand', [8, 42, 336, 52]],
    ['Each owner has a ticket', owners, 'wood', [12, 15, 321, 61]],
    ['A gate made of benches', together, 'sand', [12, 10, 323, 83]],
  ]
);
