import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function box(g, x, y, filled) {
  const { r, row, line, oval, dot, record } = g;
  oval(x, y + 14, 22, 3, 'earth');
  r(x - 17, y - 9, 35, 24, 'night');
  r(x - 16, y + 1, 32, 13, 'burnt');
  for (let k of [2, 7, 11]) {
    row(x - 15, y + k, 31, 'clay');
    row(x - 13, y + k, 16, 'peach');
  }
  r(x - 15, y - 8, 30, 8, 'peach');
  r(x - 13, y - 7, 26, 7, 'deep');
  for (let z of [-12, 10]) {
    r(x + z, y, 3, 15, 'night');
    r(x + z, y + 1, 2, 12, 'earth');
    dot(x + z, y + 4, 'chalk');
    dot(x + z, y + 11, 'sand');
  }
  if (filled) {
    r(x - 17, y - 9, 35, 9, 'deep');
    r(x - 15, y - 8, 31, 7, 'peach');
    row(x - 15, y - 8, 31, 'sand');
    for (let z of [-8, 6]) {
      r(x + z, y - 9, 3, 23, 'berry');
      line(x + z, y - 9, x + z, y + 13, 'red');
      row(x + z, y - 8, 2, 'pink');
    }
    r(x - 4, y - 7, 9, 5, 'paper');
    row(x - 3, y - 5, 6, 'clay');
    row(x - 2, y - 4, 4, 'earth');
  } else {
    row(x - 11, y - 2, 19, 'earth');
    row(x - 3, y - 1, 13, 'burnt');
  }
  record(filled ? 'Box with two turns of red cord' : 'The empty box', x - 17, y - 10, 35, 25);
}
function jar(g, x, y, h = 8) {
  const { r, row, oval } = g;
  oval(x, y + 1, h + 2, 2, 'deep');
  oval(x, y - h, h, h, 'night');
  oval(x, y - h, h - 1, h - 1, 'burnt');
  oval(x - 2, y - h - 1, h - 3, h - 2, 'peach');
  r(x - 3, y - h * 2 - 1, 7, 4, 'clay');
  row(x - 4, y - h * 2 - 2, 9, 'deep');
  row(x - 3, y - h * 2 - 1, 6, 'sand');
  row(x - h + 1, y - h - 1, h * 2 - 3, 'blue');
  row(x - h + 1, y - h, h * 2 - 4, 'paper');
  row(x - h + 2, y - h - 3, 2, 'paper');
}
function lane(g, pos) {
  const { r, row, oval, rnd, dot, line, polygon, record } = g;
  r(0, 0, 240, 88, 'clay');
  for (let y = 54; y < 92; y += 5)
    for (let u = rnd(9) - 12; u < 240; u += 16) {
      r(u, y, 15, 5, 'peach');
      row(u, y, 14, 'sand');
      row(u + 5, y + 3, rnd(8), 'clay');
    }
  for (const [i, x] of [0, 80, 160].entries()) {
    r(x, 0, 80, 54, 'burnt');
    for (let y = 0; y < 54; y += 6)
      for (let k = y % 4 ? 0 : 6; k < 73; k += 12) {
        r(x + k, y, 11, 5, i === 1 ? 'clay' : 'peach');
        row(x + k, y, 10, 'sand');
      }
    for (let k of [5, 65]) {
      r(x + k, 0, 9, 57, 'earth');
      r(x + k + 1, 0, 5, 55, 'clay');
      r(x + k + 1, 0, 2, 54, 'peach');
      r(x + k - 1, 48, 11, 7, 'burnt');
      row(x + k - 1, 48, 11, 'sand');
    }
    oval(x + 39, 35, 25, 26, 'earth');
    r(x + 14, 34, 51, 21, 'earth');
    oval(x + 39, 35, 23, 24, 'night');
    r(x + 16, 34, 47, 21, 'night');
    r(x + 19, 22, 41, 25, 'deep');
    r(x + 20, 24, 37, 15, i ? 'plum' : 'burnt');
    r(x + 13, 43, 53, 13, 'night');
    r(x + 14, 44, 50, 10, 'burnt');
    row(x + 14, 45, 51, 'sand');
    row(x + 13, 51, 51, 'clay');
    for (let j = 0; j < 10; j++) {
      let k = x + j * 8,
        c = [
          ['cedar', 'leaf'],
          ['saffron', 'gold'],
          ['lake', 'pool'],
        ][i][j % 2];
      r(k, 6, 8, 13, c);
      oval(k + 3, 18, 4, 4, 'night');
      oval(k + 3, 17, 4, 4, c);
      row(k, 6, 8, 'chalk');
      row(k + 1, 12, 6, j % 2 ? 'sand' : 'peach');
      row(k + 1, 18, 5, 'chalk');
    }
    row(x, 3, 80, 'deep');
    row(x, 4, 80, 'clay');
  }
  for (let j = 0; j < 21; j++) {
    let x = rnd(83),
      y = rnd(9);
    oval(x, y + 1, 6, 5, 'forest');
    oval(x, y, 6, 4, 'cedar');
    oval(x - 2, y - 2, 4, 3, 'leaf');
    row(x - 3, y - 2, 3, 'pear');
  }
  for (let x of [8, 58, 70]) {
    line(x, 1, x - 3, 21, 'forest');
    for (let j = 0; j < 4; j++) {
      oval(x - 3 + (j % 2) * 5, 7 + 4 * j, 3, 3, 'cedar');
      row(x - 4 + (j % 2) * 5, 6 + 4 * j, 3, 'lime');
    }
  }
  for (let x of [26, 48]) {
    oval(x, 40, 13, 5, 'burnt');
    oval(x, 39, 12, 4, 'gold');
    oval(x, 37, 11, 4, 'earth');
    for (let j = 0; j < 9; j++) {
      let u = x - 9 + rnd(17),
        v = 37 - rnd(6);
      oval(u, v, 3, 3, 'night');
      oval(u, v, 2, 2, j % 2 ? 'berry' : 'plum');
      row(u - 1, v - 1, 2, 'pink');
      dot(u, v - 2, 'pear');
    }
    row(x - 9, 40, 17, 'sand');
  }
  for (let x of [101, 122]) {
    for (let j = 0; j < 4; j++) {
      r(x, 40 - 4 * j, 17, 4, 'earth');
      row(x + 1, 40 - 4 * j, 15, 'paper');
      row(x, 41 - 4 * j, 16, 'chalk');
      row(x + 4, 42 - 4 * j, 11, 'sand');
    }
  }
  jar(g, 184, 42, 7);
  jar(g, 202, 43, 10);
  jar(g, 220, 43, 6);
  for (let x of [3, 14, 85, 155, 172, 225]) {
    polygon(
      [
        [x, 55],
        [x + 4, 55],
        [x - 8, 71],
        [x - 17, 71],
      ],
      'clay'
    );
  }
  record('Vine over the figs', 0, 0, 79, 55);
  record('The paper seller', 80, 0, 79, 55);
  record('Pottery on the right', 160, 0, 79, 55);
  box(g, 40 + 80 * pos, 67, true);
}
function mats(g, pos) {
  const { r, row, oval, dot, line, record, rnd } = g;
  r(0, 0, 240, 88, 'earth');
  for (let y = 0; y < 88; y += 11) {
    r(0, y, 240, 10, 'burnt');
    row(0, y, 240, 'clay');
    for (let k = 0; k < 27; k++) row(rnd(235), y + 2 + rnd(7), rnd(9) + 1, 'earth');
  }
  r(8, 6, 146, 79, 'night');
  r(9, 4, 144, 78, 'sand');
  for (let j = 0; j < 24; j++) {
    row(9, 6 + 3 * j, 144, 'peach');
    for (let x = j % 2 ? 10 : 14; x < 148; x += 8) row(x, 5 + 3 * j, 4, 'chalk');
  }
  for (let u of [7, 149]) {
    r(u, 4, 5, 77, 'cedar');
    r(u + 1, 4, 2, 77, 'leaf');
    for (let y = 4; y < 80; y += 6) row(u, y, 4, 'lime');
  }
  for (let y of [6, 78]) row(11, y, 138, 'cedar');
  for (let k = 0; k < 6; k++) {
    let x = 36 + (k % 3) * 44,
      y = 26 + Math.floor(k / 3) * 33;
    oval(x, y, 19, 15, 'leaf');
    oval(x, y, 17, 13, 'pear');
    oval(x, y, 16, 12, 'peach');
    oval(x, y - 1, 15, 10, 'sand');
    if (k < [3, 6, 0][pos]) {
      oval(x + 1, y + 2, 18, 13, 'earth');
      oval(x, y, 18, 13, 'forest');
      oval(x, y - 1, 17, 12, 'leaf');
      oval(x - 1, y - 2, 16, 11, 'pear');
      oval(x, y - 1, 14, 10, 'paper');
      oval(x, y, 13, 8, 'sand');
      oval(x, y + 1, 12, 7, 'chalk');
      oval(x, y + 2, 10, 6, 'white');
      row(x - 11, y - 8, 4, 'paper');
      record('Green rim and white centre', x - 18, y - 13, 37, 28);
    } else {
      for (let j = -4; j < 5; j++) row(x - 10, y + j * 2, 21, 'peach');
    }
  }
  r(168, 10, 57, 30, 'deep');
  r(166, 8, 57, 30, 'chalk');
  r(168, 10, 52, 26, 'paper');
  for (let j = 0; j < 12; j++) {
    row(169 + 4 * j, 12, 2, 'lake');
    row(169 + 4 * j, 34, 2, 'pool');
  }
  for (let j = 0; j < 3; j++) {
    const x = 181 + j * 15,
      y = 24 - (j % 2) * 3;
    oval(x, y + 2, 7, 6, 'peach');
    oval(x, y, 6, 6, 'berry');
    oval(x - 1, y - 1, 5, 5, 'plum');
    line(x, y - 3, x - 2, y - 9, 'leaf');
    row(x - 4, y - 3, 3, 'pink');
    dot(x - 4, y - 2, 'white');
  }
  if (pos === 1) box(g, 195, 62, false);
  else {
    box(g, 194, 62, false);
    for (let j = 0; j < (pos === 0 ? 3 : 6); j++) {
      let y = 60 - 3 * j;
      oval(194, y, 14, 4, 'cedar');
      oval(194, y - 1, 13, 3, 'pear');
      oval(194, y - 1, 11, 2, 'paper');
    }
  }
  record('Salma’s mat', 7, 4, 147, 79);
}
export function paintTwoSigns(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  g.r(0, 0, 240, 88, 'night');
  if (part) mats(g, pos);
  else lane(g, pos);
}
