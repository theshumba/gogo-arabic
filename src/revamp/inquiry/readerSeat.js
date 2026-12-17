// Salwa’s room seen from the other table. The seated visitor faces the door.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function library(g) {
  const { r, row, oval, line, dot, rnd, arch, polygon, tether } = g;
  r(0, 0, 240, 88, 'earth');
  for (let y = 1; y < 47; y += 5) {
    r(0, y, 240, 4, 'burnt');
    row(0, y, 240, 'clay');
    for (let x = (y % 2) * 6; x < 240; x += 13) {
      r(x, y, 1, 4, 'earth');
      row(x + 3 + rnd(5), y + 1, 3, 'peach');
    }
  }
  // Bookcases at either end.
  for (const [x, w] of [
    [-4, 35],
    [96, 21],
    [215, 33],
  ]) {
    r(x, 3, w, 47, 'night');
    r(x + 2, 4, w - 4, 44, 'earth');
    row(x, 3, w, 'sand');
    for (let y = 16; y < 48; y += 13) {
      r(x + 3, y - 10, w - 6, 10, 'deep');
      row(x + 2, y, w - 4, 'clay');
      row(x + 1, y + 1, w - 2, 'peach');
      let a = x + 4;
      while (a < x + w - 6) {
        const c = ['leaf', 'plum', 'berry', 'peach', 'pool', 'cedar'][rnd(6)];
        const h = 5 + rnd(4);
        r(a, y - h, 2, h, c);
        dot(a, y - h + 2, 'sand');
        a += rnd(2) + 3;
      }
    }
  }
  // A cool woven panel sets off the rubbed edge of the chair.
  r(119, 3, 49, 39, 'forest');
  r(120, 4, 47, 36, 'cedar');
  r(124, 5, 39, 33, 'lake');
  for (let x = 125; x < 163; x += 6) {
    r(x, 7, 2, 30, 'cedar');
    line(x, 40, x + 1, 44, 'forest');
    dot(x + 1, 44, 'chalk');
  }
  for (const x of [121, 165]) r(x, 4, 1, 36, 'gold');
  g.textile(120, 3, 47, 10, 'bank', 'blue', 'gold');
  arch(63, 1, 30, 42, 'deep');
  arch(63, 3, 27, 38, 'sand');
  arch(63, 5, 26, 34, 'sky');
  oval(65, 23, 16, 14, 'mid');
  oval(65, 23, 12, 11, 'low');
  oval(65, 24, 9, 9, 'haze');
  oval(65, 24, 7, 7, 'paper');
  for (let x = 40; x < 89; x += 6) row(x, 20 + rnd(11), 4 + rnd(9), 'cloud');
  for (let x = 37; x < 87; x += 6) {
    const y = 26 + rnd(9);
    r(x, y, 6, 40 - y, 'rock');
    r(x, y, 4, 40 - y, 'far');
    row(x, y, 5, 'chalk');
    dot(x + 1, y + 3, 'gold');
  }
  for (let x = 52; x <= 74; x += 22) {
    r(x - 1, 3, 3, 35, 'deep');
    r(x, 4, 1, 35, 'burnt');
  }
  row(39, 24, 49, 'earth');
  r(35, 38, 56, 6, 'deep');
  row(35, 38, 56, 'chalk');
  row(36, 40, 54, 'burnt');
  r(38, 43, 50, 3, 'plum');
  // White flowers with a jar of cobalt glaze for her last month.
  for (let j = 0; j < 7; j++) {
    const a = 73 + rnd(16),
      b = 16 + rnd(10);
    line(81, 31, a, b, 'forest');
    oval(a - 1, b + 2, 2, 1, 'leaf');
    oval(a, b, 2, 2, 'white');
    dot(a, b, 'gold');
  }
  oval(81, 32, 7, 6, 'forest');
  oval(80, 32, 6, 6, 'lake');
  r(78, 25, 6, 6, 'lake');
  row(77, 25, 8, 'aqua');
  row(75, 32, 11, 'blue');
  row(77, 35, 9, 'gold');
  dot(76, 30, 'white');
  dot(77, 29, 'aqua');
  r(0, 47, 240, 41, 'night');
  for (let y = 48; y < 87; y += 6) {
    r(0, y, 240, 5, 'plum');
    row(0, y, 240, 'earth');
    for (let i = 0; i < 20; i++)
      row(rnd(236), y + 1 + rnd(4), 3 + rnd(8), i % 3 ? 'earth' : 'deep');
  }
  polygon(
    [
      [44, 48],
      [84, 48],
      [148, 88],
      [75, 88],
    ],
    'burnt'
  );
  polygon(
    [
      [47, 48],
      [66, 48],
      [104, 80],
      [89, 80],
    ],
    'clay'
  );
  tether(2, 1, 139, 1, 7, 'deep');
  g.lamp(32, 4, 6);
  g.lamp(93, 7, 5);
}
function doorway(g, pos) {
  const { r, arch, row, line, oval, polygon, rnd, dot, record } = g;
  arch(192, 1, 22, 53, 'deep');
  arch(192, 3, 20, 50, 'peach');
  arch(192, 4, 19, 49, 'night');
  r(176, 18, 33, 35, 'low');
  r(176, 21, 33, 17, 'peach');
  for (let x = 177; x < 209; x += 5) r(x, 23, 2, 8, 'earth');
  row(176, 20, 33, 'chalk');
  r(176, 38, 33, 15, 'sand');
  r(197, 24, 3, 19, 'earth');
  for (let i = 0; i < 11; i++) oval(200 - rnd(9), 19 + rnd(6), 4, 4, i % 2 ? 'cedar' : 'pine');
  for (let i = 0; i < 23; i++) dot(176 + rnd(32), 39 + rnd(12), 'paper');
  for (let i = 0; i < 4; i++) row(175, 50 + i, 35, 'peach');
  const gap = [0, 15, 33][pos];
  if (gap) {
    polygon(
      [
        [176, 53],
        [175 + gap, 53],
        [186 + gap, 88],
        [155 + gap - 28, 88],
      ],
      'peach'
    );
    polygon(
      [
        [176, 53],
        [174 + gap, 53],
        [178 + gap, 88],
        [151, 88],
      ],
      'sand'
    );
  }
  // A sliding door moves behind the rightmost stack of books.
  if (gap < 33) {
    const w = 33 - gap,
      x = 176 + gap;
    r(x, 16, w, 37, 'deep');
    for (let i = 1; i < w; i += 4) {
      r(x + i, 17, 3, 35, i % 3 ? 'earth' : 'burnt');
      r(x + i, 18, 1, 34, 'clay');
    }
    for (const j of [19, 47]) {
      r(x, j, w, 3, 'night');
      row(x, j, w, 'rock');
      for (let a = 3; a < w; a += 5) dot(x + a, j + 1, 'gold');
    }
    r(x + 2, 32, 4, 9, 'night');
    oval(x + 4, 36, 3, 3, 'gold');
    oval(x + 4, 36, 2, 2, 'deep');
    row(x + 2, 34, 4, 'paper');
    if (!gap) {
      r(171, 31, 13, 3, 'ink');
      row(172, 31, 11, 'gold');
      r(181, 30, 1, 5, 'peach');
    }
  }
  line(174, 16, 210, 16, 'night', 2);
  row(173, 16, 39, 'gold');
  for (let i = 0; i < 5; i++) row(184 + 4 * i, 12 - Math.min(i, 4 - i), 2, 'gold');
  record('Library door', 171, 1, 43, 53);
}
function chair(g, x, y) {
  const { r, row, line, oval, dot, record } = g;
  oval(x + 12, y + 2, 25, 4, 'night');
  for (const d of [1, 20, 26]) {
    r(x + d, y - 19, 5, 20, 'ink');
    r(x + d + 1, y - 18, 2, 17, 'burnt');
    row(x + d, y - 3, 5, 'gold');
  }
  r(x - 4, y - 25, 37, 9, 'ink');
  r(x - 2, y - 24, 34, 5, 'red');
  row(x + 2, y - 25, 29, 'pink');
  row(x - 3, y - 24, 35, 'sand');
  row(x, y - 19, 32, 'clay');
  for (let j = 0; j < 6; j++) dot(x + 4 * j, y - 22, 'gold');
  line(x - 2, y - 49, x + 1, y - 25, 'ink', 5);
  line(x - 1, y - 49, x + 2, y - 25, 'peach', 2);
  line(x + 7, y - 48, x + 10, y - 25, 'ink', 5);
  line(x + 9, y - 47, x + 12, y - 25, 'clay', 2);
  r(x - 4, y - 50, 17, 7, 'ink');
  r(x - 3, y - 49, 15, 4, 'earth');
  line(x + 4, y - 43, x + 5, y - 36, 'gold');
  row(x - 2, y - 49, 13, 'sand');
  row(x - 4, y - 47, 7, 'chalk');
  for (const u of [0, 24]) {
    r(x + u, y - 34, 4, 10, 'deep');
    r(x + u, y - 34, 2, 10, 'clay');
  }
  r(x, y - 36, 31, 5, 'ink');
  row(x + 1, y - 36, 27, 'sand');
  row(x + 2, y - 35, 28, 'clay');
  for (const u of [2, 10]) oval(x + u - 2, y - 51, 2, 2, 'gold');
  record('Chair for the letter bearer', x - 4, y - 53, 37, 54);
}
function bench(g, x, y) {
  const { r, row, oval, dot, record } = g;
  oval(x + 13, y + 1, 17, 2, 'night');
  for (const a of [2, 20]) {
    r(x + a, y - 9, 4, 10, 'ink');
    r(x + a + 1, y - 8, 2, 7, 'peach');
  }
  r(x, y - 15, 27, 8, 'ink');
  r(x + 1, y - 13, 25, 5, 'berry');
  row(x + 2, y - 14, 22, 'sand');
  row(x + 1, y - 13, 24, 'pink');
  for (const a of [19, 23]) {
    r(x + a, y - 12, 2, 2, 'deep');
    dot(x + a, y - 12, 'white');
  }
  row(x + 4, y - 10, 8, 'peach');
  record('Small seat with two nails', x, y - 15, 27, 16);
}
function desk(g) {
  const { r, row, line, oval, record } = g;
  oval(56, 69, 37, 3, 'night');
  for (let x of [29, 69, 79]) {
    r(x, 50, 6, 20, 'ink');
    r(x + 1, 51, 3, 18, 'burnt');
    row(x, 65, 6, 'sand');
  }
  r(24, 41, 63, 14, 'night');
  r(25, 42, 61, 10, 'burnt');
  row(24, 42, 63, 'chalk');
  row(25, 44, 61, 'earth');
  row(27, 51, 58, 'clay');
  for (let x = 31; x < 83; x += 12) {
    oval(x, 48, 2, 2, 'lake');
    row(x - 1, 47, 2, 'aqua');
  }
  r(42, 36, 27, 6, 'earth');
  r(43, 37, 25, 4, 'chalk');
  row(42, 39, 28, 'sand');
  row(42, 36, 27, 'berry');
  line(32, 40, 38, 25, 'cedar', 2);
  line(32, 39, 36, 25, 'pear');
  oval(32, 40, 4, 3, 'pine');
  row(29, 38, 7, 'lake');
  row(29, 41, 4, 'aqua');
  record('The table by the window', 24, 36, 63, 34);
}
export function paintReaderSeat(plot, part, pos, take) {
  const g = chisels(studio(plot, 'library', take));
  library(g);
  doorway(g, part ? pos : 2);
  desk(g);
  if (part) {
    // His sister’s letter is here for the second visit.
    g.r(45, 25, 23, 12, 'earth');
    g.r(46, 26, 21, 10, 'paper');
    g.line(46, 26, 56, 32, 'peach');
    g.line(56, 32, 66, 26, 'peach');
    g.oval(56, 32, 2, 2, 'red');
    g.dot(55, 31, 'pink');
    g.record('Envelope from the port', 45, 25, 23, 12);
  }
  chair(g, 128, 69);
  bench(
    g,
    ...(part
      ? [94, 70]
      : [
          [173, 72],
          [26, 83],
          [94, 70],
        ][pos])
  );
}
