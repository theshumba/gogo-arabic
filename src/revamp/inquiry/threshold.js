// Two reconstructions of Hind's delivery. Each short notch on the gauge
// is one finger. The last riser adds two notches to the first four.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function workshop(g) {
  const { r, row, dot, oval, sky, arch, strata, rnd } = g;
  sky(60, 30);
  oval(86, 14, 8, 8, 'chalk');
  oval(89, 12, 7, 7, 'mid');
  for (let x = 0; x < 215; ) {
    const w = 10 + rnd(16),
      y = 35 + rnd(17);
    r(x, y, w, 25, 'far');
    r(x + w - 5, y, 5, 25, 'rock');
    row(x, y, w, 'haze');
    for (let a = x + 2; a < x + w - 6; a += 4) r(a, y + 3, 1, 3, rnd(3) ? 'rock' : 'gold');
    x += w + 1;
  }
  for (const [x, y] of [
    [55, 24],
    [129, 30],
    [145, 23],
  ]) {
    oval(x, y, 9, 8, 'steep');
    oval(x - 2, y, 6, 7, 'cedar');
    r(x, y - 11, 1, 6, 'sand');
    dot(x, y - 11, 'white');
    row(x - 5, y - 5, 2, 'chalk');
    r(x - 10, y, 20, 28, 'rock');
    r(x - 9, y + 1, 14, 28, 'far');
    row(x - 11, y, 22, 'peach');
    row(x - 10, y + 1, 20, 'chalk');
    for (let a = -7; a <= 6; a += 5) arch(x + a, y + 4, 1, 8, 'steep');
  }
  for (const x of [6, 29, 165, 220]) {
    r(x - 12, -1, 24, 68, 'deep');
    r(x - 10, 0, 5, 63, 'earth');
    r(x - 6, 0, 2, 65, 'clay');
    r(x + 5, 0, 3, 65, 'plum');
    for (const y of [1, 6, 52, 58]) {
      r(x - 13, y, 26, 5, 'night');
      r(x - 13, y, 25, 3, 'burnt');
      row(x - 13, y, 22, 'sand');
      row(x - 9, y, 6, 'chalk');
      for (let j = 0; j < 5; j++) dot(x - 9 + j * 4, y + 2, 'gold');
    }
  }
  r(0, 60, 240, 28, 'plum');
  r(0, 61, 240, 21, 'burnt');
  strata(0, 62, 239, 18, 'earth', 'clay', 125);
  for (const [y, c] of [
    [60, 'peach'],
    [62, 'deep'],
    [78, 'peach'],
    [80, 'clay'],
    [81, 'deep'],
    [82, 'plum'],
    [84, 'night'],
  ])
    row(0, y, 240, c);
  for (let i = 0; i < 240; i += 12) {
    row(i, 83, 9, 'earth');
    dot(i + 4, 83, 'chalk');
    row(i - 2, 85, 4, 'plum');
  }
  r(49, 0, 1, 7, 'deep');
  g.lamp(49, 0, 6);
  g.plant(15, 63, 13, 'forest', 'leaf', true);
  g.plant(234, 65, 17, 'forest', 'pear', true);
}

function stairs(g, pos) {
  const { r, row, polygon, dot, oval, record, strata } = g;
  workshop(g);
  // The left edge of each yellow slab is the actual measuring edge.
  oval(144, 73, 93, 5, 'night');
  for (const [x, y, h] of [
    [52, 60, 12],
    [94, 48, 12],
    [136, 30, 18],
  ]) {
    r(x, y, 206 - x, h + 1, 'night');
    r(x + 1, y + 1, 204 - x, h - 1, 'sand');
    r(x + 1, y + 3, 204 - x, h - 3, 'peach');
    r(x + 1, y + h - 2, 204 - x, 2, 'clay');
    r(x + 2, y + 2, 2, h - 4, 'chalk');
    row(x, y, 207 - x, 'chalk');
    row(x + 1, y + 1, 205 - x, 'paper');
    r(x + 42, y + 2, 164 - x, h - 3, 'burnt');
    strata(x + 5, y + 3, 33, h - 6, 'clay', 'sand', 11);
    for (let i = x + 52; i < 199; i += 22) {
      r(i, y + 2, 1, h - 3, 'earth');
      r(i + 1, y + 2, 1, h - 3, 'clay');
    }
    record('Stone rise', x, y, 42, h);
  }
  for (const [x, y] of [
    [166, 34],
    [187, 34],
    [117, 51],
    [151, 51],
    [93, 63],
    [132, 63],
    [168, 63],
  ]) {
    row(x, y, 6, 'clay');
    row(x - 3, y + 1, 5, 'earth');
    dot(x + 5, y + 2, 'peach');
  }
  // A carpenter's rule carried from step to step. Four black bands,
  // then two bands picked out in blue above the red datum.
  const x = [52, 94, 136][pos] - 14,
    base = [72, 60, 48][pos];
  r(x, base - 24, 12, 25, 'ink');
  r(x + 1, base - 23, 10, 23, 'paper');
  r(x + 1, base - 23, 2, 23, 'gold');
  r(x + 2, base - 21, 8, 2, 'sand');
  for (let j = 0; j < 7; j++) row(x + 5, base - j * 3, 9, j === 4 ? 'red' : j > 4 ? 'bank' : 'ink');
  row(x + 1, base - 12, 12, 'red');
  for (let j = 0; j < 6; j++) r(x + 2, base - 3 - j * 3, 2, 2, j > 3 ? 'pool' : 'burnt');
  r(x - 1, base, 15, 2, 'night');
  row(x - 1, base, 14, 'gold');
  polygon(
    [
      [x + 1, base - 33],
      [x + 11, base - 33],
      [x + 6, base - 26],
    ],
    'deep'
  );
  polygon(
    [
      [x + 3, base - 32],
      [x + 9, base - 32],
      [x + 6, base - 28],
    ],
    'chalk'
  );
  record('Gauge with a red mark at four', x - 1, base - 24, 15, 26);
}

