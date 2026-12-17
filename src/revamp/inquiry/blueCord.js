// The thread, key and ruler are seen on Lamis’s worktable.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function house(g) {
  const { r, row, oval, polygon, line, dot, arch, strata, rnd } = g;
  g.sky(33);
  r(0, 30, 240, 7, 'far');
  for (let x = 56; x < 179; x += 10) {
    const h = 6 + rnd(11);
    r(x, 32 - h, 10, h, 'rock');
    r(x, 32 - h, 7, h, 'far');
    row(x - 1, 32 - h, 12, 'chalk');
    r(x + 2, 34 - h, 2, 3, 'steep');
  }
  for (const x of [91, 126, 144]) {
    const y = 11 + rnd(6);
    oval(x, y, 8, 6, 'cedar');
    r(x, y - 9, 1, 3, 'saffron');
    r(x - 8, y, 17, 17, 'clay');
    r(x - 8, y, 11, 17, 'peach');
    row(x - 8, y, 17, 'chalk');
    arch(x - 3, y + 3, 2, 10, 'deep');
  }
  r(0, 0, 77, 39, 'night');
  r(155, 0, 85, 39, 'night');
  for (let x = 11; x < 257; x += 22) {
    if (x > 78 && x < 155) continue;
    r(x - 9, 0, 19, 31, 'deep');
    row(x - 9, 1, 20, 'earth');
    for (const y of [13, 28]) {
      const tone = ['red', 'leaf', 'pool', 'clay'][rnd(4)];
      r(x - 7, y - 5, 15, 6, tone);
      oval(x, y - 5, 7, 4, tone);
      row(x - 6, y - 6, 10, 'peach');
      r(x - 2, y - 5, 5, 4, 'paper');
      row(x - 1, y - 3, 2, 'plum');
      r(x - 10, y + 1, 21, 2, 'burnt');
      row(x - 10, y + 1, 21, 'sand');
    }
  }
  for (const [x, d] of [
    [61, 1],
    [171, -1],
  ]) {
    r(x - 8, 0, 16, 34, 'berry');
    for (let i = 0; i < 6; i++) {
      const u = x + (i * 4 - 8) * d;
      line(u, 0, x + (i * 2 - 5) * d, 21, i % 2 ? 'clay' : 'red', 4);
      line(x + (i * 2 - 5) * d, 21, u, 33, i % 2 ? 'red' : 'berry', 4);
    }
    r(x - 5, 20, 15, 3, 'saffron');
    row(x - 5, 20, 15, 'chalk');
    r(x + 3, 22, 2, 8, 'gold');
  }
  for (const x of [79, 117, 153]) {
    r(x - 2, 0, 5, 33, 'deep');
    r(x - 1, 0, 1, 32, 'peach');
    r(x - 3, 27, 7, 6, 'earth');
    row(x - 4, 27, 9, 'sand');
  }
  row(79, 10, 74, 'earth');
  row(79, 11, 74, 'burnt');
  r(0, 32, 240, 56, 'deep');
  for (let y = 32; y < 87; y += 7) {
    r(0, y, 240, 6, 'earth');
    row(0, y, 240, 'clay');
    strata(0, y + 1, 240, 5, 'burnt', 'plum', 26);
  }
  polygon(
    [
      [73, 32],
      [152, 32],
      [223, 82],
      [148, 85],
      [123, 61],
    ],
    'burnt'
  );
  for (const [x, h, a, b] of [
    [8, 11, 'pine', 'pool'],
    [20, 16, 'berry', 'red'],
    [230, 14, 'forest', 'cedar'],
  ]) {
    r(x - 2, 39 - h - 5, 5, 7, 'deep');
    r(x - 7, 39 - h, 15, h, a);
    r(x - 6, 39 - h, 10, h, b);
    for (let y = 39 - h; y < 39; y += 3) row(x - 6, y, 11, 'clay');
    for (const y of [39 - h, 39]) {
      r(x - 8, y, 17, 3, 'night');
      row(x - 7, y, 15, 'sand');
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = 204 + i * 7;
    line(x, 32, x - 3 + i * 3, 17 + i * 2, 'smoke');
    dot(x - 3 + i * 3, 17 + i * 2, 'white');
  }
  oval(210, 34, 11, 5, 'berry');
  oval(208, 32, 10, 4, 'red');
  row(202, 30, 7, 'pink');
  // A framed square of linen on the wood.
  r(27, 36, 188, 48, 'night');
  r(25, 35, 187, 47, 'sand');
  r(27, 36, 183, 44, 'paper');
  for (let k = 0; k < 152; k++) row(30 + rnd(172), 37 + rnd(43), 3 + rnd(4), 'chalk');
  for (const y of [37, 78]) {
    row(27, y, 183, 'red');
    for (let x = 29; x < 208; x += 5) row(x, y === 37 ? 38 : 77, 3, 'peach');
  }
  for (const x of [28, 208]) for (let y = 41; y < 78; y += 3) r(x, y, 1, 2, 'burnt');
}
function key(g, x, y) {
  const { r, row, oval, dot, record } = g;
  oval(x, y + 2, 12, 12, 'burnt');
  oval(x, y, 12, 12, 'deep');
  oval(x, y, 11, 11, 'gold');
  oval(x, y + 1, 10, 10, 'saffron');
  oval(x, y, 7, 7, 'earth');
  oval(x, y, 5, 5, 'chalk');
  oval(x, y, 4, 4, 'paper');
  r(x + 10, y - 3, 52, 9, 'burnt');
  r(x + 11, y - 3, 51, 6, 'deep');
  r(x + 10, y - 2, 51, 4, 'gold');
  row(x + 10, y - 2, 51, 'white');
  row(x + 10, y + 1, 51, 'peach');
  for (const u of [14, 18, 40]) {
    r(x + u, y - 5, 3, 10, 'burnt');
    r(x + u, y - 4, 2, 8, 'gold');
    row(x + u, y - 4, 2, 'white');
  }
  r(x + 46, y + 1, 14, 10, 'deep');
  r(x + 47, y + 1, 12, 9, 'saffron');
  r(x + 47, y + 1, 10, 6, 'gold');
  for (const [u, v] of [
    [50, 6],
    [56, 7],
  ])
    r(x + u, y + v, 3, 6, 'paper');
  dot(x - 7, y - 7, 'white');
  row(x - 5, y - 9, 7, 'paper');
  record('Chest key', x - 12, y - 12, 74, 26);
}
function twine(g, x, y, slim = false) {
  const { r, dot } = g;
  const a = slim ? 1 : 3;
  r(x, y - a, 1, 2 * a + 2, 'pine');
  for (let i = -a + 1; i <= a; i++) {
    const p = (x + (x % 10 > 4 ? -i : i) + 9) % 5;
    dot(x, y + i, p === 0 ? 'lake' : p === 1 ? 'aqua' : p === 2 ? 'blue' : 'pool');
  }
}
function knot(g, x, y) {
  const { oval, line, row, record } = g;
  oval(x, y, 6, 7, 'forest');
  oval(x, y, 5, 6, 'pool');
  for (const k of [-2, 1]) line(x - 3, y + k + 2, x + 3, y + k - 1, 'pine', 2);
  line(x - 4, y - 2, x + 2, y - 5, 'aqua');
  row(x - 3, y, 2, 'blue');
  record('Knot', x - 6, y - 7, 13, 15);
}
function old(g, pos) {
  const { r, row, oval, line, dot, record } = g;
  const cord = pos !== 0,
    brass = pos !== 2;
  if (cord) {
    const start = pos === 1 ? 46 : 84;
    for (let i = 0; i <= 84; i++) {
      const a = 4 + Math.round(6 * Math.sin((Math.PI * i) / 84));
      twine(g, start + i, 58 - a, i > 40 && i < 51);
      twine(g, start + i, 58 + a);
    }
    oval(start, 58, 6, 8, 'pine');
    oval(start, 58, 4, 7, 'pool');
    for (let n = 0; n < 4; n++) row(start - 2, 53 + 3 * n, 3, 'aqua');
    for (const i of [15, 72]) {
      const u = start + i;
      r(u - 2, 46, 5, 9, 'forest');
      r(u - 1, 46, 3, 8, 'leaf');
      line(u - 1, 53, u + 1, 46, 'blue');
    }
    for (let j = 0; j < 5; j++) dot(start + 40 + j * 2, 46 - (j % 3), 'pool');
    record('Thinning cord', start - 6, 44, 95, 29);
  }
  if (brass) key(g, pos === 0 ? 94 : 134, 58);
  if (cord) {
    const u = pos === 1 ? 130 : 168;
    knot(g, u, 58);
    if (pos === 1) line(u, 59, 134, 58, 'blue', 2);
  }
}
function measure(g, pos) {
  const { r, row, line, record } = g;
  for (let i = 46; i <= 191; i++) twine(g, i, 51);
  for (const x of [61, 176]) knot(g, x, 51);
  for (const x of [45, 190]) {
    r(x - 1, 47, 3, 9, 'pine');
    for (let n = 0; n < 4; n++)
      line(x + 1, 48 + 2 * n, x + (x < 90 ? -6 : 7), 45 + 4 * n, n % 2 ? 'blue' : 'lake');
  }
  const [a, b] = [
    [45, 191],
    [61, 176],
    [45, 176],
  ][pos];
  r(a - 2, 63, b - a + 5, 10, 'deep');
  r(a - 1, 64, b - a + 3, 7, 'peach');
  r(a, 64, b - a + 1, 4, 'gold');
  for (let u = a; u <= b; u += 5) r(u, 64, 1, (u - a) % 20 ? 2 : 4, 'earth');
  row(a, 69, b - a + 1, 'chalk');
  for (const u of [a, b]) {
    r(u - 2, 60, 5, 13, 'berry');
    r(u - 1, 60, 2, 11, 'red');
    r(u - 1, 58, 3, 3, 'berry');
    r(u, 62, 1, 6, 'gold');
    r(u, 56, 1, 2, 'red');
    record('Measure end', u - 2, 56, 5, 17);
  }
}
export function paintBlueCord(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  house(g);
  if (part) measure(g, pos);
  else old(g, pos);
}
