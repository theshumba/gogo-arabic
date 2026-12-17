// The timber shop, looking through the window towards the slip.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function shop(g) {
  const { r, row, rnd, line, polygon, oval, dot } = g;
  g.sky(33);
  g.ridge(
    34,
    [
      [0, 29],
      [44, 18],
      [84, 30],
      [151, 29],
      [193, 19],
      [222, 29],
      [240, 26],
    ],
    'rock',
    'far'
  );
  g.water(30, 52, 'pool', 'aqua');
  const sail = (x, y, n) => {
    oval(x + 3, y + 3, n + 2, 2, 'lake');
    line(x, y - n - 7, x, y, 'deep');
    polygon(
      [
        [x - 1, y - n - 6],
        [x - n + 1, y - 3],
        [x - 1, y - 3],
      ],
      'paper'
    );
    polygon(
      [
        [x + 1, y - n - 5],
        [x + n - 3, y - 3],
        [x + 1, y - 3],
      ],
      'sand'
    );
    polygon(
      [
        [x - n - 3, y - 2],
        [x + n + 3, y - 2],
        [x + n - 2, y + 3],
        [x - n + 2, y + 3],
      ],
      'deep'
    );
    row(x - n, y - 1, n * 2 + 1, 'peach');
    r(x + 1, y - n - 7, 5, 2, 'red');
  };
  sail(30, 39, 13);
  sail(206, 35, 9);
  for (const x of [0, 50, 179, 229]) {
    r(x, -4, 12, 58, 'night');
    r(x + 2, 0, 7, 53, 'earth');
    r(x + 3, 0, 3, 53, 'clay');
    for (let y = 5; y < 41; y += 28) {
      r(x, y, 11, 4, 'deep');
      row(x, y, 11, 'saffron');
      dot(x + 4, y + 1, 'paper');
    }
  }
  r(0, 44, 240, 7, 'deep');
  row(0, 45, 240, 'sand');
  r(0, 47, 240, 2, 'burnt');
  r(0, 51, 240, 37, 'earth');
  for (let y = 52; y <= 88; y += 12) {
    r(0, y, 240, 9, 'burnt');
    row(0, y, 240, 'peach');
    row(0, y + 10, 240, 'deep');
  }
  for (let i = 0; i < 130; i++) {
    row(rnd(239), 52 + rnd(36), 1 + rnd(12), i % 4 ? 'earth' : 'clay');
  }
  for (let x of [19, 219]) {
    oval(x + 3, 75, 18, 4, 'deep');
    r(x - 10, 62, 20, 13, 'earth');
    r(x - 9, 61, 15, 13, 'clay');
    oval(x, 62, 10, 3, 'peach');
    oval(x, 61, 9, 3, 'chalk');
    for (let y = 58; y < 72; y += 2) {
      row(x - 12, y, 24, 'berry');
      row(x - 11, y, 20, 'red');
      row(x - 9, y, 9, 'pink');
      dot(x - 6, y, 'chalk');
    }
    oval(x, 57, 11, 3, 'deep');
    oval(x, 56, 11, 3, 'sand');
    oval(x - 1, 55, 9, 2, 'chalk');
    oval(x - 1, 55, 4, 1, 'earth');
    line(x + 3, 70, x + (x < 50 ? 11 : -14), 83, 'berry', 2);
  }
}
function knot(g, x, y) {
  const { oval, dot, line, row } = g;
  oval(x + 1, y + 1, 10, 7, 'deep');
  line(x - 4, y + 3, x - 9, y + 10, 'ink', 5);
  line(x - 3, y + 4, x - 8, y + 10, 'chalk', 3);
  line(x, y + 4, x + 4, y + 10, 'earth', 4);
  line(x, y + 4, x + 4, y + 10, 'gold', 2);
  for (const s of [-4, 4]) {
    oval(x + s, y, 6, 5, 'saffron');
    oval(x + s, y - 1, 5, 4, 'chalk');
    oval(x + s, y, 3, 2, 'earth');
    row(x + s - 2, y - 4, 4, 'white');
  }
  oval(x, y, 3, 6, 'saffron');
  oval(x - 1, y - 1, 2, 5, 'gold');
  dot(x - 2, y - 5, 'white');
}
function gauge(g, ends, mark) {
  const { r, row, dot, oval, line, record } = g;
  for (let i = 0; i < 13; i++) {
    const x = 56 + i * 10,
      y = ends[i];
    r(x, y - 52, 10, 52, 'deep');
    r(x + 1, y - 51, 7, 50, 'burnt');
    r(x + 1, y - 51, 6, 49, i % 3 ? 'peach' : 'sand');
    r(x + 1, y - 51, 2, 48, i % 2 ? 'chalk' : 'paper');
    row(x + 1, y - 51, 7, 'chalk');
    dot(x + 4, y - 50, 'paper');
    for (let j = 4; j <= 46; j += 5) row(x + 7 - (j % 2 ? 3 : 1), y - j, j % 2 ? 3 : 1, 'burnt');
  }
  r(46, 27, 149, 20, 'night');
  r(47, 28, 147, 16, 'earth');
  r(48, 28, 145, 14, 'pine');
  r(48, 29, 145, 12, 'lake');
  row(48, 28, 145, 'aqua');
  row(49, 40, 143, 'forest');
  for (let i = 50; i < 192; i += 4) {
    row(i, 31, 2, 'blue');
    row(i, 39, 2, 'pool');
  }
  for (let i = 58; i <= 182; i += 9) dot(i, 35, 'aqua');
  for (let x of [52, 188]) {
    oval(x, 35, 3, 3, 'ink');
    oval(x - 1, 34, 2, 2, 'gold');
    dot(x - 1, 33, 'paper');
  }
  for (let x of [64, 175]) {
    r(x, 27, 6, 18, 'deep');
    r(x + 1, 27, 3, 16, 'clay');
    r(x + 1, 29, 1, 12, 'sand');
  }
  if (mark === 0) {
    r(85, 32, 69, 5, 'berry');
    line(86, 33, 151, 33, 'pink', 2);
  }
  if (mark === 1) knot(g, 67, 35);
  if (mark > 0) knot(g, 178, 35);
  record('Wooden comb with sliding teeth', 46, 2, 149, 78);
}
function dust(g) {
  const { r, row, rnd, oval, line, dot } = g;
  r(0, 0, 240, 88, 'night');
  for (let x = 2; x < 240; x += 30) {
    r(x, 0, 28, 88, 'earth');
    r(x, 0, 22, 88, 'burnt');
    r(x + 1, 0, 2, 88, 'clay');
    for (let i = 0; i < 12; i++) r(x + rnd(25), rnd(87), 1, rnd(12), i % 3 ? 'clay' : 'earth');
  }
  oval(117, 47, 126, 35, 'clay');
  oval(119, 47, 96, 40, 'peach');
  for (let i = 0; i < 390; i++) row(rnd(240), rnd(88), 1 + rnd(4), i % 3 ? 'chalk' : 'paper');
  for (const [x, y, k] of [
    [24, 13, -3],
    [215, 57, 5],
    [11, 48, 3],
  ]) {
    line(x + 1, y + 1, x + k + 1, y + 22, 'earth', 9);
    line(x, y, x + k, y + 20, 'smoke', 8);
    line(x, y, x + k, y + 20, 'paper', 6);
    line(x + 2, y, x + k + 2, y + 20, 'white', 2);
    oval(x + 3, y, 4, 2, 'chalk');
  }

  oval(216, 18, 10, 9, 'ink');
  oval(216, 17, 9, 8, 'gold');
  oval(216, 17, 7, 6, 'earth');
  oval(216, 17, 6, 5, 'burnt');
  for (let i = 0; i < 9; i++) {
    const b = 206 + i * 2,
      x = 196 + i * 5,
      y = 37 + ((i * 5) % 11);
    line(b, 21, x, y, 'deep', 4);
    line(b, 21, x, y, i % 2 ? 'peach' : 'gold', 2);
    r(x - 1, y - 2, 5, 2, i % 2 ? 'saffron' : 'chalk');
    dot(b, 22, 'white');
  }
}
export function paintRib(plot, part, pos, take) {
  const g = chisels(studio(plot, 'farm', take));
  const { r, row, record } = g;
  if (part) {
    dust(g);
    gauge(g, [63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63], pos);
    return;
  }
  shop(g);
  const rib = [56, 55, 55, 56, 57, 58, 60, 63, 66, 69, 72, 75, 77];
  const profiles = [rib.slice().reverse(), rib, Array(13).fill(55)];
  for (let x = 43; x <= 196; x++) {
    const j = Math.max(0, Math.min(12, (x - 61) / 10));
    const y =
      1 + rib[Math.floor(j)] + Math.round((j % 1) * (rib[Math.ceil(j)] - rib[Math.floor(j)]));
    r(x, y, 1, 12, 'ink');
    r(x, y + 1, 1, 9, 'earth');
    r(x, y + 1, 1, 7, 'clay');
    r(x, y + 1, 1, 2, 'chalk');
    if (x % 13 === 0) r(x, y + 4, 1, 3, 'burnt');
  }
  gauge(g, profiles[pos], -1);
  row(7, 81, 8, 'sand');
  record('The long end of the curve', 157, 66, 40, 22);
}
