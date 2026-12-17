// A single afternoon at three hours and the river on Rafi’s repaired sheet.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function book(g, x, y) {
  const { row, line, dot, r, record } = g;
  r(x - 10, y - 3, 21, 5, 'ink');
  for (const s of [-1, 1]) {
    for (let a = 0; a < 9; a++) {
      const b = Math.round(Math.sqrt(a + 1));
      r(x + s * (a + 1), y - 3 - b, 1, 4, 'paper');
      dot(x + s * (a + 1), y + 1 - b, 'sand');
    }
    line(x + s * 3, y - 4, x + s * 7, y - 5, 'clay');
  }
  row(x - 1, y, 3, 'gold');
  record('Open book', x - 11, y - 6, 23, 8);
}
function bench(g, x, y, busy) {
  const { r, line, row, record } = g;
  r(x - 25, y - 2, 57, 4, 'clay');
  for (const d of [-21, 18]) {
    r(x + d, y - 12, 5, 13, 'deep');
    r(x + d, y - 11, 2, 11, 'burnt');
  }
  r(x - 27, y - 14, 55, 7, 'ink');
  r(x - 26, y - 13, 53, 4, 'burnt');
  r(x - 26, y - 14, 53, 3, 'peach');
  row(x - 26, y - 14, 52, 'chalk');
  row(x - 24, y - 10, 48, 'clay');
  if (busy) {
    r(x - 14, y - 27, 27, 13, 'deep');
    r(x - 13, y - 27, 21, 11, 'earth');
    r(x - 12, y - 26, 19, 9, 'clay');
    for (let v = 0; v < 3; v++) row(x - 12, y - 26 + 3 * v, 19, 'saffron');
    r(x - 3, y - 24, 3, 3, 'gold');
    r(x - 14, y - 35, 26, 9, 'ink');
    r(x - 13, y - 34, 24, 7, 'burnt');
    r(x - 12, y - 33, 21, 5, 'earth');
    row(x - 12, y - 33, 21, 'peach');
    line(x - 3, y - 35, x - 3, y - 37, 'deep');
    line(x + 2, y - 35, x + 2, y - 37, 'deep');
    row(x - 3, y - 37, 6, 'gold');
    record('Box-making lesson', x - 14, y - 37, 28, 24);
  }
  record('Long table', x - 27, y - 14, 55, 15);
}
function midday(g, pos) {
  const { r, row, rnd, oval, ridge, sky, line, dot, plant, palm, arch, record, polygon } = g;
  sky(42);
  const u = [64, 119, 175][pos],
    v = [23, 11, 23][pos];
  oval(u, v, 9, 9, 'chalk');
  oval(u, v, 7, 7, 'paper');
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    line(
      u + Math.cos(ang) * 11,
      v + Math.sin(ang) * 11,
      u + Math.cos(ang) * 13,
      v + Math.sin(ang) * 13,
      'chalk'
    );
  }
  ridge(
    47,
    [
      [0, 24],
      [33, 32],
      [66, 38],
      [99, 28],
      [151, 40],
      [199, 32],
      [240, 25],
    ],
    'far',
    'cloud'
  );
  for (let x = 0; x < 244; x += 13) {
    const h = 8 + rnd(10);
    r(x, 50 - h, 16, h + 9, 'clay');
    r(x + 3, 50 - h, 11, h + 8, 'peach');
    row(x - 1, 49 - h, 16, 'sand');
    for (let k = 0; k < 2; k++) r(x + 4 + 5 * k, 52 - h, 2, 3, 'earth');
  }
  r(0, 50, 240, 38, 'sand');
  for (let i = 0; i < 90; i++) row(rnd(240), 51 + rnd(38), rnd(6) + 1, i % 2 ? 'chalk' : 'peach');
  for (let i = 0; i < 25; i++) plant(rnd(240), 53 + rnd(3), 7, 'cedar', 'leaf', i % 5 === 0);
  for (const x of [27, 210]) {
    const reading = x < 120;
    r(x - 22, 21, 45, 41, 'earth');
    r(x - 21, 20, 42, 39, 'peach');
    r(x - 20, 21, 39, 36, 'clay');
    arch(x, 32, 13, 28, 'earth');
    arch(x, 34, 12, 26, 'ink');
    arch(x, 36, 10, 24, reading ? 'pine' : 'plum');
    r(x - 24, 19, 49, 4, 'deep');
    r(x - 23, 17, 47, 4, 'sand');
    row(x - 23, 17, 47, 'paper');
    for (let i = 0; i < 5; i++) {
      r(x - 21 + 9 * i, 11, 6, 7, 'peach');
      row(x - 21 + 9 * i, 11, 6, 'chalk');
    }
    r(x - 16, 19, 32, 13, 'ink');
    r(x - 15, 20, 30, 11, reading ? 'lake' : 'red');
    row(x - 14, 20, 27, 'gold');
    if (reading) book(g, x, 29);
    else {
      r(x - 7, 23, 15, 7, 'earth');
      r(x - 6, 24, 13, 5, 'clay');
      row(x - 7, 23, 15, 'gold');
      r(x - 1, 25, 3, 2, 'sand');
    }
    r(x - 13, 59, 26, 5, 'earth');
    row(x - 13, 59, 26, 'sand');
    row(x - 12, 60, 23, 'peach');
    for (const d of [-18, 16]) {
      r(x + d, 34, 2, 23, 'peach');
      row(x + d - 1, 34, 4, 'chalk');
      row(x + d - 1, 55, 4, 'sand');
    }
    record(reading ? 'Writing school' : 'Carpenter’s workshop', x - 23, 11, 46, 50);
  }
  palm(78, 54, 21, 9, 13, 'earth', 'pine', 'cedar', 'leaf');
  for (let i = 0; i < 2; i++) {
    const a = i ? 48 : 9,
      b = i ? 70 : 65;
    g.textile(a, b, 28, 10, 'pine', 'gold', 'pool');
    r(a + 2, b + 2, 24, 6, 'lake');
  }
  if (pos === 0) {
    book(g, 23, 72);
    book(g, 62, 77);
    bench(g, 198, 77, false);
  } else {
    r(13, 67, 17, 5, 'deep');
    row(13, 67, 17, 'peach');
    row(13, 69, 17, 'clay');
    book(g, 62, 77);
    r(18, 66, 17, 5, 'burnt');
    row(18, 67, 17, 'paper');
    row(18, 69, 17, 'chalk');
    if (pos === 1) bench(g, 198, 77, true);
    else bench(g, 111, 81, false);
  }
  const x = pos === 2 ? 160 : 118,
    y = pos === 2 ? 63 : 64;
  oval(x, y, 20, 4, 'earth');
  oval(x, y - 2, 20, 4, 'chalk');
  oval(x, y - 1, 15, 2, 'sand');
  const d = [19, 0, -19][pos];
  line(x, y, x + d, y, 'burnt', 2);
  r(x - 1, y - 15, 3, 16, 'deep');
  r(x, y - 14, 1, 13, 'gold');
  dot(x, y - 15, 'chalk');
  record('Length of the shadow', x - 20, y - 15, 41, 20);
  for (const x of [-1, 228]) {
    polygon(
      [
        [x, 88],
        [x + 4, 68],
        [x + 9, 79],
        [x + 19, 63],
        [x + 16, 88],
      ],
      'pine'
    );
    plant(x + 5, 84, 13, 'cedar', 'pear', true);
  }
  record('Sun', u - 9, v - 9, 19, 19);
}
function village(g, x, y, dir) {
  const { r, row, dot, record } = g;
  for (let i = 0; i < 3; i++) {
    const u = x + (i - 1) * 6,
      v = y + (i % 2) * 3;
    r(u - 4, v - 8, 9, 9, 'earth');
    r(u - 3, v - 7, 6, 7, dir ? 'peach' : 'sand');
    row(u - 3, v - 8, 7, 'burnt');
    r(u - 2, v - 4, 2, 4, 'deep');
    dot(u + 1, v - 5, 'bank');
    dot(u + 1, v - 4, 'pool');
  }
  record('Village', x - 10, y - 8, 21, 12);
}
function river(g, pos) {
  const { r, row, polygon, line, rnd, dot, oval, record } = g;
  r(0, 0, 240, 88, 'earth');
  for (let i = 0; i < 10; i++) {
    row(0, 8 * i, 240, 'clay');
    row(0, 8 * i + 1, 240, 'burnt');
    row(rnd(120), 8 * i + 2, rnd(30) + 20, 'peach');
  }
  r(13, 7, 217, 78, 'ink');
  r(10, 4, 215, 77, 'sand');
  r(12, 6, 211, 72, 'paper');
  for (let i = 0; i < 180; i++) row(16 + rnd(202), 7 + rnd(70), rnd(6) + 1, 'chalk');
  for (const x of [11, 224]) {
    r(x - 4, 3, 9, 80, 'burnt');
    r(x - 4, 3, 7, 79, 'gold');
    r(x - 3, 4, 4, 78, 'sand');
    r(x - 3, 5, 2, 75, 'paper');
    for (const y of [2, 79]) {
      r(x - 6, y, 13, 5, 'berry');
      row(x - 5, y, 11, 'pink');
      row(x - 5, y + 3, 11, 'clay');
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = 37 + i * 16,
      v = 36 - (i % 2) * 10;
    polygon(
      [
        [x - 15, v],
        [x, v - 17],
        [x + 14, v],
      ],
      'burnt'
    );
    polygon(
      [
        [x - 14, v - 1],
        [x, v - 17],
        [x - 1, v - 2],
      ],
      'clay'
    );
    polygon(
      [
        [x - 6, v - 11],
        [x, v - 17],
        [x + 5, v - 11],
        [x, v - 13],
        [x - 2, v - 10],
      ],
      'frost'
    );
  }
  const pts = [
    [37, 38],
    [47, 55],
    [71, 60],
    [93, 48],
    [104, 31],
    [132, 37],
    [141, 57],
    [166, 53],
    [171, 45],
    [191, 44],
    [210, 50],
  ];
  for (let k = 0; k < 3; k++)
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = pts[i - 1],
        [x, y] = pts[i];
      line(a + k - 5, b + k - 5, x + k - 5, y + k - 5, ['bank', 'pool', 'blue'][k], 11 - k * 2);
    }
  for (let p = 0; p < 69; p++) {
    const x = 199 + Math.floor(Math.sin(p / 7) * 5);
    row(x, p + 9, 219 - x, 'lake');
    row(x + 1, p + 9, 217 - x, 'pool');
    if (p % 6 === 0) row(x + 2 + rnd(7), p + 9, 7, 'aqua');
  }
  for (let i = 0; i < 9; i++) row(197 + rnd(14), 25 + rnd(32), 3, 'blue');
  for (let i = 0; i < 4; i++) {
    const [x, y] = [
      [68, 40],
      [118, 64],
      [145, 23],
      [179, 66],
    ][i];
    village(g, x, y, i % 2);
  }
  for (let i = 0; i < 26; i++) {
    const x = 22 + rnd(12),
      y = 42 + rnd(32);
    if (i % 4 === 0) g.plant(x, y, 3, 'cedar', 'pear');
  }
  r(189, 7, 2, 70, 'sand');
  for (let i = 0; i < 12; i++) {
    row(186, 10 + i * 6, 8, 'earth');
    dot(186, 10 + i * 6, 'burnt');
  }
  const [x, y] = [
    [70, 59],
    [38, 39],
    [202, 46],
  ][pos];
  line(x, y, 226, 73, 'bank');
  line(x, y + 1, 227, 74, 'aqua');
  oval(x + 1, y + 3, 13, 4, 'lake');
  polygon(
    [
      [x - 15, y - 8],
      [x + 15, y - 8],
      [x + 9, y + 2],
      [x - 8, y + 2],
    ],
    'ink'
  );
  polygon(
    [
      [x - 13, y - 7],
      [x + 13, y - 7],
      [x + 8, y + 1],
      [x - 7, y + 1],
    ],
    'red'
  );
  polygon(
    [
      [x - 10, y - 7],
      [x, y - 22],
      [x + 8, y - 7],
    ],
    'saffron'
  );
  polygon(
    [
      [x - 9, y - 7],
      [x, y - 21],
      [x + 3, y - 7],
    ],
    'paper'
  );
  row(x - 13, y - 7, 27, 'gold');
  row(x - 9, y, 18, 'peach');
  record('Rafi’s paper boat', x - 15, y - 22, 31, 26);
}
export function paintPromise(plot, part, pos, take) {
  const g = chisels(studio(plot, !part && pos === 2 ? 'palace' : 'oasis', take));
  if (part) river(g, pos);
  else midday(g, pos);
}
