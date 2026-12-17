// A private path and the bend by the pines.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function chair(g, x, y, k) {
  const { r, row, dot, oval } = g;
  oval(x + 2, y, 10, 2, 'clay');
  for (let a of [-7, 5]) {
    r(x + a, y - 18, 3, 18, 'deep');
    r(x + a + 1, y - 17, 1, 15, 'peach');
    dot(x + a + 1, y - 18, 'gold');
  }
  r(x - 7, y - 17, 14, 7, 'earth');
  r(x - 6, y - 16, 12, 5, 'burnt');
  row(x - 6, y - 16, 12, 'sand');
  row(x - 6, y - 11, 12, 'clay');
  for (let i = 0; i < 3; i++) {
    r(x - 4 + i * 4, y - 15, 1, 4, 'night');
  }
  r(x - 9, y - 9, 19, 6, 'deep');
  r(x - 8, y - 9, 17, 4, k ? 'berry' : 'pine');
  r(x - 7, y - 9, 14, 3, k ? 'red' : 'pool');
  row(x - 6, y - 9, 13, k ? 'pink' : 'aqua');
  row(x - 4, y - 7, 5, 'gold');
}
function pear(g, x, y) {
  const { r, oval, rnd, line, row, dot } = g;
  for (let d of [-1, 1]) {
    line(x + d * 10, y - 17, x + d * 10, y - 1, 'earth', 3);
    line(x + d * 10, y - 14, x + d * 16, y - 22, 'burnt', 2);
  }
  for (let [a, b, w] of [
    [-14, -20, 11],
    [11, -19, 13],
    [-3, -25, 15],
    [-7, -29, 11],
    [5, -28, 12],
  ]) {
    oval(x + a, y + b, w, 8, 'forest');
    oval(x + a - 1, y + b - 2, w - 1, 7, 'cedar');
    oval(x + a - 1, y + b - 4, w - 2, 4, 'leaf');
  }
  for (let i = 0; i < 29; i++) row(x - 16 + rnd(33), y - 33 + rnd(16), 1 + rnd(3), 'pear');
  for (let [dx, dy] of [
    [-13, -22],
    [-4, -29],
    [10, -26],
    [17, -20],
    [1, -19],
    [-19, -26],
    [5, -33],
  ]) {
    r(x + dx, y + dy - 1, 1, 4, 'earth');
    r(x + dx - 1, y + dy + 1, 3, 3, 'saffron');
    r(x + dx - 1, y + dy + 1, 2, 2, 'gold');
    dot(x + dx, y + dy, 'chalk');
  }
}
function map(g, pos) {
  const { r, row, line, polygon, dot, oval, rnd, record } = g;
  r(0, 0, 240, 88, 'earth');
  r(3, 0, 234, 88, 'peach');
  r(6, 1, 228, 86, 'sand');
  r(10, 2, 220, 83, 'chalk');
  r(13, 4, 213, 79, 'paper');
  for (let k = 0; k < 160; k++) {
    const x = rnd(225),
      y = rnd(87);
    if (x < 18 || x > 218 || y < 9 || y > 78) row(x, y, rnd(6) + 1, 'sand');
  }
  for (let x of [5, 224]) {
    r(x, 0, 10, 88, 'burnt');
    r(x, 0, 7, 88, 'sand');
    r(x + 1, 0, 3, 88, 'chalk');
  }
  // Snow peaks and two houses with similar chimneys.
  for (let x = 25; x < 88; x += 12) {
    let y = 6 + rnd(9);
    polygon(
      [
        [x - 7, y + 12],
        [x, y],
        [x + 9, y + 12],
      ],
      'lake'
    );
    polygon(
      [
        [x - 5, y + 11],
        [x, y + 2],
        [x + 3, y + 12],
      ],
      'blue'
    );
    row(x - 2, y + 5, 5, 'paper');
    dot(x, y + 4, 'paper');
  }
  for (let x of [32, 183]) {
    r(x + 6, 8, 5, 10, 'earth');
    r(x - 10, 20, 22, 14, 'burnt');
    r(x - 9, 19, 18, 14, 'sand');
    polygon(
      [
        [x - 15, 21],
        [x, 10],
        [x + 15, 21],
      ],
      'berry'
    );
    polygon(
      [
        [x - 12, 20],
        [x, 12],
        [x + 12, 20],
      ],
      'red'
    );
    g.arch(x - 3, 24, 3, 10, 'earth');
    r(x + 3, 23, 4, 5, 'pine');
    row(x + 5, 9, 7, 'clay');
  }
  oval(205, 16, 10, 6, 'earth');
  oval(205, 15, 9, 5, 'saffron');
  oval(204, 14, 8, 4, 'gold');
  for (let i = 0; i < 3; i++) line(199 + 5 * i, 15, 201 + 5 * i, 12, 'paper', 2);
  r(63, 24, 76, 35, 'pear');
  r(65, 26, 72, 31, 'lime');
  for (let i = 0; i < 4; i++) {
    row(61, 23 + i, 77, i % 2 ? 'leaf' : 'cedar');
    r(62 + i, 23, 1, 36, 'cedar');
    r(137 + i, 23, 1, 36, 'cedar');
  }
  for (let j = 0; j < 7; j++) {
    r(75 + 8 * j, 21, 6, 5, 'earth');
    r(75 + 8 * j, 21, 5, 3, 'clay');
    row(75 + 8 * j, 21, 5, 'sand');
  }
  pear(g, 101, 54);
  chair(g, 101, 55, 0);
  for (let x of [69, 124])
    for (let i = 0; i < 3; i++) {
      r(x, 31 + i * 8, 9, 6, 'cedar');
      row(x + 1, 32 + i * 8, 7, 'leaf');
      dot(x + 2, 33 + i * 8, 'pink');
      dot(x + 5, 35 + i * 8, 'paper');
    }
  oval(113, 73, 17, 7, 'lake');
  oval(113, 72, 15, 6, 'blue');
  oval(117, 71, 10, 3, 'aqua');
  row(106, 72, 7, 'paper');
  for (let x of [26, 45, 64]) {
    r(x, 71, 14, 4, 'earth');
    r(x + 1, 74, 2, 5, 'deep');
    r(x + 11, 74, 2, 5, 'deep');
    r(x, 70, 14, 2, 'peach');
  }
  const roads = [
    [
      [113, 9],
      [111, 18],
      [111, 26],
      [114, 35],
      [115, 49],
    ],
    [
      [113, 9],
      [136, 9],
      [150, 18],
      [153, 43],
      [138, 65],
      [116, 60],
      [80, 63],
      [49, 63],
      [43, 44],
    ],
    [
      [113, 9],
      [149, 9],
      [161, 21],
      [160, 37],
      [185, 41],
      [168, 54],
      [143, 62],
      [122, 61],
      [94, 62],
      [85, 72],
    ],
  ];
  const road = roads[pos];
  for (let i = 1; i < road.length; i++) {
    const [x, y] = road[i - 1],
      [u, v] = road[i];
    if (!pos) {
      const n = Math.ceil(Math.hypot(u - x, v - y) / 8);
      for (let k = 0; k < n; k++) {
        const a = Math.round(x + ((u - x) * k) / n),
          b = Math.round(y + ((v - y) * k) / n);
        oval(a, b, 2, 2, 'paper');
        oval(a, b, 1, 1, 'berry');
      }
    } else {
      line(x, y, u, v, 'earth', 3);
      line(x + 1, y + 1, u + 1, v + 1, 'red');
    }
  }
  for (const [x, y] of [road[0], road.at(-1)]) {
    oval(x + 1, y + 1, 4, 4, 'berry');
    oval(x, y, 2, 2, 'red');
    dot(x, y, 'paper');
  }
  record('The traveller’s way', 36, 5, 175, 76);
}
function pine(g, x, y, h) {
  const { oval, r, polygon, line, rnd } = g;
  oval(x + 6, y, h * 0.35, 4, 'cedar');
  r(x - 2, y - h + 2, 6, h, 'night');
  r(x - 1, y - h, 3, h, 'earth');
  for (let i = 0; i < 4; i++) {
    const w = Math.round((0.13 + i * 0.045) * h),
      t = y - Math.round(h * (1 - i * 0.18)),
      b = t + Math.round(h * 0.35);
    polygon(
      [
        [x - w, b],
        [x, t],
        [x + w, b],
        [x + 2, b + 2],
      ],
      'forest'
    );
    polygon(
      [
        [x - w, t + Math.round(h * 0.33)],
        [x, t],
        [x + 3, b - 4],
        [x - 3, b - 1],
      ],
      'cedar'
    );
    line(x - w + 2, b - 5, x, t + 1, 'leaf', 2);
    if (i < 2) {
      line(x - w * 0.52, b - 11, x, t, 'spray', 2);
      line(x, t, x + w * 0.48, b - 11, 'pear');
    }
    for (let k = 0; k < 11; k++) r(x - w + rnd(2 * w), b - 1 + rnd(2), 1, rnd(3), 'pine');
  }
}
function bend(g, pos) {
  const { r, row, line, ridge, polygon, rnd, oval, dot, record } = g;
  g.sky(33);
  ridge(
    41,
    [
      [0, 19],
      [39, 29],
      [64, 12],
      [75, 19],
      [94, 5],
      [122, 23],
      [143, 12],
      [164, 26],
      [204, 9],
      [240, 29],
    ],
    'rock',
    'far'
  );
  polygon(
    [
      [77, 20],
      [94, 5],
      [113, 18],
      [100, 14],
      [95, 16],
      [92, 11],
      [89, 16],
    ],
    'frost'
  );
  polygon(
    [
      [187, 21],
      [204, 9],
      [218, 17],
      [209, 16],
      [204, 14],
      [201, 17],
      [198, 15],
    ],
    'spray'
  );
  ridge(
    46,
    [
      [0, 29],
      [45, 24],
      [98, 40],
      [144, 27],
      [172, 33],
      [210, 18],
      [240, 34],
    ],
    'cedar',
    'leaf'
  );
  r(0, 40, 240, 48, 'leaf');
  for (let j = 0; j < 209; j++) row(rnd(240), 41 + rnd(47), 2 + rnd(6), j % 6 ? 'pear' : 'cedar');
  polygon(
    [
      [95, 34],
      [113, 34],
      [131, 43],
      [128, 57],
      [240, 60],
      [240, 81],
      [92, 75],
      [80, 66],
      [86, 52],
      [108, 44],
    ],
    'peach'
  );
  polygon(
    [
      [97, 34],
      [111, 34],
      [128, 44],
      [123, 58],
      [240, 61],
      [240, 78],
      [95, 72],
      [83, 64],
      [91, 52],
      [111, 44],
    ],
    'sand'
  );
  for (let i = 0; i < 65; i++)
    row(92 + rnd(147), 61 + rnd(12), 1 + rnd(7), i % 3 ? 'chalk' : 'peach');
  for (const x of [11, 36, 219, 238]) pine(g, x, 47, 28 + rnd(13));
  pine(g, 48, 69, 66);
  pine(g, 175, 56, 50);
  // Apple cart, two slatted wheels.
  for (let x of [194, 225]) {
    oval(x, 72, 8, 8, 'night');
    oval(x, 72, 7, 7, 'earth');
    oval(x, 72, 5, 5, 'peach');
    line(x - 5, 72, x + 5, 72, 'burnt');
    line(x, 67, x, 77, 'burnt');
    r(x - 1, 71, 3, 3, 'gold');
  }
  for (let j = 0; j < 20; j++) {
    const x = 195 + (j % 6) * 6,
      y = 56 - Math.floor(j / 6) * 4;
    oval(x + 1, y, 4, 4, 'berry');
    oval(x, y, 3, 3, 'red');
    dot(x - 1, y - 2, 'pink');
    r(x + 1, y - 4, 2, 2, 'pine');
  }
  r(186, 56, 47, 12, 'deep');
  r(161, 61, 34, 4, 'earth');
  row(162, 61, 32, 'peach');
  for (let i = 0; i < 2; i++) {
    r(188, 57 + 5 * i, 43, 4, 'burnt');
    r(188, 57 + 5 * i, 42, 2, 'peach');
  }
  for (let x of [192, 223]) r(x, 55, 3, 13, 'earth');
  for (let x = 4; x < 233; x += 13)
    if (x < 89 || x > 132) g.plant(x, 84 + rnd(7), 7, 'cedar', 'lime', x % 3 === 1);
  const opts = [
    [
      [95, 62],
      [119, 67],
    ],
    [
      [143, 54],
      [163, 56],
    ],
    [
      [92, 53],
      [145, 70],
    ],
  ];
  for (let [i, [x, y]] of opts[pos].entries()) chair(g, x, y, i);
  record('Two seats at the bend', 85, 33, 89, 40);
}
export function paintBend(plot, part, pos, take) {
  const g = chisels(studio(plot, part ? 'mountain' : 'farm', take));
  if (part) bend(g, pos);
  else map(g, pos);
}
