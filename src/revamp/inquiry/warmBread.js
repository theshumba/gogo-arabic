import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function room(g, part) {
  const { r, row, oval, dot, rnd, line } = g;
  r(0, 0, 240, 88, part ? 'earth' : 'deep');
  for (let y = 0; y <= 60; y += 10)
    for (let x = y % 20 ? -14 : 0; x < 240; x += 26) {
      r(x, y, 25, 9, part ? 'clay' : 'burnt');
      row(x, y, 24, part ? 'peach' : 'clay');
      row(x + 4, y + 4, rnd(8), part ? 'burnt' : 'earth');
    }
  if (!part) {
    r(25, 0, 189, 54, 'night');
    r(30, 0, 177, 49, 'bank');
    r(32, 0, 173, 48, 'blue');
    r(32, 16, 173, 33, 'aqua');
    for (let x = 36; x < 202; x += 14) {
      oval(x, 34, 10, 13, 'cedar');
      oval(x - 2, 29, 7, 9, 'leaf');
      row(x - 4, 23, 5, 'lime');
      dot(x + 1, 28, 'gold');
    }
    for (let x of [75, 157]) {
      r(x, 0, 6, 47, 'deep');
      r(x + 1, 0, 3, 48, 'clay');
    }
    row(32, 16, 172, 'deep');
    r(32, 17, 173, 2, 'burnt');
    r(25, 43, 186, 6, 'earth');
    row(25, 43, 187, 'clay');
    for (let x of [10, 19, 220, 228]) {
      oval(x, 38, 8, 13, 'deep');
      oval(x - 1, 36, 6, 12, 'lake');
      row(x - 5, 32, 9, 'paper');
      r(x - 4, 21, 6, 6, 'bank');
      row(x - 5, 21, 9, 'aqua');
    }
  } else {
    oval(120, 39, 65, 49, 'deep');
    oval(120, 39, 61, 47, 'earth');
    oval(120, 44, 54, 41, 'sand');
    oval(120, 45, 50, 39, 'deep');
    oval(120, 46, 47, 35, 'night');
    for (let x = 84; x < 161; x += 7) {
      let h = rnd(16) + 6;
      oval(x, 46, 10, h, 'warm');
      oval(x, 48, 6, h - 1, 'flame');
      oval(x - 2, 49, 3, h - 2, 'gold');
    }
    for (let j = 0; j < 7; j++) {
      row(96 + rnd(44), 23 + rnd(12), 1, 'gold');
    }
    for (let x of [8, 189]) {
      r(x, 0, 44, 52, 'burnt');
      for (let y of [12, 27, 43]) {
        for (let k = 0; k < 2; k++) {
          let u = x + 11 + k * 21;
          oval(u, y - 4, 10, 6, 'earth');
          oval(u, y - 5, 9, 5, 'peach');
          line(u - 5, y - 6, u - 2, y - 9, 'chalk');
          line(u + 1, y - 6, u + 4, y - 9, 'chalk');
        }
        r(x - 3, y, 49, 4, 'deep');
        row(x - 3, y, 48, 'sand');
        row(x - 3, y + 1, 48, 'clay');
      }
    }
  }
  r(0, 52, 240, 36, 'earth');
  for (let j = 0; j < 4; j++) {
    r(0, 52 + j * 10, 240, 9, 'burnt');
    row(0, 52 + j * 10, 240, 'peach');
    for (let t = 0; t < 19; t++) row(rnd(238), 54 + j * 10 + rnd(6), 3 + rnd(7), 'clay');
  }
}
function loaf(g, x, y) {
  const { oval, line, row, dot } = g;
  oval(x, y, 23, 8, 'deep');
  oval(x, y - 2, 22, 11, 'burnt');
  oval(x, y - 4, 21, 10, 'peach');
  oval(x - 2, y - 6, 17, 8, 'sand');
  for (let j = -1; j < 2; j++) {
    let u = x + j * 9;
    line(u - 4, y - 4, u + 1, y - 12, 'clay');
    line(u - 3, y - 4, u + 1, y - 11, 'burnt');
    line(u - 2, y - 3, u + 3, y - 10, 'chalk');
  }
  for (let j = -3; j < 3; j++) dot(x + j * 4, y + (j % 2), 'chalk');
  row(x - 12, y + 1, 25, 'peach');
}
function brass(g, x, y, big) {
  const { oval, r, row, dot } = g;
  if (!big) {
    r(x - 4, y - 7, 9, 10, 'deep');
    r(x - 3, y - 6, 7, 8, 'saffron');
    r(x - 2, y - 5, 2, 7, 'gold');
    oval(x, y - 7, 4, 2, 'chalk');
    r(x - 1, y - 11, 3, 5, 'warm');
    row(x - 2, y - 11, 5, 'gold');
    dot(x - 2, y - 6, 'white');
    return;
  }
  oval(x, y, 19, 6, 'night');
  r(x - 18, y - 19, 37, 20, 'night');
  r(x - 16, y - 20, 32, 20, 'warm');
  oval(x, y - 19, 17, 5, 'earth');
  r(x - 15, y - 18, 23, 18, 'saffron');
  r(x - 12, y - 18, 5, 18, 'gold');
  oval(x - 1, y - 19, 15, 4, 'gold');
  oval(x - 2, y - 20, 12, 3, 'chalk');
  r(x - 5, y - 26, 9, 8, 'burnt');
  r(x - 4, y - 26, 5, 8, 'saffron');
  oval(x, y - 27, 8, 3, 'earth');
  oval(x - 1, y - 28, 7, 3, 'gold');
  row(x - 5, y - 29, 8, 'paper');
  for (let j = -2; j <= 2; j++) {
    oval(x + j * 5, y - 7, 1, 2, 'earth');
    dot(x + j * 5, y - 5, 'gold');
  }
}
function pan(g, x, y, big, count) {
  const { r, oval, row, line, record } = g;
  oval(x, 77, 46, 4, 'earth');
  oval(x, y, 42, 6, 'deep');
  oval(x, y - 1, 39, 5, 'clay');
  oval(x, y - 1, 35, 4, 'sand');
  if (big) brass(g, x, y - 5, true);
  else {
    loaf(g, x - 7, y - 5);
    for (let i = 0; i < count; i++) {
      brass(g, x + 19 + i * 11, y - 4, false);
    }
  }
  for (let u of [-41, 41]) {
    line(x, y - 43, x + u, y, 'night');
    line(x + 1, y - 43, x + u + 1, y, 'gold');
  }
  r(x - 2, y - 46, 5, 6, 'deep');
  oval(x, y - 44, 3, 3, 'gold');
  oval(x, y - 44, 1, 1, 'earth');
  oval(x, y + 2, 36, 4, 'earth');
  oval(x, y, 42, 3, 'gold');
  row(x - 39, y, 79, 'sand');
  row(x - 30, y + 3, 60, 'saffron');
  row(x - 24, y + 4, 48, 'warm');
  record(big ? 'Reference weight' : 'Bread pan', x - 42, y - 45, 85, 52);
}
export function paintWarmBread(plot, part, pos, take) {
  const g = chisels(studio(plot, 'oasis', take)),
    { r, oval, line, record } = g;
  r(0, 0, 240, 88, 'night');
  room(g, part);
  oval(120, 78, 27, 6, 'deep');
  oval(120, 76, 25, 5, 'warm');
  oval(119, 74, 24, 4, 'gold');
  r(114, 11, 13, 65, 'deep');
  r(116, 12, 9, 63, 'saffron');
  r(117, 13, 3, 61, 'gold');
  for (let y of [32, 62, 69]) {
    oval(120, y, 9, 3, 'earth');
    oval(120, y - 2, 9, 2, 'sand');
  }
  let count = [2, 0, 1][pos],
    d = (count - (part ? 1 : 2)) * 5;
  for (let k = 0; k < 6; k++)
    line(47, 14 + d + k, 193, 14 - d + k, ['deep', 'gold', 'saffron', 'warm', 'earth', 'night'][k]);
  line(120, 17, 120 - d, 2, 'night');
  line(121, 17, 121 - d, 2, 'gold');
  oval(120, 17, 8, 8, 'deep');
  oval(120, 16, 7, 7, 'peach');
  oval(120, 16, 5, 5, 'bank');
  oval(119, 15, 3, 3, 'blue');
  pan(g, 51, 60 + d, false, count);
  pan(g, 189, 60 - d, true, 0);
  record('Pillar and needle', 108, 1, 25, 77);
}
