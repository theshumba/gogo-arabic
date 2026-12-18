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

// Sanaa dusts the board with flour between demonstrations.
function flour(g) {
  const { r, row, dot, rnd, record } = g;
  r(0, 0, 240, 88, 'earth');
  for (let j = 0; j < 6; j++) {
    const y = j * 15;
    r(0, y, 240, 14, j % 2 ? 'clay' : 'burnt');
    row(0, y, 240, 'peach');
    for (let k = 0; k < 26; k++)
      row(rnd(240), y + 1 + rnd(12), 3 + rnd(18), k % 2 ? 'peach' : 'burnt');
  }
  r(16, 5, 213, 80, 'deep');
  r(15, 3, 211, 79, 'earth');
  r(16, 3, 207, 76, 'peach');
  r(19, 5, 201, 71, 'sand');
  row(18, 4, 203, 'chalk');
  row(20, 75, 200, 'peach');
  for (let i = 0; i < 168; i++)
    row(21 + rnd(184), 6 + rnd(68), 1 + rnd(13), i % 3 ? 'chalk' : 'peach');
  for (let i = 0; i < 170; i++) dot(17 + rnd(204), 6 + rnd(70), 'paper');
  record('The floured board', 15, 3, 213, 82);
}
function folded(g, pos) {
  flour(g);
  const { oval, r, row, dot, line, polygon, record, rnd } = g;
  oval(119, 50, 53, 31, 'burnt');
  oval(118, 45, 53, 31, 'earth');
  oval(118, 43, 53, 31, 'bank');
  oval(118, 41, 52, 30, 'pool');
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16;
    oval(
      Math.round(118 + 48 * Math.sin(a)),
      Math.round(41 + 27 * Math.cos(a)),
      2,
      1,
      i % 2 ? 'paper' : 'gold'
    );
  }
  oval(118, 41, 44, 24, 'aqua');
  oval(118, 40, 43, 23, 'paper');
  const bowl = [
    [118, 12],
    [163, 41],
    [118, 70],
    [73, 41],
  ];
  for (const [k, c] of [
    [4, 'earth'],
    [2, 'burnt'],
    [0, 'peach'],
    [-1, 'sand'],
  ])
    polygon(
      bowl.map(([x, y]) => [x, y + k]),
      c
    );
  oval(118, 40, 17, 11, 'burnt');
  for (let i = 0; i < 26; i++) {
    const x = 106 + rnd(25),
      y = 34 + rnd(13);
    oval(x, y, 4, 2, 'earth');
    oval(x, y - 1, 3, 2, i % 3 ? 'peach' : 'gold');
    row(x - 1, y - 2, 2, 'chalk');
    if (i % 4 === 0) r(x - 2, y, 3, 2, 'leaf');
  }
  // The first position leaves the two long points out. In the second
  // the folds approach, leaving a square through which the beans show.
  for (const d of [-1, 1]) {
    const across = pos === 0 ? 16 : pos === 1 ? 7 : 0;
    const length = pos === 0 ? 11 : pos === 1 ? 5 : 0;
    if (pos !== 0) {
      const x = 118 + 25 * d;
      const points = [
        [x, 26],
        [x, 55],
        [118 + across * d, 40 + length],
        [118 + across * d, 40 - length],
      ];
      polygon(
        points.map(([u, v]) => [u, v + 2]),
        'burnt'
      );
      polygon(points, 'chalk');
      line(x, 26, 118 + across * d, 40 - length, 'paper');
      line(x, 26, x, 54, 'peach');
      line(x, 55, 118 + across * d, 40 + length, 'peach');
    }
    const y = 40 + 15 * d;
    const corners = [
      [93, y],
      [143, y],
      [118 + across, 40 + d * length],
      [118 - across, 40 + d * length],
    ];
    polygon(
      corners.map(([u, v]) => [u, v + 2]),
      'burnt'
    );
    polygon(corners, 'chalk');
    line(93, y, 143, y, 'peach');
    line(94, y, 118 - across, 40 + d * length, 'paper');
    line(143, y, 118 + across, 40 + d * length, 'peach');
    for (let j = 0; j < 9; j++) row(102 + 4 * j, y - d * (2 + rnd(3)), 2, 'sand');
  }
  if (pos === 2) {
    oval(118, 40, 6, 4, 'sand');
    oval(117, 39, 5, 3, 'chalk');
    row(115, 37, 4, 'paper');
  }
  for (const [x, y] of [
    [42, 26],
    [51, 46],
    [36, 52],
  ]) {
    oval(x + 2, y + 2, 9, 6, 'earth');
    oval(x, y, 8, 6, 'red');
    oval(x - 1, y - 1, 6, 4, 'peach');
    row(x - 4, y - 4, 6, 'chalk');
    line(x - 2, y + 1, x + 2, y - 1, 'burnt');
  }
  for (const x of [182, 203]) {
    const y = x === 182 ? 55 : 28;
    oval(x + 2, y + 1, 13, 12, 'burnt');
    oval(x, y, 13, 12, 'cedar');
    oval(x, y - 1, 12, 11, 'lime');
    oval(x, y - 1, 10, 9, 'paper');
    oval(x, y - 1, 9, 8, 'pear');
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4;
      line(x, y - 1, Math.round(x + 9 * Math.sin(a)), Math.round(y - 1 + 8 * Math.cos(a)), 'paper');
    }
    dot(x + 2, y + 2, 'gold');
  }
  record(
    ['Two open ends', 'Four folds and one well', 'Four points covering the beans'][pos],
    72,
    10,
    92,
    64
  );
}
function laid(g, pos) {
  const { r, row, line, oval, record } = g;
  r(0, 0, 240, 88, 'deep');
  for (let x = 0; x < 240; x += 20) {
    r(x, 0, 19, 88, 'earth');
    r(x + 1, 0, 14, 88, 'burnt');
    r(x + 2, 0, 2, 88, 'clay');
  }
  g.textile(0, 4, 240, 77, 'forest', 'pine', 'pool');
  for (let k = 0; k < 5; k++) {
    const x = 30 + k * 45;
    r(x - 19, 14, 41, 64, 'night');
    r(x - 20, 12, 41, 63, 'saffron');
    r(x - 19, 13, 39, 60, 'gold');
    r(x - 17, 15, 35, 56, 'burnt');
    r(x - 16, 16, 33, 54, 'earth');
    row(x - 16, 70, 33, 'peach');
    for (const d of [-1, 1]) {
      line(x + 18 * d, 38, x + 18 * d, 49, 'chalk', 2);
      line(x + 18 * d, 40, x + 18 * d, 47, 'paper', 2);
    }
    const rows = [3, 5, 4][pos];
    for (let j = 0; j < rows; j++)
      for (const d of [-1, 1]) {
        const u = x + d * 8,
          y = 44 + Math.round((j - (rows - 1) / 2) * 10);
        oval(u, y, 7, 5, 'deep');
        oval(u, y - 1, 7, 4, 'blue');
        oval(u, y - 1, 6, 3, 'chalk');
        oval(u, y - 2, 5, 3, 'sand');
        oval(u, y - 2, 2, 2, 'warm');
        row(u - 1, y - 3, 2, 'leaf');
      }
    record('Tray ' + (k + 1) + ' with ' + rows * 2 + ' dishes', x - 20, 12, 42, 66);
  }
}
function spoons(g, pos) {
  flour(g);
  const { r, row, oval, line, record } = g;
  for (let i = 0; i < 6; i++) {
    const x = 43 + i * 31,
      beans = i < [4, 2, 3][pos];
    oval(x + 2, 49, 14, 16, 'burnt');
    r(x - 2, 12, 8, 31, 'earth');
    r(x - 3, 11, 7, 32, 'burnt');
    r(x - 3, 11, 2, 29, 'peach');
    r(x - 3, 15, 7, 4, 'saffron');
    row(x - 3, 15, 7, 'chalk');
    oval(x, 47, 13, 16, 'deep');
    oval(x, 46, 12, 16, 'burnt');
    oval(x, 45, 11, 15, 'peach');
    oval(x, 46, 10, 13, 'earth');
    if (beans) {
      for (let k = 0; k < 6; k++) {
        const u = x + (k % 2 ? 4 : -4),
          v = 38 + 8 * Math.floor(k / 2) + (k % 2 ? 2 : 0);
        oval(u, v, 4, 4, 'deep');
        oval(u, v - 1, 4, 3, 'warm');
        row(u - 2, v - 3, 4, 'sand');
        line(u - 1, v, u + 1, v - 1, 'burnt');
      }
    } else {
      oval(x, 46, 9, 12, 'cedar');
      oval(x - 1, 45, 8, 10, 'pear');
      oval(x - 2, 43, 7, 8, 'lime');
      line(x - 5, 42, x - 3, 38, 'paper', 2);
      row(x - 3, 37, 5, 'paper');
      r(x + 4, 50, 2, 2, 'chalk');
    }
    record(beans ? 'A spoonful of beans' : 'A spoonful of lime dressing', x - 13, 11, 27, 54);
  }
}

