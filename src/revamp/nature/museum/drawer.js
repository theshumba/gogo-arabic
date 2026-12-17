import { workshop } from './window.js';
import { printStone } from './glass.js';
export const drawerSize = [240, 128];
export function digCells(i) {
  return [11 + 28 * (i % 4), 8 + 28 * Math.floor(i / 4)];
}
export function drawDrawer(ctx, level, survey, marked, take) {
  const g = workshop(ctx, 0, take, drawerSize);
  const { r, row, oval, line, dot, record, rnd, polygon } = g;
  r(0, 0, 240, 128, 'earth');
  for (let i = 0; i < 9; i++) {
    r(0, i * 15, 240, 14, 'burnt');
    row(0, i * 15, 240, 'clay');
    row(0, i * 15 + 13, 240, 'deep');
    g.strata(0, i * 15 + 1, 240, 12, 'earth', 'peach', 35);
  }
  r(5, 4, 124, 123, 'night');
  r(6, 3, 121, 121, 'peach');
  r(7, 4, 119, 117, 'earth');
  for (let i = 0; i < 16; i++) {
    const [x, y] = digCells(i);
    const seen = survey[i] !== undefined;
    const possible = marked?.includes(i);
    r(x - 1, y - 1, 29, 29, 'deep');
    r(x, y, 26, 26, seen ? 'bank' : possible ? 'gold' : 'sand');
    row(x, y, 26, seen ? 'ink' : 'paper');
    row(x, y + 1, 25, seen ? 'forest' : 'chalk');
    row(x, y + 25, 26, seen ? 'blue' : 'clay');
    if (!seen) {
      for (let j = 0; j < 17; j++)
        row(x + 1 + rnd(21), y + 3 + rnd(21), 2 + rnd(3), j % 2 ? 'peach' : 'chalk');
      if (possible)
        for (let d of [0, 1]) {
          let a = x + (d ? 22 : 1);
          r(a, y + 2, 3, 3, 'earth');
          r(a, y + 21, 3, 3, 'earth');
        }
    } else {
      for (let j = 0; j < 4; j++) r(x + 3 + rnd(20), y + 3 + rnd(20), 2, 1, 'lake');
      for (let j = 0; j < survey[i]; j++) r(x + 3 + j * 3, y + 21, 2, 2, 'chalk');
    }
    record('Survey square ' + (i + 1), x, y, 26, 26);
  }
  // Six round sockets in a padded tray, in the same order as the drawers.
  r(133, 5, 101, 77, 'deep');
  r(134, 6, 99, 73, 'saffron');
  r(135, 7, 97, 71, 'night');
  r(137, 9, 93, 67, 'forest');
  for (let j = 0; j < 6; j++) {
    const x = 153 + (j % 3) * 30,
      y = 24 + Math.floor(j / 3) * 33;
    oval(x, y + 1, 14, 14, 'cedar');
    oval(x, y, 14, 14, 'bank');
    oval(x, y, 13, 13, 'ink');
    oval(x, y + 2, 12, 11, 'deep');
    if (level > j) printStone(g, x, y, j);
    else if (level === j) {
      for (let a = 0; a < 12; a++)
        r(
          x - 1 + Math.cos((a * Math.PI) / 6) * 11,
          y - 1 + Math.sin((a * Math.PI) / 6) * 11,
          2,
          2,
          'gold'
        );
    }
    record('Fossil recess ' + (j + 1), x - 14, y - 14, 29, 30);
  }
  for (let x of [138, 229])
    for (let y of [10, 74]) {
      r(x - 1, y - 1, 3, 3, 'burnt');
      dot(x, y, 'gold');
    }
  // Brushes lie on folded cloth under the tray.
  g.textile(136, 86, 95, 33, 'bank', 'pool', 'aqua');
  oval(177, 108, 38, 4, 'forest');
  const tool = (x, y, dy) => {
    line(x + 14, y, x + 64, y + dy, 'night', 5);
    line(x + 13, y, x + 64, y + dy, 'peach', 3);
    line(x + 13, y, x + 64, y + dy, 'gold');
    polygon(
      [
        [x, y - 3],
        [x + 14, y],
        [x + 14, y + 4],
        [x, y + 8],
      ],
      'earth'
    );
    for (let j = 0; j < 6; j++)
      line(x, y - 4 + j * 2, x + 14, y + Math.floor(j / 2), ['sand', 'peach', 'paper'][j % 3]);
    r(x + 13, y - 1, 8, 6, 'deep');
    r(x + 14, y - 1, 6, 4, 'peach');
    row(x + 14, y - 1, 6, 'chalk');
    for (let j = 0; j < 3; j++) dot(x + 15 + 2 * j, y + 2, 'earth');
  };
  tool(145, 97, -6);
  tool(154, 110, -11);
  record('Two brushes', 144, 89, 80, 30);
}
