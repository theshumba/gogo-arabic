import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function planks(g, x, y, w, h) {
  const { r, row, dot, rnd } = g;
  r(x, y, w, h, 'deep');
  for (let v = y; v < y + h - 2; v += 8) {
    r(x, v, w, 7, v % 3 ? 'burnt' : 'earth');
    row(x, v, w, 'clay');
    dot(x + 4, v + 3, 'sand');
    dot(x + w - 4, v + 3, 'sand');
    for (let k = 0; k < 5; k++)
      row(x + 3 + rnd(Math.max(1, w - 12)), v + 2 + rnd(4), 3 + rnd(6), 'earth');
  }
}
function post(g, x, y) {
  const { oval, r, row } = g;
  r(x - 6, y, 13, 31, 'deep');
  r(x - 5, y, 10, 30, 'burnt');
  r(x - 5, y, 3, 29, 'clay');
  oval(x, y, 6, 3, 'earth');
  oval(x, y - 1, 5, 2, 'sand');
  row(x - 3, y - 1, 5, 'peach');
  row(x - 6, y + 13, 13, 'night');
  row(x - 6, y + 14, 13, 'sand');
  row(x - 6, y + 15, 13, 'peach');
  row(x - 6, y + 17, 13, 'sand');
}
function skiff(g, x, y, water = true) {
  const { polygon, r, row, line, oval } = g;
  oval(x + 49, y + 25, 51, 4, water ? 'bank' : 'deep');
  polygon(
    [
      [x - 2, y + 1],
      [x + 22, y - 5],
      [x + 85, y - 5],
      [x + 107, y + 1],
      [x + 88, y + 24],
      [x + 12, y + 24],
    ],
    'night'
  );
  polygon(
    [
      [x + 1, y + 1],
      [x + 22, y - 4],
      [x + 85, y - 4],
      [x + 103, y + 1],
      [x + 86, y + 20],
      [x + 13, y + 21],
    ],
    'sand'
  );
  polygon(
    [
      [x + 6, y + 2],
      [x + 22, y - 2],
      [x + 85, y - 2],
      [x + 99, y + 2],
      [x + 85, y + 15],
      [x + 13, y + 14],
    ],
    'earth'
  );
  for (let i = 0; i < 4; i++) {
    const u = x + 21 + 18 * i;
    r(u, y - 2, 8, 11, 'burnt');
    r(u, y - 1, 6, 10, 'peach');
    row(u, y - 1, 7, 'sand');
  }
  polygon(
    [
      [x + 4, y + 6],
      [x + 100, y + 6],
      [x + 87, y + 22],
      [x + 13, y + 22],
    ],
    'burnt'
  );
  row(x + 6, y + 7, 93, 'clay');
  row(x + 7, y + 8, 91, 'sand');
  row(x + 8, y + 11, 87, 'peach');
  row(x + 10, y + 15, 81, 'earth');
  row(x + 13, y + 19, 76, 'earth');
  for (let k = 0; k < 6; k++) line(x + 17 + 13 * k, y + 11, x + 20 + 13 * k, y + 16, 'clay');
  for (let k = 0; k < 2; k++) oval(x + 14 + k * 74, y + 6, 2, 2, 'deep');
}
function quay(g, pos) {
  const { r, row, dot, oval, record } = g;
  g.sky(31);
  oval(166, 23, 10, 10, 'sand');
  oval(166, 23, 8, 8, 'paper');
  g.water(31, 88, 'lake', 166);
  for (let i = 0; i < 5; i++) {
    const x = 3 + i * 17;
    r(x, 22 - (i % 3) * 4, 16, 10 + (i % 3) * 4, 'earth');
    row(x - 1, 21 - (i % 3) * 4, 18, 'peach');
    r(x + 5, 23 - (i % 3) * 4, 4, 5, 'gold');
  }
  g.palm(65, 31, 21, -4, 13, 'deep', 'earth', 'rock', 'far');
  skiff(g, 112, 49);
  planks(g, 0, 40, 97, 48);
  planks(g, 76, 33, 29, 55);
  post(g, 6, 30);
  post(g, 92, 25);
  post(g, 98, 69);
  g.tether(93, 40, 126, 55, 6, 'sand', () => {});
  for (let j = 0; j < 2; j++) {
    let y = 44 + j * 18,
      x = 16,
      long = pos === 1 || (pos === 0 && j === 0),
      w = long ? 70 : 43;
    r(x, y + 5, w, 4, 'deep');
    r(x, y + 3, w, 3, 'gold');
    row(x, y + 3, w, 'chalk');
    r(x - 3, y + 1, 5, 7, 'peach');
    row(x - 3, y + 1, 5, 'sand');
    if (long) {
      r(x + 6, y + 2, 10, 5, 'bank');
      r(x + 7, y + 2, 7, 4, 'pool');
      row(x + 7, y + 2, 6, 'blue');
    }
    r(x + w - 19, y - 2, 19, 13, 'deep');
    r(x + w - 20, y - 2, 19, 10, 'peach');
    r(x + w - 21, y - 1, 17, 8, 'sand');
    row(x + w - 20, y + 4, 16, 'peach');
    dot(x + w - 7, y, 'paper');
    record(long ? 'Long oar bound with blue wool' : 'Short oar', x - 3, y - 2, w + 5, 14);
  }
  record('Borrowed boat', 109, 42, 112, 37);
}
function box(g, cups) {
  const { r, row, oval, record } = g;
  r(132, 11, 94, 46, 'night');
  r(134, 13, 90, 42, 'clay');
  r(137, 16, 84, 37, 'deep');
  r(140, 18, 79, 31, 'earth');
  for (let x of [141, 208]) {
    r(x, 13, 6, 38, 'burnt');
    row(x, 15, 6, 'sand');
  }
  r(128, 41, 102, 37, 'night');
  r(130, 42, 98, 34, 'burnt');
  r(133, 43, 92, 16, 'night');
  if (cups) {
    for (let j = 0; j < 3; j++) {
      let x = 146 + j * 29;
      oval(x + 10, 43, 6, 7, 'aqua');
      oval(x + 10, 43, 4, 4, 'deep');
      r(x - 9, 35, 19, 18, 'blue');
      r(x - 7, 40, 14, 15, 'aqua');
      row(x - 7, 46, 14, 'lake');
      row(x - 6, 47, 12, 'gold');
      oval(x, 35, 10, 4, 'paper');
      oval(x, 35, 8, 3, 'pool');
    }
  } else {
    for (let j = 0; j < 6; j++) {
      let x = 138 + j * 14,
        y = 27 + (j % 3) * 4;
      r(x, y, 14, 34, 'night');
      r(x + 1, y + 1, 12, 33, ['cedar', 'red', 'lake'][j % 3]);
      r(x + 3, y + 2, 9, 4, 'chalk');
      row(x + 2, y + 9, 11, 'gold');
      row(x + 2, y + 11, 11, 'sand');
      r(x + 5, y + 15, 5, 3, 'gold');
    }
  }
  r(129, 56, 100, 20, 'burnt');
  row(129, 56, 100, 'sand');
  for (let y of [60, 68]) {
    row(130, y, 98, 'clay');
    row(130, y + 5, 98, 'earth');
  }
  for (let x of [136, 213]) {
    r(x, 55, 8, 23, 'deep');
    r(x + 1, 56, 5, 20, 'plum');
    for (let y of [58, 72]) r(x + 2, y, 2, 2, 'gold');
  }
  r(170, 55, 17, 13, 'earth');
  r(172, 55, 13, 11, 'sand');
  r(177, 58, 4, 6, 'deep');
  if (cups) {
    for (let j = 0; j < 3; j++) oval(161 + j * 16, 72, 2, 2, 'paper');
  }
  record(cups ? 'Case of cups' : 'Trunk of books', 128, 11, 103, 69);
}
function letters(g, pos) {
  const { r, row, line, polygon, record } = g;
  planks(g, 0, 0, 240, 88);
  r(9, 6, 105, 77, 'night');
  r(10, 5, 102, 76, 'bank');
  r(13, 7, 97, 71, 'lake');
  for (let y of [9, 75]) for (let x = 14; x < 108; x += 5) row(x, y, 3, 'aqua');
  polygon(
    [
      [18, 14],
      [103, 14],
      [103, 53],
      [85, 70],
      [18, 70],
    ],
    'earth'
  );
  polygon(
    [
      [18, 13],
      [101, 13],
      [101, 51],
      [84, 68],
      [18, 68],
    ],
    'paper'
  );
  row(25, 34, 69, 'clay');
  row(25, 35, 69, 'sand');
  for (let j = 0; j < 2; j++)
    for (let x = 26; x < 85; x += 15) {
      let w = 10 + g.rnd(5);
      row(x, 22 + j * 6, w, 'earth');
      line(x + w - 1, 19 + j * 6, x + w - 1, 23 + j * 6, 'earth');
      r(x + 3, 23 + j * 6, 2, 2, 'clay');
    }
  for (let j = 0; j < 3; j++) {
    row(26, 42 + j * 7, 51 - j * 9, 'plum');
    row(30, 43 + j * 7, 45 - j * 9, 'earth');
  }
  for (let i = 0; i < 4; i++) {
    let x = 88 - i * 7;
    line(x, 49, x + 7, 48 - i, 'gold');
  }
  polygon(
    [
      [105, 60],
      [105, 73],
      [92, 73],
    ],
    'chalk'
  );
  line(92, 73, 105, 60, 'sand');
  if (pos === 0) box(g, true);
  else if (pos === 1) box(g, false);
  else skiff(g, 123, 32, false);
  record('Question with one corner missing', 18, 13, 84, 55);
}
export function paintPaperBoat(plot, part, pos, take) {
  const g = chisels(studio(plot, 'coast', take));
  g.r(0, 0, 240, 88, 'night');
  if (part) letters(g, pos);
  else quay(g, pos);
}
