import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function toy(g, x, y, blue) {
  const { row, r, oval, line, polygon, dot, record } = g;
  oval(x + 2, y + 4, 24, 3, 'lake');
  row(x - 14, y + 6, 25, 'pool');
  polygon(
    [
      [x - 23, y - 3],
      [x + 12, y - 3],
      [x + 24, y - 6],
      [x + 14, y + 3],
      [x - 16, y + 3],
    ],
    'night'
  );
  row(x - 19, y - 2, 35, 'clay');
  row(x - 18, y - 1, 34, 'burnt');
  row(x - 20, y - 3, 34, 'gold');
  line(x + 14, y - 3, x + 21, y - 5, 'sand');
  r(x - 3, y - 33, 2, 30, 'night');
  line(x - 3, y - 30, x - 19, y - 6, 'earth');
  line(x - 2, y - 31, x + 17, y - 7, 'deep');
  polygon(
    [
      [x, y - 30],
      [x + 20, y - 7],
      [x, y - 6],
    ],
    'sand'
  );
  polygon(
    [
      [x, y - 29],
      [x + 17, y - 9],
      [x, y - 7],
    ],
    'paper'
  );
  polygon(
    [
      [x - 5, y - 27],
      [x - 18, y - 6],
      [x - 5, y - 6],
    ],
    'chalk'
  );
  if (blue) {
    polygon(
      [
        [x + 2, y - 23],
        [x + 13, y - 10],
        [x + 2, y - 10],
      ],
      'lake'
    );
    polygon(
      [
        [x + 4, y - 18],
        [x + 9, y - 12],
        [x + 4, y - 12],
      ],
      'blue'
    );
    r(x - 14, y - 7, 7, 4, 'earth');
    row(x - 13, y - 7, 5, 'gold');
    dot(x - 12, y - 8, 'peach');
  } else {
    for (let i = 0; i < 4; i++) {
      r(x, y - 25 + 5 * i, 4 + i * 4, 2, 'red');
      r(x - 6 - 2 * i, y - 25 + 5 * i, 2 + 2 * i, 2, 'berry');
    }
  }
  polygon(
    [
      [x - 4, y - 34],
      [x + 7, y - 32],
      [x - 4, y - 29],
    ],
    blue ? 'blue' : 'red'
  );
  for (let i = 0; i < 14; i++)
    row(x - 31 + ((i * 11) % 62), y + 3 + ((i * 3) % 5), (i % 3) + 1, i % 4 ? 'aqua' : 'white');
  record(blue ? 'Lujayn’s blue triangle' : 'Hani’s stripes', x - 23, y - 34, 48, 42);
}
function pier(g, y) {
  const { r, row, line, rnd, dot } = g;
  r(0, y, 240, 15, 'deep');
  r(0, y, 240, 10, 'burnt');
  row(0, y, 240, 'sand');
  row(0, y + 8, 240, 'peach');
  row(0, y + 11, 240, 'earth');
  for (let x = 0; x < 240; x += 16) {
    line(x, y, x - 2, y + 8, 'earth');
    row(x + 3, y + 2, 4 + rnd(8), 'peach');
    row(x + 6, y + 6, 6, 'clay');
    dot(x + 1, y + 6, 'night');
    if (x % 32 === 0) r(x, y + 10, 4, 7, 'night');
  }
}
function post(g, x, y) {
  const { oval, r, row } = g;
  oval(x + 1, y, 6, 2, 'bank');
  r(x - 3, y - 11, 7, 12, 'night');
  r(x - 2, y - 11, 5, 10, 'aqua');
  r(x - 2, y - 11, 3, 10, 'paper');
  oval(x, y - 11, 3, 1, 'chalk');
  row(x - 2, y - 12, 4, 'white');
}
function flag(g, x, y) {
  const { r, polygon, row } = g;
  r(x - 1, y - 28, 2, 20, 'night');
  r(x - 1, y - 29, 2, 2, 'white');
  polygon(
    [
      [x, y - 27],
      [x + 9, y - 28],
      [x + 23, y - 26],
      [x + 23, y - 14],
      [x + 9, y - 16],
      [x, y - 15],
    ],
    'warm'
  );
  polygon(
    [
      [x, y - 27],
      [x + 9, y - 28],
      [x + 22, y - 26],
      [x + 22, y - 16],
      [x + 9, y - 18],
      [x, y - 16],
    ],
    'gold'
  );
  row(x + 1, y - 26, 10, 'paper');
  row(x + 11, y - 25, 11, 'chalk');
  r(x + 9, y - 26, 3, 8, 'saffron');
}
function quay(g, pos) {
  const { r, oval, dot, row, line, polygon, record } = g;
  g.sky(35);
  oval(119, 20, 10, 10, 'chalk');
  oval(119, 20, 8, 8, 'paper');
  g.ridge(
    35,
    [
      [0, 27],
      [19, 24],
      [52, 28],
      [64, 20],
      [97, 29],
      [121, 29],
      [178, 22],
      [224, 31],
      [240, 19],
    ],
    'far',
    'haze'
  );
  g.rampart(35, 'rock', 'peach', 'steep', 'sand');
  g.water(33, 88, 'blue', 120, 5);
  pier(g, 32);
  // The storehouse and the harbour light.
  r(3, 16, 38, 18, 'earth');
  r(5, 17, 32, 15, 'peach');
  polygon(
    [
      [0, 17],
      [11, 8],
      [35, 8],
      [46, 17],
    ],
    'red'
  );
  row(0, 17, 45, 'night');
  row(8, 12, 31, 'pink');
  for (let x of [9, 22]) {
    g.arch(x + 5, 20, 5, 13, 'burnt');
    r(x + 2, 24, 7, 9, 'deep');
    r(x + 3, 27, 1, 4, 'clay');
  }
  for (let y = 0; y < 3; y++) {
    let w = 4 + y;
    r(218 - w, 13 + 7 * y, 2 * w + 1, 7, y === 1 ? 'red' : 'chalk');
    r(218 + w - 2, 13 + 7 * y, 3, 7, y === 1 ? 'berry' : 'peach');
  }
  r(211, 11, 15, 3, 'deep');
  r(213, 5, 11, 6, 'earth');
  r(215, 6, 6, 4, 'gold');
  r(216, 6, 3, 3, 'white');
  polygon(
    [
      [210, 6],
      [218, 0],
      [226, 6],
    ],
    'berry'
  );
  for (const x of [48, 179]) {
    post(g, x, 42);
    post(g, x, 83);
  }
  flag(g, 179, 42);
  toy(g, 83, 60, false);
  toy(g, 144, 78, true);
  const a = [64, 117, 164][pos];
  for (let x of [a - 12, a + 10]) {
    r(x, 31, 3, 10, 'night');
    r(x, 31, 1, 9, 'clay');
  }
  r(a - 15, 27, 31, 8, 'night');
  r(a - 14, 26, 29, 6, 'earth');
  r(a - 14, 26, 28, 3, 'sand');
  row(a - 13, 31, 24, 'clay');
  r(a - 9, 23, 15, 5, 'peach');
  r(a - 8, 22, 14, 5, 'paper');
  row(a - 7, 24, 10, 'burnt');
  r(a + 8, 22, 5, 5, 'ink');
  r(a + 9, 21, 3, 1, 'pool');
  line(a + 10, 21, a + 13, 15, 'paper');
  line(a + 11, 19, a + 12, 15, 'sand', 2);
  r(a - 14, 13, 1, 14, 'deep');
  r(a - 13, 14, 7, 6, 'aqua');
  row(a - 13, 15, 7, 'cedar');
  row(a - 13, 18, 7, 'cedar');
  dot(a - 12, 13, 'paper');
  record('Fadil’s desk and silk flag', a - 15, 13, 31, 28);
}
function twine(g, pos) {
  const { r, row, oval, line, record, dot } = g;
  g.water(0, 88, 'lake', 115, 6);
  pier(g, 0);
  for (let y = 14; y < 87; y += 4)
    for (let x = 201; x < 223; x += 6) {
      line(x, y, x + 4, y + 4, 'aqua');
      line(x, y + 4, x + 4, y, 'blue');
    }
  line(200, 12, 200, 87, 'sand', 2);
  line(224, 12, 224, 87, 'peach');
  toy(g, 101, 48, false);
  toy(g, 139, 75, true);
  for (let y = 13; y < 79; y += 5) for (let x of [34, 169]) r(x, y, 1, 3, 'paper');
  for (let x of [34, 169]) {
    post(g, x, 19);
    post(g, x, 84);
  }
  r(8, 57, 9, 19, 'earth');
  r(9, 56, 7, 19, 'saffron');
  r(10, 56, 3, 19, 'gold');
  for (let i = 0; i < 6; i++) {
    row(7, 58 + 3 * i, 10, 'chalk');
    dot(16, 58 + 3 * i, 'paper');
  }
  oval(11, 55, 6, 2, 'earth');
  oval(11, 54, 6, 2, 'peach');
  row(9, 54, 4, 'night');
  // Two knots on a thread. Leave the loose tail reaching the net.
  line(14, 65, 25, 63, 'sand');
  line(25, 63, 34, 61, 'paper');
  line(34, 61, 202, 61, 'chalk');
  line(34, 62, 202, 62, 'saffron');
  for (let x of [34, 169]) {
    oval(x, 62, 5, 4, 'deep');
    oval(x, 61, 4, 3, 'white');
    r(x - 1, 59, 2, 5, 'sand');
    dot(x + 1, 60, 'white');
  }
  const x = [34, 169, 201][pos];
  oval(x, 34, 9, 9, 'night');
  oval(x, 33, 8, 8, 'warm');
  oval(x, 32, 7, 7, 'red');
  row(x - 3, 28, 6, 'pink');
  r(x - 1, 37, 3, 18, 'deep');
  line(x, 39, x, 56, 'paper');
  row(x - 3, 50, 7, 'red');
  row(x - 2, 51, 5, 'red');
  row(x - 1, 52, 3, 'red');
  record('Marker on the desk model', x - 9, 24, 19, 33);
}
export function paintSailLine(plot, part, pos, take) {
  const g = chisels(studio(plot, 'coast', take));
  if (part) twine(g, pos);
  else quay(g, pos);
}
