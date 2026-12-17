import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter, rolls, thread } from '../../art/craft/details.js';
import { post } from '../../art/craft/canvaswork.js';
import { table, sill } from './folio.js';
import { caseBox } from './wadi.js';
import { wheel } from './hedgerow.js';
import { dhow, coil, crate, cliff, beam, inside, sailcloth } from './harbour.js';
import { voyage, colours, coast, pier, pole, lines, skiff, lightHouse } from './shoal.js';
const { ink, oak, straw, gilt, ivory } = p;
const { brick, lagoon, indigo, mulberry, pine, azure } = threads;

// Safiya's six crew tokens, one for every agreement, are tied to the rail.
// The wheel comes round again on night 24.
function tiller(b, x, y, j) {
  post(b, x, y - 29, 36, brick);
  wheel(b, x, y - 23, 21, j, azure);
  for (let i = 0; i < 8; i++) {
    const a = ((3 * i + j) * Math.PI) / 12;
    b.l(
      x + 19 * Math.cos(a),
      y - 23 + 19 * Math.sin(a),
      x + 25 * Math.cos(a),
      y - 23 + 25 * Math.sin(a),
      straw
    );
    b.oval(x + 25 * Math.cos(a), y - 23 + 25 * Math.sin(a), 2, 2, oak);
  }
}
function votes(b, x, y, j) {
  for (let i = 0; i < 6; i++) {
    let z = x + i * 14,
      u = colours[i];
    b.r(z - 1, y, 3, 17, ink);
    b.r(z, y + 1, 1, 15, gilt);
    b.gem(z, y + 15, 6, ink);
    b.gem(z, y + 15, 5, u[2]);
    if (i < j) b.gem(z, y + 15, 3, ivory);
  }
}
function deck(b, t, j, day) {
  coast(b, t, 235, 36, 126, 25, day);
  dhow(b, 41 + j * 15, 71, 74, t, pine);
  for (let x of [7, 69, 285, 342]) post(b, x, 64, 33, pine);
  pier(b, 0, 74, 352, azure);
  tiller(b, 176, 81, j);
  sailcloth(b, -49, 0, 148, 62, brick);
  sailcloth(b, 254, -2, 118, 56, azure);
  for (let x of [96, 255]) {
    post(b, x, 0, 96, brick);
    coil(b, x, 97, 17);
  }
  crate(b, 5, 95, 27, brick);
  crate(b, 31, 88, 38, azure);
  votes(b, 268, 77, j);
}
function cargo(b, t, j, day) {
  coast(b, t, 98, 37, 132, 17, day);
  for (let [x, v] of [
    [7, lagoon],
    [281, mulberry],
  ]) {
    for (let i = 0; i < 3; i++)
      for (let k = 0; k <= i; k++) crate(b, x + 10 * (2 - i) + 21 * k, 39 + i * 21, 21, v);
  }
  // Cargo net moves along the crossbar to clear access to the stern.
  for (let x of [87, 266]) post(b, x, 6, 89, indigo);
  beam(b, 75, 5, 203, indigo);
  const x = 125 + 24 * j;
  b.r(x, 8, 2, 25, ink);
  wheel(b, x, 17, 9, j, pine);
  b.l(x, 30, x - 22, 48, gilt);
  b.l(x, 30, x + 22, 48, gilt);
  crate(b, x - 19, 43, 19, azure);
  crate(b, x, 43, 19, brick);
  b.r(x - 24, 61, 49, 5, ink);
  b.r(x - 23, 61, 47, 2, oak);
  for (let u = -21; u < 21; u += 7) {
    b.l(x + u, 46, x + u + 7, 61, ivory);
    b.l(x + u, 61, x + u + 7, 46, ivory);
  }
  for (let x of [83, 271]) coil(b, x, 99, 16);
}
function sails(b, t, j) {
  skiff(b, 85, 84, 64, brick, 2);
  skiff(b, 224, 83, 59, lagoon);
  for (let x of [25, 171, 319]) post(b, x, 0, 96, pine);
  for (let [x, h, v] of [
    [20, 58, lagoon],
    [169, 29 + 10 * j, brick],
  ])
    sailcloth(b, x, 3, 148, h, v);
  b.l(23, 10, 3, 71, gilt);
  b.l(321, 9, 351, 70, gilt);
  for (let x of [27, 322]) coil(b, x, 100, 21);
  table(b, 252, 92, 64, 18, indigo);
  thread(b, 263, 85, brick);
  rolls(b, 286, 92, lagoon);
}
function benches(b, t, j) {
  inside(b, t);
  dhow(b, 131 + 4 * j, 68, 70, t, brick);
  for (let [x, v] of [
    [17, indigo],
    [251, lagoon],
  ]) {
    table(b, x, 70, 86, 19, v);
    sill(b, x + 13, 17, 57, 27, v);
    letter(b, x + 15, 66, brick);
    rolls(b, x + 48, 71, azure);
    beam(b, x, 47, 85, v);
    votes(b, x + 7, 48, x === 17 ? 2 + j : 4 - j);
  }
  caseBox(b, 277, 118, brick, 58);
  coil(b, 30, 113, 22);
}
function lookout(b, t, j) {
  for (let [x, h] of [
    [-30, 27],
    [63, 16],
    [239, 25],
    [290, 44],
  ])
    cliff(b, x, 70 - h, 94, h, t);
  lightHouse(b, 322, 46, 18, t, brick);
  skiff(b, 99 + 20 * j, 60, 61, lagoon, 1);
  skiff(b, 56 + 46 * j, 81, 74, brick, 3);
  pier(b, 0, 74, 69, azure);
  pier(b, 288, 77, 64, pine);
  for (let x of [11, 276]) pole(b, x, 94, 72, brick);
  coil(b, 277, 97, 16);
  crate(b, 21, 80, 26, pine);
}
function returnQuay(b, t, j, day) {
  coast(b, t, -12, 39, 156, 22, day);
  coast(b, t, 247, 30, 130, 33, day);
  dhow(b, 131, 82, 93, t, brick);
  for (let x of [15, 255]) pier(b, x, 68, 84, azure);
  for (let x of [15, 335]) post(b, x, 1, 99, brick);
  votes(b, 260, 72, j + 3);
  lines(b, 15, 2, 320, 8, j, brick);
  tiller(b, 61, 81, j);
  crate(b, 303, 95, 22, lagoon);
  coil(b, 266, 111, 17);
}
export const { composition, scene } = voyage(
  'helm',
  ['Captain Safiya', 249],
  [
    ['A wheel between two sails', deck, 'wood', [131, 19, 86, 78]],
    ['A cradle of cargo', cargo, 'wood', [70, 4, 208, 77]],
    ['How much sail?', sails, 'wood', [18, 2, 313, 79]],
    ['Six places on each side', benches, 'wood', [18, 19, 95, 72]],
    ['Two boats inside the reef', lookout, 'wood', [71, 30, 201, 58]],
    ['Flags for all six', returnQuay, 'wood', [9, 3, 328, 88]],
  ]
);
