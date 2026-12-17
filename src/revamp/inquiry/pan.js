// Munira’s worktop from above. Slide a sheet under either pan, then
// borrow the impression from the old grip to shape a new one for Suad.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function worktop(g) {
  const { r, row, dot, textile, oval, rnd } = g;
  r(0, 0, 240, 88, 'ink');
  for (let y = -1; y < 88; y += 18) {
    r(0, y, 240, 17, y % 3 === 2 ? 'deep' : 'earth');
    row(0, y, 240, 'burnt');
    for (let i = 0; i < 30; i++) {
      const x = rnd(240),
        z = y + 2 + rnd(13);
      row(x, z, 3 + rnd(31), i % 4 ? 'deep' : 'burnt');
      dot(x - 2, z, 'peach');
    }
    for (const x of [6, 233]) {
      oval(x, y + 7, 2, 2, 'night');
      dot(x - 1, y + 6, 'sand');
    }
  }
  textile(-4, -4, 248, 18, 'pine', 'blue', 'sand');
  for (let x = 0; x < 242; x += 6) {
    r(x, 14, 2, 3, 'night');
    r(x, 13, 1, 3, 'spray');
  }
}
function bowl(g, x, y, base, pieces) {
  const { oval, row, dot } = g;
  oval(x + 1, y + 3, 12, 11, 'ink');
  oval(x, y + 1, 12, 11, 'clay');
  oval(x, y, 12, 11, 'chalk');
  oval(x, y, 10, 9, 'lake');
  oval(x, y, 9, 8, 'bank');
  oval(x, y + 1, 8, 7, base);
  for (let i = 0; i < 11; i++) {
    const q = x + Math.round(Math.sin(i) * 6),
      j = y + Math.round(Math.cos(i) * 5);
    oval(q, j, 1, 1, pieces);
    dot(q - 1, j, 'paper');
  }
  row(x - 3, y - 10, 5, 'white');
}
function brass(g, x, y, v = 2) {
  const { oval, dot } = g;
  oval(x, y + 1, v + 1, v + 1, 'ink');
  oval(x, y, v, v, 'saffron');
  oval(x - 1, y - 1, v - 1, v - 1, 'gold');
  dot(x - 1, y - 1, 'white');
}
function copper(g, x, y, z) {
  const { oval, line, row, r, dot } = g;
  oval(x + 2, y + 4, z + 1, z, 'ink');
  oval(x, y + 2, z + 1, z, 'clay');
  oval(x, y, z, z, 'sand');
  oval(x, y, z - 1, z - 1, 'peach');
  oval(x, y, z - 2, z - 2, 'berry');
  oval(x, y, z - 3, z - 3, 'earth');
  oval(x - 2, y - 2, z - 6, z - 6, 'plum');
  oval(x, y + 2, z - 5, z - 6, 'deep');
  oval(x, y + 2, z - 7, z - 8, 'burnt');
  oval(x + 1, y + 3, z - 8, z - 9, 'clay');
  for (let j = 0; j < 14; j++) {
    const a = j * 0.43,
      u = x + Math.round(Math.cos(a) * (z - 11)),
      v = y + 2 + Math.round(Math.sin(a) * (z - 12));
    r(u, v, 2, 1, j % 4 ? 'peach' : 'sand');
    dot(u + 1, v + 1, 'burnt');
  }
  line(x - z + 3, y - 12, x - 11, y - z + 3, 'paper', 2);
  row(x - 10, y - z + 1, 8, 'white');
  line(x + z - 3, y + 10, x + 10, y + z - 3, 'gold');
  row(x + 2, y + z - 1, 7, 'chalk');
  r(x - z + 6, y - 8, 2, 8, 'peach');
  r(x - z + 8, y - 8, 1, 4, 'chalk');
  dot(x - z + 4, y, 'gold');
}
function outline(g, pos) {
  const { r, oval, row, line, dot, record } = g;
  worktop(g);
  bowl(g, 29, 7, 'berry', 'red');
  bowl(g, 63, 5, 'saffron', 'gold');
  bowl(g, 213, 7, 'leaf', 'lime');
  const u = [5, 61, 117][pos];
  r(u + 3, 22, 114, 65, 'night');
  r(u, 19, 114, 65, 'sand');
  r(u + 1, 20, 112, 63, 'chalk');
  r(u + 1, 20, 111, 61, 'paper');
  row(u + 2, 22, 108, 'sand');
  row(u + 2, 78, 108, 'sand');
  for (let x of [u + 3, u + 109]) for (let y of [22, 78]) oval(x, y, 2, 2, 'peach');
  const c = u + 34;
  oval(c, 50, 27, 27, 'earth');
  oval(c, 50, 26, 26, 'paper');
  r(c + 26, 42, 46, 16, 'earth');
  r(c + 25, 43, 46, 14, 'paper');
  for (const y of [42, 57]) row(c + 59, y, 8, 'burnt');
  for (const x of [c + 31, c + 39]) oval(x, 50, 2, 2, 'earth');
  record('Sliding drawing', u, 19, 114, 65);
  for (const i of [0, 1]) {
    const x = i ? 151 : 39,
      w = i ? 29 : 44;
    copper(g, x, 50, i ? 21 : 25);
    r(x + 19, 45, w + 8, 16, 'ink');
    r(x + 18, 44, w + 6, 12, 'berry');
    r(x + 18, 44, 17, 12, 'peach');
    row(x + 18, 44, 16, 'paper');
    r(x + 23, 45, w + 2, 11, 'burnt');
    row(x + 23, 45, w + 2, 'gold');
    row(x + 23, 47, w + 2, 'peach');
    row(x + 25, 54, w - 2, 'earth');
    oval(x + 24 + w, 50, 5, 6, 'deep');
    oval(x + 24 + w, 49, 4, 5, 'clay');
    row(x + 23 + w, 45, 3, 'sand');
    brass(g, x + 31, 50);
    brass(g, x + (i ? 45 : 38), i ? 50 : 49);
    if (i) {
      line(x + 42, 55, x + 47, 52, 'ink');
      line(x + 47, 52, x + 51, 54, 'ink');
      dot(x + 47, 51, 'peach');
    } else {
      oval(x + 55, 47, 7, 3, 'earth');
      row(x + 51, 49, 9, 'sand');
      row(x + 52, 44, 6, 'peach');
    }
    record(i ? 'Split short grip' : 'Two close holes', x + 23, 44, w + 5, 13);
  }
}
function grip(g, x, offset, old) {
  const { oval, line, row, r, record } = g;
  const shades = old
    ? ['berry', 'burnt', 'clay', 'peach', 'sand']
    : ['earth', 'clay', 'peach', 'sand', 'chalk'];
  copper(g, x, -8, 34);
  r(x - 17, 12, 37, 61, 'ink');
  oval(x + 2, 73, 18, 12, 'ink');
  r(x - 16, 9, 33, 63, shades[0]);
  oval(x, 72, 16, 11, shades[0]);
  oval(x - 1, 70, 15, 10, shades[2]);
  r(x - 16, 8, 30, 63, shades[2]);
  r(x - 15, 9, 5, 58, shades[3]);
  r(x - 14, 8, 1, 50, shades[4]);
  r(x + 11, 10, 3, 58, shades[1]);
  for (const dx of [-8, -3, 7]) {
    line(x + dx, 26, x + dx + 2, 43, shades[1]);
    line(x + dx + 2, 43, x + dx - 1, 72, shades[1]);
  }
  r(x - 17, 11, 34, 8, 'deep');
  r(x - 17, 11, 33, 5, 'saffron');
  row(x - 17, 11, 33, 'paper');
  r(x - 12, 12, 8, 4, 'gold');
  r(x - 10, 12, 2, 4, 'white');
  r(x + 11, 12, 4, 4, 'burnt');
  brass(g, x + 2, 24, 3);
  brass(g, x - 1, 34, 3);
  const u = x + offset;
  oval(u, 58, 9, 14, shades[4]);
  oval(u, 57, 9, 14, 'earth');
  oval(u, 55, 8, 12, 'deep');
  oval(u, 58, 7, 10, 'burnt');
  oval(u, 61, 6, 8, 'clay');
  line(u - 4, 61, u - 2, 65, 'peach');
  row(u - 2, 68, 5, 'sand');
  record(old ? 'Munira’s thumb' : 'Suad’s thumb', u - 9, 43, 19, 30);
}
function carving(g, pos) {
  const { oval, row, r, line, dot, rnd, textile } = g;
  worktop(g);
  textile(-3, -3, 99, 94, 'bank', 'blue', 'aqua');
  bowl(g, 7, 11, 'clay', 'peach');
  for (let i = 0; i < 23; i++) {
    const x = 100 + rnd(134),
      y = 21 + rnd(62);
    row(x + 1, y + 1, 6, 'night');
    r(x, y - 3, 3, 4, 'peach');
    row(x, y - 3, 3, 'chalk');
    dot(x - 1, y - 2, 'sand');
    row(x + 2, y, 4, 'gold');
  }
  grip(g, 47, -7, true);
  grip(g, 167, (pos - 1) * 7, false);
  // A wet clay impression and an offcut on the worktop.
  oval(108, 55, 13, 21, 'ink');
  oval(107, 52, 13, 21, 'clay');
  oval(106, 52, 12, 19, 'peach');
  oval(106, 53, 10, 17, 'burnt');
  oval(105, 52, 9, 15, 'sand');
  oval(103, 50, 7, 13, 'chalk');
  line(100, 43, 99, 53, 'paper', 2);
  row(103, 39, 4, 'paper');
  line(229, 38, 213, 69, 'ink', 7);
  line(229, 37, 213, 67, 'burnt', 7);
  line(229, 37, 213, 67, 'peach', 4);
  line(229, 37, 213, 67, 'chalk');
  line(216, 55, 226, 60, 'deep', 3);
  line(216, 54, 226, 59, 'gold');
}
export function paintPan(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  if (part) carving(g, pos);
  else outline(g, pos);
}
