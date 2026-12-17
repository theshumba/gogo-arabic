import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
const sails = ['paper', 'pink', 'blue', 'peach', 'spray', 'lime', 'gold', 'aqua'];
function boat(g, x, y, i, shadow = 'cedar') {
  const { row, polygon, record, line, dot } = g;
  const c = sails[i];
  row(x - 8, y + 3, 19, shadow);
  row(x - 6, y + 4, 14, shadow);
  polygon(
    [
      [x - 10, y - 3],
      [x + 10, y - 3],
      [x + 6, y + 3],
      [x - 6, y + 3],
    ],
    'deep'
  );
  polygon(
    [
      [x - 9, y - 3],
      [x + 9, y - 3],
      [x + 5, y + 2],
      [x - 5, y + 2],
    ],
    'paper'
  );
  polygon(
    [
      [x - 8, y - 2],
      [x + 4, y - 2],
      [x - 1, y + 2],
      [x - 5, y + 2],
    ],
    'sand'
  );
  line(x, y - 12, x, y - 4, 'deep');
  polygon(
    [
      [x - 1, y - 12],
      [x - 8, y - 4],
      [x - 1, y - 4],
    ],
    c
  );
  line(x - 2, y - 11, x - 7, y - 5, i === 6 ? 'gold' : 'paper');
  polygon(
    [
      [x + 1, y - 10],
      [x + 6, y - 4],
      [x + 1, y - 4],
    ],
    i === 6 ? 'gold' : c
  );
  row(x, y - 12, 4, i === 6 ? 'gold' : 'red');
  dot(x + 1, y - 4, 'white');
  record('Folded boat ' + (i + 1), x - 10, y - 12, 21, 17);
}
function garden(g, pos) {
  const { r, row, line, dot, oval, rnd, record } = g;
  g.sky(39);
  oval(68, 14, 9, 9, 'paper');
  r(0, 38, 240, 50, 'cedar');
  for (let i = 0; i < 13; i++) {
    const x = i * 19;
    const y = 11 + rnd(13);
    r(x, y, 21, 26, 'rock');
    r(x, y, 16, 24, 'far');
    row(x - 1, y, 23, 'chalk');
    for (let k = 0; k < 2; k++) {
      r(x + 3 + 7 * k, y + 4, 4, 9, 'steep');
      row(x + 3 + k * 7, y + 10, 4, 'peach');
    }
  }
  for (let x of [45, 181]) {
    oval(x, 13, 14, 10, 'lake');
    oval(x - 4, 11, 9, 7, 'pool');
    r(x, 1, 2, 6, 'saffron');
    row(x - 13, 13, 27, 'gold');
    r(x - 14, 15, 28, 23, 'sand');
    for (let j = -1; j < 2; j++) {
      oval(x + 8 * j, 24, 3, 5, 'bank');
      r(x + 8 * j - 3, 24, 7, 8, 'bank');
      row(x + 8 * j - 3, 28, 7, 'aqua');
    }
  }
  for (let j = 0; j < 63; j++) {
    const x = rnd(240),
      y = 34 + rnd(9);
    oval(x, y, 10, 7, 'pine');
    oval(x - 1, y - 3, 8, 5, 'leaf');
    row(x - 4, y - 6, 4, 'pear');
    dot(x - 2, y - 3, 'pink');
  }
  for (let j = 0; j < 14; j++) r(0, 46 + j * 3, 240, 3, j > 5 ? 'leaf' : j % 2 ? 'pear' : 'leaf');
  for (let j = 0; j < 360; j++) row(rnd(240), 46 + rnd(42), rnd(4) + 1, j % 3 ? 'pear' : 'cedar');
  for (let x of [9, 230]) {
    r(x - 5, 0, 10, 51, 'earth');
    r(x - 4, 0, 4, 46, 'sand');
    for (let j = 0; j < 32; j++) {
      const a = x + rnd(41) - 20,
        b = rnd(28) - 3;
      oval(a, b, 8, 7, 'forest');
      oval(a - 1, b - 1, 6, 5, 'cedar');
      if (j % 3 === 0) {
        oval(a, b, 2, 2, 'flame');
        dot(a - 1, b - 1, 'gold');
      }
    }
    for (let j = 0; j < 24; j++) {
      const u = x - 8 + rnd(17),
        v = 46 + rnd(42);
      oval(u, v, 7, 3, 'pine');
      line(u, v, u - 1, v - 6, 'leaf');
      oval(u - 1, v - 6, 2, 1, j % 4 ? 'pink' : 'paper');
    }
  }
  oval(120, 53, 63, 11, 'pine');
  oval(120, 48, 60, 13, 'earth');
  oval(120, 46, 60, 11, 'sand');
  oval(120, 43, 60, 11, 'paper');
  oval(120, 43, 53, 9, 'peach');
  oval(120, 44, 49, 6, 'burnt');
  for (let k = -48; k <= 48; k += 8) {
    let b = 55 - Math.floor((k * k) / 360);
    r(118 + k, b, 5, 3, k % 3 ? 'pool' : 'blue');
  }
  oval(120, 45, 13, 4, 'earth');
  oval(120, 44, 12, 3, 'sand');
  r(115, 29, 10, 14, 'peach');
  r(115, 29, 4, 14, 'chalk');
  oval(120, 30, 17, 6, 'burnt');
  oval(120, 28, 18, 5, 'gold');
  oval(120, 27, 16, 3, 'earth');
  row(104, 28, 14, 'chalk');
  r(118, 18, 5, 9, 'peach');
  oval(120, 17, 4, 4, 'gold');
  dot(119, 15, 'paper');
  record('Quiet garden fountain', 60, 13, 120, 50);
  if (pos === 0) {
    for (let i = 0; i < 4; i++) boat(g, 86 + i * 22, 46, i, 'deep');
  } else if (pos === 1) {
    for (let i = 0; i < 7; i++) boat(g, 40 + 27 * i, 77, i);
  } else boat(g, 120, 76, 6);
}
function table(g, pos) {
  const { r, row, line, oval, rnd, record } = g;
  for (let j = 0; j < 9; j++) {
    r(0, j * 10, 240, 9, 'earth');
    row(0, j * 10, 240, 'burnt');
    row(0, j * 10 + 1, 240, 'clay');
    for (let k = 0; k < 30; k++)
      row(rnd(240), j * 10 + 3 + rnd(5), rnd(9) + 2, k % 2 ? 'burnt' : 'deep');
  }
  r(8, 5, 224, 77, 'night');
  r(9, 6, 222, 74, 'sand');
  r(11, 8, 218, 70, 'forest');
  r(13, 10, 214, 66, 'lake');
  for (let j = 0; j < 2; j++) for (let x = 16; x < 225; x += 6) row(x, 11 + 62 * j, 3, 'pool');
  const last = pos === 2;
  const left = last ? 23 : 134;
  const desk = last ? 134 : 23;
  r(desk, 19, 87, 49, 'bank');
  r(desk - 2, 16, 87, 49, 'sand');
  r(desk - 2, 16, 87, 47, 'paper');
  for (let k = 0; k < 8; k++)
    for (let j = 0; j < 4; j++)
      row(desk + 6 + j * 16, 24 + k * 4, 8 + rnd(8), k % 2 ? 'peach' : 'burnt');
  oval(desk + 70, 21, 10, 9, 'earth');
  oval(desk + 70, 19, 9, 8, 'pool');
  oval(desk + 70, 18, 6, 4, 'night');
  row(desk + 66, 16, 5, 'spray');
  line(desk + 70, 19, desk + 44, 4, 'burnt', 2);
  line(desk + 50, 9, desk + 35, 5, 'chalk', 4);
  line(desk + 50, 9, desk + 40, 4, 'white');
  line(desk + 4, 57, desk + 63, 50, 'earth', 5);
  line(desk + 4, 56, desk + 63, 49, 'smoke', 4);
  line(desk + 4, 56, desk + 63, 49, 'white');
  oval(desk + 67, 51, 11, 7, 'earth');
  oval(desk + 67, 50, 11, 6, 'smoke');
  oval(desk + 66, 49, 8, 4, 'paper');
  row(desk + 63, 51, 7, 'sand');
  record('Ruba’s spoon on the clerk’s paper', desk, 10, 87, 56);
  line(119, 0, 119, 87, 'night', 4);
  line(120, 0, 120, 87, 'gold', 2);
  for (let j = 0; j < 22; j++) line(120, j * 4 + 1, 121, j * 4, 'paper');
  for (let i = 0; i < 8; i++) {
    const x = pos === 0 ? 38 + i * 23 : left + 8 + (i % 4) * 23;
    const y = pos === 0 ? 46 : i < 4 ? 34 : 62;
    boat(g, x, y, i, 'bank');
  }
}
export function paintPaperFleet(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  g.r(0, 0, 240, 88, 'night');
  if (part) table(g, pos);
  else garden(g, pos);
}
