// Sunset outside Salma's pottery. The cut edge of the seal lies level
// with her two unglazed jars on the bench in the Makers' Court.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';

function vessel(g, x, y, k = 1, c = 'clay', stripe = 'aqua') {
  const { r, oval, row, dot, record } = g;
  oval(x + 2 * k, y, 7 * k, 2 * k, 'deep');
  r(x - 3 * k, y - 15 * k, 6 * k, 5 * k, 'night');
  r(x - 2 * k, y - 15 * k, 4 * k, 5 * k, c);
  oval(x, y - 7 * k, 6 * k, 7 * k, 'night');
  oval(x, y - 7 * k, 5 * k, 6 * k, c);
  for (let j = 0; j < 4 * k; j++) {
    const w = 4 * k + (j === 0 ? 0 : 1);
    row(x - w, y - 10 * k + j, w * 2, j % 3 === 0 ? 'sand' : stripe);
  }
  r(x + 2 * k, y - 6 * k, k, 4 * k, 'earth');
  r(x - 4 * k, y - 6 * k, k, 3 * k, 'sand');
  oval(x, y - 15 * k, 4 * k, 2 * k, 'deep');
  oval(x, y - 16 * k, 4 * k, k, 'peach');
  oval(x, y - 16 * k, 2 * k, k, 'night');
  dot(x - 3 * k, y - 16 * k, 'chalk');
  record('Jar drying in the sun', x - 6 * k, y - 17 * k, 12 * k, 17 * k);
}
function ear(g, x, y, z = 1, c = 'gold', lean = 0) {
  const { line, oval, dot } = g;
  line(x, y, x + lean, y - 11 * z, c, Math.max(1, z));
  for (let j = 0; j < 4; j++) {
    const t = 4 + 2 * j,
      u = x + Math.round((lean * t) / 11),
      v = y - t * z;
    for (const d of [-1, 1]) {
      if (j === 3 && d === 1) continue;
      line(u, v, u + 3 * z * d, v - 2 * z, c, z);
      oval(u + 2 * z * d, v - z, Math.max(1, z - 1), z, c);
    }
  }
  line(x + lean, y - 10 * z, x + lean, y - 14 * z, c, z);
  dot(x + lean, y - 14 * z, 'paper');
}
function kiln(g) {
  const { r, oval, row, line, dot, arch, record } = g;
  // White clay on the outside of a domed kiln, red brick at its mouth.
  r(32, 0, 21, 23, 'deep');
  r(33, 0, 18, 21, 'burnt');
  r(34, 0, 8, 20, 'clay');
  for (let v = 0; v < 20; v += 4) {
    row(33, v, 19, 'earth');
    row(33, v + 1, 9, 'peach');
  }
  oval(37, 54, 32, 7, 'earth');
  oval(34, 36, 30, 26, 'earth');
  oval(32, 34, 28, 24, 'clay');
  oval(28, 32, 24, 22, 'peach');
  oval(23, 30, 18, 18, 'sand');
  for (const [y, n] of [
    [14, 12],
    [18, 19],
    [22, 22],
    [26, 24],
    [30, 25],
  ]) {
    row(34 - n, y, n * 2, 'clay');
    row(34 - n, y + 1, n, 'chalk');
    for (let i = 34 - n + (y % 8 === 2 ? 6 : 1); i < 34 + n; i += 9) r(i, y - 2, 1, 3, 'clay');
  }
  r(4, 34, 61, 22, 'earth');
  r(5, 33, 53, 21, 'burnt');
  r(5, 33, 38, 20, 'clay');
  row(4, 33, 61, 'peach');
  row(5, 32, 47, 'chalk');
  for (let u = 7; u < 60; u += 7) r(u, 34, 1, 20, 'earth');
  for (let y = 37; y < 55; y += 5) row(5, y, 58, 'earth');
  arch(34, 25, 15, 30, 'deep');
  arch(34, 27, 13, 28, 'warm');
  arch(34, 29, 11, 26, 'night');
  for (const [x, h, t] of [
    [26, 5, 'red'],
    [29, 9, 'warm'],
    [33, 13, 'saffron'],
    [35, 7, 'flame'],
    [39, 12, 'warm'],
    [42, 7, 'saffron'],
  ]) {
    g.polygon(
      [
        [x - 3, 53],
        [x - 2, 48],
        [x + 1, 51 - h],
        [x + 2, 49],
        [x + 4, 53],
      ],
      t
    );
    line(x, 52, x + 1, 50 - h / 2, 'gold', 2);
  }
  for (const [x, y] of [
    [31, 35],
    [38, 39],
    [29, 40],
    [36, 32],
    [42, 41],
  ])
    dot(x, y, 'gold');
  r(15, 53, 41, 6, 'deep');
  r(16, 52, 39, 4, 'clay');
  row(16, 52, 38, 'peach');
  row(22, 52, 26, 'gold');
  row(25, 52, 16, 'chalk');
  record('Salma’s kiln', 4, 0, 61, 59);
}
function rack(g) {
  const { r, row, dot, record } = g;
  r(169, 8, 67, 48, 'night');
  r(172, 9, 62, 44, 'earth');
  r(174, 13, 57, 40, 'deep');
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i < 4; i++)
      vessel(
        g,
        181 + i * 14,
        30 + j * 20,
        1,
        ['red', 'pool', 'clay', 'leaf'][(i + j * 2) % 4],
        i % 2 ? 'chalk' : 'aqua'
      );
    const y = 30 + j * 20;
    r(169, y, 67, 5, 'night');
    r(169, y, 64, 3, 'clay');
    row(169, y, 64, 'sand');
    row(172, y + 2, 60, 'earth');
    for (const u of [173, 230]) dot(u, y + 1, 'gold');
  }
  for (const x of [168, 233]) {
    r(x, 3, 5, 55, 'deep');
    r(x + 1, 3, 3, 53, 'earth');
    r(x + 1, 3, 1, 53, 'peach');
    for (const y of [9, 33, 53]) {
      row(x - 1, y, 7, 'night');
      row(x - 1, y - 1, 7, 'sand');
    }
  }
  g.awning(171, 1, 8, 9, 6, 'berry', 'red', 'paper');
  record('The two drying shelves', 169, 8, 67, 50);
}
function yard(g) {
  const { r, row, oval, dot, line, polygon, rnd, record } = g;
  r(0, 0, 240, 88, 'haze');
  g.sky(28);
  oval(141, 15, 11, 11, 'chalk');
  oval(141, 15, 9, 9, 'white');
  g.ridge(
    38,
    [
      [0, 21],
      [60, 13],
      [86, 23],
      [116, 17],
      [150, 28],
      [178, 19],
      [204, 25],
      [239, 14],
    ],
    'far',
    'haze'
  );
  g.rampart(44, 'burnt', 'sand', 'earth', 'chalk');
  g.palm(155, 46, 25, 4, 14, 'deep', 'earth', 'forest', 'leaf');
  r(0, 41, 240, 47, 'burnt');
  for (let y = 42; y < 88; y += 6) {
    row(0, y, 240, 'clay');
    row(0, y - 1, 240, 'earth');
    for (let x = (y % 12) - 4; x < 240; x += 14) {
      r(x, y, 1, 5, 'earth');
      row(x + 1, y + 1, 11, 'peach');
      r(x + 1, y + 2, 12, 3, rnd(4) ? 'clay' : 'burnt');
    }
  }
  polygon(
    [
      [132, 40],
      [146, 40],
      [111, 88],
      [40, 88],
    ],
    'peach'
  );
  for (let i = 0; i < 35; i++) {
    const y = 43 + rnd(45);
    row(130 - (y - 42) * 1.93 + rnd(11 + (y - 42)), y, 2 + rnd(4), i % 3 === 0 ? 'sand' : 'clay');
  }
  kiln(g);
  rack(g);
  for (const x of [1, 71, 160, 211]) g.plant(x, 59, 10, 'forest', 'leaf', true);
  // Pennants between the kiln and the awning.
  g.tether(36, 4, 171, 0, 11, 'deep', (x, y) => {
    if (x % 9 === 0) {
      polygon(
        [
          [x - 3, y + 1],
          [x + 3, y + 1],
          [x, y + 7],
        ],
        ['pool', 'red', 'chalk'][(x / 9) % 3]
      );
      dot(x, y, 'gold');
    }
  });
  g.lamp(79, 12, 5);
  g.lamp(156, 5, 4);
  r(78, 53, 85, 6, 'deep');
  r(80, 51, 83, 5, 'earth');
  row(80, 51, 83, 'peach');
  line(81, 57, 74, 66, 'deep', 3);
  line(157, 57, 162, 66, 'deep', 3);
  record('The sunny path between the kiln and the jars', 66, 32, 98, 28);
}
function counters(g, phase) {
  const { r, row, oval, dot, record } = g;
  oval(117, 67, 51, 4, 'earth');
  r(73, 51, 94, 10, 'deep');
  r(75, 50, 90, 8, 'burnt');
  row(74, 50, 92, 'chalk');
  for (let i = 0; i < 2; i++) row(75, 51 + 3 * i, 90, 'peach');
  row(75, 58, 90, 'earth');
  row(75, 59, 90, 'sand');
  for (const x of [80, 155]) {
    r(x, 61, 4, 5, 'night');
    r(x, 61, 2, 5, 'burnt');
  }
  vessel(g, 88, 53, 1, 'clay', 'lake');
  if (phase === 0) vessel(g, 152, 53, 1, 'pool', 'chalk');
  let cx = 119;
  if (phase > 1) {
    r(138, 44, 19, 13, 'night');
    r(139, 44, 17, 11, 'earth');
    row(139, 44, 17, 'sand');
    r(141, 46, 13, 7, 'burnt');
    r(146, 48, 4, 5, 'gold');
    dot(147, 48, 'paper');
    cx -= 5;
  }
  if (phase < 4) {
    oval(cx - 4, 55, 5, 2, 'deep');
    for (let j = -5; j <= 5; j++) {
      const left = Math.max(1, Math.round(8 * Math.sqrt(1 - (j / 5.2) ** 2)));
      row(cx - left, 51 + j, left, 'red');
      if (j < 4) row(cx - left + 1, 51 + j, left - 1, 'peach');
    }
  } else {
    oval(cx, 54, 9, 3, 'deep');
    oval(cx, 51, 8, 5, 'red');
    oval(cx - 1, 50, 6, 4, 'peach');
  }
  r(cx - 1, 46, 1, 9, 'deep');
  for (let j = 0; j < 3; j++) {
    g.line(cx - 2, 49 + j * 2, cx - 5, 47 + j * 2, 'earth');
    dot(cx - 4, 47 + j * 2, 'chalk');
    if (phase >= 4) g.line(cx, 50 + j * 2, cx + 3, 48 + j * 2, 'earth');
  }
  if (phase >= 4) {
    r(cx + 1, 46, 1, 8, 'red');
    dot(cx + 2, 47, 'gold');
  }
  record('The two pieces of clay', cx - 9, 46, 18, 12);
  if (phase === 1 || phase === 3) {
    r(94, 52, 15, 5, 'earth');
    r(95, 51, 13, 5, 'paper');
    row(99, 52, 7, 'clay');
    row(97, 54, 9, 'peach');
  }
  if (phase === 2 || phase === 5) {
    for (const x of [100, 129]) {
      r(x - 4, 51, 9, 5, 'deep');
      r(x - 3, 50, 7, 4, 'saffron');
      row(x - 3, 50, 7, 'gold');
      r(x - 1, 48, 3, 2, 'chalk');
    }
  }
}
function near(g, phase) {
  const { r, oval, row, dot, line, record } = g;
  r(0, 77, 70, 12, 'night');
  r(0, 75, 69, 11, 'earth');
  row(0, 75, 69, 'peach');
  vessel(g, 11, 77, 2);
  vessel(g, 37, 79, 1, 'leaf', 'gold');
  vessel(g, 56, 77, 1, 'lake', 'paper');
  r(169, 78, 71, 11, 'night');
  r(170, 75, 70, 11, 'burnt');
  row(170, 75, 70, 'sand');
  if (phase < 6) {
    vessel(g, 226, 79, 2, 'pool', 'sand');
    oval(191, 75, 16, 6, 'night');
    oval(190, 74, 15, 5, 'earth');
    oval(190, 73, 13, 4, 'clay');
    for (let i = 0; i < 6; i++) dot(180 + i * 3, 72 + (i % 2), 'sand');
  } else if (phase === 6) {
    r(176, 62, 55, 20, 'night');
    r(177, 61, 53, 19, 'berry');
    r(180, 63, 47, 15, 'red');
    for (const x of [183, 201, 221]) {
      r(x, 61, 3, 19, 'saffron');
      r(x, 61, 1, 19, 'gold');
    }
    row(177, 66, 53, 'chalk');
    r(199, 65, 8, 9, 'earth');
    r(200, 65, 6, 8, 'gold');
    r(202, 68, 2, 3, 'deep');
    g.tether(206, 70, 224, 68, 5, 'paper');
    oval(221, 73, 5, 5, 'berry');
    for (let i = 0; i < 3; i++) g.line(220, 72 + i * 2, 218, 70 + i * 2, 'gold');
    r(221, 69, 1, 8, 'chalk');
    row(222, 71, 2, 'gold');
    row(222, 74, 2, 'gold');
    record('A banded box for Iman', 176, 61, 55, 20);
  } else {
    r(175, 63, 60, 18, 'earth');
    r(176, 62, 58, 16, 'chalk');
    r(178, 63, 54, 14, 'paper');
    ear(g, 184, 76, 1, 'berry');
    for (let j = 0; j < 4; j++) row(205 - j * 4, 65 + j * 3, 23 + j * 4, 'clay');
    line(182, 60, 228, 60, 'earth', 2);
    r(201, 58, 5, 6, 'saffron');
    dot(202, 58, 'white');
    record('The public notice', 175, 58, 60, 24);
  }
}
export function paintSealRoom(plot, phase, actor, take, player = 0) {
  const g = chisels(studio(plot, 'market', take));
  yard(g);
  function person(row, dir, x, y, label) {
    g.oval(x + 8, y + 22, 9, 2, 'deep');
    actor(row, dir, x, y);
    g.record(label, x, y, 16, 24);
  }
  person(73, 0, 114, 23, 'Salma');
  if (phase >= 1) person(74, 2, 58, 37, 'Idris');
  if (phase === 2 || phase >= 5) person(60, 1, 163, 36, 'Iman');
  counters(g, phase);
  near(g, phase);
  person(player, 3, 112, 63, 'You');
}

