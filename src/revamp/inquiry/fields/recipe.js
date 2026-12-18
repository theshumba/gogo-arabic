// Sanaa's kitchen opens towards the striped awnings of Produce Square.
// Copper above the range, a row of turquoise tiles, a bag of flour at
// floor level. Keep an aisle clear between the two foreground tables.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
function wall(g) {
  const { r, row, oval, dot, line, rnd, record } = g;
  r(0, 0, 240, 88, 'sand');
  r(0, 3, 240, 40, 'chalk');
  for (let x = -2; x < 240; x += 14) {
    r(x, 3, 2, 40, 'sand');
    r(x + 3, 5, 1, 24, 'paper');
    for (let k = 0; k < 6; k++) row(x + rnd(12), 5 + rnd(24), 1 + rnd(3), 'sand');
  }
  for (let x = 0; x < 240; x += 8) {
    for (let i = 0; i < 2; i++) {
      const y = 29 + i * 7,
        a = (x / 8 + i) % 2;
      r(x, y, 8, 7, a ? 'bank' : 'peach');
      r(x, y, 7, 6, a ? 'pool' : 'chalk');
      row(x, y, 7, a ? 'aqua' : 'paper');
      r(x, y, 1, 6, a ? 'blue' : 'paper');
      if (a) {
        r(x + 2, y + 3, 3, 1, 'gold');
        r(x + 3, y + 2, 1, 3, 'gold');
        dot(x + 3, y + 3, 'paper');
      }
    }
  }
  row(0, 43, 240, 'earth');
  row(0, 44, 240, 'peach');
  r(0, 45, 240, 43, 'clay');
  for (let y = 46; y <= 88; y += 11)
    for (let a = 0; a < 242; a += 16) {
      r(a, y, 15, 10, 'peach');
      row(a, y, 15, 'sand');
      row(a, y + 9, 15, 'burnt');
      r(a + 14, y, 1, 10, 'burnt');
      for (let i = 0; i < 3; i++) dot(a + rnd(14), y + 2 + rnd(6), i % 2 ? 'sand' : 'clay');
    }
  // Early sky and a pair of awnings through the serving hatch.
  r(72, 1, 85, 34, 'burnt');
  r(74, 1, 81, 31, 'earth');
  r(76, 1, 77, 28, 'sky');
  r(76, 12, 77, 17, 'mid');
  r(76, 19, 77, 10, 'low');
  for (let x = 77; x < 147; x += 12) {
    const y = 4 + rnd(9);
    row(x, y, 10, 'paper');
    row(x + 3, y - 1, 5, 'cloud');
  }
  oval(136, 17, 7, 7, 'paper');
  for (const [x, y, c] of [
    [76, 13, 'red'],
    [116, 15, 'cedar'],
  ]) {
    r(x, y + 3, 37, 12, 'earth');
    r(x + 2, y + 3, 33, 11, 'clay');
    for (let k = 0; k < 7; k++) {
      const u = x + k * 5;
      r(u, y, 5, 6, 'deep');
      r(u, y, 5, 5, k % 2 ? 'paper' : c);
      row(u, y + 5, 4, k % 2 ? 'sand' : c);
      row(u, y, 5, k % 2 ? 'white' : 'peach');
    }
    for (let k = 0; k < 8; k++) oval(x + 3 + 4 * k, 26, 2, 1, k % 2 ? 'gold' : 'pear');
  }
  for (const x of [76, 103, 127, 151]) {
    r(x - 1, 1, 4, 31, 'earth');
    r(x, 1, 1, 30, 'peach');
    r(x + 1, 1, 1, 30, 'sand');
  }
  r(70, 29, 89, 5, 'earth');
  r(70, 29, 89, 3, 'burnt');
  row(70, 29, 89, 'sand');
  row(72, 29, 60, 'chalk');
  record('The awnings in the square', 72, 3, 85, 30);
  r(0, 0, 240, 4, 'deep');
  r(0, 0, 240, 2, 'burnt');
  row(0, 1, 240, 'peach');
  for (const x of [6, 64, 161, 226]) {
    r(x, 0, 7, 9, 'earth');
    r(x + 1, 0, 4, 7, 'burnt');
    row(x + 1, 5, 5, 'peach');
    dot(x + 3, 3, 'gold');
  }
  for (const x of [67, 165]) g.lamp(x, 5, 5);
  r(5, 4, 55, 25, 'earth');
  r(6, 5, 53, 23, 'burnt');
  r(9, 7, 46, 19, 'deep');
  for (let j = 0; j < 4; j++) {
    const y = 7 + j * 5;
    row(9, y, 46, 'earth');
    r(14 + (j % 2) * 20, y, 1, 5, 'earth');
  }
  row(6, 4, 52, 'peach');
  line(5, 8, 12, 8, 'sand');
  line(53, 8, 59, 8, 'sand');
  record('The recess above the pot', 5, 4, 55, 24);
}
function kettle(g, x, y) {
  const { oval, row, line, record } = g;
  for (const d of [-1, 1]) {
    oval(x + 17 * d, y - 10, 6, 4, 'deep');
    oval(x + 17 * d, y - 11, 6, 3, 'gold');
    oval(x + 17 * d, y - 11, 4, 2, 'earth');
  }
  oval(x + 2, y, 19, 3, 'deep');
  oval(x, y - 7, 17, 9, 'earth');
  oval(x - 1, y - 8, 16, 8, 'burnt');
  oval(x - 4, y - 8, 12, 7, 'clay');
  oval(x - 8, y - 8, 5, 5, 'peach');
  row(x - 14, y - 5, 26, 'saffron');
  row(x - 12, y - 4, 15, 'sand');
  oval(x, y - 13, 19, 4, 'earth');
  oval(x, y - 14, 18, 3, 'gold');
  oval(x, y - 14, 15, 2, 'burnt');
  for (let i = 0; i < 6; i++)
    row(x - 10 + 4 * i, y - 15 + (i % 2), 2, i % 3 === 1 ? 'pear' : 'gold');
  line(x + 8, y - 15, x + 17, y - 25, 'deep', 2);
  line(x + 8, y - 15, x + 17, y - 25, 'peach');
  for (const d of [-1, 1]) {
    line(x - 4 + d * 5, y - 18, x - 2 + d * 5, y - 21, 'paper', 2);
    line(x - 2 + d * 5, y - 21, x - 6 + d * 5, y - 24, 'white');
    line(x - 6 + d * 5, y - 24, x - 4 + d * 5, y - 26, 'paper');
  }
  record('Beans in the copper pot', x - 23, y - 26, 47, 29);
}

