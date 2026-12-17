import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function timber(g) {
  const { r, row, rnd } = g;
  for (let y = 0; y < 88; y += 11) {
    r(0, y, 240, 10, 'earth');
    row(0, y, 240, 'burnt');
    for (let j = 0; j < 24; j++) row(rnd(236), y + 2 + rnd(8), 3 + rnd(7), 'deep');
  }
}
function cover(g, x, y, k) {
  const { r, oval, row, line, dot, record } = g;
  const main = ['red', 'lake', 'saffron'][k],
    light = ['pink', 'blue', 'gold'][k],
    dark = ['berry', 'bank', 'burnt'][k];
  oval(x, y + 29, 33, 6, 'night');
  r(x - 29, y - 17, 59, 45, 'night');
  oval(x, y + 25, 29, 6, 'night');
  r(x - 27, y - 14, 55, 39, dark);
  oval(x, y + 24, 27, 5, dark);
  r(x - 25, y - 11, 35, 37, main);
  oval(x - 8, y + 24, 16, 4, main);
  r(x - 22, y - 10, 4, 37, light);
  r(x - 13, y - 9, 2, 35, light);
  row(x - 24, y + 21, 47, 'sand');
  row(x - 24, y + 22, 46, 'clay');
  oval(x, y - 12, 31, 11, 'night');
  oval(x, y - 14, 30, 10, light);
  oval(x, y - 14, 28, 8, main);
  oval(x - 2, y - 15, 22, 6, dark);
  oval(x, y - 13, 18, 5, main);
  oval(x, y - 20, 8, 7, 'earth');
  oval(x - 1, y - 21, 7, 6, 'gold');
  oval(x - 1, y - 21, 4, 3, dark);
  row(x - 4, y - 26, 6, 'paper');
  if (k === 1) {
    r(x + 1, y - 1, 21, 18, 'night');
    r(x + 2, y, 19, 16, 'burnt');
    r(x + 3, y + 1, 17, 14, 'earth');
    for (let j = 0; j < 4; j++) {
      dot(x + 3, y + 2 + 4 * j, 'sand');
      dot(x + 19, y + 2 + 4 * j, 'sand');
      row(x + 5 + j * 3, y + 1, 2, 'sand');
      row(x + 5 + j * 3, y + 14, 2, 'sand');
    }
    line(x + 7, y + 10, x + 12, y + 6, 'burnt');
  }
  record(['Red wax', 'Box with mended side', 'Yellow wax'][k], x - 31, y - 28, 64, 61);
}
function boxes(g, pos) {
  const { r, oval, row, polygon, line, record } = g;
  timber(g);
  r(0, 0, 240, 28, 'night');
  for (let j = 0; j < 32; j++) {
    let x = j * 8,
      y = g.rnd(11) - 5;
    r(x, y, 7, 29, ['earth', 'plum', 'bank', 'red', 'burnt'][j % 5]);
    row(x, y + 6, 7, 'sand');
    row(x + 1, y + 7, 5, 'peach');
    r(x + 2, y + 9, 2, 4, 'chalk');
  }
  r(0, 22, 240, 7, 'deep');
  row(0, 22, 240, 'peach');
  row(0, 24, 240, 'clay');
  for (let j = 0; j < 3; j++) cover(g, 39 + 81 * j, 43, j);
  const x = 39 + 81 * pos;
  r(x - 32, 75, 65, 9, 'night');
  r(x - 31, 75, 63, 7, 'gold');
  r(x - 29, 76, 60, 4, 'chalk');
  polygon(
    [
      [x - 7, 76],
      [x, 70],
      [x + 7, 76],
    ],
    'gold'
  );
  line(x - 29, 77, x - 25, 81, 'clay');
  line(x + 30, 77, x + 26, 81, 'clay');
  for (let t of [-1, 1]) oval(x + t * 18, 78, 2, 1, 'saffron');
  record('Silk ribbon', x - 32, 75, 65, 10);
}
function mould(g, pos) {
  const { r, oval, row, dot, polygon, record, rnd } = g;
  timber(g);
  r(22, 10, 196, 74, 'night');
  r(25, 8, 190, 74, 'clay');
  r(27, 7, 186, 73, 'sand');
  for (let x of [26, 121]) {
    r(x, 5, 94, 72, 'burnt');
    r(x + 2, 4, 90, 70, 'chalk');
    r(x + 3, 4, 87, 68, 'paper');
    for (let i = 0; i < 8; i++) {
      let n = x + 8;
      while (n < x + 72) {
        let w = 5 + rnd(16);
        row(n, 15 + i * 7, w, 'burnt');
        r(n + w - 1, 13 + i * 7, 1, 3, 'earth');
        n += w + 3;
      }
    }
    row(x + 10, 8, 69, 'gold');
    row(x + 10, 68, 69, 'gold');
  }
  r(116, 5, 7, 71, 'peach');
  r(118, 4, 4, 73, 'burnt');
  r(59, 0, 6, 88, 'berry');
  r(60, 0, 4, 88, 'red');
  for (let y = 0; y < 88; y += 3) row(61, y, 2, 'pink');
  oval(121, 46, 41, 40, 'earth');
  for (let k = 0; k < 16; k++) {
    const a = (k * Math.PI) / 8;
    let x = 120 + Math.round(Math.cos(a) * 32),
      y = 43 + Math.round(Math.sin(a) * 32);
    oval(x, y, 8, 8, 'bank');
    oval(x - 1, y - 2, 7, 7, 'pool');
  }
  oval(120, 42, 35, 35, 'bank');
  oval(120, 41, 33, 33, 'blue');
  oval(120, 41, 31, 31, 'lake');
  oval(120, 41, 29, 29, 'bank');
  if (pos === 0) {
    g.palm(119, 61, 31, 0, 18, 'pool', 'blue', 'aqua', 'spray');
    row(107, 61, 27, 'blue');
  }
  if (pos === 1) {
    polygon(
      [
        [121, 19],
        [100, 41],
        [121, 41],
      ],
      'blue'
    );
    polygon(
      [
        [119, 23],
        [105, 39],
        [119, 39],
      ],
      'spray'
    );
    r(122, 18, 2, 26, 'aqua');
    polygon(
      [
        [125, 23],
        [125, 41],
        [138, 41],
      ],
      'aqua'
    );
    polygon(
      [
        [100, 43],
        [139, 43],
        [131, 49],
        [108, 49],
      ],
      'blue'
    );
    row(105, 44, 27, 'spray');
    for (let j of [0, 1]) {
      let v = 52 + j * 7;
      for (let x = -16; x <= 16; x++) {
        let y = v + Math.round(1.6 * Math.sin(x * 0.36));
        r(120 + x, y, 1, 3, j ? 'pool' : 'aqua');
        dot(120 + x, y, j ? 'blue' : 'spray');
      }
    }
  }
  if (pos === 2) {
    oval(120, 46, 15, 16, 'blue');
    oval(118, 46, 12, 16, 'pool');
    r(111, 25, 19, 13, 'blue');
    oval(120, 25, 12, 4, 'aqua');
    oval(120, 25, 9, 2, 'lake');
    row(106, 43, 29, 'aqua');
    row(106, 46, 29, 'spray');
    row(111, 60, 18, 'blue');
  }
  record('First impression in blue wax', 79, 1, 82, 86);
}
export function paintWax(plot, part, pos, take) {
  const g = chisels(studio(plot, 'library', take));
  g.r(0, 0, 240, 88, 'night');
  if (part) mould(g, pos);
  else boxes(g, pos);
}