// Work on the green cloth beside the kiln. The same lost tuft turns up
// under the cord, below the upright and at the broken edge of the seal.
function cloth(g) {
  const { r, row, line, rnd, dot } = g;
  r(0, 0, 240, 88, 'deep');
  for (let j = 0; j < 6; j++) {
    r(0, j * 15, 240, 14, j % 2 ? 'clay' : 'burnt');
    row(0, j * 15, 240, 'peach');
    for (let i = 0; i < 18; i++)
      row(rnd(240), j * 15 + 2 + rnd(11), 3 + rnd(18), i % 3 ? 'earth' : 'peach');
  }
  r(17, 1, 211, 87, 'night');
  r(13, 0, 211, 88, 'forest');
  r(14, 0, 207, 88, 'cedar');
  r(18, 0, 199, 88, 'pine');
  for (const x of [25, 209]) {
    r(x - 4, 0, 9, 88, 'pool');
    r(x - 2, 0, 5, 88, 'bank');
    r(x - 6, 0, 1, 88, 'aqua');
    r(x + 6, 0, 1, 88, 'blue');
    for (let j = -2; j < 98; j += 12) {
      for (const d of [-1, 1]) {
        line(x, j - 4, x + d * 3, j, 'aqua');
        line(x + d * 3, j, x, j + 4, 'aqua');
      }
      dot(x, j, 'gold');
    }
  }
  for (let i = 0; i < 108; i++) row(35 + rnd(162), rnd(88), 1 + rnd(5), i % 2 ? 'forest' : 'cedar');
}
function braid(g, x, y, length, tone = 'aqua', vertical = false) {
  const point = (u, v, w, h, c) =>
    vertical ? g.r(x + v, y + u, h, w, c) : g.r(x + u, y + v, w, h, c);
  point(0, -3, length, 7, 'deep');
  point(0, -2, length, 5, 'pool');
  for (let i = 0; i < length - 4; i += 4)
    for (let j = 0; j < 4; j++) {
      point(i + j, 1 - j, 2, 2, i % 8 ? tone : 'paper');
      point(i + j, -j, 1, 1, i % 8 ? 'blue' : 'chalk');
    }
}
function reverse(g, pos) {
  cloth(g);
  const { oval, r, line, row, record } = g;
  // A peach coloured salver stands by for Salma's upturned mould.
  for (const [dx, dy, w, h, c] of [
    [3, 4, 39, 35, 'forest'],
    [1, 2, 38, 34, 'deep'],
    [0, 1, 37, 33, 'clay'],
    [-1, 0, 36, 32, 'sand'],
    [0, 1, 33, 29, 'burnt'],
    [1, 2, 31, 27, 'peach'],
  ])
    oval(94 + dx, 42 + dy, w, h, c);
  for (let i = 0; i < 21; i++) {
    let a = Math.round(12 * Math.sin(i * 0.62));
    row(88 + a, 22 + i * 2, 2, 'sand');
  }
  if (pos === 0) {
    for (let i = 0; i < 4; i++) {
      const y = 33 + i * 5;
      line(69, y, 118, y + 4, 'sand', 3);
      line(69, y, 118, y + 4, 'earth', 2);
    }
  } else if (pos === 1) {
    oval(94, 43, 15, 17, 'sand');
    oval(94, 42, 15, 17, 'clay');
    oval(94, 41, 12, 14, 'burnt');
    for (let i = -2; i <= 2; i++) g.tether(86, 41 + i * 3, 102, 41 + i * 3, 3, 'peach');
  } else {
    r(64, 38, 62, 12, 'sand');
    r(64, 37, 62, 11, 'clay');
    r(64, 37, 62, 3, 'berry');
    for (let i = 0; i < 10; i++) {
      line(66 + 6 * i, 45, 71 + 6 * i, 39, 'peach', 3);
      line(65 + 6 * i, 44, 70 + 6 * i, 38, 'deep', 2);
    }
    g.r(113, 39, 4, 2, 'blue');
    g.dot(117, 40, 'spray');
  }
  for (const x of [163, 185]) {
    r(x - 3, 12, 7, 60, 'night');
    r(x - 3, 11, 6, 60, 'peach');
    r(x - 2, 11, 2, 60, 'chalk');
  }
  for (let k = 0; k < 8; k++) braid(g, 153, 24 + k * 5, 41, k % 2 ? 'blue' : 'aqua');
  braid(g, 137, 65, 49);
  for (let j = 0; j < 5; j++)
    line(137, 64 + (j % 3), 130 - j, 57 + 3 * j, j % 2 ? 'aqua' : 'spray');
  record(['Reed marks', 'A thumbprint', 'The twisted impression'][pos], 56, 9, 76, 68);
  record('The cord round Salma’s board', 133, 10, 62, 62);
}
function under(g, pos) {
  const { r, oval, row, dot, line, rnd, record } = g;
  r(0, 0, 240, 88, 'deep');
  for (let j = 0; j < 4; j++)
    for (let x = -20 * (j % 2); x < 240; x += 40) {
      r(x, j * 9, 39, 8, 'burnt');
      r(x + 1, j * 9, 36, 6, 'clay');
      row(x + 1, j * 9, 33, 'peach');
    }
  r(0, 34, 240, 54, 'earth');
  for (let j = 0; j < 100; j++) row(rnd(240), 35 + rnd(53), 3 + rnd(6), j % 2 ? 'burnt' : 'deep');
  for (const [x, dx] of [
    [16, 8],
    [207, -9],
  ]) {
    line(x, 32, x + dx, 0, 'ink', 13);
    line(x, 31, x + dx, 0, 'peach', 9);
    line(x, 31, x + dx, 0, 'chalk', 2);
    oval(x + 7, 37, 20, 3, 'deep');
  }
  r(99, 0, 43, 35, 'night');
  r(101, 0, 39, 33, 'earth');
  r(101, 0, 22, 33, 'peach');
  r(104, 0, 4, 30, 'sand');
  r(117, 0, 2, 31, 'burnt');
  r(132, 0, 2, 31, 'burnt');
  for (let j = 0; j < 2; j++) {
    const y = 4 + 18 * j;
    r(98, y, 45, 10, 'deep');
    r(99, y + 1, 43, 7, 'saffron');
    row(99, y + 1, 43, 'gold');
    for (const x of [105, 120, 135]) {
      oval(x, y + 4, 2, 2, 'earth');
      dot(x - 1, y + 3, 'white');
    }
  }
  r(81, 30, 78, 10, 'deep');
  r(82, 29, 76, 8, 'clay');
  row(82, 29, 76, 'sand');
  for (let j = 0; j < 3; j++) {
    const x = 46 + j * 74,
      dy = j === pos ? 14 : 0;
    oval(x + 4, 68, 35, 6, 'deep');
    r(x - 34, 42, 68, 26, 'night');
    r(x - 31, 44, 62, 20, 'ink');
    if (!j) {
      for (let k = 0; k < 6; k++) line(x - 21 + 6 * k, 57, x - 9 + 4 * k, 47, 'lime', 2);
    }
    if (j === 1) {
      braid(g, x - 20, 50, 42);
      for (let k = -2; k <= 2; k++) line(x + 19, 50, x + 26, 50 + 2 * k, k % 2 ? 'spray' : 'blue');
    }
    if (j === 2) {
      oval(x, 50, 9, 4, 'saffron');
      oval(x, 50, 6, 2, 'ink');
      row(x - 8, 49, 4, 'chalk');
    }
    r(x - 34, 42 + dy, 68, 25, 'night');
    r(x - 33, 41 + dy, 66, 23, 'burnt');
    r(x - 33, 41 + dy, 65, 17, 'sand');
    row(x - 33, 41 + dy, 65, 'paper');
    row(x - 33, 58 + dy, 65, 'clay');
    row(x - 30, 44 + dy, 52, 'peach');
    for (let k = 0; k <= j; k++) r(x - 4 * j + 8 * k - 2, 49 + dy, 4, 4, 'earth');
    record(['Straw', 'Cord', 'Ring'][j] + ' under a flagstone', x - 34, 41, 68, 26 + dy);
  }
}
function brass(g, x, y, marked, w = 10) {
  const { r, row, oval, dot } = g;
  oval(x + 1, y + 1, w + 2, 2, 'deep');
  r(x - 4, y - w - 7, 9, 7, 'deep');
  r(x - 3, y - w - 6, 7, 6, 'saffron');
  row(x - 3, y - w - 6, 7, 'chalk');
  for (let k = 0; k <= w; k++) {
    const n = w - Math.round(k * 0.4);
    row(x - n, y - k, 2 * n + 1, 'night');
    row(x - n + 1, y - k, 2 * n - 1, 'warm');
    if (k !== 0) row(x - n + 1, y - k, n + 3, 'saffron');
    if (k > 2) row(x - n + 2, y - k, 4, 'gold');
    if (k > 3) dot(x - n + 3, y - k, 'paper');
  }
  row(x - w + 2, y - 2, 2 * w - 3, 'gold');
  row(x - w + 4, y - w, 2 * w - 8, 'chalk');
  if (marked) {
    r(x - 1, y - w - 5, 3, w + 4, 'pine');
    r(x - 1, y - w - 5, 1, w + 4, 'aqua');
  } else {
    oval(x + 2, y - 6, 2, 2, 'berry');
    dot(x + 2, y - 6, 'peach');
  }
}
function pans(g, pos) {
  const { r, oval, row, line, record } = g;
  r(0, 0, 240, 88, 'sky');
  r(0, 23, 240, 65, 'mid');
  r(0, 37, 240, 51, 'cloud');
  r(0, 57, 240, 31, 'sand');
  for (const x of [49, 91, 169]) {
    const y = (x % 15) + 6;
    row(x, y, 21, 'cloud');
    row(x + 4, y - 1, 12, 'cloud');
    row(x + 7, y - 2, 5, 'cloud');
  }
  for (const x of [0, 198]) {
    r(x, 0, 42, 69, 'clay');
    r(x + 2, 0, 38, 68, 'peach');
    for (let j = 0; j < 9; j++) {
      row(x, j * 8, 42, 'burnt');
      row(x, j * 8 + 1, 36, 'sand');
      r(x + 11 + (j % 2) * 19, j * 8 + 2, 1, 6, 'burnt');
    }
  }
  r(0, 62, 240, 26, 'earth');
  r(0, 63, 240, 17, 'peach');
  row(1, 63, 240, 'paper');
  row(0, 80, 240, 'clay');
  oval(122, 75, 43, 6, 'earth');
  r(113, 8, 15, 65, 'deep');
  r(115, 8, 11, 64, 'burnt');
  r(116, 8, 5, 64, 'sand');
  r(87, 66, 66, 9, 'night');
  r(88, 66, 64, 7, 'saffron');
  row(88, 66, 64, 'gold');
  const rise = [0, -12, 12][pos];
  line(58, 20 + rise, 182, 20 - rise, 'night', 6);
  line(59, 21 + rise, 182, 21 - rise, 'warm', 3);
  line(59, 21 + rise, 182, 21 - rise, 'chalk');
  oval(121, 22, 8, 8, 'earth');
  oval(120, 21, 7, 7, 'gold');
  oval(120, 21, 4, 4, 'saffron');
  oval(119, 20, 2, 2, 'chalk');
  for (const d of [-1, 1]) {
    const x = 120 + 60 * d,
      y = 23 - d * rise;
    oval(x, y, 4, 4, 'night');
    oval(x, y, 3, 3, 'gold');
    for (const side of [-1, 1]) {
      line(x, y + 2, x + side * 24, y + 34, 'night', 2);
      line(x, y + 2, x + side * 24, y + 34, 'chalk');
    }
    oval(x, y + 35, 26, 6, 'night');
    oval(x, y + 34, 25, 5, 'saffron');
    oval(x, y + 33, 24, 4, 'earth');
    row(x - 21, y + 37, 42, 'gold');
    if (d === -1) {
      r(x - 18, y + 30, 8, 5, 'forest');
      r(x - 18, y + 30, 7, 4, 'pool');
      row(x - 18, y + 30, 7, 'aqua');
      row(x - 18, y + 33, 6, 'aqua');
      record('Matching cloth', x - 18, y + 30, 8, 5);
    }
    brass(g, x, y + 34, d === 1, 11);
    record(d === 1 ? 'Iman’s banded weight' : 'An old weight with a dot', x - 26, y - 4, 53, 46);
  }
}

