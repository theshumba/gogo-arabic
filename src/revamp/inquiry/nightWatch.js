// The same crossing in the innkeeper’s account and at the change of watch.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function pass(g) {
  const { r, row, oval, line, polygon, rnd, dot, ridge } = g;
  r(0, 0, 240, 88, 'forest');
  for (const [y, shade] of [
    [9, 'pine'],
    [17, 'cedar'],
    [25, 'sky'],
    [31, 'mid'],
    [36, 'low'],
  ]) {
    r(0, y, 240, 48 - y, shade);
    for (let n = 0; n < 32; n++) row(rnd(240), y - rnd(3), rnd(13), shade);
  }
  for (let i = 0; i < 62; i++) {
    const x = rnd(240),
      y = rnd(24);
    if (i % 17 === 0) {
      line(x, y - 2, x, y + 2, 'mid');
      row(x - 1, y, 3, 'mid');
    }
    dot(x, y, i % 3 ? 'smoke' : 'white');
  }
  oval(165, 18, 14, 13, 'leaf');
  oval(165, 18, 12, 11, 'pear');
  oval(165, 18, 10, 10, 'chalk');
  oval(165, 17, 9, 9, 'white');
  for (let x = 116; x < 198; x += 7) row(x, 19 + rnd(8), rnd(14), 'mid');
  ridge(
    50,
    [
      [0, 32],
      [19, 20],
      [37, 34],
      [71, 22],
      [90, 36],
      [129, 9],
      [138, 18],
      [151, 26],
      [159, 24],
      [177, 37],
      [205, 12],
      [240, 30],
    ],
    'rock',
    'pear'
  );
  polygon(
    [
      [99, 35],
      [129, 9],
      [125, 17],
      [119, 22],
      [123, 21],
      [117, 31],
      [110, 28],
    ],
    'mid'
  );
  line(114, 22, 129, 9, 'frost');
  line(129, 9, 139, 19, 'pear');
  ridge(
    51,
    [
      [0, 24],
      [30, 34],
      [66, 18],
      [128, 44],
      [145, 29],
      [174, 41],
      [217, 21],
      [240, 16],
    ],
    'steep',
    'cedar'
  );
  for (let x = 0; x < 240; x += 5) {
    const y = 37 + rnd(9);
    r(x, y, 6, 51 - y, 'pine');
    row(x, y, 6, 'cedar');
    if (rnd(4) == 0) r(x + 2, y + 2, 1, 2, 'gold');
  }
}
function spruce(g, x, b, h) {
  const { r, row, rnd } = g;
  r(x - 1, b - h, 2, h, 'ink');
  for (let j = 2; j < h - 2; j++) {
    const a = Math.floor(j * 0.24) - (j % 5) + 3;
    row(x - a, b - h + j, a * 2 + 1, 'forest');
    row(x - a, b - h + j, a - 1, j % 4 ? 'pine' : 'cedar');
    if (rnd(4) === 0) row(x - a, b - h + j, 1 + rnd(3), 'leaf');
  }
}
function ford(g, pos) {
  const { r, row, oval, polygon, tether, arch, rnd, dot, record } = g;
  pass(g);
  r(0, 50, 240, 38, 'bank');
  for (let k = 0; k < 163; k++) row(rnd(240), 50 + rnd(38), 2 + rnd(10), k % 3 ? 'lake' : 'cedar');
  for (let y = 51; y < 88; y += 2) {
    row(160 + rnd(11) - Math.round((y - 50) * 0.3), y, 5 + rnd(12), y % 3 ? 'aqua' : 'paper');
    row(157 + rnd(18), y + 1, rnd(10), 'blue');
  }
  polygon(
    [
      [0, 46],
      [102, 46],
      [142, 54],
      [155, 57],
      [131, 61],
      [150, 65],
      [111, 70],
      [108, 76],
      [0, 88],
    ],
    'ink'
  );
  polygon(
    [
      [0, 45],
      [111, 45],
      [141, 54],
      [122, 57],
      [143, 62],
      [99, 68],
      [89, 73],
      [0, 81],
    ],
    'rock'
  );
  for (let i = 0; i < 71; i++) row(rnd(124), 50 + rnd(13), rnd(12), i % 4 ? 'steep' : 'mid');
  for (const x of [3, 22, 105, 115, 226, 237]) spruce(g, x, 54, 23 + rnd(37));
  // Slate roof under snow. Separate window pools spill over the ledge and trail.
  r(21, 23, 83, 37, 'ink');
  r(23, 23, 78, 34, 'earth');
  for (let j = 28; j < 57; j += 4) {
    row(24, j, 77, 'deep');
    row(24, j + 1, 77, 'clay');
  }
  for (const x of [22, 57, 99]) {
    r(x, 20, 5, 38, 'deep');
    r(x + 1, 22, 1, 35, 'peach');
  }
  for (const [i, x] of [
    [0, 40],
    [1, 80],
  ]) {
    const hot = pos === 1 || pos === i * 2;
    arch(x, 28, 12, 25, 'ink');
    arch(x, 30, 10, 22, hot ? 'clay' : 'cedar');
    arch(x, 31, 9, 21, hot ? 'flame' : 'pine');
    if (hot) oval(x, 44, 8, 7, 'gold');
    r(x - 9, 39, 19, 1, 'deep');
    for (const a of [-6, 6]) r(x + a, 34, 1, 16, 'deep');
    r(x - 13, 51, 27, 3, 'deep');
    row(x - 13, 51, 27, hot ? 'chalk' : 'mid');
    if (!hot) continue;
    polygon(
      [
        [x - 9, 59],
        [x + 9, 59],
        [x + 20, 68],
        [x + 6, 68],
        [x + 10, 70],
        [x - 6, 70],
      ],
      'clay'
    );
    for (let j = 59; j < 69; j += 2) row(x - 5 + (j - 59), j, 12 - (j - 59) / 2, 'sand');
    for (let j = 0; j < 13; j++)
      row(x - 3 + rnd(14), 71 + rnd(12), rnd(7), j % 3 ? 'peach' : 'gold');
    r(x - 4, 42, 9, 9, 'earth');
    r(x - 3, 43, 7, 7, 'flame');
    r(x - 2, 43, 5, 6, 'white');
    r(x - 1, 39, 3, 3, i ? 'cedar' : 'burnt');
    row(x - 4, 42, 9, 'paper');
    row(x - 4, 50, 9, 'gold');
    record('Lamp at the window', x - 4, 39, 9, 12);
  }
  r(25, 5, 9, 16, 'deep');
  r(25, 5, 5, 17, 'plum');
  row(23, 4, 13, 'mid');
  row(23, 3, 13, 'frost');
  polygon(
    [
      [13, 25],
      [28, 11],
      [96, 11],
      [111, 25],
    ],
    'forest'
  );
  for (let j = 0; j < 13; j++) {
    row(28 - j, 11 + j, 68 + j * 2, j % 3 === 2 ? 'rock' : 'steep');
    for (let x = 28 - j; x < 96 + j; x += 7) dot(x, 11 + j, 'cedar');
  }
  r(13, 23, 99, 4, 'ink');
  row(27, 11, 70, 'frost');
  row(15, 23, 95, 'pear');
  for (let i = 0; i < 28; i++) r(15 + rnd(94), 23, 2, 1 + rnd(3), 'mid');
  for (const [x, y] of [
    [130, 58],
    [223, 71],
  ]) {
    r(x - 2, y - 21, 5, 24, 'ink');
    r(x - 1, y - 20, 2, 22, 'earth');
    r(x - 1, y - 20, 1, 22, 'sand');
    row(x - 3, y - 21, 7, 'pear');
  }
  for (let i = 0; i < 6; i++) {
    const x = 139 + i * 15,
      y = 60 + i * 2;
    oval(x, y + 4, 9, 2, 'lake');
    row(x - 9, y + 4, 8, 'aqua');
    oval(x, y + 2, 7, 3, 'ink');
    oval(x, y + 1, 7, 2, 'steep');
    oval(x, y, 7, 2, 'leaf');
    row(x - 5, y - 1, 10, 'pear');
  }
  tether(130, 42, 223, 55, 6, 'ink');
  tether(130, 41, 223, 54, 6, 'sand');
  for (const x of [130, 223])
    for (let j = 0; j < 3; j++) row(x - 3, 39 + (x === 130 ? 0 : 13) + 2 * j, 7, 'chalk');
  polygon(
    [
      [209, 88],
      [219, 72],
      [240, 64],
      [240, 88],
    ],
    'pine'
  );
  for (const x of [228, 236, 249]) spruce(g, x, 85, 20 + rnd(16));
  record('Six stepping stones', 132, 57, 91, 20);
}
function mat(g, pos) {
  const { r, row, line, oval, rnd, dot, record, polygon } = g;
  pass(g);
  for (const x of [-4, 19, 207, 228]) spruce(g, x, 43, 31);
  r(0, 34, 240, 54, 'plum');
  for (let y = 34; y < 88; y += 6) {
    row(0, y, 240, 'night');
    row(0, y + 1, 240, 'burnt');
    for (let x = 0; x < 240; x += 25) row(x, y + rnd(4) + 2, 10 + rnd(11), 'earth');
  }
  for (const x of [8, 64, 184, 226]) {
    r(x - 5, 0, 11, 40, 'night');
    r(x - 3, 0, 7, 36, 'earth');
    r(x - 2, 0, 2, 36, 'peach');
    r(x - 6, 3, 13, 3, 'deep');
    r(x - 7, 34, 15, 6, 'earth');
    for (const y of [3, 6, 33, 36, 40]) row(x - 7, y, 15, 'sand');
  }
  g.tether(65, 3, 184, 3, 9, 'ink');
  for (const x of [75, 106, 144])
    g.lamp(x, Math.round(2 + Math.sin((Math.PI * (x - 65)) / 119) * 9), 6);
  r(0, 31, 240, 4, 'ink');
  row(0, 31, 240, 'clay');
  row(0, 32, 240, 'sand');
  // Interlaced reeds, double border, footprints in road dust.
  r(41, 43, 171, 40, 'night');
  for (let x = 39; x <= 208; x += 3) r(x, 40, 1, 44, 'sand');
  r(39, 42, 170, 39, 'peach');
  for (let y = 42; y <= 80; y += 2) row(39, y, 170, y % 4 ? 'clay' : 'sand');
  for (let x = 39; x < 209; x += 4) {
    for (let y = 43; y < 80; y += 4) row(x, y, 2, 'chalk');
  }
  for (const y of [44, 76]) {
    r(39, y, 170, 3, 'red');
    for (let x = 39; x < 209; x += 6) row(x, y + 1, 3, 'gold');
  }
  for (let j = 0; j < 240; j++) row(45 + rnd(151), 48 + rnd(27), rnd(6), j % 4 ? 'clay' : 'earth');
  for (let j = 0; j < 7; j++) {
    const x = 57 + 21 * j,
      y = 55 + 11 * (j % 2);
    oval(x + 3, y, 5, 3, 'deep');
    oval(x + 2, y - 1, 4, 2, 'plum');
    oval(x - 6, y + 1, 3, 2, 'deep');
    if (pos === 0) record('Dust print', x - 9, y - 3, 18, 7);
  }
  if (pos !== 0) {
    const end = pos === 1 ? 125 : 209;
    for (let x = 40; x < end; x++) {
      const yy = Math.round(Math.sin(x * 0.2) * 2);
      r(x, 47 + yy, 1, 28 - yy, 'lake');
      if (x % 4 === 0) r(x, 49 + yy, 1, 25 - yy, 'pool');
    }
    for (let j = 0; j < Math.round((end - 40) * 0.84); j++) {
      const x = 43 + rnd(end - 48),
        y = 48 + rnd(24);
      row(x, y, 2 + rnd(6), j % 4 ? 'blue' : 'aqua');
      if (j % 9 === 0) row(x + 2, y - 1, 2, 'frost');
    }
    for (let x = 46; x < end - 12; x += 20) row(x, 72, 9, 'spray');
    record('Water over the mat', 40, 45, end - 40, 31);
  }
  // The clerk’s jug, with the same stripe of blue glaze in each position.
  oval(25, 73, 17, 4, 'ink');
  polygon(
    [
      [11, 35],
      [31, 35],
      [29, 47],
      [38, 57],
      [35, 69],
      [29, 73],
      [13, 73],
      [7, 64],
      [8, 54],
      [15, 48],
    ],
    'ink'
  );
  oval(22, 60, 14, 12, 'lake');
  oval(19, 60, 11, 12, 'blue');
  r(15, 36, 13, 17, 'pool');
  r(16, 36, 4, 17, 'aqua');
  r(11, 35, 21, 5, 'lake');
  r(31, 36, 9, 2, 'blue');
  row(11, 35, 28, 'aqua');
  row(11, 39, 20, 'gold');
  oval(17, 55, 3, 4, 'spray');
  line(13, 42, 5, 42, 'lake', 3);
  line(5, 42, 2, 53, 'lake', 3);
  line(2, 53, 10, 59, 'lake', 3);
  line(13, 42, 5, 42, 'aqua');
  line(5, 42, 2, 53, 'aqua');
  for (const y of [60, 65]) row(9, y, 25, 'chalk');
  for (let x = 10; x <= 32; x += 4) dot(x, 63, 'paper');
  if (pos === 1) {
    line(40, 37, 57, 51, 'aqua', 2);
    line(46, 42, 54, 50, 'white');
    for (let i = 0; i < 12; i++) dot(52 + rnd(14), 48 + rnd(6), 'spray');
  }
  record('Inn jug', 2, 34, 38, 41);
  record('Rush mat', 39, 40, 170, 44);
}
export function paintWatch(plot, part, pos, take) {
  const g = chisels(studio(plot, 'mountain', take));
  if (part) ford(g, pos);
  else mat(g, pos);
}
