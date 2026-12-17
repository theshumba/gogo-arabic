import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, rolls, thread, smallShip } from '../../art/craft/details.js';
import { post, ochre, linen } from '../../art/craft/canvaswork.js';
import { book, table } from './folio.js';
import { sitting } from './twilight.js';
import { caseBox } from './wadi.js';
import { wheel } from './hedgerow.js';
import { dhow, crate, beam, inside, wind } from './harbour.js';
import { voyage, colours, coast, pier, pole, lines } from './shoal.js';
const { ink, walnut, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine, azure } = threads;

// Zaki's props never quite agree with one another. Make the joins
// obvious enough for the reader to see that this sea is made of cloth.
function curtains(b, v) {
  for (let x of [0, 278]) {
    b.r(x, 0, 74, 96, ink);
    for (let i = 1; i < 73; i++) {
      const y = 91 - Math.round(8 * Math.sin(i * 0.36) ** 2);
      b.r(x + i, 1, 1, y, v[1 + Math.round(Math.sin(i * 0.43) + 1)]);
      b.r(x + i, y - 3, 1, 2, gilt);
      b.d(x + i, y, ivory);
    }
    braid(b, x, 58, 74, v, ochre);
  }
  beam(b, 0, 1, 352, v);
  lines(b, 65, 6, 221, 12, 0, v);
}
function chop(b, x, y, w, j, v) {
  for (let i = 0; i < w; i++) {
    const z = y - Math.round(10 * Math.sin((i + j * 13) * 0.065) ** 2);
    b.r(x + i, z, 1, 97 - z, ink);
    b.r(x + i, z + 1, 1, 94 - z, i % 9 > 3 ? v[2] : v[1]);
    b.r(x + i, z + 1, 1, 3, v[3]);
    if (i % 5 !== 1) b.d(x + i, z, ivory);
    if (i % 13 === 6) b.r(x + i, z + 1, 2, 94 - z, gilt, 0.65);
  }
}
function queue(b, t, j) {
  pier(b, 6, 71, 341, pine);
  for (let i = 0; i < 11; i++) {
    const x = 21 + 31 * i;
    if (i === j + 3) post(b, x, 28, 68, brick);
    smallShip(b, x, i === j + 3 ? 26 : 67, colours[i % 6]);
  }
  caseBox(b, 14, 119, azure, 80);
  caseBox(b, 256, 119, plum, 78);
  for (let x of [13, 331]) pole(b, x, 89, 77, lagoon);
}
function storm(b, t, j) {
  curtains(b, mulberry);
  dhow(b, 119 + j * 14, 84, 79, t, brick);
  chop(b, 56, 74, 233, j, indigo);
  chop(b, 42, 88, 267, j + 2, azure);
  for (let x of [33, 302]) {
    caseBox(b, x - 12, 111, lagoon, 48);
    thread(b, x, 87, brick);
  }
}
function map(b, t, j) {
  inside(b, t);
  b.r(72, 14, 210, 69, walnut);
  b.r(74, 16, 206, 65, oak);
  b.r(76, 18, 202, 61, ivory);
  b.r(78, 20, 198, 57, azure[3]);
  for (let [x, y] of [
    [91, 23],
    [231, 26],
    [98, 52],
    [189, 57],
    [158, 25],
    [233, 58],
  ]) {
    b.oval(x + 9, y + 6, 16, 7, azure[4]);
    b.oval(x + 9, y + 5, 13, 5, straw);
    b.oval(x + 9, y + 4, 8, 4, pine[3]);
    b.d(x + 8, y + 1, ivory);
  }
  const choices = [
    [104, 44],
    [148, 65],
    [202, 37],
    [228, 46],
  ];
  for (let i = 0; i < 4; i++) {
    const [x, y] = choices[(i + j) % 4];
    if (i === 3) smallShip(b, x, y, brick);
    else {
      const [toX, toY] = choices[(i + j + 1) % 4];
      b.l(x, y, toX, toY, brick[2]);
      b.gem(x, y, 4, ivory);
      b.gem(x, y, 2, brick[2]);
    }
  }
  table(b, 54, 81, 245, 17, brick);
  for (let x of [69, 95, 233, 262]) rolls(b, x, 83, azure);
  for (let x of [31, 319]) {
    wheel(b, x, 45, 18, j, lagoon);
    sitting.light(b, x, 68, pine);
  }
}
function doubled(b, t, j) {
  for (let [x, v] of [
    [39, brick],
    [223, azure],
  ]) {
    dhow(b, x, 84, 95, t, v);
    for (let i = 0; i < 3; i++) post(b, x + 18 + i * 31, 79, 18, v);
    wind(b, x + 47, 21, 33, j % 2 ? v : pine);
  }
  beam(b, 0, 81, 352, lagoon);
  for (let x of [21, 157, 315]) {
    crate(b, x, 72, 26, plum);
    thread(b, x + 6, 72, pine);
  }
}
function screens(b, t, j) {
  curtains(b, plum);
  for (let [i, x] of [93, 156, 219].entries()) {
    post(b, x + 18, 43, 57, indigo);
    const y = 31 + (i === j ? 10 : 0),
      v = colours[(i + j) % 6];
    b.r(x, y, 41, 40, ink);
    b.r(x + 1, y + 1, 39, 38, v[3]);
    b.r(x + 4, y + 4, 33, 32, linen[3]);
    for (let k = 0; k <= i; k++)
      smallShip(b, x + 12 + (k % 2) * 15, y + 17 + Math.floor(k / 2) * 13, v);
    braid(b, x + 1, y + 35, 39, v, ochre);
  }
  for (let x of [27, 256]) {
    table(b, x, 76, 61, 18, brick);
    book(b, x + 24, 76, azure, j);
  }
}
function bow(b, t, j) {
  coast(b, t, -12, 46, 144, 18, true);
  coast(b, t, 248, 38, 122, 19, true);
  dhow(b, 121 + j * 8, 69, 76, t, plum);
  for (let x of [31, 287]) {
    post(b, x + 15, 64, 32, plum);
    caseBox(b, x - 21, 102, plum, 76);
    caseBox(b, x - 9, 83, lagoon, 51);
    for (let i = 0; i < 3; i++) smallShip(b, x + 17 * i, 62, colours[(i + j) % 6]);
  }
  table(b, 96, 79, 162, 15, pine);
  for (let i = 0; i < 5; i++) smallShip(b, 116 + 31 * i, 77, colours[i]);
}
export const { composition, scene } = voyage(
  'voyages',
  ['Zaki', 250],
  [
    ['Tickets for eleven', queue, 'wood', [8, 17, 332, 72]],
    ['A storm made of cloth', storm, 'wood', [44, 21, 259, 73]],
    ['An island in the wrong place', map, 'stone', [70, 15, 212, 63]],
    ['One ship too many', doubled, 'wood', [35, 9, 280, 80]],
    ['Three different stories', screens, 'wood', [91, 22, 171, 59]],
    ['All the boats fit in two boxes', bow, 'stone', [12, 51, 328, 47]],
  ]
);
