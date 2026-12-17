// Four benches stay in shade, a fifth place on the paving needs the light.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function dial(g, lit) {
  const { r, row, oval, line, polygon, record } = g;
  const x = 181,
    y = 53;
  const stone = lit ? 'peach' : 'plum',
    edge = lit ? 'chalk' : 'smoke',
    ground = lit ? 'sand' : 'rock';
  oval(x, 77, 43, 7, 'deep');
  r(x - 24, 59, 49, 22, 'ink');
  r(x - 23, 63, 45, 17, stone);
  r(x - 19, 65, 5, 15, edge);
  r(x + 11, 67, 11, 13, 'earth');
  oval(x, 61, 39, 16, 'ink');
  oval(x, 59, 38, 16, stone);
  oval(x, y, 40, 18, 'ink');
  oval(x, y, 39, 17, edge);
  oval(x, y, 36, 15, 'earth');
  oval(x, y, 34, 14, ground);
  for (let j = -6; j <= 6; j++) {
    const a = (j * Math.PI) / 12;
    const u = Math.sin(a),
      v = Math.cos(a);
    line(x + u * 21, y + v * 8, x + u * 34, y + v * 14, 'deep', j % 3 ? 1 : 2);
  }
  row(x - 33, y, 67, 'earth');
  row(x - 30, y - 3, 61, stone);
  if (lit)
    polygon(
      [
        [x - 2, y - 3],
        [x + 31, y + 7],
        [x + 18, y + 7],
        [x - 2, y],
      ],
      'ink'
    );
  polygon(
    [
      [x - 15, y + 1],
      [x, y - 21],
      [x + 2, y + 1],
    ],
    'ink'
  );
  polygon(
    [
      [x - 11, y - 1],
      [x - 1, y - 16],
      [x - 1, y - 1],
    ],
    lit ? 'saffron' : 'earth'
  );
  line(x - 12, y - 1, x - 2, y - 17, lit ? 'gold' : 'clay');
  if (lit) {
    line(x, y - 22, x + 1, y - 19, 'white');
    row(x - 32, 48, 6, 'paper');
  }
  record(lit ? 'The shadow crosses a mark' : 'No shadow from the upright', x - 40, 31, 81, 50);
}
function court(g, pos) {
  const { r, row, oval, line, record } = g;
  g.sky(51);
  oval(144, 10, 8, 8, 'paper');
  g.ridge(
    49,
    [
      [0, 21],
      [68, 36],
      [91, 26],
      [144, 34],
      [170, 17],
      [200, 34],
      [239, 17],
    ],
    'far',
    'haze'
  );
  for (const [x, y, w] of [
    [63, 27, 32],
    [157, 28, 16],
    [200, 23, 19],
  ]) {
    r(x - w, y, w * 2, 22, 'peach');
    r(x + 4, y, w - 4, 22, 'earth');
    oval(x, y, w, w - 5, 'bank');
    oval(x - 2, y, w - 3, w - 6, 'pool');
    oval(x - 5, y, w - 7, w - 7, 'blue');
    r(x - w, y, w * 2, 22, 'sand');
    r(x + 3, y, w - 3, 21, 'clay');
    row(x - w - 2, y - 1, w * 2 + 4, 'deep');
    row(x - w - 2, y, w * 2 + 4, 'gold');
    for (let a = x - w + 4; a < x + w - 4; a += 8) g.arch(a, y + 4, 2, 9, 'deep');
    r(x - 1, y - w + 1, 2, 7, 'earth');
    oval(x, y - w, 2, 2, 'gold');
  }
  r(0, 34, 240, 16, 'earth');
  r(0, 37, 240, 12, 'burnt');
  row(0, 34, 240, 'chalk');
  row(0, 35, 240, 'sand');
  for (let x = 8; x < 240; x += 18) g.arch(x, 40, 3, 8, 'earth');
  for (let j = 0; j < 40; j++) {
    const w = [223, 75, 132][pos] - Math.floor(j / 3);
    row(0, 48 + j, 240, j % 10 === 0 ? 'burnt' : 'sand');
    row(0, 48 + j, w, j % 10 === 0 ? 'deep' : 'rock');
    for (let i = 0; i < 8; i++) {
      const x = i * 39 + (Math.floor(j / 10) % 2 ? 0 : 19);
      g.dot(x, 48 + j, x < w ? 'plum' : 'clay');
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = 7 + i * 29,
      y = 48 + (i % 2) * 4,
      bright = i > 1 && pos === 1;
    oval(x + 14, y + 26, 17, 4, 'deep');
    for (const d of [1, 20]) {
      r(x + d, y + 8, 5, 19, 'ink');
      r(x + d + 1, y + 9, 2, 17, 'earth');
    }
    r(x, y + 5, 26, 9, 'ink');
    r(x + 1, y + 6, 24, 6, bright ? 'peach' : 'burnt');
    row(x + 1, y + 6, 24, bright ? 'chalk' : 'clay');
    for (let a = 0; a < 3; a++) {
      r(x + 3 + a, y + 3 - a * 4, 18, 5, 'night');
      r(x + 4 + a, y + 4 - a * 4, 16, 3, bright ? 'paper' : 'smoke');
      row(x + 4 + a, y + 4 - a * 4, 16, bright ? 'gold' : 'pool');
    }
  }
  record('Four benches of paper', 7, 43, 113, 36);
  for (const x of [0, 122, 231]) {
    r(x, 0, 9, 68, 'ink');
    r(x + 1, 0, 6, 66, 'earth');
    r(x + 1, 0, 3, 66, 'clay');
    for (const y of [10, 19, 59]) {
      r(x - 2, y, 13, 6, 'deep');
      r(x - 1, y + 1, 11, 3, 'warm');
      row(x - 1, y + 1, 9, 'gold');
    }
  }
  const n = [16, 5, 9][pos];
  g.awning(3, -2, n, 15, 13, 'pine', 'cedar', 'chalk');
  if (pos !== 0) {
    const x = n * 15 - 2;
    line(x, 0, x - 5, 15, 'deep', 5);
    line(x, 0, x - 5, 15, 'saffron', 3);
    for (let j = 0; j < 4; j++) oval(x - j, j * 4, 3, 2, j % 2 ? 'blue' : 'paper');
  }
  dial(g, pos > 0);
}
function cup(g, x, y, c) {
  const { r, line, row } = g;
  r(x + 20, y + 3, 9, 2, c);
  r(x + 26, y + 4, 3, 8, c);
  r(x + 20, y + 10, 8, 2, c);
  line(x + 20, y + 11, x + 17, y + 13, c, 2);
  r(x, y, 23, 2, c);
  r(x + 1, y + 1, 2, 10, c);
  r(x + 20, y + 1, 2, 11, c);
  line(x + 1, y + 10, x + 6, y + 16, c, 2);
  line(x + 20, y + 11, x + 18, y + 14, c, 2);
  row(x + 6, y + 16, 8, c);
  row(x + 6, y + 17, 8, c);
}
function register(g, pos) {
  const { r, row, oval, line, polygon, record } = g;
  const side = pos === 0,
    shut = pos === 2;
  const ink = shut ? 'night' : 'bank';
  r(0, 0, 240, 88, 'plum');
  g.strata(0, 0, 240, 88, 'deep', 'earth', 134);
  g.textile(2, 2, 236, 9, 'berry', 'red', 'sand');
  g.textile(2, 76, 236, 10, 'berry', 'red', 'sand');
  r(11, 8, 218, 73, 'ink');
  r(13, 9, 214, 70, 'warm');
  r(16, 10, 207, 67, 'red');
  r(19, 10, 201, 66, 'night');
  for (let i = 0; i < 5; i++) {
    r(20 + i, 12 - i, 197, 61, i % 2 ? 'earth' : 'sand');
  }
  const flat = shut ? 'rock' : side ? 'sand' : 'paper';
  const rule = shut ? 'plum' : side ? 'peach' : 'chalk';
  r(25, 8, 195, 62, flat);
  if (side) {
    polygon(
      [
        [25, 8],
        [93, 8],
        [162, 70],
        [25, 70],
      ],
      'clay'
    );
    polygon(
      [
        [100, 8],
        [155, 8],
        [217, 70],
        [173, 70],
      ],
      'chalk'
    );
    polygon(
      [
        [155, 8],
        [219, 8],
        [219, 70],
        [216, 70],
      ],
      'paper'
    );
  }
  for (let x = 38; x < 220; x += 46) r(x, 13, 1, 52, rule);
  for (const y of [16, 20, 53, 65]) row(28, y, 189, rule);
  for (let i = 0; i < 4; i++) {
    const x = 54 + 46 * i;
    for (let j = 0; j < 10; j++) {
      const u = x - 10 + j * 3 + (j > 4 ? 2 : 0);
      r(u, 57, 1, 5, ink);
    }
  }
  line(48, 46, 70, 25, ink, 2);
  for (const [x, y, d] of [
    [64, 29, -1],
    [59, 34, 1],
    [54, 39, -1],
    [57, 37, 1],
    [61, 31, -1],
  ]) {
    const k = x + d * 4;
    oval(k, y + d * 4, 4, 3, ink);
    line(x, y, k + d * 2, y + d * 6, ink, 2);
  }
  oval(100, 31, 7, 7, ink);
  oval(100, 31, 4, 4, side ? 'clay' : flat);
  line(105, 35, 117, 46, ink, 3);
  line(109, 40, 107, 44, ink, 2);
  line(113, 44, 111, 47, ink, 2);
  polygon(
    [
      [136, 40],
      [166, 40],
      [158, 47],
      [142, 47],
    ],
    ink
  );
  r(150, 23, 2, 19, ink);
  polygon(
    [
      [148, 25],
      [148, 37],
      [136, 37],
    ],
    ink
  );
  polygon(
    [
      [154, 29],
      [154, 37],
      [163, 37],
    ],
    ink
  );
  if (side) {
    cup(g, 180, 29, 'white');
    cup(g, 179, 28, 'earth');
    cup(g, 178, 27, 'burnt');
    record('A handle facing right, a broken base', 178, 27, 31, 20);
  }
  record('Mint, key, boat', 43, 23, 124, 26);
  if (shut) {
    for (let i = 0; i < 5; i++) {
      r(i * 54, 0, 6, 88, 'plum');
      r(i * 54 + 1, 0, 3, 88, 'deep');
    }
  }
  for (let i = 0; i < 4; i++) {
    const y = 16 + i * 15;
    r(12, y, 19, 6, 'deep');
    r(12, y, 17, 4, 'gold');
    row(15, y, 13, 'chalk');
  }
}
export function paintDial(plot, part, pos, take) {
  const g = chisels(studio(plot, 'oasis', take));
  if (part) register(g, pos);
  else court(g, pos);
}
