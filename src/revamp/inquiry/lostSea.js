import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function mark(g, x, y, k, s) {
  const { r, oval, polygon } = g;
  if (k === 0) {
    oval(x, y, s + 1, s + 1, 'berry');
    oval(x, y - 1, s, s, 'red');
    oval(x - 1, y - 2, Math.floor(s / 2), Math.floor(s / 2), 'pink');
  }
  if (k === 1) {
    r(x - s - 1, y - s - 1, 2 * s + 3, 2 * s + 3, 'bank');
    r(x - s, y - s, 2 * s + 1, 2 * s + 1, 'pool');
    r(x - s, y - s, 2 * s, 1, 'blue');
  }
  if (k === 2) {
    polygon(
      [
        [x, y - s - 2],
        [x - s - 2, y + s],
        [x + s + 2, y + s],
      ],
      'forest'
    );
    polygon(
      [
        [x, y - s],
        [x - s, y + s - 1],
        [x + s, y + s - 1],
      ],
      'leaf'
    );
  }
}
function ferry(g, x, y, k) {
  const { r, row, oval, polygon, line, record } = g;
  oval(x, y + 2, 31, 3, 'bank');
  row(x - 14, y + 5, 39, 'blue');
  line(x + 6, y - 51, x + 6, y - 7, 'deep');
  r(x + 7, y - 50, 2, 43, 'clay');
  polygon(
    [
      [x + 7, y - 51],
      [x + 21, y - 49],
      [x + 7, y - 45],
    ],
    'red'
  );
  polygon(
    [
      [x + 5, y - 47],
      [x - 23, y - 12],
      [x + 5, y - 12],
    ],
    'deep'
  );
  polygon(
    [
      [x + 4, y - 45],
      [x - 20, y - 14],
      [x + 4, y - 14],
    ],
    'chalk'
  );
  polygon(
    [
      [x + 4, y - 45],
      [x - 16, y - 16],
      [x + 4, y - 16],
    ],
    'white'
  );
  polygon(
    [
      [x + 10, y - 37],
      [x + 10, y - 13],
      [x + 24, y - 13],
    ],
    'peach'
  );
  polygon(
    [
      [x + 10, y - 37],
      [x + 10, y - 16],
      [x + 22, y - 16],
    ],
    'paper'
  );
  mark(g, x - 4, y - 23, k, 4);
  polygon(
    [
      [x - 32, y - 11],
      [x + 31, y - 11],
      [x + 22, y],
      [x - 23, y],
    ],
    'deep'
  );
  polygon(
    [
      [x - 30, y - 10],
      [x + 29, y - 10],
      [x + 21, y - 2],
      [x - 21, y - 2],
    ],
    'burnt'
  );
  row(x - 28, y - 9, 56, 'sand');
  row(x - 24, y - 6, 48, 'clay');
  row(x - 20, y - 3, 40, 'earth');
  for (let t = -17; t < 19; t += 8) {
    r(x + t, y - 7, 2, 3, 'gold');
  }
  row(x - 32, y, 15, 'aqua');
  row(x + 18, y + 2, 15, 'spray');
  record('Ferry', x - 32, y - 51, 64, 56);
}
function chalkBoard(g, pos) {
  const { r, row, line, oval, dot, polygon, record } = g;
  for (const x of [40, 189]) {
    r(x, 27, 12, 61, 'night');
    r(x + 1, 28, 9, 60, 'earth');
    r(x + 1, 28, 3, 60, 'clay');
    row(x + 1, 74, 8, 'burnt');
  }
  r(26, 7, 190, 67, 'night');
  r(27, 8, 187, 63, 'earth');
  r(30, 9, 181, 61, 'clay');
  row(28, 9, 184, 'sand');
  for (let j = 0; j < 5; j++) {
    r(30, 12 + 11 * j, 180, 10, 'burnt');
    row(33, 12 + 11 * j, 173, 'peach');
  }
  for (const x of [37, 174]) {
    r(x - 1, 16, 31, 47, 'deep');
    r(x, 16, 29, 45, 'sand');
    r(x, 16, 28, 44, 'paper');
    mark(g, x + 14, 26, x === 37 ? 0 : 1, 4);
    for (let i = 0; i < 6; i++) {
      row(x + 4, 35 + 3 * i, 10 + (i % 3) * 4, 'earth');
      row(x + 21, 35 + 3 * i, 3, 'clay');
    }
    row(x + 6, 55, 16, 'saffron');
    dot(x + 14, 17, 'plum');
  }
  r(71, 12, 98, 54, 'night');
  r(73, 13, 94, 51, 'chalk');
  r(74, 14, 92, 49, 'paper');
  r(78, 39, 84, 4, 'blue');
  row(77, 42, 85, 'pool');
  r(119, 17, 2, 21, 'earth');
  polygon(
    [
      [116, 21],
      [93, 34],
      [116, 34],
    ],
    'clay'
  );
  polygon(
    [
      [116, 22],
      [97, 33],
      [116, 33],
    ],
    'peach'
  );
  polygon(
    [
      [87, 35],
      [148, 35],
      [138, 41],
      [95, 41],
    ],
    'burnt'
  );
  row(90, 36, 54, 'earth');
  row(96, 37, 42, 'sand');
  oval(122, 20, 9, 6, 'warm');
  oval(121, 20, 8, 5, 'gold');
  row(111, 24, 21, 'earth');
  row(112, 23, 19, 'saffron');
  line(125, 16, 135, 21, 'red');
  r(135, 21, 2, 7, 'berry');
  r(134, 26, 4, 5, 'red');
  r(137, 29, 1, 4, 'red');
  for (let j = 0; j < 3; j++)
    for (let x = 81; x < 155; x += 16) {
      let w = 6 + g.rnd(8);
      row(x, 48 + j * 4, w, 'earth');
      r(x + w - 1, 46 + j * 4, 1, 2, 'earth');
    }
  const y = pos === 0 ? 42 : 12,
    h = pos === 0 ? 24 : pos === 1 ? 54 : 31;
  r(70, y, 100, h, 'bank');
  r(71, y + 1, 98, h - 2, 'pool');
  for (let i = 72; i < 169; i += 10) {
    r(i, y + 1, 3, h - 2, 'lake');
    r(i + 3, y + 1, 2, h - 2, 'blue');
  }
  row(72, y + 1, 96, 'aqua');
  row(72, y + h - 4, 96, 'aqua');
  row(72, y + h - 2, 96, 'blue');
  for (let x of [70, 159]) {
    line(x, y, x + 9, y + 7, 'sand');
    line(x, y + h - 1, x + 9, y + h - 8, 'sand');
  }
  record('The neighbours’ notices', 36, 15, 168, 49);
  record('Cloth over the board', 70, y, 100, h);
}
export function paintLostSea(plot, part, pos, take) {
  const g = chisels(studio(plot, 'coast', take)),
    { r, row, oval, dot, record } = g;
  r(0, 0, 240, 88, 'night');
  g.sky(36);
  oval(51, 15, 8, 8, 'chalk');
  oval(51, 15, 6, 6, 'white');
  g.water(36, 88, 'lake', 51);
  if (!part) {
    r(0, 73, 240, 15, 'clay');
    for (let y = 73; y < 89; y += 6) {
      row(0, y, 240, 'sand');
      row(0, y + 5, 240, 'earth');
    }
    g.palm(15, 75, 54, 3, 22);
    g.palm(226, 74, 49, 3, 22);
    chalkBoard(g, pos);
  } else {
    for (let i = 0; i < 3; i++) ferry(g, 39 + i * 80, i === 1 ? 57 : 62, i);
    for (const x of [12, 216]) {
      r(x, 65, 11, 23, 'deep');
      r(x + 1, 66, 8, 22, 'burnt');
      oval(x + 5, 65, 6, 3, 'earth');
      oval(x + 5, 64, 5, 2, 'sand');
      row(x, 70, 11, 'peach');
    }
    g.tether(17, 70, 221, 70, 12, 'earth', () => {});
    r(82, 63, 77, 25, 'night');
    r(84, 64, 73, 24, 'clay');
    r(87, 65, 67, 23, 'sand');
    r(89, 66, 63, 22, 'paper');
    mark(g, 120, 76, [2, 0, 1][pos], 7);
    for (let x of [91, 149]) dot(x, 68, 'burnt');
    record('Departure marker', 82, 63, 77, 25);
  }
}