function page(g, pos) {
  const { row, r, rnd, oval, dot, line, record } = g;
  cloth(g);
  // One long note hung on two tacks. The rust rings stay behind
  // when Salma slips the paper along the inner face of the lid.
  r(32, 5, 175, 81, 'night');
  r(33, 4, 173, 79, 'earth');
  r(35, 5, 169, 76, 'burnt');
  for (let j = 0; j < 4; j++) {
    const y = 6 + j * 19;
    r(35, y, 169, 18, 'clay');
    row(35, y, 169, 'peach');
    for (let k = 0; k < 17; k++)
      row(37 + rnd(143), y + 1 + rnd(16), 4 + rnd(18), k % 2 ? 'burnt' : 'peach');
  }
  for (const x of [42, 188]) {
    r(x, 3, 10, 81, 'deep');
    r(x, 3, 8, 79, 'saffron');
    r(x + 1, 3, 2, 79, 'gold');
    for (const y of [10, 42, 74]) {
      oval(x + 4, y, 2, 2, 'warm');
      dot(x + 3, y - 1, 'white');
    }
  }
  const x = [69, 86, 52][pos];
  r(x + 2, 22, 101, 56, 'earth');
  r(x, 20, 101, 56, 'sand');
  r(x, 19, 100, 55, 'chalk');
  r(x + 2, 21, 96, 50, 'paper');
  r(x + 4, 33, 92, 1, 'gold');
  for (let j = 0; j < 5; j++) {
    const y = 39 + 6 * j,
      w = j === 4 ? 31 : 57 + (j % 2) * 8;
    r(x + 92 - w, y, w, 1, 'earth');
    for (let i = 0; i < w - 2; i += 4) {
      r(x + 92 - i, y - 1 - rnd(2), 1, 3, 'burnt');
      dot(x + 91 - i, y + 2, 'clay');
      if (i % 12 === 0) r(x + 91 - i, y - 3, 3, 6, 'paper');
    }
  }
  ear(g, x + 13, 64, 2, 'berry');
  for (const d of [15, 84]) {
    oval(x + d, 24, 3, 3, 'peach');
    oval(x + d, 24, 2, 2, 'earth');
    const a = 69 + d;
    line(a, 16, a, 26, 'ink');
    oval(a, 23, 3, 3, 'deep');
    oval(a, 22, 2, 2, 'warm');
    dot(a - 1, 21, 'chalk');
  }
  record('Two holes in a folded receipt', x, 19, 101, 57);
  record('Two tacks in the lid', 81, 16, 75, 11);
}
function edge(v) {
  return v < -18 ? 1 : v < -9 ? 4 : v < 0 ? -2 : v < 8 ? 1 : v < 14 ? -3 : v < 23 ? 3 : 0;
}
function half(g, x, y, d) {
  const { row, r, polygon, line, dot } = g;
  for (let v = -28; v <= 28; v++) {
    const w = Math.round(37 * Math.sqrt(1 - (v / 28.2) ** 2));
    const side = x + edge(v),
      a = d === 1 ? side : x - w,
      b = d === 1 ? x + w : side - 1;
    row(a + 1, y + v + 5, b - a + 2, 'night');
    row(a, y + v + 3, b - a + 1, 'berry');
    row(a, y + v + 1, b - a + 1, 'burnt');
  }
  for (let v = -28; v <= 28; v++) {
    const w = Math.round(37 * Math.sqrt(1 - (v / 28.2) ** 2));
    const side = x + edge(v),
      a = d === 1 ? side : x - w,
      b = d === 1 ? x + w : side - 1;
    row(a, y + v, b - a + 1, 'clay');
    if (Math.abs(v) < 26) {
      row(a + 2, y + v, b - a - 4, 'peach');
      if (d === -1) row(a + 2, y + v, 3, 'sand');
      if (d === 1) dot(a + 1, y + v, 'sand');
    }
    if (d === 1) dot(a, y + v, 'earth');
    if (d === -1) dot(a, y + v, 'sand');
  }
  for (let j = 0; j < 4; j++) {
    const u = x + 7 * d,
      v = y + 13 - j * 9;
    polygon(
      [
        [u, v],
        [u + 3 * d, v - 6],
        [u + 14 * d, v - 9],
        [u + 9 * d, v - 1],
      ],
      'sand'
    );
    polygon(
      [
        [u, v - 1],
        [u + 3 * d, v - 7],
        [u + 14 * d, v - 10],
        [u + 9 * d, v - 2],
      ],
      'burnt'
    );
    line(u, v - 1, u + 12 * d, v - 9, 'berry', 2);
    line(u, v - 1, x + edge(v - y + 2) + (d === 1 ? 0 : -1), v + 3, 'deep', 1);
    line(u + 11 * d, v - 7, u + 17 * d, v - 10, 'earth');
  }
  if (d === -1) {
    r(x - 2, y + 16, 2, 9, 'earth');
    dot(x - 3, y + 24, 'gold');
    r(x - 4, y - 24, 1, 6, 'earth');
  }
}
function join(g, pos) {
  const { r, oval, row, record } = g;
  cloth(g);
  for (const x of [48, 188]) {
    oval(x, 63, 13, 4, 'forest');
    r(x - 4, 19, 8, 42, 'deep');
    r(x - 3, 18, 6, 41, 'burnt');
    r(x - 3, 18, 2, 39, 'peach');
    for (let y = 0; y < 8; y++) row(x - 4, 25 + y * 4, 8, 'sand');
    if (x === 48) {
      g.polygon(
        [
          [x - 1, 7],
          [x + 2, 7],
          [x + 6, 22],
          [x - 6, 22],
        ],
        'gold'
      );
      r(x - 1, 7, 1, 10, 'white');
    } else {
      oval(x, 20, 7, 11, 'clay');
      oval(x - 1, 18, 6, 9, 'sand');
      oval(x, 18, 3, 6, 'peach');
    }
  }
  const [u, v] = [
    [9, -8],
    [9, 7],
    [0, 0],
  ][pos];
  half(g, 114, 41, -1);
  half(g, 114 + u, 41 + v, 1);
  record('Salma’s half', 77, 13, 41, 61);
  record('From the cord', 111 + u, 13 + v, 42, 61);
}
function setAside(g, pos) {
  cloth(g);
  const { r, row, oval, dot, record } = g;
  // The inner tray contains four weights arranged in two rows.
  // A woven line shuts the top row, bottom row or both inside the box.
  r(36, 7, 123, 77, 'night');
  r(36, 5, 121, 76, 'burnt');
  r(38, 5, 117, 73, 'peach');
  r(41, 9, 111, 66, 'deep');
  r(43, 11, 107, 62, 'berry');
  for (const y of [13, 44])
    for (const x of [47, 100]) {
      r(x, y, 46, 27, 'night');
      r(x + 1, y + 1, 44, 25, 'earth');
      brass(g, x + 22, y + 22, false, 12);
    }
  for (const x of [50, 135]) {
    r(x, 4, 9, 7, 'warm');
    r(x + 1, 4, 7, 6, 'gold');
    row(x + 2, 4, 4, 'paper');
    dot(x + 4, 7, 'burnt');
  }
  r(87, 75, 17, 9, 'night');
  r(88, 74, 15, 8, 'saffron');
  row(88, 74, 14, 'gold');
  r(94, 76, 3, 4, 'earth');
  oval(184, 60, 19, 7, 'forest');
  brass(g, 184, 55, true, 16);
  const upper = pos === 1 ? 41 : 10,
    lower = pos === 0 ? 41 : 73;
  for (const x of [42, 151]) braid(g, x, upper, lower - upper + 3, 'aqua', true);
  for (const y of [upper, lower]) braid(g, 42, y, 114);
  for (const d of [-1, 1]) {
    oval(151 + 4 * d, lower, 5, 5, 'pool');
    oval(151 + 4 * d, lower, 2, 2, 'aqua');
    g.line(151, lower, 151 + d * 8, lower + 9, 'chalk', 2);
  }
  oval(151, lower, 3, 3, 'paper');
  record('The four brass weights with a single dot', 47, 13, 99, 58);
  record('Iman’s banded weight', 167, 31, 34, 31);
  record('Cord around the selected weights', 39, upper - 3, 117, lower - upper + 7);
}
export function paintSeal(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  [reverse, under, pans, page, join, setAside][part](g, pos);
}