function handle(g, pos) {
  const { r, row, oval, polygon, line, dot, record, strata } = g;
  workshop(g);
  oval(120, 72, 88, 6, 'night');
  // Lid, hoop, and the drop Hind paints under each name.
  r(44, 22, 152, 50, 'ink');
  r(46, 24, 148, 46, 'burnt');
  for (let b = 26; b <= 60; b += 8) {
    r(49, b, 142, 6, 'clay');
    row(47, b + 6, 146, 'earth');
    strata(50, b + 1, 138, 4, 'burnt', 'peach', 11);
  }
  for (const x of [50, 182]) {
    r(x, 23, 8, 47, 'night');
    r(x + 1, 24, 5, 46, 'earth');
    r(x + 1, 24, 1, 46, 'gold');
    for (const y of [30, 44, 59, 66]) {
      r(x + 2, y, 3, 3, 'deep');
      dot(x + 2, y, 'paper');
      dot(x + 3, y + 1, 'sand');
    }
  }
  r(41, 18, 158, 8, 'ink');
  r(42, 19, 156, 5, 'earth');
  row(42, 19, 155, 'sand');
  row(43, 20, 155, 'peach');
  row(44, 25, 152, 'night');
  row(48, 57, 144, 'deep');
  row(48, 58, 144, 'chalk');
  oval(120, 43, 13, 12, 'night');
  oval(120, 42, 12, 11, 'warm');
  oval(120, 41, 10, 9, 'gold');
  oval(120, 42, 8, 7, 'berry');
  oval(120, 44, 7, 5, 'clay');
  row(115, 33, 6, 'paper');
  dot(112, 35, 'white');
  polygon(
    [
      [120, 52],
      [114, 61],
      [126, 61],
    ],
    'bank'
  );
  oval(120, 61, 5, 4, 'bank');
  oval(120, 61, 3, 3, 'pool');
  row(118, 60, 2, 'white');
  record('Ring and drop on the lid', 106, 29, 28, 37);
  for (const d of [-1, 1]) {
    const x = 120 + 51 * d,
      y = 41;
    const u = x + d * [28, 17, -26][pos],
      v = [41, 20, 41][pos];
    line(x - 2, y - 3, u - 2, v - 3, 'ink', 8);
    line(x - 1, y - 2, u - 1, v - 2, 'earth', 6);
    line(x, y - 1, u, v - 1, 'sand', 3);
    oval(u, v, 6, 6, 'night');
    oval(u, v - 1, 5, 4, 'peach');
    row(u - 3, v - 4, 6, 'chalk');
    if (d === 1 && pos !== 2) {
      const a = u + 1,
        b = v + 1;
      r(a - 1, b - 10, 23, 21, 'night');
      r(a, b - 9, 21, 18, 'pool');
      r(a + 1, b - 8, 19, 15, 'spray');
      for (const [j, m] of [
        [-5, 14],
        [-1, 11],
        [3, 15],
      ]) {
        row(a + 18 - m, b + j, m, j === 3 ? 'berry' : 'bank');
        dot(a + 2, b + j, 'lake');
      }
      polygon(
        [
          [a + 15, b - 9],
          [a + 20, b - 9],
          [a + 20, b - 4],
        ],
        'blue'
      );
      record('Pass with an extra line', a, b - 9, 21, 18);
    }
    if (pos === 2) {
      r(u - 3, v - 4, 7, 9, 'deep');
      r(u - 2, v - 3, 5, 6, 'burnt');
      row(u - 2, v - 3, 5, 'chalk');
    }
    oval(x, y, 7, 7, 'ink');
    oval(x, y - 1, 6, 5, 'saffron');
    oval(x - 1, y - 1, 4, 4, 'chalk');
    line(x - 3, y, x + 1, y - 3, 'burnt', 2);
    record(
      d === 1 ? 'Turning handle' : 'Second handle',
      Math.min(x, u) - 6,
      Math.min(y, v) - 6,
      Math.abs(u - x) + 13,
      Math.abs(y - v) + 13
    );
  }
}
export function paintThreshold(plot, part, pos, take) {
  const g = chisels(studio(plot, 'library', take));
  if (part) handle(g, pos);
  else stairs(g, pos);
}
