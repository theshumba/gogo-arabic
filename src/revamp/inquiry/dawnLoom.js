// At dawn, neighbouring tents share a post. In the yard, count
// the bound blankets by the golden cords around their folded edges.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function daybreak(g) {
  const { sky, oval, ridge, palm, polygon, row, dot, r, strata } = g;
  sky(48, 32);
  oval(81, 34, 15, 15, 'sand');
  oval(81, 34, 11, 11, 'paper');
  ridge(
    48,
    [
      [0, 34],
      [31, 29],
      [52, 38],
      [88, 33],
      [132, 16],
      [171, 30],
      [208, 22],
      [239, 32],
    ],
    'far',
    'haze'
  );
  ridge(
    54,
    [
      [0, 24],
      [45, 38],
      [57, 43],
      [97, 36],
      [139, 29],
      [185, 39],
      [222, 31],
      [239, 24],
    ],
    'rock'
  );
  for (let x of [29, 59, 116, 159, 195]) {
    const y = 42 - (x % 5);
    r(x, y, 19, 12, 'steep');
    polygon(
      [
        [x - 3, y + 1],
        [x + 9, y - 7],
        [x + 22, y + 1],
      ],
      'earth'
    );
    row(x - 2, y, 21, 'peach');
    r(x + 3, y + 3, 3, 4, 'gold');
  }
  r(0, 48, 240, 40, 'clay');
  row(0, 48, 240, 'haze');
  strata(0, 50, 239, 38, 'burnt', 'sand', 110);
  for (let i = 0; i < 18; i++) dot(44 + i * 7, 50 + (i % 7), 'chalk');
  palm(21, 53, 26, 7, 14);
  palm(226, 54, 35, -5, 18);
}
function cloth(g, x, y, w, h, i) {
  const { r, row, line, dot } = g;
  const [base, mid, high] = [
    ['lake', 'blue', 'spray'],
    ['berry', 'red', 'peach'],
    ['forest', 'cedar', 'lime'],
  ][i % 3];
  r(x, y, w, h, base);
  for (let u = 3; u < w; u += 5) r(x + u, y, 2, h, mid);
  for (let z = 2; z < h; z += 4) {
    row(x, y + z, w, base);
    if (z + 1 < h) row(x, y + z + 1, w, mid);
  }
  for (let x1 = x + 5; x1 < x + w - 3; x1 += 8) {
    let z = y + Math.floor(h / 2);
    for (let a of [-1, 1]) {
      line(x1, z - 3, x1 + a * 3, z, high);
      line(x1, z + 3, x1 + a * 3, z, high);
    }
    dot(x1, z, 'paper');
  }
  for (let z of [0, 1, h - 2, h - 1]) row(x, y + z, w, z % 2 ? 'peach' : 'chalk');
}
function tent(g, pos) {
  const { r, polygon, oval, row, lamp, line, dot, textile, record } = g;
  daybreak(g);
  r(0, 53, 240, 35, 'deep');
  for (let j = 0; j < 5; j++) {
    row(0, 55 + 8 * j, 240, 'earth');
    for (let x = (j % 2) * 17; x < 240; x += 37) r(x, 55 + 8 * j, 1, 7, 'night');
  }
  textile(7, 64, 89, 23, 'plum', 'red', 'gold');
  textile(118, 62, 118, 25, 'pine', 'blue', 'sand');
  r(118, 0, 122, 57, 'night');
  for (let i = 0; i < 13; i++) r(125 + i * 9, 4, 2, 51, 'deep');
  r(0, 0, 20, 54, 'night');
  polygon(
    [
      [0, 0],
      [136, 0],
      [107, 13],
      [49, 12],
      [0, 29],
    ],
    'deep'
  );
  for (let j = 0; j < 3; j++) line(0, 24 + j * 2, 57, 7 + j * 2, j === 2 ? 'gold' : 'burnt');
  r(54, 8, 185, 6, 'earth');
  row(54, 10, 185, 'peach');
  row(54, 12, 185, 'saffron');
  for (let j = 0; j < 3; j++) {
    const x = [12, 112, 231][j];
    r(x - 4, 0, 10, 62, 'ink');
    r(x - 3, 0, 8, 60, 'earth');
    r(x - 2, 0, 2, 59, 'peach');
    for (let y of [3, 8, 48, 54]) {
      r(x - 5, y, 12, 4, 'night');
      row(x - 5, y, 12, 'sand');
      row(x - 5, y + 2, 12, 'clay');
    }
  }
  lamp(21, 13, 8);
  lamp(218, 10, 10);
  record('Shared post', 108, 0, 10, 61);
  // The high shelf slots into the pole. The other cup positions
  // have their own supports at floor level.
  r(79, 35, 36, 4, 'night');
  line(90, 40, 109, 51, 'earth', 3);
  r(78, 34, 37, 3, 'clay');
  row(78, 34, 37, 'chalk');
  record('Shared shelf', 78, 34, 37, 6);
  for (let x of [29, 71]) {
    const y = x === 29 ? 49 : 59;
    oval(x, y + 16, 17, 3, 'ink');
    for (let a of [-1, 1]) {
      r(x + 10 * a - 1, y + 1, 4, 16, 'burnt');
      r(x + 10 * a - 1, y + 1, 1, 16, 'peach');
    }
    r(x - 15, y, 31, 6, 'earth');
    row(x - 15, y, 31, 'chalk');
    row(x - 15, y + 1, 31, 'peach');
    record(x === 29 ? 'High stool' : 'Low stool', x - 15, y, 31, 18);
  }
  const [u, y] = [
    [29, 49],
    [71, 59],
    [92, 34],
  ][pos];
  oval(u, y - 2, 9, 2, 'earth');
  r(u - 7, y - 11, 15, 10, 'bank');
  r(u - 6, y - 10, 13, 8, 'pool');
  r(u - 5, y - 9, 2, 5, 'aqua');
  row(u - 7, y - 4, 15, 'gold');
  oval(u, y - 11, 8, 3, 'chalk');
  oval(u, y - 11, 6, 2, 'lake');
  if (pos === 2) {
    for (let j = 0; j < 2; j++) {
      row(u - 4 + j * 5, y - 11 - j, 3, 'spray');
      dot(u - 2 + j * 5, y - 12 - j, 'white');
      r(u - 7 + j * 14, y - 17 + j * 2, 2, 3, 'aqua');
      dot(u - 7 + j * 14, y - 17 + j * 2, 'paper');
    }
  } else row(u - 5, y - 11, 11, 'spray');
  record('Cup of water', u - 8, y - 15, 17, 15);
  // Weaving frame with a tie to the central pole and a loose shuttle.
  line(111, 24, 146, 21, 'sand', 2);
  line(110, 26, 146, 23, 'peach');
  r(109, 23, 7, 7, 'earth');
  r(110, 24, 5, 5, 'chalk');
  row(110, 26, 5, 'clay');
  record('Cord between loom and pole', 111, 20, 32, 9);
  oval(169, 73, 43, 5, 'ink');
  for (let x of [138, 200]) {
    r(x - 4, 13, 8, 61, 'ink');
    r(x - 3, 14, 6, 59, 'clay');
    r(x - 2, 14, 2, 58, 'sand');
    r(x - 6, 69, 12, 5, 'earth');
    row(x - 6, 69, 12, 'peach');
  }
  for (let i of [17, 63]) {
    r(132, i, 75, 6, 'earth');
    row(132, i, 75, 'sand');
    row(133, i + 1, 73, 'peach');
  }
  for (let i = 0; i < 22; i++) r(146 + 2 * i, 21, 1, 41, i % 3 ? 'sand' : 'chalk');
  cloth(g, 146, 39, 44, 26, 1);
  line(144, 35, 192, 29, 'deep', 3);
  line(144, 35, 192, 29, 'gold');
  r(161, 35, 20, 3, 'pine');
  row(162, 35, 18, 'blue');
  record('Loom', 132, 13, 76, 61);
  for (let j = 0; j < 3; j++) {
    let x = 209 + j * 7,
      z = 69 + (j % 2) * 7;
    oval(x, z, 5, 3, 'ink');
    r(x - 3, z - 9, 7, 9, ['sky', 'red', 'saffron'][j]);
    for (let y of [z - 10, z - 1]) row(x - 4, y, 9, 'peach');
    r(x - 1, z - 12, 3, 2, 'sand');
    dot(x + 1, z - 6, 'paper');
  }
  record('Thread on spindles', 204, 57, 25, 20);
}
function cart(g, x, num, first) {
  const { r, oval, line, row, record, dot } = g;
  oval(x, 78, 47, 6, 'earth');
  for (let dx of [-28, 28]) {
    const u = x + dx;
    oval(u, 70, 10, 10, 'ink');
    oval(u, 70, 8, 8, 'sand');
    oval(u, 70, 6, 6, 'earth');
    for (let n = -1; n < 2; n++) line(u - 5, 70 - 5 * n, u + 5, 70 + 5 * n, 'peach');
    r(u - 2, 68, 5, 5, 'deep');
    row(u - 1, 70, 3, 'chalk');
  }
  line(x + 34, 59, x + 53, 51, 'night', 4);
  line(x + 35, 59, x + 52, 52, 'peach');
  r(x - 42, 57, 84, 9, 'night');
  r(x - 41, 58, 82, 6, 'burnt');
  row(x - 42, 57, 84, 'chalk');
  row(x - 41, 60, 82, 'clay');
  for (let j = 0; j < 7; j++) r(x - 37 + 12 * j, 59, 3, 5, 'earth');
  for (let z = 0; z < num; z++) {
    const u = x - 22 + (z % 2) * 33 + (z === num - 1 && num % 2 === 1 ? 15 : 0);
    const b = 43 - 15 * Math.floor(z / 2);
    r(u - 1, b - 1, 33, 15, 'ink');
    cloth(g, u, b, 31, 12, (first ? 0 : 1) + z);
    for (let j of [4, 26]) {
      r(u + j, b - 1, 2, 14, 'earth');
      r(u + j, b, 1, 12, 'gold');
      dot(u + j, b + 8, 'paper');
    }
    record('Folded blanket ' + (z + 1), u - 1, b - 1, 33, 15);
  }
  r(x - 35, 21, 3, 37, 'deep');
  r(x - 34, 21, 1, 36, 'sand');
  r(x - 42, 14, 17, 15, 'night');
  r(x - 41, 15, 15, 13, first ? 'pine' : 'berry');
  for (let i = 0; i < (first ? 1 : 2); i++) {
    const u = x - 33 + (first ? 0 : 5 * i - 3);
    r(u - 1, 18, 3, 7, 'chalk');
    row(u - 1, 18, 3, 'paper');
  }
  record(first ? 'First departure' : 'Second departure', x - 42, 14, 94, 65);
}
function yard(g, pos) {
  daybreak(g);
  const { r, plant, row, tether, record } = g;
  for (let x of [6, 122, 234]) {
    r(x - 2, 0, 4, 57, 'night');
    r(x - 1, 0, 1, 57, 'peach');
    plant(x, 56, 7, 'forest', 'leaf', true);
  }
  for (let x of [6, 122]) {
    tether(x, 2, x + 112, 1, 6, 'night', (a, b) => {
      if (a % 8 < 4) row(a, b + 1, 1, 'gold');
    });
  }
  record('Camp drying line', 6, 1, 224, 10);
  const n = [2, 3, 4][pos];
  cart(g, 56, n, true);
  cart(g, 171, 6 - n, false);
}
export function paintDawnLoom(plot, part, pos, take) {
  const g = chisels(studio(plot, part ? 'market' : 'camp', take));
  if (part) yard(g, pos);
  else tent(g, pos);
}
