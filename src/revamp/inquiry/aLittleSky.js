// A chipped tile remembered from a reading, then three seats in the story room.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function arch(g, x, y, w, h, c) {
  const { r, oval } = g;
  oval(x, y, w, w, c);
  r(x - w, y, 2 * w + 1, h, c);
}
function lamp(g, x, y) {
  const { r, row, dot } = g;
  r(x, y - 11, 1, 11, 'night');
  r(x - 1, y, 3, 3, 'gold');
  r(x - 4, y + 2, 9, 10, 'night');
  r(x - 5, y + 2, 11, 2, 'earth');
  r(x - 3, y + 4, 7, 7, 'flame');
  r(x - 2, y + 4, 5, 6, 'gold');
  r(x - 1, y + 5, 3, 4, 'white');
  row(x - 4, y + 11, 9, 'peach');
  dot(x, y + 13, 'gold');
}
function folded(g, x, y) {
  const { r, row } = g;
  r(x, y, 11, 8, 'earth');
  r(x + 1, y, 9, 7, 'gold');
  row(x + 1, y, 9, 'paper');
  row(x + 2, y + 3, 6, 'earth');
  row(x + 4, y + 5, 4, 'clay');
}
function blueTile(g, pos) {
  const { r, row, oval, dot, line, rnd, record } = g;
  g.sky(56, 35);
  oval(41, 19, 10, 10, 'chalk');
  oval(41, 19, 8, 8, 'paper');
  for (let i = 0; i < 26; i++) {
    let x = i * 11,
      y = 39 + rnd(10),
      w = 11 + rnd(10);
    r(x, y, w, 17, 'steep');
    row(x, y, w, 'far');
    if (i % 4 === 0) arch(g, x + 5, y - 3, 4, 5, 'steep');
    for (let j = 0; j < 3; j++) r(x + 3 + j * 4, y + 3, 2, 3, rnd(3) ? 'night' : 'sand');
  }
  g.palm(29, 63, 29, 4, 14);
  g.palm(81, 57, 20, 1, 8);
  r(0, 54, 240, 28, 'bank');
  row(0, 54, 240, 'blue');
  r(0, 56, 240, 5, 'lake');
  for (let x = -4; x < 240; x += 8) {
    r(x, 56, 3, 3, 'pool');
    r(x + 4, 58, 3, 3, 'pool');
    dot(x + 1, 57, 'gold');
  }
  r(0, 78, 240, 11, 'deep');
  row(0, 78, 240, 'clay');
  // The inset door and a projecting window from the upper room.
  r(174, 0, 66, 80, 'earth');
  r(179, 0, 61, 79, 'burnt');
  for (let i = 0; i < 53; i++) row(178 + rnd(63), rnd(75), 2 + rnd(7), 'clay');
  r(174, 1, 64, 3, 'sand');
  r(174, 4, 66, 3, 'clay');
  arch(g, 206, 35, 18, 43, 'clay');
  arch(g, 206, 35, 15, 43, 'night');
  arch(g, 206, 36, 12, 42, 'bank');
  for (let x = 196; x < 218; x += 4) r(x, 33, 2, 44, 'pine');
  r(205, 24, 2, 54, 'night');
  r(207, 26, 1, 52, 'pool');
  r(192, 44, 26, 3, 'earth');
  r(192, 68, 26, 2, 'earth');
  oval(202, 55, 2, 2, 'saffron');
  dot(201, 54, 'white');
  lamp(g, 230, 11);
  r(141, 0, 44, 18, 'night');
  r(144, 0, 37, 14, 'sand');
  r(144, 0, 33, 10, 'paper');
  for (let x = 143; x < 180; x += 9) r(x, 0, 3, 16, 'earth');
  for (let x = 150; x < 178; x += 8) r(x, 17, 4, 6, 'deep');
  r(138, 13, 48, 5, 'deep');
  r(139, 13, 45, 2, 'peach');
  row(139, 13, 43, 'chalk');
  // Seven steps from the courtyard. Only one tile has lost a chip.
  for (let i = 0; i < 7; i++) {
    let x = 27 + i * 21,
      y = 73 - i * 8,
      blue = i === [1, 3, 5][pos];
    r(x, y, 150 - i * 21, 81 - y, 'earth');
    r(x + 1, y + 1, 20, 80 - y, 'burnt');
    r(x - 1, y, 23, 9, 'deep');
    r(x - 1, y, 22, 8, blue ? 'lake' : 'peach');
    r(x, y, 20, 6, blue ? 'pool' : 'sand');
    row(x - 1, y, 22, blue ? 'spray' : 'paper');
    row(x, y + 1, 18, blue ? 'aqua' : 'chalk');
    row(x + 3, y + 4, 6, blue ? 'blue' : 'peach');
    dot(x + 14, y + 3, 'chalk');
    if (blue) {
      row(x + 12, y, 7, 'bank');
      row(x + 13, y + 1, 5, 'bank');
      row(x + 14, y + 2, 3, 'bank');
      row(x + 14, y + 3, 3, 'blue');
      record('The chipped tile', x, y, 21, 8);
    }
    if (i > 0) row(x + 4, y + 10 + i * 3, 6, 'clay');
  }
  // Cup at the fourth step. The white rim and inside catch the light.
  line(154, 3, 111, 13, 'chalk');
  oval(110, 13, 5, 5, 'deep');
  oval(110, 13, 4, 4, 'peach');
  oval(110, 13, 3, 3, 'sand');
  oval(110, 13, 1, 1, 'earth');
  line(105, 13, 105, 33, 'chalk');
  oval(105, 36, 5, 5, 'night');
  oval(105, 36, 4, 4, 'paper');
  oval(105, 36, 2, 2, 'lake');
  r(88, 32, 15, 11, 'night');
  r(90, 42, 11, 3, 'night');
  r(89, 33, 13, 8, 'chalk');
  r(91, 41, 9, 3, 'chalk');
  r(89, 33, 10, 7, 'white');
  oval(95, 32, 8, 2, 'white');
  oval(95, 32, 6, 1, 'cedar');
  row(90, 37, 11, 'gold');
  r(93, 27, 6, 5, 'sand');
  r(94, 27, 3, 4, 'paper');
  row(91, 45, 10, 'night');
  oval(229, 80, 9, 2, 'night');
  g.plant(228, 65, 14, 'cedar', 'pear', true);
  r(221, 66, 15, 9, 'clay');
  r(223, 74, 11, 5, 'burnt');
  row(219, 65, 19, 'sand');
  row(222, 70, 13, 'gold');
  g.plant(7, 78, 9, 'leaf', 'pear', false);
  g.plant(15, 78, 6, 'cedar', 'pear', true);
  record('Grandmother’s coffee cup', 85, 27, 25, 19);
}
function cushions(g, pos) {
  const { r, row, line, oval, dot, rnd, record } = g;
  r(0, 0, 240, 88, 'peach');
  r(0, 0, 240, 36, 'chalk');
  for (let x = 0; x <= 240; x += 8) {
    r(x, 1, 2, 29, 'sand');
    if (x % 24 === 0) {
      r(x, 0, 5, 5, 'burnt');
      dot(x + 2, 3, 'gold');
    }
  }
  for (let x of [42, 120, 198]) {
    arch(g, x, 20, 16, 13, 'sand');
    arch(g, x, 20, 14, 13, 'earth');
    arch(g, x, 20, 12, 13, 'bank');
    arch(g, x, 20, 10, 13, 'lake');
    for (let j = 0; j < 13; j++) dot(x - 8 + rnd(17), 16 + rnd(13), 'aqua');
    row(x - 11, 27, 23, 'blue');
    r(x - 10, 28, 21, 6, 'pool');
    lamp(g, x, 13);
  }
  r(0, 33, 240, 8, 'bank');
  r(0, 34, 240, 6, 'pool');
  row(0, 33, 240, 'gold');
  for (let x = 1; x < 240; x += 8) {
    r(x, 34, 6, 3, 'spray');
    r(x + 3, 37, 6, 3, 'spray');
  }
  for (let x = 2; x < 240; x += 24) {
    r(x, 41, 1, 47, 'clay');
    r(x + 1, 41, 1, 47, 'sand');
  }
  for (let y of [41, 56, 72]) row(0, y, 240, 'clay');
  for (let [j, x] of [42, 120, 198].entries()) {
    let dark = ['forest', 'deep', 'berry'][j],
      mid = ['pine', 'plum', 'red'][j],
      lit = ['blue', 'pink', 'peach'][j];
    oval(x + 2, 69, 33, 6, 'earth');
    r(x - 30, 50, 60, 22, 'night');
    r(x - 27, 48, 54, 25, 'night');
    r(x - 29, 51, 58, 19, dark);
    r(x - 26, 49, 52, 19, mid);
    r(x - 28, 52, 56, 11, mid);
    row(x - 25, 49, 49, lit);
    for (let a of [-23, 22]) {
      r(x + a, 51, 2, 17, lit);
      for (let k = 0; k < 4; k++) {
        r(x + a - 1, 52 + k * 4, 4, 2, 'gold');
        dot(x + a, 52 + k * 4, 'chalk');
      }
    }
    for (let a of [-29, 28]) {
      r(x + a, 68, 2, 7, 'gold');
      r(x + a - 1, 75, 4, 3, 'saffron');
    }
    r(x - 18, 51, 26, 15, 'night');
    r(x - 17, 50, 24, 14, 'clay');
    for (let a of [-16, -4]) {
      r(x + a, 49, 11, 13, 'sand');
      r(x + a, 49, 10, 12, 'paper');
      row(x + a + 1, 52, 7, 'clay');
      row(x + a + 2, 55, 6, 'peach');
      row(x + a + 1, 58, 7, 'clay');
    }
    if (pos === 2) folded(g, x + 10, 54);
    if (pos === 0) {
      line(x + 13, 0, x + 13, 33, 'paper');
      folded(g, x + 8, 27);
    }
  }
  if (pos === 1) {
    for (let i = 0; i < 3; i++) folded(g, 106 + i * 10, 76);
  }
  record('Three reading places', 12, 44, 219, 34);
}
export function paintSkyTile(plot, part, pos, take) {
  const g = chisels(studio(plot, part ? 'market' : 'library', take));
  if (part) cushions(g, pos);
  else blueTile(g, pos);
}