function range(g) {
  const { r, row, line, oval, polygon, record } = g;
  oval(34, 60, 37, 6, 'earth');
  r(1, 35, 68, 26, 'deep');
  r(2, 36, 66, 22, 'burnt');
  r(3, 37, 59, 20, 'peach');
  r(5, 38, 55, 17, 'sand');
  r(8, 40, 27, 18, 'earth');
  r(10, 41, 23, 17, 'night');
  r(38, 40, 21, 18, 'earth');
  r(39, 41, 18, 17, 'deep');
  for (const [x, y, k] of [
    [43, 55, 3],
    [51, 55, 3],
    [47, 51, 3],
    [53, 49, 2],
    [43, 47, 3],
  ]) {
    line(x, y, x + 4, y - 4, 'burnt', 4);
    oval(x, y, k, k, 'earth');
    oval(x, y, k - 1, k - 1, 'peach');
    row(x - 1, y - 1, 2, 'sand');
  }
  for (const [x, h] of [
    [12, 7],
    [17, 12],
    [22, 9],
    [26, 13],
    [30, 6],
  ]) {
    polygon(
      [
        [x - 3, 57],
        [x, 56 - h],
        [x + 3, 54],
        [x + 2, 57],
      ],
      'flame'
    );
    line(x, 56, x, 56 - h / 2, 'gold', 2);
  }
  row(9, 58, 26, 'peach');
  row(10, 57, 20, 'chalk');
  r(0, 34, 71, 5, 'deep');
  r(0, 34, 70, 3, 'earth');
  row(0, 34, 70, 'chalk');
  kettle(g, 31, 34);
  record('The wood stove', 0, 34, 71, 28);
}

