import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function market(g, lit) {
  const { r, row, dot, rnd, oval, arch, polygon } = g;
  g.sky(39, 63);
  oval(178, 12, 9, 9, 'haze');
  oval(178, 11, 7, 7, 'chalk');
  oval(178, 10, 6, 6, 'paper');
  g.rampart(39, 'plum', 'clay', 'night', 'sand');
  r(0, 37, 240, 51, 'night');
  for (let j = 0; j < 9; j++) {
    for (let x = -(j % 2) * 9; x < 240; x += 18) {
      r(x + 1, 37 + j * 6, 17, 5, 'plum');
      row(x + 1, 37 + j * 6, 17, 'steep');
      row(x + 3, 39 + j * 6, 3 + rnd(11), 'earth');
    }
  }
  // Windows and awnings on the long, level route.
  for (let i = 0; i < 4; i++) {
    const x = 17 + i * 67;
    r(x - 15, 29, 31, 26, 'deep');
    r(x - 14, 30, 26, 21, 'burnt');
    r(x - 17, 27, 35, 5, 'night');
    row(x - 16, 28, 32, 'peach');
    row(x - 16, 30, 31, 'clay');
    for (let k = -1; k <= 1; k++) {
      const a = x + k * 8;
      arch(a, 35, 3, 11, 'earth');
      arch(a, 36, 2, 9, k === 1 ? 'plum' : 'saffron');
      row(a - 1, 37, 3, k === 1 ? 'lake' : 'chalk');
      r(a, 37, 1, 9, 'earth');
      row(a - 3, 45, 7, 'night');
    }
    for (let u = -16; u < 15; u += 6) {
      let q = (u + 16) % 12 === 0;
      r(x + u, 26, 6, 5, q ? 'berry' : 'pine');
      row(x + u, 26, 6, q ? 'pink' : 'aqua');
      r(x + u + 1, 31, 4, 2, q ? 'red' : 'lake');
    }
  }
  g.palm(45, 55, 35, 1, 17, 'ink', 'night', 'forest', 'pine');
  g.palm(194, 55, 33, 4, 18, 'ink', 'night', 'forest', 'pine');
  for (const x of [42, 198]) {
    oval(x, 58, 14, 3, 'night');
    g.plant(x, 57, 14, 'forest', 'cedar', true);
  }
  r(68, 30, 98, 32, 'ink');
  r(69, 31, 96, 26, 'earth');
  for (let j = 0; j < 4; j++)
    for (let x = 70; x < 163; x += 11) {
      r(x, 33 + j * 6, 10, 5, 'burnt');
      row(x, 33 + j * 6, 9, 'clay');
    }
  r(63, 32, 108, 6, 'night');
  row(63, 32, 108, 'sand');
  row(65, 33, 104, 'clay');
  // The story room.
  r(86, 8, 62, 31, 'deep');
  r(87, 9, 59, 28, 'burnt');
  for (let y = 12; y < 36; y += 6) {
    row(87, y, 57, 'clay');
    row(88, y + 1, 57, 'earth');
  }
  r(82, 5, 70, 6, 'ink');
  r(83, 6, 68, 3, 'clay');
  row(83, 6, 67, 'gold');
  for (let x = 84; x < 150; x += 6) {
    r(x, 3, 4, 4, 'burnt');
    row(x, 3, 3, 'peach');
  }
  for (const x of [94, 140]) {
    r(x - 3, 10, 7, 28, 'night');
    r(x - 2, 10, 4, 28, 'plum');
    row(x - 3, 13, 6, 'gold');
    row(x - 3, 32, 6, 'saffron');
  }
  arch(117, 9, 14, 30, 'night');
  arch(117, 10, 13, 28, 'clay');
  arch(117, 12, 11, 26, 'gold');
  arch(117, 13, 10, 25, 'warm');
  arch(117, 15, 8, 23, lit === 1 ? 'gold' : 'peach');
  r(111, 21, 13, 16, lit === 1 ? 'paper' : 'sand');
  for (let x of [106, 123]) {
    r(x, 21, 6, 17, 'berry');
    r(x + 1, 21, 2, 15, 'red');
    row(x, 28, 6, 'saffron');
  }
  row(108, 37, 18, 'paper');
  for (let x of [77, 157]) {
    r(x - 1, 24, 3, 10, 'night');
    r(x, 24, 1, 10, 'gold');
    oval(x, 23, 3, 5, 'berry');
    oval(x, 24, 2, 3, 'gold');
    r(x, 22, 1, 3, 'white');
  }
  const under = lit === 0;
  if (under) {
    oval(120, 75, 47, 11, 'burnt');
    oval(120, 75, 37, 8, 'clay');
    oval(120, 76, 22, 4, 'peach');
  }
  for (let j = 0; j < 6; j++) {
    let y = 38 + j * 6,
      x = 96 - j * 3,
      w = 42 + j * 6;
    let warm = under || lit === 3 || (lit === 1 && j === 0);
    r(x - 2, y, w + 4, 7, 'night');
    r(x, y, w, 5, warm ? 'clay' : 'plum');
    row(x, y, w, warm ? 'chalk' : 'steep');
    row(x + 1, y + 1, w - 2, warm ? 'peach' : 'earth');
    for (let a = x + 7 + j; a < x + w; a += 17) {
      r(a, y, 1, 5, warm ? 'burnt' : 'deep');
      row(a + 1, y + 1, 2, warm ? 'sand' : 'plum');
    }
    // Turquoise runner, stitched border.
    r(110 - j, y, 14 + 2 * j, 6, warm ? 'lake' : 'forest');
    row(110 - j, y, 14 + 2 * j, warm ? 'aqua' : 'pine');
    dot(111 - j, y + 3, warm ? 'gold' : 'cedar');
    dot(122 + j, y + 3, warm ? 'gold' : 'cedar');
    r(x - 5, y - 4, 4, 9, 'earth');
    r(x + w + 1, y - 4, 4, 9, 'earth');
    row(x - 5, y - 4, 4, 'peach');
    row(x + w + 1, y - 4, 4, 'peach');
  }
  for (const x of [36, 202]) {
    const active = x === 202 && lit === 2;
    oval(x, 73, 20, 5, active ? 'clay' : 'night');
    r(x - 12, 64, 24, 8, 'earth');
    r(x - 14, 60, 28, 5, 'deep');
    r(x - 13, 60, 26, 3, 'clay');
    row(x - 13, 60, 26, active ? 'gold' : 'peach');
    r(x - 8, 64, 2, 8, 'burnt');
    r(x + 7, 64, 2, 8, 'burnt');
  }
  for (let i = 0; i < 7; i++) {
    const x = 22 + i * 3;
    r(x, 51 + rnd(3), 3, 9, ['pine', 'berry', 'earth'][i % 3]);
    dot(x + 1, 57, 'gold');
  }
  // Two loose leaves of the book.
  for (const [x, y] of [
    [64, 74],
    [70, 79],
  ]) {
    r(x, y, 9, 5, 'deep');
    r(x - 1, y - 1, 9, 5, 'sand');
    row(x, y, 6, 'burnt');
    row(x + 1, y + 2, 5, 'clay');
  }
  if (under)
    polygon(
      [
        [137, 73],
        [168, 73],
        [190, 84],
        [151, 84],
      ],
      'clay'
    );
}
function windowView(g, pos) {
  const { r, row, record, dot } = g;
  market(g, 3);
  const high = [76, 45, 31][pos];
  for (let y = high; y < 88; y += 9) {
    const first = ((y - high) / 9) % 2;
    for (let x = first * 11 - 22; x < 240; x += 22) {
      r(x, y, 22, 9, 'night');
      r(x + 1, y, 21, 8, 'plum');
      r(x + 1, y, 20, 6, 'steep');
      row(x + 1, y, 20, 'clay');
      row(x + 2, y + 1, 7, 'burnt');
      dot(x + 13, y + 4, 'earth');
    }
  }
  r(0, high - 2, 240, 4, 'earth');
  row(0, high - 2, 240, 'sand');
  row(0, high - 1, 240, 'peach');
  // View through the wooden jamb.
  for (const x of [0, 215]) {
    r(x, 0, 25, 88, 'ink');
    r(x + 3, 0, 15, 88, 'deep');
    r(x + 5, 0, 2, 88, 'earth');
    r(x + 14, 0, 2, 88, 'burnt');
    for (const y of [14, 69]) {
      r(x + 1, y, 23, 6, 'night');
      row(x + 2, y, 20, 'clay');
      r(x + 10, y + 1, 3, 3, 'saffron');
    }
  }
  r(0, 83, 240, 5, 'ink');
  row(10, 82, 220, 'clay');
  record('Height of the wall as seen from the booth', 25, high - 2, 190, 84 - high);
}
function lamp(g, pos) {
  market(g, pos);
  const { r, line, oval, record, row } = g;
  const [x, y] = [
    [151, 66],
    [105, 29],
    [203, 53],
  ][pos];
  r(x - 7, y + 6, 15, 3, 'earth');
  row(x - 5, y + 6, 11, 'saffron');
  oval(x, y - 5, 5, 4, 'ink');
  oval(x, y - 6, 4, 2, 'earth');
  line(x - 1, y - 8, x + 1, y - 8, 'sand');
  g.lamp(x, y - 7, 0);
  record('Razan’s lantern', x - 8, y - 10, 16, 20);
}
export function paintLastLight(plot, part, pos, take) {
  const g = chisels(studio(plot, 'camp', take));
  if (part) lamp(g, pos);
  else windowView(g, pos);
}
