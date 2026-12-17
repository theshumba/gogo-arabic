// One basket keeps the sun out. One fits in a hand.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function weave(g, x, y, w, h, upright) {
  const { r, row, polygon, oval, dot, line, record } = g;
  if (upright) {
    for (const u of [x + 13, x + w - 16]) {
      oval(u, y - 4, 6, 7, 'deep');
      oval(u, y - 4, 4, 6, 'sand');
      oval(u, y - 4, 2, 4, 'earth');
      r(u - 2, y - 8, 5, 4, 'deep');
      row(u - 2, y - 8, 5, 'peach');
    }
  }
  polygon(
    [
      [x - 2, y - 2],
      [x + w + 2, y - 2],
      [x + w - 3, y + h + 1],
      [x + 3, y + h + 1],
    ],
    'night'
  );
  for (let k = 0; k < h; k++) {
    const z = Math.floor((5 * k) / h);
    row(x + z, y + k, w - 2 * z, k % 3 ? 'burnt' : 'earth');
    for (let j = z + 1; j < w - 4 - z; j += 6)
      row(x + j + (k % 2), y + k, 4, k % 3 ? 'peach' : 'sand');
  }
  r(x - 2, y - 2, w + 5, 4, 'earth');
  row(x - 2, y - 2, w + 5, 'chalk');
  for (let k = x; k <= x + w; k += 3) r(k, y - 1, 1, 2, 'sand');
  if (upright) {
    for (const n of [5, w - 7])
      line(x + n, y + 2, x + n + Math.sign(7 - n) * 3, y + h - 1, 'saffron', 2);
    r(x + 9, y + 7, w - 17, h - 12, 'earth');
    for (let j = 0; j < h - 14; j += 3) {
      for (let i = 0; i < w - 22; i += 5) row(x + 10 + i, y + 8 + j, 4, j % 2 ? 'peach' : 'clay');
    }
    for (let i = 0; i < w - 27; i += 18) {
      const u = x + 15 + i,
        v = y + Math.floor(h / 2);
      polygon(
        [
          [u - 7, v],
          [u, v - 6],
          [u + 7, v],
          [u, v + 6],
        ],
        'red'
      );
      polygon(
        [
          [u - 4, v],
          [u, v - 3],
          [u + 4, v],
          [u, v + 3],
        ],
        'gold'
      );
      dot(u, v, 'paper');
    }
  } else {
    r(x + 3, y + h - 6, w - 6, 3, 'berry');
    row(x + 3, y + h - 5, w - 6, 'red');
    for (const u of [x + 6, x + w - 6]) {
      oval(u, y - 7, 5, 6, 'deep');
      oval(u, y - 7, 4, 5, 'gold');
      oval(u, y - 7, 2, 3, 'burnt');
      r(u - 6, y - 2, 13, 3, 'peach');
      row(u - 6, y - 2, 13, 'chalk');
    }
  }
  record(upright ? 'Shade basket' : 'Two handles', x - 2, y - 13, w + 5, h + 15);
}
function windowSeat(g, pos) {
  const { r, row, rnd, oval, line, polygon, dot } = g;
  g.sky(57);
  oval(164, 23, 15, 15, 'chalk');
  oval(164, 23, 12, 12, 'paper');
  for (let i = 0; i < 14; i++) {
    const x = 31 + i * 13,
      y = 29 + rnd(15);
    r(x, y, 15, 31, 'rock');
    r(x, y, 9, 31, 'far');
    row(x - 1, y, 16, 'paper');
    r(x + 3, y + 4, 2, 5, 'steep');
  }
  g.palm(61, 56, 28, 3, 13);
  for (const x of [-5, 206]) {
    r(x, 0, 39, 88, 'night');
    for (let j = 0; j < 73; j += 7) {
      r(x + 1, j, 37, 6, 'earth');
      row(x + 1, j, 37, 'burnt');
    }
  }
  r(0, 57, 240, 31, 'deep');
  for (let i = 0; i < 4; i++) {
    r(0, 60 + i * 7, 240, 6, 'earth');
    row(0, 60 + i * 7, 240, 'burnt');
  }
  for (let x of [33, 44, 190, 201]) {
    r(x, 0, 7, 59, 'ink');
    r(x + 1, 0, 4, 58, 'burnt');
    r(x + 1, 0, 2, 58, 'sand');
    r(x - 2, 5, 11, 5, 'earth');
    row(x - 2, 5, 11, 'gold');
  }
  r(27, 54, 186, 7, 'deep');
  row(27, 54, 186, 'chalk');
  row(27, 55, 186, 'peach');
  r(39, 8, 162, 6, 'deep');
  row(38, 8, 164, 'burnt');
  polygon(
    [
      [51, 61],
      [164, 61],
      [190, 88],
      [36, 88],
    ],
    'clay'
  );
  g.lamp(17, 0, 13);
  g.lamp(224, 0, 9);
  weave(g, 77, 20, 87, 34, true);
  const [x, y] = [
    [39, 63],
    [129, 37],
    [174, 63],
  ][pos];
  oval(x + 18, y + 17, 24, 3, 'earth');
  weave(g, x, y, 37, 17, false);
  for (const [x, y] of [
    [109, 73],
    [127, 75],
    [94, 77],
    [143, 77],
  ]) {
    oval(x, y + 4, 7, 3, 'earth');
    oval(x, y, 6, 5, 'red');
    oval(x - 1, y - 1, 4, 4, 'berry');
    row(x - 3, y - 3, 3, 'pink');
    line(x, y - 4, x + 2, y - 8, 'pear', 2);
    dot(x + 2, y - 7, 'leaf');
  }
}
function bulb(g, x, y, red) {
  const { oval, row, line, dot } = g,
    a = red ? 7 : 5;
  oval(x, y + 1, a, a - 1, 'night');
  oval(x, y, a - 1, a - 1, red ? 'berry' : 'burnt');
  oval(x - 1, y - 1, a - 2, a - 2, red ? 'red' : 'chalk');
  oval(x - 1, y - 1, a - 3, a - 2, red ? 'pink' : 'paper');
  row(x - 3, y - 2, 2, 'white');
  line(x - 1, y - a + 2, x - 3, y - a, 'cedar', 2);
  line(x, y - a + 1, x + 3, y - a - 2, 'pear', 2);
  dot(x + 3, y - a - 1, 'lime');
}
function pans(g, pos) {
  const { r, row, oval, polygon, line, dot, rnd, record } = g;
  r(0, 0, 240, 88, 'earth');
  for (let i = 0; i < 10; i++) {
    const y = i * 7;
    r(0, y, 240, 6, 'burnt');
    row(0, y, 240, 'clay');
    for (let x = (i % 2) * 11; x < 240; x += 22) {
      r(x, y, 1, 6, 'earth');
      row(x + 1, y, 4 + rnd(5), 'peach');
    }
  }
  for (const u of [2, 210]) {
    r(u, 0, 28, 68, 'night');
    for (const y of [17, 40, 61]) {
      oval(u + 13, y - 6, 9, 8, 'forest');
      oval(u + 12, y - 7, 7, 7, 'lake');
      row(u + 6, y - 8, 13, 'aqua');
      row(u + 7, y - 14, 12, 'sand');
      r(u + 2, y, 24, 4, 'deep');
      row(u + 1, y, 26, 'peach');
    }
  }
  r(0, 68, 240, 20, 'deep');
  for (const y of [70, 76, 82]) {
    r(0, y, 240, 5, 'earth');
    row(0, y, 240, 'burnt');
    for (let i = 0; i < 15; i++) row(rnd(240), y + 1 + rnd(4), rnd(12), 'clay');
  }
  g.textile(79, 70, 82, 14, 'forest', 'blue', 'chalk');
  // Arm motion changes the height of the pans, keeping the cords vertical.
  const v = [-8, 0, 8][pos];
  oval(120, 76, 27, 5, 'ink');
  oval(120, 74, 25, 4, 'saffron');
  r(115, 19, 11, 55, 'ink');
  r(116, 19, 8, 53, 'saffron');
  r(117, 19, 3, 53, 'gold');
  r(112, 65, 17, 7, 'earth');
  row(112, 65, 17, 'sand');
  for (let x of [111, 116, 120, 124, 129]) {
    line(120, 22, x, 4, 'earth');
    dot(x, 3, 'night');
  }
  line(120, 20, 120 + v, 4, 'ink', 2);
  line(120, 20, 120 + v, 5, 'gold');
  line(58, 19 - v, 180, 19 + v, 'deep', 5);
  line(59, 19 - v, 180, 19 + v, 'gold', 2);
  line(59, 19 - v, 180, 19 + v, 'chalk');
  oval(120, 21, 8, 8, 'night');
  oval(120, 20, 7, 7, 'saffron');
  oval(120, 20, 5, 5, 'gold');
  oval(120, 20, 2, 2, 'earth');
  for (const d of [-1, 1]) {
    const x = 120 + 60 * d,
      y = 57 + v * d;
    for (const dx of [-29, 0, 29]) {
      line(x, y - 37, x + dx, y, 'night', 2);
      line(x, y - 37, x + dx, y, 'sand');
    }
    oval(x, y - 37, 3, 3, 'earth');
    oval(x, y - 38, 2, 2, 'gold');
    if (d < 0) {
      for (let i = 0; i < 3; i++)
        for (const b of [0, 1]) bulb(g, x - 15 + i * 13 + 4 * b, y - 14 + b * 10, false);
    } else {
      for (let i = 0; i < 2 + pos; i++) bulb(g, x + (i - (1 + pos) / 2) * 14, y - 6, true);
    }
    polygon(
      [
        [x - 32, y],
        [x + 32, y],
        [x + 18, y + 10],
        [x - 18, y + 10],
      ],
      'ink'
    );
    polygon(
      [
        [x - 28, y],
        [x + 28, y],
        [x + 17, y + 8],
        [x - 17, y + 8],
      ],
      'saffron'
    );
    r(x - 32, y, 65, 3, 'burnt');
    row(x - 32, y, 65, 'paper');
    row(x - 31, y + 1, 63, 'gold');
    row(x - 21, y + 5, 27, 'gold');
    record(d < 0 ? 'Six white onions' : 'Red onions', x - 32, y - 37, 65, 47);
  }
}
export function paintOnionPans(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  if (part) pans(g, pos);
  else windowSeat(g, pos);
}