function jar(g, x, y, c, z = 1) {
  const { row, r, oval, record } = g;
  oval(x + 1, y + 1, 6 * z, 2 * z, 'deep');
  r(x - 4 * z, y - 10 * z, 9 * z, 10 * z, 'deep');
  oval(x, y - 5 * z, 5 * z, 5 * z, 'deep');
  oval(x, y - 5 * z, 4 * z, 4 * z, c);
  r(x - 3 * z, y - 10 * z, 7 * z, 4 * z, c);
  r(x - 2 * z, y - 8 * z, z, 5 * z, 'chalk');
  row(x - 4 * z, y - 5 * z, 8 * z, 'sand');
  row(x - 3 * z, y - 4 * z, 7 * z, 'paper');
  oval(x, y - 10 * z, 4 * z, 2 * z, 'deep');
  oval(x, y - 11 * z, 3 * z, z, 'peach');
  row(x - 2 * z, y - 11 * z, 4 * z, 'chalk');
  record('A jar from the shelf', x - 5 * z, y - 12 * z, 11 * z, 13 * z);
}
function shelves(g) {
  const { r, row, oval, dot, record } = g;
  r(171, 3, 67, 45, 'earth');
  r(173, 3, 63, 43, 'burnt');
  r(176, 5, 57, 39, 'deep');
  for (const v of [19, 41]) {
    r(169, v, 70, 5, 'deep');
    r(170, v, 68, 4, 'burnt');
    r(170, v, 63, 2, 'peach');
    row(170, v, 67, 'chalk');
  }
  for (const [x, t] of [
    [182, 'lake'],
    [196, 'red'],
    [210, 'leaf'],
    [225, 'gold'],
  ])
    jar(g, x, 18, t);
  for (const [x, t] of [
    [185, 'blue'],
    [204, 'peach'],
    [222, 'pool'],
  ]) {
    oval(x, 33, 8, 8, 'night');
    oval(x, 32, 8, 8, t);
    oval(x, 32, 6, 6, 'paper');
    oval(x, 32, 4, 4, t);
    r(x, 29, 1, 7, 'gold');
    row(x - 3, 32, 7, 'gold');
    dot(x, 32, 'white');
  }
  record('The three painted plates', 176, 24, 55, 17);
}

