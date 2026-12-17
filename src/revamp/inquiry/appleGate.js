// A low wall, the grey stone on the grass and a paint barrow in profile.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function orchard(g, pos) {
  const { r, row, line, oval, rnd, dot, record, polygon } = g;
  g.sky(42);
  oval(54, 15, 11, 11, 'paper');
  g.ridge(
    45,
    [
      [-4, 24],
      [10, 13],
      [33, 25],
      [47, 20],
      [80, 29],
      [111, 8],
      [161, 32],
      [211, 13],
      [250, 30],
    ],
    'rock',
    'far'
  );
  r(0, 40, 240, 48, 'leaf');
  for (let x = 0; x < 240; x += 5) {
    const y = rnd(9) + 30;
    oval(x, y, 6, 10, 'pine');
    oval(x - 1, y - 1, 5, 8, 'cedar');
    oval(x - 2, y - 5, 3, 4, 'leaf');
  }
  for (let j = 0; j < 320; j++) row(rnd(240), 55 + rnd(34), rnd(7) + 1, rnd(2) ? 'lime' : 'pear');
  polygon(
    [
      [23, 65],
      [79, 65],
      [133, 88],
      [7, 88],
    ],
    'sand'
  );
  for (let j = 0; j < 22; j++) {
    const y = rnd(21);
    row(29 + rnd(48) + y, 65 + y, 3 + rnd(9), j % 2 ? 'peach' : 'chalk');
  }
  const stone = (x, y, c = 'sand') => {
    r(x, y, 20, 8, 'earth');
    r(x + 1, y + 1, 18, 6, c);
    row(x + 1, y, 17, 'chalk');
    r(x + 3, y + 3, 3, 1, 'peach');
    dot(x + 14, y + 1, 'paper');
  };
  r(0, 43, 240, 23, 'burnt');
  for (let i = 0; i < 3; i++) {
    for (let x = i % 2 ? -10 : 0; x < 240; x += 20)
      stone(x, 42 + 8 * i, i === 2 ? 'peach' : 'sand');
  }
  r(0, 38, 240, 4, 'earth');
  for (let x = -4; x < 240; x += 18) {
    if (x === 122 && pos > 0) {
      r(122, 38, 17, 4, 'cedar');
      row(122, 42, 17, 'burnt');
      continue;
    }
    r(x, 36, 17, 5, 'peach');
    row(x + 1, 36, 15, 'paper');
    row(x + 1, 37, 16, 'chalk');
  }
  for (let x of [20, 79]) {
    r(x - 1, 26, 15, 42, 'burnt');
    for (let y = 25; y < 64; y += 8) {
      r(x, y, 12, 7, 'sand');
      row(x, y, 12, 'peach');
      r(x, y, 2, 7, 'chalk');
    }
    r(x - 3, 20, 18, 6, 'earth');
    row(x - 3, 20, 18, 'paper');
    r(x - 2, 21, 15, 3, 'sand');
  }
  r(32, 24, 47, 43, 'night');
  for (let i = 0; i < 8; i++) {
    const x = 34 + i * 5 + (i > 3 ? 2 : 0);
    r(x, 26, 5, 40, 'bank');
    r(x, 26, 4, 39, 'pool');
    row(x, 26, 4, 'blue');
    r(x, 28, 1, 37, 'lake');
  }
  for (let x of [34, 56]) {
    for (let y of [30, 56]) {
      r(x, y, 20, 4, 'lake');
      row(x, y, 20, 'aqua');
      dot(x + 1, y + 2, 'gold');
      dot(x + 18, y + 2, 'gold');
    }
    oval(x + 10, 44, 4, 5, 'bank');
    oval(x + 10, 43, 3, 4, 'gold');
    oval(x + 10, 44, 2, 3, 'lake');
  }
  r(29, 21, 53, 5, 'deep');
  row(29, 21, 53, 'chalk');
  record('Blue orchard gate', 18, 20, 76, 48);
  for (let j = 0; j < 21; j++) {
    const x = 166 + rnd(71);
    const y = 64 + rnd(15);
    oval(x, y, 5, 4, 'cedar');
    line(x - 1, y, x + 2, y - 5, 'pear');
    if (j % 2) dot(x + 2, y - 5, 'paper');
  }
  function tree(x, y) {
    line(x, y, x + 3, y - 21, 'deep', 9);
    line(x + 1, y, x + 4, y - 21, 'earth', 5);
    for (let d of [-1, 1]) {
      line(x + 6, y - 7, x + 6 + 19 * d, y - 30, 'deep', 5);
      line(x + 6, y - 7, x + 6 + 19 * d, y - 30, 'burnt', 3);
    }
    for (let k = 0; k < 60; k++) {
      const dx = rnd(84) - 41,
        dy = y - 35 + rnd(22) - 11 + Math.floor(Math.abs(dx) * 0.23);
      oval(x + dx, dy, 11, 9, 'forest');
      oval(x + dx - 2, dy - 3, 10, 7, 'cedar');
      oval(x + dx - 4, dy - 5, 7, 4, k % 3 ? 'leaf' : 'pear');
      row(x + dx - 6, dy - 8, 3, 'lime');
    }
    for (let k = 0; k < 21; k++) {
      let u = x - 41 + rnd(83),
        v = y - 48 + rnd(23);
      if (v < 3) continue;
      oval(u, v, 3, 3, 'berry');
      oval(u, v - 1, 3, 2, 'red');
      dot(u - 1, v - 2, 'paper');
      line(u, v - 3, u + 2, v - 5, 'pine');
    }
  }
  if (pos < 2) {
    tree(165, 42);
    r(161, 36, 16, 6, 'earth');
    r(161, 36, 16, 5, 'peach');
    row(161, 36, 16, 'paper');
    row(161, 37, 16, 'chalk');
    r(161, 42, 19, 8, 'earth');
    r(161, 43, 18, 6, 'sand');
    row(161, 42, 18, 'chalk');
    record('Apple tree above the wall', 114, 0, 106, 49);
  } else {
    oval(186, 75, 34, 5, 'cedar');
    for (const [u, v, c, h] of [
      [157, 34, 'night', 10],
      [158, 35, 'earth', 7],
      [158, 35, 'burnt', 3],
    ])
      line(u, v, 208, 66, c, h);
    line(179, 46, 203, 39, 'deep', 4);
    line(187, 53, 177, 69, 'deep', 3);
    tree(231, 96);
    for (let j of [153, 168, 183]) {
      oval(j, 77 + (j % 3), 4, 2, 'cedar');
      oval(j, 74 + (j % 3), 3, 3, 'berry');
      oval(j - 1, 73 + (j % 3), 2, 2, 'red');
      dot(j - 2, 72 + (j % 3), 'chalk');
    }
    record('Tree lying across the wall', 157, 34, 83, 53);
  }
  if (pos) {
    oval(132, 74, 15, 3, 'cedar');
    for (let k = 0; k < 5; k++) line(122 + k * 5, 75, 119 + k * 5, 70, 'pine', 2);
    stone(122, 65, 'clay');
    r(123, 67, 17, 4, 'peach');
    row(125, 66, 13, 'chalk');
    record('Stone below the gap', 120, 64, 24, 12);
  }
  for (let k = 0; k < 15; k++) {
    const x = rnd(23),
      y = 74 + rnd(16);
    line(x, y, x - 2, y - 6, 'cedar', 2);
    oval(x - 3, y - 6, 2, 1, k % 3 ? 'paper' : 'pink');
  }
  g.lamp(10, 41, 5);
}

