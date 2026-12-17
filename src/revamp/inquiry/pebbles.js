// Ten pomegranates and a cup that only reaches the surface three times.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function stone(g, x, y) {
  g.oval(x + 1, y + 1, 4, 3, 'burnt');
  g.oval(x, y, 4, 3, 'ink');
  g.row(x - 2, y - 2, 3, 'smoke');
  g.row(x + 2, y + 1, 2, 'plum');
}
function trees(g, pos) {
  const { r, row, oval, dot, rnd, record } = g;
  r(0, 0, 240, 88, 'peach');
  g.sky(31);
  g.ridge(
    32,
    [
      [0, 23],
      [25, 13],
      [53, 24],
      [93, 13],
      [121, 18],
      [161, 9],
      [190, 17],
      [216, 12],
      [240, 16],
    ],
    'peach',
    'sand'
  );
  r(0, 27, 240, 7, 'blue');
  r(0, 33, 240, 8, 'sand');
  for (let i = 0; i < 80; i++) row(rnd(240), 26 + rnd(7), 1 + rnd(8), 'spray');
  g.palm(41, 33, 24, 4, 13);
  g.palm(178, 30, 15, -3, 9);
  g.palm(202, 34, 24, -4, 11);
  for (let x of [4, 231]) {
    r(x, 0, 5, 58, 'earth');
    r(x + 1, 0, 2, 55, 'peach');
  }
  g.textile(0, -8, 240, 15, 'berry', 'red', 'gold');
  r(0, 39, 240, 22, 'burnt');
  r(0, 39, 240, 5, 'clay');
  row(0, 40, 240, 'peach');
  for (let i = 0; i < 49; i++) row(rnd(240), 42 + rnd(16), 2 + rnd(8), 'earth');
  const count = [7, 2, 3][pos];
  for (let i = 0; i < 10; i++) {
    const x = 16 + i * 23,
      y = 42,
      h = 9 + rnd(7);
    oval(x + 2, y + 16, 9, 2, 'earth');
    r(x - 6, y, 13, 16, 'deep');
    r(x - 5, y + 2, 11, 13, 'clay');
    r(x - 5, y + 2, 5, 11, 'peach');
    row(x - 5, y + 8, 10, 'gold');
    row(x - 5, y + 9, 10, 'burnt');
    r(x - 9, y - 2, 19, 7, 'deep');
    r(x - 8, y - 1, 17, 5, 'sand');
    row(x - 8, y + 3, 17, 'clay');
    oval(x, y - 2, 9, 3, 'earth');
    oval(x, y - 2, 8, 2, 'deep');
    r(x - 1, y - h, 2, h, 'earth');
    g.line(x, y - 6, x - 6, y - h, 'cedar');
    g.line(x, y - 4, x + 6, y - h + 2, 'forest');
    for (let [a, b] of [
      [-5, -1],
      [4, 2],
      [0, -6],
      [1, 0],
    ]) {
      const v = y - h + b;
      oval(x + a, v, 4, 4, 'forest');
      oval(x + a - 1, v - 1, 3, 3, 'leaf');
      row(x + a - 3, v - 3, 4, 'pear');
    }
    if (i % 3) {
      oval(x + 4, y - h + 2, 2, 3, 'red');
      r(x + 4, y - h - 2, 2, 2, 'berry');
      dot(x + 3, y - h + 1, 'pink');
    }
    if (i < count) stone(g, x, y + 4);
  }
  r(0, 60, 240, 28, 'earth');
  row(0, 61, 240, 'sand');
  r(0, 62, 240, 26, 'clay');
  g.textile(17, 64, 206, 21, 'pine', 'pool', 'aqua');
  r(32, 67, 176, 15, 'chalk');
  r(32, 69, 176, 11, 'paper');
  for (let i = 0; i < 10 - count; i++) stone(g, 120 + (i - (9 - count) / 2) * 15, 74);
  record('Pots with a black stone', 7, 28, count * 23, 29);
  record('Still in his sleeve', 32, 67, 176, 15);
}
function ladle(g, pos) {
  const { r, row, oval, line, dot, rnd, record } = g;
  r(0, 0, 240, 88, 'earth');
  for (let y of [2, 16, 30, 44, 58]) {
    r(0, y, 240, 12, 'burnt');
    row(0, y, 240, 'clay');
    for (let i = 0; i < 17; i++) row(rnd(240), y + 2 + rnd(8), 2 + rnd(12), 'earth');
  }
  for (let x of [14, 190]) {
    r(x, 1, 37, 46, 'deep');
    oval(x + 18, 15, 18, 14, 'deep');
    r(x + 2, 12, 33, 31, 'bank');
    oval(x + 18, 14, 16, 10, 'bank');
    r(x + 2, 28, 33, 14, 'lake');
    g.lamp(x + 18, 0, 13);
    r(x, 37, 37, 5, 'pool');
    row(x - 2, 43, 41, 'peach');
  }
  r(0, 69, 240, 19, 'clay');
  row(0, 69, 240, 'sand');
  for (let i = 0; i < 45; i++) row(rnd(240), 72 + rnd(16), rnd(7) + 1, 'burnt');
  // The cup and the line round the vase stay fixed. Each version shows one instrument.
  oval(119, 80, 57, 4, 'burnt');
  r(81, 11, 78, 66, 'night');
  r(83, 12, 74, 65, 'bank');
  r(88, 12, 64, 62, 'lake');
  r(85, 11, 2, 62, 'blue');
  r(153, 11, 2, 62, 'blue');
  r(85, 41, 70, 33, 'pool');
  r(89, 41, 62, 31, 'blue');
  row(86, 41, 68, 'spray');
  row(89, 42, 46, 'aqua');
  r(80, 7, 80, 7, 'forest');
  r(81, 8, 78, 4, 'aqua');
  row(82, 8, 75, 'white');
  for (let i = 0; i < 32; i++) row(92 + rnd(55), 43 + rnd(28), 2 + rnd(5), 'aqua');
  r(83, 73, 74, 6, 'bank');
  r(85, 74, 70, 3, 'aqua');
  row(89, 74, 25, 'spray');
  r(90, 15, 2, 50, 'spray');
  for (let x of [21, 39, 57]) {
    oval(x, 77, 9, 2, 'earth');
    r(x - 6, 64, 13, 13, 'deep');
    r(x - 5, 65, 11, 11, 'sand');
    r(x - 5, 65, 5, 10, 'chalk');
    row(x - 5, 71, 11, 'saffron');
    oval(x, 64, 7, 2, 'white');
    oval(x, 64, 6, 1, 'pool');
  }
  oval(206, 80, 19, 3, 'burnt');
  r(191, 72, 29, 8, 'earth');
  r(192, 72, 27, 5, 'sand');
  row(194, 74, 23, 'peach');
  g.plant(205, 64, 11, 'cedar', 'pear', true);
  r(197, 63, 17, 9, 'berry');
  r(198, 65, 14, 6, 'red');
  row(197, 64, 17, 'gold');
  row(199, 68, 12, 'pink');
  r(77, 33, 85, 2, 'white');
  r(78, 34, 5, 2, 'chalk');
  line(77, 33, 70, 40, 'white');
  if (pos === 0) {
    r(110, 18, 20, 16, 'night');
    r(111, 19, 18, 13, 'sand');
    r(112, 20, 8, 11, 'paper');
    row(111, 26, 18, 'flame');
    oval(119, 18, 11, 3, 'white');
    oval(119, 18, 9, 2, 'earth');
  } else {
    const x = 115,
      y = pos === 1 ? 61 : 29;
    line(135, 0, x + 3, y - 2, 'earth', 5);
    line(136, 0, x + 4, y - 2, 'gold', 2);
    oval(x, y, 12, 6, 'earth');
    oval(x, y - 1, 11, 5, 'saffron');
    oval(x, y - 2, 12, 4, 'sand');
    oval(x, y - 2, 10, 2, pos === 1 ? 'lake' : 'burnt');
    if (pos === 1) {
      row(x - 5, y - 3, 10, 'aqua');
      row(x - 14, y, 6, 'spray');
      row(x + 8, y + 2, 8, 'spray');
    }
  }
  dot(83, 8, 'white');
  record('Where the cup stops', 78, 33, 85, 2);
  record('Lower waterline', 85, 41, 70, 33);
}
export function paintPebbles(plot, part, pos, take) {
  const g = chisels(studio(plot, 'oasis', take));
  if (part) ladle(g, pos);
  else trees(g, pos);
}
