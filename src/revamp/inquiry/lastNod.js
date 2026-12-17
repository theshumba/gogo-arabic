// The last sitting. A lamp on the register and three places for a bench.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function ink(g, pos) {
  const { r, row, line, oval, rnd, dot, record } = g;
  row(0, 87, 240, 'deep');
  g.textile(0, 0, 240, 87, 'berry', 'red', 'gold');
  r(2, 8, 236, 71, 'night');
  r(2, 6, 236, 69, 'burnt');
  r(5, 8, 230, 64, 'earth');
  for (let i = 0; i < 62; i++) row(4 + rnd(224), 9 + rnd(63), 4 + rnd(21), 'burnt');
  // Curl of the top sheet, green silk tie, three circles counting from the right.
  r(30, 12, 177, 64, 'night');
  r(31, 10, 174, 64, 'sand');
  r(31, 10, 171, 62, 'chalk');
  r(29, 8, 174, 60, 'paper');
  for (let y = 14; y < 31; y += 4) {
    let x = 184;
    while (x > 44) {
      let n = 3 + rnd(8);
      row(x - n, y, n, 'clay');
      dot(x - 1, y - 1, 'peach');
      x -= n + 2 + rnd(4);
    }
  }
  for (let x of [31, 196]) {
    r(x, 6, 6, 64, 'peach');
    r(x, 6, 4, 64, 'sand');
    r(x + 1, 7, 2, 61, 'chalk');
  }
  r(41, 33, 149, 1, 'sand');
  r(41, 35, 149, 1, 'sand');
  line(34, 17, 34, 31, 'pine', 3);
  line(34, 18, 34, 30, 'aqua');
  line(35, 31, 23, 65, 'pine', 2);
  line(35, 30, 12, 58, 'blue', 2);
  for (let [i, x] of [163, 117, 71].entries()) {
    oval(x, 51, 13, 13, 'clay');
    oval(x, 51, 12, 12, 'sand');
    oval(x, 51, 11, 11, 'paper');
    if (i === 2) {
      oval(x, 51, 6, 6, 'ink');
      row(x + 3, 48, 3, 'night');
      oval(x + 7, 45, 1, 1, 'ink');
      oval(x + 8, 52, 1, 1, 'ink');
      row(x - 3, 48, 3, 'plum');
    } else {
      r(x - 6, 45, 12, 12, 'night');
      r(x - 5, 46, 10, 10, 'ink');
      row(x - 4, 46, 3, 'plum');
    }
  }
  const u = [163, 117, 71][pos];
  line(u - 11, 61, u - 30, 77, 'deep', 6);
  line(u - 11, 61, u - 30, 77, 'peach', 3);
  oval(u, 51, 19, 19, 'deep');
  oval(u, 50, 18, 18, 'gold');
  oval(u, 50, 16, 16, 'warm');
  oval(u, 50, 15, 15, 'chalk');
  oval(u, 50, 14, 14, 'white');
  if (pos === 2) {
    oval(u - 2, 50, 9, 9, 'night');
    oval(u - 1, 50, 7, 8, 'ink');
    oval(u + 7, 43, 2, 2, 'night');
    oval(u + 10, 51, 2, 2, 'night');
    row(u - 6, 45, 4, 'plum');
  } else {
    r(u - 9, 41, 18, 18, 'night');
    r(u - 7, 43, 14, 14, 'ink');
    row(u - 6, 43, 5, 'plum');
  }
  row(u - 5, 32, 11, 'paper');
  row(u - 16, 40, 4, 'paper');
  r(208, 46, 24, 21, 'deep');
  r(209, 46, 22, 17, 'pool');
  r(212, 46, 14, 15, 'lake');
  row(210, 55, 20, 'gold');
  oval(220, 46, 12, 5, 'night');
  oval(220, 45, 11, 4, 'blue');
  oval(220, 45, 9, 3, 'ink');
  line(220, 46, 232, 16, 'chalk', 2);
  line(217, 45, 230, 16, 'sand', 2);
  g.lamp(14, 3, 9);
  record('A closer look', u - 19, 31, 39, 39);
}
export function shadedCourt(g, pos) {
  const { r, row, oval, line, polygon, rnd, record } = g;
  g.sky(32, 14);
  oval(33, 21, 10, 10, 'paper');
  for (let x = 0; x < 245; x += 11) {
    let y = 23 + rnd(10);
    r(x, y, 13, 14, 'rock');
    row(x, y, 12, 'far');
    r(x + 2, y + 4, 4, 4, 'gold');
  }
  r(0, 31, 240, 30, 'cedar');
  for (let i = 0; i < 42; i++) {
    let x = rnd(240),
      y = 32 + rnd(8),
      w = 6 + rnd(10);
    oval(x, y, w, 7, 'pine');
    oval(x - 1, y - 2, w - 2, 6, 'leaf');
    row(x - 4, y - 6, 6, 'pear');
  }
  g.palm(58, 47, 28, 3, 15);
  g.palm(159, 48, 28, -1, 17);
  r(0, 42, 240, 46, 'peach');
  r(0, 47, 240, 39, 'sand');
  for (let y = 52; y < 88; y += 8) {
    row(0, y, 240, 'peach');
    for (let x = y % 16; x < 240; x += 16) r(x, y + 1, 1, 7, 'peach');
  }
  // The path between the door and the baskets.
  r(182, 39, 41, 49, 'earth');
  g.textile(184, 46, 37, 43, 'berry', 'red', 'gold');
  r(172, 0, 62, 48, 'earth');
  r(174, 0, 56, 47, 'sand');
  for (let x of [175, 224]) {
    r(x, 3, 6, 43, 'clay');
    r(x, 6, 3, 35, 'chalk');
    r(x - 2, 43, 10, 4, 'burnt');
  }
  oval(202, 25, 19, 18, 'paper');
  r(183, 25, 39, 22, 'paper');
  oval(202, 25, 15, 15, 'night');
  r(187, 25, 31, 22, 'night');
  for (let y = 35; y < 49; y += 4) {
    r(187, y, 31, 4, 'earth');
    row(187, y, 31, 'peach');
  }
  g.lamp(202, 4, 8);
  r(74, 39, 83, 17, 'clay');
  r(74, 41, 81, 13, 'peach');
  row(74, 47, 81, 'clay');
  row(74, 40, 82, 'paper');
  r(72, 37, 86, 3, 'chalk');
  for (let x = 74; x < 152; x += 15) r(x, 42, 1, 5, 'clay');
  for (let x of [81, 150]) {
    oval(x, 49, 3, 3, 'earth');
    oval(x, 49, 2, 2, 'gold');
    oval(x, 49, 1, 1, 'earth');
  }
  // Fountain and clear border.
  oval(23, 60, 24, 6, 'burnt');
  oval(23, 58, 23, 6, 'chalk');
  oval(23, 57, 20, 4, 'lake');
  oval(23, 57, 17, 3, 'blue');
  r(20, 38, 7, 19, 'spray');
  r(23, 37, 4, 19, 'blue');
  oval(23, 41, 13, 4, 'clay');
  oval(23, 40, 12, 3, 'paper');
  oval(23, 39, 10, 2, 'pool');
  for (let x of [12, 17, 25, 32]) {
    r(x, 41, 1, 16, 'spray');
    row(x - 2, 56, 4, 'aqua');
  }
  line(20, 39, 23, 28, 'spray', 2);
  line(24, 29, 26, 39, 'blue', 2);
  r(22, 32, 2, 8, 'aqua');
  let x = [38, 199, 116][pos];
  oval(x, 71, 34, 6, 'burnt');
  polygon(
    [
      [x - 33, 64],
      [x + 34, 64],
      [x + 28, 74],
      [x - 37, 74],
    ],
    'clay'
  );
  for (let a of [x - 30, x + 29]) {
    r(a, 24, 3, 47, 'deep');
    r(a + 1, 24, 1, 43, 'peach');
  }
  g.awning(x - 26, 20, 7, 9, 10, 'berry', 'red', 'paper');
  for (let a of [x - 19, x + 16]) {
    r(a, 53, 4, 19, 'deep');
    r(a, 54, 2, 15, 'clay');
  }
  r(x - 21, 49, 43, 9, 'deep');
  r(x - 20, 49, 41, 6, 'burnt');
  row(x - 20, 49, 40, 'chalk');
  row(x - 20, 54, 41, 'peach');
  r(x - 23, 60, 47, 5, 'night');
  r(x - 22, 59, 45, 4, 'clay');
  row(x - 22, 59, 45, 'sand');
  r(x - 17, 58, 13, 4, 'pool');
  row(x - 17, 58, 13, 'aqua');
  for (let a of [170, 217]) {
    oval(a, 83, 12, 2, 'earth');
    oval(a, 74, 6, 6, 'burnt');
    oval(a, 74, 4, 4, 'sand');
    r(a - 9, 73, 18, 10, 'burnt');
    r(a - 8, 73, 15, 8, 'peach');
    for (let j = 0; j < 3; j++) row(a - 7, 74 + j * 3, 14, 'gold');
  }
  record('The bench in shade', x - 32, 20, 65, 52);
}
export function paintLastNod(plot, part, pos, take) {
  const g = chisels(studio(plot, 'palace', take));
  if (part) shadedCourt(g, pos);
  else ink(g, pos);
}
