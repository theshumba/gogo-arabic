// Light on the school tablet. The tiny quayside is a pupil's working toy.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function highRoom(g, night) {
  const { sky, oval, r, row, line, rnd, dot, polygon } = g;
  sky(35, night ? 45 : 0);
  if (night) {
    oval(173, 11, 6, 6, 'paper');
    oval(176, 9, 5, 5, 'sky');
  } else oval(160, 17, 9, 9, 'paper');
  for (let layer = 0; layer < 2; layer++)
    for (let x = 1; x < 240; ) {
      const w = 6 + rnd(11),
        y = 29 + layer * 6 - rnd(11);
      const c = layer ? 'rock' : 'far';
      r(x, y, w, 46 - y, c);
      if (rnd(3) === 1) {
        oval(x + Math.floor(w / 2), y, Math.floor(w / 2) - 1, 4, c);
        line(x + w / 2, y - 3, x + w / 2, y - 7, c);
        dot(x + w / 2, y - 7, 'gold');
      } else row(x - 1, y, w + 2, night ? 'steep' : 'haze');
      for (let j = 1; j < w - 1; j += 4)
        if (rnd(4)) r(x + j, y + 3, 2, 3, rnd(3) ? 'steep' : night ? 'gold' : 'chalk');
      x += w;
    }
  r(0, 36, 240, 12, 'bank');
  for (let i = 0; i < 90; i++) row(rnd(240), 37 + rnd(7), 2 + rnd(9), night ? 'pool' : 'blue');
  for (const x of [0, 48, 192, 239]) {
    r(x - 5, 0, 11, 44, 'night');
    r(x - 3, 0, 7, 43, 'earth');
    r(x + 2, 0, 1, 41, 'peach');
    for (const y of [0, 6, 34, 36, 40]) {
      r(x - 7, y, 15, 3, 'deep');
      row(x - 7, y, 15, 'burnt');
      row(x - 6, y, 9, 'sand');
    }
  }
  for (const i of [0, 1]) {
    const x = i ? 199 : 6;
    r(x, 0, 36, 43, 'ink');
    for (let j = 0; j < 3; j++) {
      const b = 12 + j * 14;
      for (let u = x + 2; u < x + 33; u += 4) {
        const h = rnd(6) + 5;
        r(u, b - h, 3, h, ['pine', 'berry', 'earth', 'plum', 'lake'][rnd(5)]);
        row(u, b - h + 1, 3, 'sand');
        row(u, b - 2, 2, 'peach');
      }
      r(x, b, 36, 3, 'deep');
      row(x, b, 36, 'burnt');
    }
    const a = i ? 186 : 54,
      s = i ? -1 : 1;
    polygon(
      [
        [a, 0],
        [a + s * 27, 0],
        [a + s * 13, 12],
        [a + s * 5, 24],
        [a + s * 15, 42],
        [a, 42],
      ],
      'berry'
    );
    for (let k = 2; k < 15; k += 4) line(a + s * k, 0, a + s, 23, 'warm');
    line(a, 23, a + 6 * s, 23, 'gold', 2);
    line(a + 5 * s, 23, a + s * 9, 35, 'saffron');
    oval(a + 9 * s, 35, 1, 2, 'gold');
  }
  r(0, 42, 240, 46, 'deep');
  for (let j = 0; j < 6; j++) {
    const y = 42 + j * 8;
    r(0, y, 240, 7, j % 2 ? 'earth' : 'burnt');
    row(0, y, 240, 'clay');
    for (let k = 0; k < 13; k++)
      row(rnd(240), y + 1 + rnd(6), 3 + rnd(19), rnd(2) ? 'earth' : 'burnt');
  }
}
function tablet(g, pos) {
  highRoom(g, true);
  const { r, oval, row, line, record, polygon } = g;
  g.textile(0, 47, 56, 34, 'berry', 'warm', 'sand');
  g.textile(186, 47, 54, 34, 'pine', 'pool', 'aqua');
  // The unused book, brass corner pieces, ship and page edges.
  r(19, 52, 31, 27, 'night');
  r(18, 49, 31, 28, 'bank');
  r(17, 46, 31, 29, 'ink');
  for (let i = 0; i < 4; i++) row(18, 72 + i, 29, i % 2 ? 'chalk' : 'sand');
  r(16, 44, 32, 28, 'bank');
  r(20, 45, 27, 26, 'pool');
  r(22, 47, 23, 22, 'bank');
  for (const x of [21, 43]) for (const y of [46, 67]) r(x, y, 3, 3, 'gold');
  line(34, 51, 34, 62, 'gold');
  polygon(
    [
      [33, 52],
      [33, 61],
      [25, 61],
    ],
    'chalk'
  );
  polygon(
    [
      [35, 52],
      [41, 60],
      [35, 60],
    ],
    'gold'
  );
  row(25, 62, 17, 'sand');
  row(27, 63, 13, 'saffron');
  row(30, 64, 10, 'blue');
  record('The empty book', 16, 44, 34, 35);
  oval(130, 77, 55, 5, 'night');
  r(77, 44, 105, 35, 'ink');
  r(76, 41, 105, 35, 'deep');
  r(77, 42, 102, 32, 'burnt');
  row(77, 42, 102, 'sand');
  r(80, 45, 95, 26, 'earth');
  r(81, 46, 93, 24, 'saffron');
  const side = pos === 1;
  for (let i = 0; i < 6; i++) {
    const x = 82 + i * 15;
    r(
      x,
      47,
      15,
      22,
      side ? ['paper', 'chalk', 'gold', 'gold', 'sand', 'peach'][i] : pos === 0 ? 'gold' : 'sand'
    );
  }
  r(172, 47, 1, 22, side ? 'burnt' : 'sand');
  for (let x of [78, 177]) for (let y of [43, 72]) r(x, y, 2, 2, 'gold');
  oval(87, 57, 3, 3, 'earth');
  oval(88, 57, 2, 2, 'deep');
  row(86, 60, 4, 'chalk');
  if (side) {
    for (const points of [
      [
        [92, 59],
        [103, 61],
        [108, 58],
        [108, 53],
      ],
      [
        [111, 64],
        [118, 63],
        [121, 58],
        [135, 58],
        [138, 55],
      ],
      [
        [143, 51],
        [143, 59],
        [153, 60],
        [158, 57],
        [162, 57],
        [164, 53],
      ],
    ]) {
      for (let j = 1; j < points.length; j++) {
        let [x, y] = points[j - 1],
          [u, v] = points[j];
        line(x, y + 1, u, v + 1, 'paper', 2);
        line(x, y, u, v, 'earth');
      }
    }
    row(123, 52, 3, 'earth');
    row(131, 52, 2, 'burnt');
    row(151, 64, 2, 'earth');
    record('Shadows in the grooves beside the hole', 91, 50, 75, 17);
  }
  record('Wax tablet', 76, 41, 106, 38);
  for (let j = 0; j < 2; j++) {
    let x = 188 + j * 4,
      y = 70 + j * 6;
    line(x, y + 1, x + 30, y - 14, 'night', 3);
    line(x, y, x + 30, y - 15, j ? 'peach' : 'sand', 2);
    line(x, y, x + 5, y - 2, 'chalk', 3);
    line(x + 29, y - 15, x + 33, y - 17, 'ink');
  }
  const [x, y] = [
    [128, 23],
    [64, 55],
    [211, 34],
  ][pos];
  if (pos === 0) {
    line(x, 0, x, y, 'night', 2);
    line(x, y - 9, x - 7, y + 4, 'deep');
    line(x, y - 9, x + 7, y + 4, 'deep');
    for (let j = 0; j < 3; j++) r(x - 1, 1 + j * 4, 3, 2, 'gold');
  } else {
    oval(x + 1, y + 10, 10, 3, 'night');
    r(x - 2, y, 5, 10, 'deep');
    r(x - 1, y, 2, 10, 'saffron');
    oval(x, y + 9, 7, 1, 'gold');
  }
  oval(x, y - 1, 8, 10, 'burnt');
  oval(x, y - 1, 6, 8, 'flame');
  oval(x, y - 2, 4, 6, 'gold');
  polygon(
    [
      [x - 3, y + 3],
      [x - 3, y - 2],
      [x + 1, y - 10],
      [x + 1, y - 3],
      [x + 3, y],
      [x + 2, y + 3],
    ],
    'white'
  );
  for (let j = 0; j < 6; j++)
    row(
      x - 10 + j,
      y + 3 + j,
      21 - 2 * j,
      ['deep', 'gold', 'saffron', 'burnt', 'earth', 'night'][j]
    );
  row(x - 6, y + 5, 4, 'paper');
  record('Movable oil lamp', x - 10, y - 11, 21, 23);
}
function boat(g, x, i) {
  const { r, oval, row, line, polygon, record } = g;
  oval(x + 3, 60, 23, 3, 'bank');
  line(x - 2, 16, x - 2, 55, 'deep', 2);
  line(x - 1, 17, x - 1, 49, 'sand');
  line(x - 2, 22, x - 22, 51, 'earth');
  line(x - 1, 19, x + 23, 52, 'deep');
  let [c, shade, light] = [
    ['paper', 'sand', 'white'],
    ['warm', 'red', 'pink'],
    ['pool', 'bank', 'aqua'],
  ][i];
  polygon(
    [
      [x, 19],
      [x + 20, 48],
      [x, 45],
    ],
    'night'
  );
  polygon(
    [
      [x, 21],
      [x + 18, 46],
      [x, 44],
    ],
    c
  );
  polygon(
    [
      [x, 21],
      [x + 14, 44],
      [x + 18, 46],
    ],
    shade
  );
  polygon(
    [
      [x - 4, 23],
      [x - 4, 46],
      [x - 18, 47],
    ],
    shade
  );
  polygon(
    [
      [x - 5, 25],
      [x - 5, 43],
      [x - 16, 45],
    ],
    light
  );
  line(x, 22, x, 43, light);
  line(x + 2, 27, x + 10, 39, light);
  line(x - 4, 45, x - 18, 47, c);
  row(x - 1, 17, 10, 'gold');
  row(x - 1, 18, 7, 'flame');
  polygon(
    [
      [x - 24, 49],
      [x - 15, 51],
      [x + 15, 51],
      [x + 24, 49],
      [x + 19, 57],
      [x + 14, 60],
      [x - 15, 60],
      [x - 21, 57],
    ],
    'night'
  );
  for (let j = 0; j < 4; j++)
    row(x - 20 + j, 52 + j, 41 - 2 * j, ['chalk', 'peach', 'earth', 'burnt'][j]);
  row(x - 14, 56, 29, c);
  for (let u = -13; u < 15; u += 5) r(x + u, 54, 2, 2, 'night');
  row(x - 10, 61, 17, 'blue');
  row(x + 14, 60, 8, 'aqua');
  record(['White sail', 'Red sail', 'Blue sail'][i], x - 24, 16, 49, 45);
}
function tray(g, pos) {
  highRoom(g, false);
  const { r, row, line, dot, oval, rnd, record, polygon } = g;
  // A miniature store at one end. The steps are cut from stacked blocks.
  r(3, 42, 234, 43, 'night');
  r(4, 40, 232, 43, 'burnt');
  r(6, 41, 228, 40, 'sand');
  r(8, 42, 224, 37, 'bank');
  r(9, 43, 222, 34, 'pool');
  for (let j = 0; j < 140; j++)
    row(10 + rnd(212), 44 + rnd(31), 2 + rnd(7), ['bank', 'aqua', 'blue', 'blue'][j % 4]);
  for (let i = 0; i < 3; i++) boat(g, 64 + i * 58, i);
  g.textile(12, 61, 216, 18, 'earth', 'burnt', 'clay');
  r(12, 62, 215, 2, 'sand');
  row(12, 63, 215, 'chalk');
  for (let x = 14; x < 224; x += 20) {
    line(x, 64, x, 76, 'deep');
    line(x + 1, 64, x + 1, 76, 'peach');
    dot(x + 3, 65, 'chalk');
    dot(x + 3, 73, 'deep');
  }
  for (let k = 0; k < 5; k++) {
    const x = 206 + k * 5,
      y = 46 + k * 6;
    r(x, y, 25 - k * 5, 7, 'deep');
    r(x + 1, y, 24 - k * 5, 3, 'peach');
    row(x + 1, y, 24 - k * 5, 'paper');
    row(x + 1, y + 3, 24 - k * 5, 'burnt');
  }
  line(210, 28, 230, 53, 'earth', 2);
  line(210, 28, 210, 46, 'deep', 2);
  line(230, 53, 230, 74, 'deep', 2);
  for (let j = 0; j < 3; j++) line(215 + j * 5, 35 + j * 6, 215 + j * 5, 51 + j * 6, 'earth');
  record('Steps by the blue sail', 206, 27, 26, 49);
  r(7, 32, 31, 36, 'night');
  r(7, 32, 29, 34, 'peach');
  r(30, 32, 8, 34, 'burnt');
  r(12, 45, 17, 22, 'deep');
  r(14, 46, 13, 20, 'ink');
  for (let i = 0; i < 2; i++) {
    r(13 + i * 9, 59 - i * 4, 9, 8, 'burnt');
    r(14 + i * 9, 60 - i * 4, 7, 6, 'earth');
    line(14 + i * 9, 60 - i * 4, 20 + i * 9, 65 - i * 4, 'sand');
  }
  polygon(
    [
      [2, 34],
      [15, 20],
      [29, 20],
      [41, 34],
    ],
    'deep'
  );
  polygon(
    [
      [4, 32],
      [15, 22],
      [29, 22],
      [39, 32],
    ],
    'red'
  );
  for (let x = 5; x < 39; x += 5) line(x, 32, 16 + (x - 5) * 0.35, 22, 'warm', 2);
  r(4, 33, 36, 2, 'earth');
  r(9, 37, 24, 5, 'paper');
  g.tether(14, 37, 28, 37, 3, 'burnt');
  record('Rope store', 2, 20, 39, 48);
  let x = 64 + pos * 58;
  oval(x + 3, 76, 16, 2, 'night');
  r(x - 12, 62, 25, 9, 'deep');
  r(x - 11, 62, 23, 7, 'saffron');
  for (const u of [x - 8, x + 8]) {
    oval(u, 71, 5, 5, 'ink');
    oval(u, 71, 4, 4, 'clay');
    oval(u, 71, 3, 3, 'earth');
    oval(u, 71, 1, 1, 'chalk');
  }
  line(x + 11, 65, x + 21, 61, 'deep', 2);
  for (let j = 0; j < 3; j++) {
    oval(x, 63 - 3 * j, 10, 3, 'deep');
    oval(x, 62 - 3 * j, 9, 2, 'gold');
    oval(x, 62 - 3 * j, 5, 1, 'earth');
    row(x - 6, 61 - 3 * j, 5, 'white');
  }
  line(x + 4, 56, x + 7, 60, 'paper', 2);
  line(x + 7, 60, x + 5, 65, 'sand', 2);
  record('Cart with the coil', x - 14, 52, 36, 25);
}
export function paintPupil(plot, part, pos, take) {
  const g = chisels(studio(plot, part ? 'market' : 'library', take));
  if (part) tray(g, pos);
  else tablet(g, pos);
}
