// The pinhole, then the schoolroom on the other side of the wall.
// Draw both sounds as contact points. No part of this exhibit needs audio.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function back(g) {
  const { r, row, arch, strata, oval, dot } = g;
  r(0, 0, 240, 88, 'night');
  for (let x = 0; x < 240; x += 40) {
    r(x + 2, 0, 37, 56, 'deep');
    arch(x + 20, 6, 14, 42, 'plum');
    arch(x + 20, 8, 13, 41, 'night');
    arch(x + 20, 10, 11, 36, 'deep');
    row(x + 9, 35, 22, 'night');
    row(x + 8, 36, 24, 'earth');
    for (const a of [16, 20, 24]) {
      r(x + a, 15, 1, 20, 'night');
      dot(x + a, 16, 'plum');
    }
    r(x, 0, 3, 56, 'ink');
    r(x + 1, 0, 1, 55, 'earth');
  }
  for (let x = 0; x <= 240; x += 8) {
    row(x, 1, 6, 'earth');
    row(x + 1, 2, 4, 'burnt');
    row(x + 2, 3, 2, 'clay');
  }
  r(0, 48, 240, 8, 'ink');
  row(0, 48, 240, 'earth');
  r(0, 50, 240, 3, 'deep');
  for (let x = 0; x <= 240; x += 10) dot(x, 51, 'burnt');
  r(0, 56, 240, 32, 'plum');
  for (let y = 56; y < 88; y += 8) {
    row(0, y, 240, 'deep');
    row(0, y + 1, 240, 'earth');
    for (let x = 0; x < 250; x += 26) r(x + (y % 16 ? 0 : 13), y + 1, 1, 7, 'deep');
  }
  strata(0, 57, 239, 30, 'deep', 'earth', 50);
  // A brass quadrant on a long shelf.
  oval(64, 31, 13, 13, 'ink');
  oval(64, 31, 12, 12, 'earth');
  oval(64, 31, 10, 10, 'night');
  oval(64, 31, 6, 6, 'plum');
  oval(64, 31, 5, 5, 'deep');
  for (let i = 0; i < 12; i++)
    dot(64 + 11 * Math.cos((i * Math.PI) / 6), 31 + 11 * Math.sin((i * Math.PI) / 6), 'sand');
  g.line(55, 39, 73, 23, 'clay');
  r(62, 30, 4, 4, 'burnt');
  r(63, 30, 2, 2, 'sand');
  r(60, 43, 9, 2, 'earth');
  row(55, 45, 19, 'clay');
  row(47, 46, 35, 'night');
}
function cell(g, pos) {
  const { r, row, oval, dot, line, record, polygon, rnd } = g;
  back(g);
  // The pierced shutter sits on the left and the cloth covers the entire doorway.
  r(0, 0, 34, 65, 'ink');
  r(3, 2, 27, 59, 'deep');
  r(27, 2, 2, 59, 'plum');
  for (let y = 6; y < 64; y += 6) row(5, y, 21, 'night');
  const lit = pos !== 0,
    flood = pos === 2;
  r(14, 12, 9, 13, 'night');
  r(15, 12, 6, 12, 'earth');
  r(16, 14, 5, 8, 'ink');
  if (lit) {
    polygon(
      [
        [20, 17],
        [102, 64],
        [142, 65],
        [140, 69],
        [94, 65],
        [20, 18],
      ],
      flood ? 'peach' : 'burnt'
    );
    polygon(
      [
        [20, 17],
        [123, 68],
        [106, 67],
      ],
      'clay'
    );
    line(20, 17, 110, 65, 'peach');
    r(19, 16, 2, 3, 'white');
    for (let i = 0; i < 39; i++) {
      const u = rnd(76);
      dot(32 + u, 22 + Math.round(u * 0.5) + rnd(7), 'sand');
    }
    for (const [a, b, c] of [
      [35, 12, 'earth'],
      [31, 10, 'burnt'],
      [27, 9, 'clay'],
      [25, 8, 'peach'],
      [23, 7, 'sand'],
      [21, 6, 'chalk'],
      [19, 5, 'paper'],
      [16, 4, 'white'],
    ])
      oval(118, 66, a, b, c);
  } else {
    r(14, 11, 10, 15, 'plum');
    row(15, 15, 8, 'earth');
    row(15, 21, 8, 'earth');
  }
  const k = flood ? 14 : 59;
  if (flood) {
    r(163, 6, 59, 51, 'chalk');
    r(163, 19, 59, 22, 'paper');
    polygon(
      [
        [163, 50],
        [220, 50],
        [255, 88],
        [29, 88],
      ],
      'peach'
    );
    polygon(
      [
        [162, 50],
        [216, 50],
        [228, 88],
        [45, 88],
      ],
      'sand'
    );
    polygon(
      [
        [163, 50],
        [216, 50],
        [219, 78],
        [72, 78],
      ],
      'chalk'
    );
    for (let y = 56; y < 81; y += 8) row(160 - (y - 56) * 3, y, 58 + (y - 56) * 3, 'sand');
    r(173, 23, 43, 31, 'paper');
    r(180, 18, 5, 35, 'chalk');
    r(207, 16, 3, 35, 'chalk');
    row(168, 53, 47, 'white');
    row(81, 76, 45, 'paper');
  }
  for (const x of [159, 217]) {
    r(x, 0, 8, 58, 'ink');
    r(x + 1, 0, 4, 57, 'earth');
    r(x + 1, 0, 1, 56, flood ? 'gold' : 'clay');
  }
  r(162, 0, 56, k, 'ink');
  for (let x = 163; x < 218; x += 7) {
    r(x, 3, 4, k - 4, 'night');
    r(x, 4, 1, k - 7, 'deep');
    r(x + 3, k - 6, 2, 4, 'plum');
  }
  row(162, k - 5, 57, 'earth');
  row(162, k - 2, 57, 'burnt');
  for (let x = 164; x < 217; x += 6) dot(x, k - 4, 'sand');
  r(156, 1, 72, 5, 'earth');
  row(155, 1, 74, 'peach');
  row(157, 4, 69, 'clay');
  const knot = flood ? 64 : 34;
  r(230, 2, 1, knot, 'chalk');
  oval(230, knot, 3, 3, 'night');
  oval(230, knot, 2, 2, 'sand');
  r(229, knot + 3, 3, 6, 'burnt');
  row(228, knot + 8, 5, 'gold');
  // The first mark and the broken corner of the second tile.
  line(89, 73, 101, 63, flood ? 'clay' : 'night', 1);
  row(97, 63, 4, 'pool');
  line(98, 64, 144, 68, 'bank');
  line(98, 63, 144, 67, 'blue');
  r(96, 62, 4, 4, 'pool');
  dot(97, 63, 'spray');
  polygon(
    [
      [134, 69],
      [141, 63],
      [145, 68],
      [144, 71],
    ],
    'deep'
  );
  row(139, 67, 4, 'blue');
  row(136, 70, 7, 'earth');
  r(62, 76, 21, 4, 'deep');
  r(62, 75, 18, 3, 'pool');
  row(62, 75, 18, 'spray');
  r(79, 76, 2, 2, 'blue');
  record('Pinhole in the shutter', 14, 11, 10, 15);
  record('Black door cloth', 162, 0, 56, k);
  record('Blue thread and the cracked tile', 96, 62, 50, 10);
}
function boards(g, pos) {
  const { r, row, oval, line, polygon, record, dot, strata, rnd } = g;
  back(g);
  // The edge view on the right shows the same two boards as the view from the teacher.
  const falls = pos !== 1;
  const lean = falls ? 11 : 0;
  r(7, 65, 226, 13, 'ink');
  r(9, 67, 223, 9, 'burnt');
  row(9, 67, 222, 'peach');
  row(10, 68, 217, 'sand');
  strata(10, 70, 216, 5, 'earth', 'clay', 34);
  for (const x of [24, 195]) {
    r(x, 77, 17, 10, 'night');
    r(x + 2, 77, 11, 10, 'earth');
    row(x + 1, 78, 15, 'clay');
  }
  r(18, 13, 109, 54, 'ink');
  r(21, 15, 102, 51, 'earth');
  r(22, 16, 99, 48, 'burnt');
  for (let y = 19; y < 65; y += 8) row(23, y, 96, 'earth');
  r(32, 9, 97, 58, 'night');
  r(33, 10, 94, 55, 'clay');
  row(34, 10, 92, 'chalk');
  r(35, 12, 90, 51, 'sand');
  r(37, 14, 86, 47, 'bank');
  for (let i = 0; i < 7; i++) {
    const w = 9 + rnd(12);
    row(115 - w, 19 + i * 6, w, 'spray');
    row(108 - w, 19 + i * 6, 4, 'blue');
    dot(113, 17 + i * 6, 'spray');
  }
  for (const x of [52, 71]) {
    oval(x, 28, 7, 7, 'chalk');
    oval(x, 28, 6, 6, 'bank');
  }
  for (let i = 0; i < 3; i++) {
    row(52, 43 + i * 4, 19 - i * 3, 'aqua');
    row(45, 43 + i * 4, 4, 'pool');
  }
  r(179, 10, 12, 57, 'ink');
  r(180, 12, 9, 54, 'peach');
  r(185, 13, 3, 50, 'clay');
  row(181, 12, 6, 'paper');
  const shift = lean - 1;
  polygon(
    [
      [157 + shift, 13],
      [168 + shift, 13],
      [169, 66],
      [156, 66],
    ],
    'night'
  );
  polygon(
    [
      [159 + shift, 14],
      [166 + shift, 14],
      [167, 65],
      [157, 65],
    ],
    'burnt'
  );
  line(159 + shift, 15, 158, 64, 'peach');
  line(159, 64, 164, 58, 'night');
  line(164, 58, 161, 54, 'night');
  line(161, 54, 164, 48, 'night');
  line(163, 58, 168, 55, 'deep');
  if (falls) {
    for (const [u, v] of [
      [0, -6],
      [5, -4],
      [-5, -5],
    ])
      line(178, 10, 178 + u, 10 + v, 'chalk');
    for (let j = 0; j < 3; j++) dot(170 + j * 3, 61 + j, 'sand');
  }
  // One small stone, shown either side of or between the two book edges.
  const x = [145, 173, 207][pos],
    y = pos === 1 ? 35 : 61;
  oval(x, y, 7, 5, 'ink');
  oval(x, y - 1, 6, 4, 'smoke');
  oval(x - 1, y - 2, 4, 3, 'frost');
  row(x - 3, y - 3, 5, 'white');
  record('Two circles on the speaking board', 43, 19, 37, 18);
  record('One stone', x - 6, y - 6, 13, 12);
  record('Edge of the split board', 155, 11, 25, 56);
}
export function paintSunThread(plot, part, pos, take) {
  const g = chisels(studio(plot, 'library', take));
  if (part) boards(g, pos);
  else cell(g, pos);
}
