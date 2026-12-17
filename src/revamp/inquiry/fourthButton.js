import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function small(g, x, y, brass) {
  const { dot, row, oval } = g;
  oval(x, y + 1, 7, 6, 'night');
  oval(x, y, 6, 6, brass ? 'warm' : 'burnt');
  oval(x - 1, y - 1, 5, 5, brass ? 'gold' : 'sand');
  oval(x - 1, y - 1, 4, 4, brass ? 'saffron' : 'peach');
  row(x - 4, y - 4, 5, 'paper');
  row(x + 2, y + 3, 2, brass ? 'gold' : 'clay');
  if (brass) {
    oval(x - 1, y - 1, 3, 3, 'gold');
    row(x - 2, y - 2, 3, 'white');
    dot(x - 2, y - 1, 'paper');
  } else {
    dot(x - 3, y - 1, 'earth');
    dot(x - 3, y, 'deep');
    dot(x, y - 1, 'earth');
    dot(x, y, 'deep');
    row(x - 2, y - 1, 2, 'sand');
  }
}
function peg(g, pos) {
  const { r, oval, dot, line, row, polygon, record } = g;
  r(0, 0, 240, 88, 'clay');
  for (let x = 0; x < 240; x += 15) {
    r(x, 0, 14, 64, 'sand');
    row(x + 6, 13, 5, 'peach');
    row(x + 1, 47, 3, 'peach');
  }
  for (let y of [29, 37])
    for (let x = 0; x < 240; x += 8) {
      r(x, y, 7, 7, 'lake');
      r(x + 1, y, 6, 6, 'pool');
      r(x + 3, y + 2, 2, 2, 'chalk');
    }
  r(0, 56, 240, 32, 'burnt');
  for (let y = 56; y < 88; y += 8) {
    row(0, y, 240, 'earth');
    row(0, y + 1, 240, 'clay');
  }
  r(0, 4, 240, 7, 'earth');
  r(0, 4, 240, 3, 'clay');
  row(0, 4, 240, 'chalk');
  for (let x of [30, 208]) {
    r(x, 8, 4, 14, 'deep');
    r(x + 1, 8, 2, 13, 'burnt');
    oval(x + 1, 23, 7, 4, 'deep');
    r(x - 5, 23, 13, 15, 'earth');
    r(x - 3, 24, 9, 11, 'gold');
    r(x - 1, 24, 5, 11, 'paper');
    row(x - 5, 28, 13, 'warm');
    row(x - 6, 36, 15, 'deep');
  }
  for (let x of [28, 211]) {
    oval(x, 80, 16, 3, 'earth');
    oval(x, 65, 13, 16, 'deep');
    oval(x, 65, 12, 14, 'burnt');
    oval(x - 3, 64, 8, 13, 'peach');
    r(x - 7, 47, 15, 7, 'earth');
    row(x - 7, 48, 14, 'chalk');
    row(x - 10, 58, 21, 'aqua');
    row(x - 10, 59, 21, 'cedar');
  }
  polygon(
    [
      [87, 1],
      [153, 1],
      [181, 17],
      [195, 65],
      [166, 73],
      [158, 49],
      [161, 87],
      [77, 87],
      [80, 49],
      [72, 73],
      [42, 65],
      [58, 17],
    ],
    'night'
  );
  polygon(
    [
      [88, 3],
      [151, 3],
      [178, 18],
      [192, 63],
      [168, 69],
      [156, 38],
      [157, 87],
      [80, 87],
      [83, 38],
      [70, 69],
      [45, 63],
      [61, 18],
    ],
    'forest'
  );
  polygon(
    [
      [89, 5],
      [107, 5],
      [119, 21],
      [119, 87],
      [83, 87],
      [85, 21],
      [79, 38],
      [69, 65],
      [48, 60],
      [63, 20],
    ],
    'cedar'
  );
  polygon(
    [
      [150, 4],
      [127, 4],
      [118, 21],
      [118, 87],
      [151, 87],
      [149, 19],
      [162, 38],
      [174, 66],
      [187, 61],
      [172, 19],
    ],
    'pine'
  );
  for (let j = 0; j < 13; j++) {
    row(89, 25 + j * 5, 5, 'leaf');
    row(144, 24 + j * 5, 3, 'cedar');
  }
  polygon(
    [
      [83, 6],
      [96, 0],
      [108, 0],
      [120, 20],
      [116, 29],
    ],
    'forest'
  );
  polygon(
    [
      [84, 7],
      [96, 1],
      [105, 1],
      [117, 21],
      [114, 24],
    ],
    'leaf'
  );
  polygon(
    [
      [123, 26],
      [120, 20],
      [133, 0],
      [146, 0],
      [155, 8],
    ],
    'forest'
  );
  polygon(
    [
      [125, 21],
      [121, 19],
      [134, 1],
      [142, 1],
      [151, 7],
    ],
    'cedar'
  );
  line(84, 7, 113, 23, 'pear');
  line(124, 22, 151, 7, 'pear');
  line(47, 55, 70, 62, 'pear');
  line(48, 52, 71, 59, 'blue');
  line(167, 62, 189, 55, 'pear');
  line(166, 59, 188, 52, 'blue');
  r(116, 20, 9, 68, 'forest');
  r(117, 20, 2, 68, 'leaf');
  for (let i = 0; i < 3; i++) small(g, 120, 26 + 16 * i, false);
  if (pos !== 1) small(g, 120, 74, pos === 0);
  else {
    line(118, 71, 122, 77, 'chalk');
    line(121, 74, 125, 72, 'chalk');
  }
  for (let x of [90, 133]) {
    r(x, 57, 17, 14, 'forest');
    row(x + 1, 57, 15, 'leaf');
    r(x + 1, 59, 15, 10, 'pine');
  }
  for (let j = 0; j < 6; j++) {
    dot(95 + j * 3, 82, 'pear');
    dot(130 + j * 3, 82, 'pear');
  }
  record('The winter coat', 42, 0, 154, 88);
}
function reel(g, x, y, c, bright) {
  const { oval, r, row } = g;
  oval(x + 4, y + 25, 24, 6, 'night');
  oval(x, y + 18, 20, 6, 'burnt');
  oval(x, y + 17, 20, 5, 'peach');
  r(x - 15, y - 15, 31, 33, c);
  oval(x, y + 15, 15, 5, c);
  for (let j = -12; j < 16; j += 3) {
    row(x - 13, y + j, 11, bright);
    row(x + 2 + (j % 3), y + j + 1, 8, bright);
  }
  oval(x, y - 15, 20, 6, 'earth');
  oval(x, y - 16, 19, 5, 'sand');
  oval(x, y - 17, 8, 3, 'deep');
  row(x - 5, y - 16, 10, 'burnt');
}
function carved(g, pos) {
  const { r, oval, row, line, rnd, dot, record } = g;
  r(0, 0, 240, 88, 'night');
  for (let j = 0; j < 9; j++) {
    r(0, j * 10, 240, 9, 'earth');
    row(0, j * 10, 240, 'burnt');
    for (let k = 0; k < 23; k++) row(rnd(236), j * 10 + 2 + rnd(7), rnd(7) + 1, 'deep');
  }
  r(61, 0, 119, 88, 'forest');
  r(65, 0, 110, 88, 'pine');
  for (let y = 1; y < 88; y += 4) {
    for (let x of [64, 173]) row(x, y, 3, 'pear');
    for (let j = 0; j < 8; j++) row(69 + rnd(96), y, 3, 'cedar');
  }
  reel(g, 26, 31, 'cedar', 'leaf');
  reel(g, 210, 40, 'lake', 'blue');
  for (let j = 0; j < 5; j++) dot(14 + j * 3, 23 + j * 2, 'gold');
  line(6, 82, 52, 59, 'night');
  line(6, 81, 52, 58, 'smoke');
  line(6, 80, 52, 57, 'white');
  oval(51, 58, 4, 2, 'chalk');
  oval(51, 58, 2, 1, 'deep');
  line(51, 58, 35, 76, 'pear');
  line(35, 76, 12, 70, 'pear');
  line(12, 70, 5, 74, 'pear');
  oval(122, 47, 40, 39, 'night');
  oval(120, 45, 39, 38, 'burnt');
  oval(119, 42, 39, 38, 'sand');
  oval(119, 42, 36, 35, 'clay');
  oval(119, 41, 34, 33, 'peach');
  oval(118, 40, 32, 31, 'sand');
  for (let j = -2; j <= 2; j++) {
    let y = 41 + j * 9;
    row(97, y, 24 + rnd(16), 'peach');
    row(98 + rnd(18), y + 1, 7, 'peach');
  }
  for (let k of [-1, 1]) {
    oval(119 + k * 6, 17, 3, 3, 'paper');
    oval(119 + k * 6, 16, 3, 3, 'earth');
    oval(119 + k * 6, 16, 2, 2, 'night');
  }
  if (pos === 0) {
    for (let i = 0; i < 3; i++) line(99, 40 + i, 138, 47 + i, 'earth');
    line(99, 43, 138, 50, 'chalk');
  } else {
    const p = [
      [142, 34],
      [143, 41],
      [141, 46],
      [136, 47],
      [132, 44],
      [132, 39],
      [132, 44],
      [130, 48],
      [124, 48],
      [121, 45],
      [120, 40],
      [121, 49],
      [119, 55],
      [115, 59],
      [108, 60],
      [101, 58],
      [98, 53],
      [98, 47],
    ];
    for (let d = 3; d >= 0; d--)
      for (let j = 1; j < p.length; j++) {
        const a = p[j - 1],
          b = p[j];
        line(a[0], a[1] + d, b[0], b[1] + d, d === 3 ? 'chalk' : 'earth');
        if (d < 3) line(a[0] - 1, a[1] + d, b[0] - 1, b[1] + d, 'earth');
      }
    if (pos === 1) for (let i of [-1, 0, 1]) oval(131 + 6 * i, i === 0 ? 25 : 31, 2, 2, 'earth');
  }
  record('Carved olive wood', 79, 4, 82, 82);
}
export function paintFourthButton(plot, part, pos, take) {
  const g = chisels(studio(plot, 'oasis', take));
  g.r(0, 0, 240, 88, 'night');
  if (part) carved(g, pos);
  else peg(g, pos);
}