function tray(g, x, y, kind = 0) {
  const { oval, row, r, dot, line, record } = g;
  oval(x + 2, y, 14, 5, 'earth');
  oval(x, y - 1, 14, 5, 'night');
  oval(x, y - 2, 13, 5, 'pool');
  oval(x, y - 3, 12, 4, 'paper');
  oval(x, y - 4, 10, 5, 'burnt');
  oval(x - 1, y - 5, 9, 5, 'sand');
  oval(x - 2, y - 6, 7, 3, 'chalk');
  oval(x - 1, y - 6, 5, 2, 'clay');
  for (const i of [-2, 1, 4]) row(x + i - 2, y - 6 + (i % 2), 2, 'warm');
  r(x - 3, y - 8, 2, 2, 'leaf');
  dot(x + 1, y - 7, 'pear');
  for (const d of [-1, 1]) {
    line(x + d * 4, y - 5, x + d * 8, y - 2, 'peach', 1);
    line(x + d * 4, y - 7, x + d * 7, y - 9, 'peach', 1);
  }
  for (let i = 0; i < kind; i++) dot(x + 5, y - 7 + i, 'earth');
  record('Bread folded around beans', x - 14, y - 11, 31, 17);
}
function bench(g, stage) {
  const { r, oval, row, record, polygon, line } = g;
  oval(118, 66, 51, 6, 'earth');
  for (const x of [77, 149]) {
    r(x, 54, 10, 14, 'deep');
    r(x + 1, 54, 7, 13, 'burnt');
    r(x + 1, 56, 2, 10, 'peach');
  }
  r(71, 46, 91, 13, 'night');
  r(72, 45, 89, 12, 'earth');
  r(72, 45, 89, 8, 'clay');
  r(72, 45, 88, 6, 'peach');
  row(71, 44, 91, 'sand');
  row(72, 52, 88, 'chalk');
  g.textile(97, 51, 41, 9, 'pine', 'blue', 'gold');
  if (stage === 1 || stage === 4) {
    // A tray from each side of the square, similar but differently folded.
    tray(g, 93, 48, 1);
    tray(g, 139, 48, 3);
    r(114, 40, 7, 10, 'burnt');
    r(115, 39, 5, 9, 'paper');
    row(116, 41, 3, 'peach');
  } else if (stage === 3 || stage === 5 || stage === 7) {
    tray(g, 89, 48, 2);
    r(108, 42, 45, 10, 'earth');
    r(107, 41, 45, 9, 'sand');
    r(107, 40, 45, 9, 'paper');
    for (let i = 0; i < 3; i++) row(122 - (i % 2) * 4, 42 + i * 2, 23 + (i % 2) * 4, 'clay');
    oval(112, 44, 3, 3, 'peach');
    line(111, 42, 114, 45, 'berry');
    record('Folded paper from the salt cart', 107, 40, 45, 9);
  } else {
    tray(g, 118, 47, 3);
    if (stage === 6) {
      tray(g, 88, 49, 1);
      tray(g, 148, 49, 2);
    } else {
      for (const x of [85, 146]) {
        oval(x + 1, 48, 8, 3, 'earth');
        oval(x, 47, 7, 3, 'bank');
        oval(x, 46, 6, 2, 'blue');
        polygon(
          [
            [x - 5, 46],
            [x, 41],
            [x + 6, 46],
          ],
          x === 85 ? 'white' : 'chalk'
        );
      }
    }
  }
}
function baskets(g, stage) {
  const { row, r, oval, dot, line, record } = g;
  for (const x of [0, 166]) {
    r(x, 73, 74, 15, 'night');
    r(x, 72, 74, 12, 'earth');
    r(x, 72, 74, 7, 'clay');
    row(x, 72, 74, 'sand');
    row(x, 80, 74, 'peach');
    row(x, 83, 74, 'burnt');
  }
  jar(g, 12, 78, 'pool', 2);
  if (stage !== 6) {
    oval(47, 76, 19, 4, 'deep');
    oval(46, 69, 17, 10, 'earth');
    oval(46, 68, 16, 9, 'burnt');
    for (let j = 0; j < 4; j++) row(31 + j, 69 + 2 * j, 31 - 2 * j, 'sand');
    for (let x = 33; x < 60; x += 5) line(x, 69, x + 1, 76, 'peach');
    oval(46, 66, 17, 5, 'night');
    oval(46, 65, 16, 4, 'peach');
    oval(46, 65, 14, 3, 'earth');
    for (let j = 0; j < 8; j++) {
      const x = 35 + 7 * (j % 4) + Math.floor(j / 4) * 2,
        y = 62 + Math.floor(j / 4) * 4;
      oval(x, y, 5, 3, 'burnt');
      oval(x, y - 1, 4, 3, 'sand');
      row(x - 2, y - 3, 4, 'paper');
      line(x, y - 2, x + 1, y, 'peach');
    }
    record('Small rolls in a rush basket', 28, 58, 38, 22);
  } else tray(g, 48, 74, 1);
  if (stage === 7) {
    r(172, 63, 59, 17, 'deep');
    r(173, 62, 57, 16, 'chalk');
    r(174, 63, 55, 14, 'paper');
    for (let j = 0; j < 5; j++) {
      const x = 179 + 11 * j;
      oval(x, 67, 4, 3, 'peach');
      oval(x, 67, 2, 1, 'burnt');
      row(x - 3, 72, 7, 'earth');
      row(x - 1, 74, 5, 'sand');
    }
    record('Five names on the new menu', 172, 62, 59, 18);
  } else {
    if (stage === 6) {
      tray(g, 186, 75, 2);
    } else {
      oval(193, 76, 22, 4, 'earth');
      oval(191, 71, 18, 8, 'deep');
      oval(191, 70, 17, 7, 'lake');
      row(180, 74, 21, 'aqua');
      oval(191, 67, 18, 6, 'aqua');
      oval(191, 67, 16, 5, 'forest');
      for (let k = 0; k < 6; k++) {
        const x = 181 + (k % 3) * 9 + Math.floor(k / 3) * 3,
          y = 62 + Math.floor(k / 3) * 6;
        oval(x, y, 6, 5, 'cedar');
        oval(x - 1, y - 1, 5, 5, k % 2 ? 'pear' : 'lime');
        row(x - 3, y - 4, 4, 'paper');
        dot(x - 4, y - 3, 'paper');
        line(x, y - 5, x + 3, y - 7, 'leaf', 2);
      }
      record('A bowl of limes', 172, 54, 40, 25);
    }
    jar(g, 226, 78, 'red', 2);
  }
}
export function paintRecipeRoom(plot, phase, actor, take, player = 0) {
  const g = chisels(studio(plot, 'market', take));
  wall(g);
  range(g);
  shelves(g);
  function stand(id, dir, x, y, name) {
    g.oval(x + 8, y + 23, 10, 2, 'earth');
    actor(id, dir, x, y);
    g.record(name, x, y, 16, 24);
  }
  stand(69, 0, 107, 23, 'Sanaa');
  if (phase === 1 || phase >= 4) stand(67, 1, 170, 35, 'Bashir');
  if (phase === 2 || phase === 3 || phase >= 5) stand(88, 2, 77, 22, 'Othman');
  bench(g, phase);
  baskets(g, phase);
  stand(player, 3, 108, 63, 'You');
}