function painter(g, pos) {
  const { r, row, line, oval, dot, polygon, record } = g;
  r(0, 0, 240, 88, 'deep');
  for (let j = 0; j < 10; j++) {
    r(0, j * 6, 240, 5, 'earth');
    row(0, j * 6, 240, 'burnt');
    for (let k = j % 2 ? 3 : 22; k < 240; k += 42) r(k, j * 6, 1, 6, 'deep');
  }
  for (let j = 0; j < 5; j++) {
    r(0, 57 + j * 7, 240, 6, 'burnt');
    row(0, 57 + j * 7, 240, 'sand');
  }
  for (let x of [8, 213]) {
    r(x, 0, 16, 60, 'night');
    r(x + 2, 0, 11, 56, 'burnt');
    r(x + 3, 0, 2, 56, 'peach');
    r(x - 1, 49, 18, 10, 'earth');
    row(x - 1, 49, 18, 'chalk');
  }
  r(32, 3, 84, 17, 'deep');
  r(33, 4, 82, 14, 'pool');
  row(34, 4, 80, 'aqua');
  for (let i = 0; i < 6; i++) {
    const x = 42 + i * 13;
    oval(x, 12, 4, 4, 'berry');
    oval(x - 1, 11, 3, 3, i % 2 ? 'pear' : 'red');
    line(x, 8, x + 3, 6, 'lime');
    dot(x - 2, 10, 'white');
  }
  g.lamp(170, 0, 8);
  oval(113, 77, 92, 6, 'deep');
  const handles = pos === 1 ? 188 : 136;
  for (let k of [0, 1]) {
    const start = 49 - k * 8,
      y = 40 + k * 10;
    line(start, y, handles + 5 - k * 5, y - 7, 'night', 6);
    line(start, y, handles + 4 - k * 5, y - 7, 'burnt', 4);
    line(start, y, handles + 4 - k * 5, y - 7, 'sand', 2);
    if (pos === 1) {
      r(177 - k * 5, y - 9, 17, 6, 'deep');
      r(178 - k * 5, y - 8, 15, 4, 'cedar');
      row(178 - k * 5, y - 8, 14, 'aqua');
    } else
      for (let j = 0; j < 3; j++)
        line(134 - k * 4, y - 6 + j, 140 - k * 3 + j, y - 9 + j * 2, 'chalk');
  }
  line(121, 50, 133, 73, 'night', 6);
  line(121, 50, 133, 72, 'peach', 3);
  r(130, 74, 13, 3, 'deep');
  polygon(
    [
      [30, 23],
      [125, 23],
      [114, 54],
      [44, 54],
    ],
    'night'
  );
  polygon(
    [
      [33, 25],
      [123, 25],
      [113, 51],
      [45, 51],
    ],
    'earth'
  );
  for (let k = 0; k < 3; k++) {
    r(36 + 3 * k, 27 + 8 * k, 83 - k * 6, 7, 'peach');
    row(36 + 3 * k, 27 + 8 * k, 83 - k * 6, 'sand');
  }
  r(29, 22, 99, 6, 'deep');
  r(30, 22, 97, 3, 'chalk');
  row(30, 22, 97, 'paper');
  for (let x of [48, 104]) {
    r(x, 26, 6, 27, 'burnt');
    r(x, 27, 3, 25, 'earth');
    dot(x + 1, 30, 'chalk');
    dot(x + 1, 46, 'gold');
  }
  const wheel = (x, y) => {
    for (const [radius, tone] of [
      [20, 'night'],
      [18, 'gold'],
      [15, 'earth'],
      [13, 'deep'],
    ])
      oval(x, y, radius, radius, tone);
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 4,
        u = Math.round(15 * Math.cos(a)),
        v = Math.round(15 * Math.sin(a));
      line(x - u, y - v, x + u, y + v, 'sand', 2);
    }
    oval(x, y, 6, 6, 'earth');
    oval(x, y, 4, 4, 'gold');
    oval(x, y, 2, 2, 'bank');
    dot(x - 1, y - 1, 'white');
    if (pos !== 2) {
      line(x - 4, y - 18, x + 1, y - 16, 'night', 3);
      line(x, y - 16, x - 4, y - 11, 'night', 3);
      line(x - 4, y - 11, x, y - 7, 'night', 3);
    }
  };
  wheel(63, 58);
  record('Wheel at the front of the barrow', 43, 38, 41, 41);
  if (pos !== 1)
    for (let j = 0; j < 2; j++) {
      const x = 154 + j * 12;
      line(x, 63 + j * 5, x + 43, 69 + j * 5, 'night', 5);
      line(x, 63 + j * 5, x + 43, 69 + j * 5, 'sand', 2);
      r(x + 35, 67 + j * 5, 15, 7, 'forest');
      row(x + 35, 67 + j * 5, 15, 'aqua');
    }
  record(pos === 1 ? 'Two handles in place' : 'A pair of broken handles', 114, 23, 117, 59);
}
export function paintAppleGate(plot, part, pos, take) {
  const g = chisels(studio(plot, 'farm', take));
  if (part) painter(g, pos);
  else orchard(g, pos);
}