const stops = ['The Coast', 'The Mountain', 'Camp', 'The Marketplace', 'The Oasis'];
function badge(g, i, x, y) {
  const { r, row, oval, dot, line, polygon, record } = g;
  r(x - 17, y - 18, 36, 37, 'deep');
  r(x - 18, y - 19, 36, 37, 'warm');
  r(x - 17, y - 18, 34, 35, 'sand');
  r(x - 16, y - 17, 32, 32, 'bank');
  r(x - 15, y - 16, 30, 30, 'sky');
  r(x - 15, y, 30, 14, 'low');
  oval(x + 8, y - 10, 4, 4, 'gold');
  oval(x + 8, y - 10, 3, 3, 'paper');
  if (i === 0) {
    r(x - 15, y + 3, 30, 11, 'pool');
    for (const k of [-9, 0, 10]) row(x + k - 3, y + 9 + (k % 4), 5, 'aqua');
    polygon(
      [
        [x - 13, y + 2],
        [x + 13, y + 2],
        [x + 8, y + 7],
        [x - 8, y + 7],
      ],
      'earth'
    );
    row(x - 12, y + 2, 24, 'gold');
    r(x - 1, y - 14, 2, 16, 'deep');
    polygon(
      [
        [x - 2, y - 13],
        [x - 2, y + 1],
        [x - 12, y + 1],
      ],
      'paper'
    );
    polygon(
      [
        [x + 1, y - 9],
        [x + 10, y + 1],
        [x + 1, y + 1],
      ],
      'chalk'
    );
  } else if (i === 1) {
    polygon(
      [
        [x - 15, y + 2],
        [x - 7, y - 13],
        [x - 3, y - 6],
        [x + 4, y - 11],
        [x + 14, y + 3],
        [x + 14, y + 10],
        [x - 15, y + 10],
      ],
      'rock'
    );
    polygon(
      [
        [x - 7, y - 13],
        [x + 1, y + 1],
        [x - 14, y - 1],
      ],
      'paper'
    );
    polygon(
      [
        [x + 4, y - 11],
        [x + 11, y - 1],
        [x - 4, y],
      ],
      'frost'
    );
    for (const [u, v] of [
      [-10, 10],
      [-3, 9],
      [6, 12],
    ]) {
      r(x + u, y + v - 6, 2, 7, 'earth');
      polygon(
        [
          [x + u - 5, y + v - 2],
          [x + u, y + v - 15],
          [x + u + 5, y + v - 2],
        ],
        'pine'
      );
      line(x + u - 3, y + v - 6, x + u + 2, y + v - 9, 'spray');
    }
    row(x - 13, y + 11, 11, 'paper');
  } else if (i === 2) {
    r(x - 15, y + 2, 30, 12, 'sand');
    row(x - 13, y + 10, 25, 'peach');
    for (const d of [-1, 1]) line(x, y - 8, x + 14 * d, y + 9, 'earth');
    polygon(
      [
        [x - 12, y - 2],
        [x, y - 9],
        [x + 12, y - 2],
        [x + 11, y + 7],
        [x - 11, y + 7],
      ],
      'deep'
    );
    for (const v of [-2, 2]) row(x - 11, y + v, 23, 'red');
    polygon(
      [
        [x, y - 5],
        [x + 6, y + 8],
        [x - 5, y + 8],
      ],
      'peach'
    );
    row(x - 3, y + 7, 7, 'chalk');
  } else if (i === 3) {
    r(x - 12, y - 5, 24, 16, 'deep');
    r(x - 10, y - 4, 20, 15, 'burnt');
    r(x - 6, y - 2, 12, 12, 'earth');
    for (let j = 0; j < 7; j++) {
      const u = x - 14 + j * 4;
      r(u, y - 10, 4, 9, j % 2 ? 'paper' : 'red');
      row(u, y - 2, 4, j % 2 ? 'sand' : 'berry');
    }
    r(x - 13, y + 5, 26, 6, 'clay');
    row(x - 13, y + 5, 26, 'sand');
    for (let j = 0; j < 5; j++) oval(x - 10 + 5 * j, y + 3, 2, 2, j % 2 ? 'gold' : 'leaf');
  } else {
    oval(x, y + 8, 13, 4, 'pool');
    row(x - 6, y + 7, 12, 'aqua');
    line(x - 6, y + 7, x - 2, y - 7, 'earth', 3);
    line(x - 6, y + 7, x - 2, y - 7, 'peach');
    for (const d of [-1, 1])
      for (let j = 0; j < 3; j++) {
        line(x, y - 7, x + d * 7, y - 12 + j * 4, 'pine', 3);
        line(x + d * 7, y - 12 + j * 4, x + d * 11, y - 9 + j * 5, 'leaf', 2);
      }
    dot(x + 1, y - 4, 'gold');
    row(x - 4, y - 4, 3, 'warm');
  }
  record(stops[i], x - 18, y - 19, 37, 38);
}
function docket(g, pos) {
  flour(g);
  const { row, r, line, oval, record } = g;
  r(30, 12, 177, 63, 'earth');
  r(28, 10, 177, 63, 'burnt');
  r(28, 9, 176, 61, 'chalk');
  r(31, 12, 170, 55, 'paper');
  for (let j = 0; j < 8; j++) {
    row(37, 19 + j * 6, 157, 'sand');
    row(50 + (j % 3) * 10, 17 + j * 6, 30, 'burnt');
  }
  // Crossing out a date leaves two stamps, the older blue ink partly
  // hidden underneath a square stamp. Only the overprint changes.
  const circle = () => {
    oval(105, 40, 23, 23, 'bank');
    oval(105, 40, 20, 20, 'paper');
    oval(105, 40, 18, 18, 'pool');
    oval(105, 40, 16, 16, 'paper');
    for (let j = 0; j < 3; j++)
      for (let x = 94; x < 115; x++) {
        const y = 42 + j * 3 + Math.round(Math.sin(x * 0.76));
        r(x, y, 1, 2, 'bank');
      }
    line(104, 28, 104, 40, 'pool', 2);
    g.polygon(
      [
        [102, 29],
        [102, 40],
        [93, 40],
      ],
      'pool'
    );
  };
  const square = () => {
    r(106, 21, 45, 39, 'berry');
    r(108, 23, 41, 35, 'paper');
    r(110, 25, 37, 31, 'red');
    r(112, 27, 33, 27, 'paper');
    g.polygon(
      [
        [113, 49],
        [124, 31],
        [131, 38],
        [136, 33],
        [144, 49],
      ],
      'red'
    );
    line(121, 40, 124, 35, 'paper', 2);
    line(124, 35, 127, 40, 'paper', 2);
  };
  if (pos === 0) {
    square();
    circle();
  } else if (pos === 1) {
    circle();
    square();
  } else {
    circle();
    r(117, 15, 34, 50, 'paper');
    for (let j = 0; j < 8; j++) row(117, 19 + j * 6, 35, 'sand');
    r(112, 15, 12, 49, 'paper');
    r(116, 15, 3, 48, 'chalk');
    r(119, 14, 2, 51, 'sand');
    r(125, 21, 40, 39, 'red');
    r(127, 23, 36, 35, 'paper');
    g.polygon(
      [
        [130, 49],
        [140, 31],
        [147, 38],
        [153, 33],
        [161, 49],
      ],
      'red'
    );
    record('The crease', 116, 15, 5, 48);
  }
  r(182, 16, 7, 47, 'earth');
  r(182, 16, 4, 47, 'clay');
  row(183, 19, 4, 'gold');
  row(183, 56, 4, 'gold');
  record('Two seals on a receipt', 82, 17, 84, 47);
}
function camp(g, pos) {
  const { r, row, line, oval, polygon, record, rnd } = g;
  r(0, 0, 240, 88, 'sky');
  r(0, 14, 240, 36, 'mid');
  r(0, 27, 240, 30, 'low');
  oval(207, 18, 13, 13, 'chalk');
  oval(207, 18, 10, 10, 'paper');
  for (let j = 0; j < 10; j++) oval(j * 28, 44, 34, 12 + rnd(13), j % 2 ? 'clay' : 'peach');
  r(0, 41, 240, 47, 'sand');
  for (let j = 0; j < 73; j++) row(rnd(240), 41 + rnd(47), 3 + rnd(7), j % 2 ? 'peach' : 'chalk');
  // At Camp, both the footprints and the open side of the tent face
  // the well. The old paper calls for a windbreak between them.
  for (let j = 0; j < 16; j++) {
    const x = 59 + j * 8,
      y = 56 + (j % 2) * 6 + Math.round(4 * Math.sin(j * 0.5));
    oval(x, y, 3, 2, 'peach');
    row(x - 2, y - 1, 3, 'burnt');
  }
  oval(39, 58, 34, 7, 'peach');
  for (const d of [-1, 1]) {
    r(37 + 21 * d, 27, 4, 28, 'earth');
    row(37 + 21 * d, 26, 4, 'chalk');
  }
  r(10, 27, 56, 4, 'burnt');
  row(10, 27, 56, 'chalk');
  line(38, 30, 38, 53, 'earth', 2);
  r(14, 45, 49, 13, 'earth');
  r(15, 46, 45, 10, 'clay');
  for (let i = 0; i < 4; i++) r(20 + i * 11, 48, 1, 10, 'earth');
  row(15, 53, 45, 'peach');
  oval(38, 45, 25, 7, 'burnt');
  oval(38, 44, 24, 7, 'chalk');
  oval(38, 44, 20, 5, 'pool');
  row(24, 43, 16, 'aqua');
  r(34, 38, 9, 9, 'earth');
  r(35, 38, 5, 7, 'peach');
  row(34, 38, 9, 'gold');
  record('The well', 10, 26, 56, 33);
  oval(199, 61, 40, 8, 'peach');
  for (const x of [171, 212]) {
    line(x, 19, x - 17, 58, 'deep');
    r(x, 15, 3, 45, 'earth');
  }
  polygon(
    [
      [162, 21],
      [172, 18],
      [198, 21],
      [216, 17],
      [235, 22],
      [232, 59],
      [167, 59],
    ],
    'night'
  );
  for (let y = 26; y < 58; y += 9) {
    row(167, y, 65, 'berry');
    row(167, y + 1, 65, 'red');
    row(167, y + 2, 65, 'sand');
  }
  polygon(
    [
      [172, 24],
      [189, 30],
      [194, 60],
      [167, 60],
    ],
    'earth'
  );
  polygon(
    [
      [172, 30],
      [185, 34],
      [191, 60],
      [169, 60],
    ],
    'burnt'
  );
  g.textile(169, 58, 26, 9, 'red', 'clay', 'gold');
  record('The dark tent', 162, 17, 73, 52);
  const x = [185, 45, 118][pos];
  oval(x, 79, 25, 5, 'peach');
  r(x - 24, 62, 48, 13, 'earth');
  r(x - 24, 61, 47, 11, 'clay');
  row(x - 23, 61, 44, 'chalk');
  for (const d of [-1, 1]) {
    r(x + d * 18, 33, 3, 29, 'deep');
    r(x + d * 18, 33, 1, 29, 'peach');
    r(x + d * 14, 74, 4, 6, 'earth');
  }
  g.textile(x - 21, 35, 45, 18, 'pool', 'blue', 'paper');
  tray(g, x, 63, 2);
  record('The stall with the blue shade', x - 24, 33, 49, 48);
}
function way(g, pos) {
  const { r, row, line, record } = g;
  r(0, 0, 240, 88, 'deep');
  for (let y = 0; y < 88; y += 7) {
    r(0, y, 240, 6, 'earth');
    row(0, y, 240, 'burnt');
  }
  g.textile(0, 1, 240, 84, 'pine', 'pool', 'aqua');
  const path = [
    [0, 1, 2, 3, 4],
    [4, 3, 2, 1, 0],
    [0, 2, 1, 4, 3],
  ][pos];
  for (const [j, i] of path.entries()) {
    const x = 24 + j * 48;
    badge(g, i, x, 44);
    if (j === 4) continue;
    row(x + 18, 43, 12, 'deep');
    row(x + 18, 44, 12, 'gold');
    line(x + 21, 39, x + 26, 44, 'gold', 2);
    line(x + 21, 49, x + 26, 44, 'gold', 2);
  }
  record('The journey across the salt road', 6, 25, 229, 38);
}
export function paintRecipe(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  [folded, laid, spoons, docket, camp, way][part](g, pos);
}
