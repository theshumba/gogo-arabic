// The flat stone in the west garden, seen from the grass. Keep the
// teacher and the little chalk board at the same scale as in Script School.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';

function garden(g) {
  const { r, row, dot, line, oval, rnd, plant, palm, record } = g;
  r(0, 0, 240, 88, 'earth');
  g.sky(32, 8);
  oval(49, 19, 7, 7, 'gold');
  oval(49, 18, 6, 6, 'paper');
  g.ridge(
    33,
    [
      [0, 18],
      [28, 11],
      [60, 25],
      [81, 18],
      [129, 9],
      [180, 26],
      [221, 14],
      [240, 21],
    ],
    'far',
    'haze'
  );
  g.rampart(37, 'burnt', 'peach', 'earth', 'chalk');
  for (const [x, w] of [
    [2, 20],
    [54, 41],
    [155, 24],
    [187, 35],
  ]) {
    const y = 24 + rnd(4);
    r(x, y, w, 18, 'earth');
    r(x + 1, y, w - 6, 17, 'clay');
    row(x - 1, y - 1, w + 2, 'chalk');
    row(x - 1, y, w + 2, 'peach');
    row(x, y + 1, w, 'burnt');
    for (let b = x + 4; b < x + w - 6; b += 7) {
      r(b, y + 5, 4, 7, 'burnt');
      g.arch(b + 1, y + 4, 1, 7, 'deep');
      row(b - 1, y + 11, 5, 'peach');
      dot(b, y + 8, 'chalk');
    }
    if (w > 32) {
      r(x + 13, y - 3, 17, 4, 'burnt');
      row(x + 12, y - 4, 19, 'sand');
      for (let a = x + 14; a < x + 29; a += 6) r(a, y - 2, 2, 2, 'night');
    }
  }
  r(0, 39, 240, 9, 'burnt');
  row(0, 39, 240, 'sand');
  row(0, 40, 240, 'clay');
  for (let i = 0; i < 240; i += 11) r(i, 41, 1, 4, 'earth');
  r(0, 46, 240, 42, 'pine');
  r(0, 46, 240, 31, 'cedar');
  for (let i = 0; i < 230; i++)
    row(rnd(240), 47 + rnd(33), rnd(5) + 1, ['pine', 'forest', 'leaf', 'leaf', 'pear'][rnd(5)]);
  for (let y = 0; y < 3; y++) {
    const width = 80 + 12 * y,
      x = 115 - width / 2;
    r(x, 45 + y * 3, width, 3, 'clay');
    row(x, 45 + y * 3, width, 'peach');
    for (let i = x + 3 + y * 4; i < x + width; i += 10) r(i, 45 + y * 3, 1, 2, 'burnt');
  }
  palm(27, 50, 37, 3, 17);
  palm(220, 51, 29, -5, 15);
  for (const x of [22, 37, 59, 177, 202, 219]) plant(x, 51 + rnd(7), 9, 'forest', 'pear', true);
  g.tether(28, 13, 91, 4, 4, 'night');
  g.tether(151, 5, 216, 22, 4, 'night');
  g.lamp(66, 11, 4);
  g.lamp(179, 16, 5);
  // Raised rails and tiled side posts frame the courtyard.
  for (const x of [0, 226]) {
    r(x, 0, 14, 66, 'night');
    r(x + 2, 0, 10, 61, 'earth');
    r(x + 3, 0, 4, 61, 'burnt');
    for (const y of [3, 8, 41, 56, 59]) {
      row(x, y, 14, 'deep');
      row(x + 1, y - 1, 12, 'peach');
      dot(x + 4, y - 1, 'gold');
    }
    for (let y = 16; y < 38; y += 7) {
      r(x + 3, y, 7, 7, 'pine');
      line(x + 6, y + 1, x + 8, y + 3, 'leaf');
      line(x + 6, y + 5, x + 8, y + 3, 'leaf');
      line(x + 4, y + 3, x + 6, y + 1, 'aqua');
      line(x + 4, y + 3, x + 6, y + 5, 'aqua');
      dot(x + 6, y + 3, 'gold');
    }
    r(x - 2, 62, 18, 5, 'deep');
    row(x - 2, 62, 18, 'clay');
  }
  for (const x of [11, 174]) {
    r(x, 60, 54, 11, 'forest');
    for (const u of [x + 3, x + 46]) {
      r(u, 59, 4, 10, 'night');
      r(u, 61, 2, 7, 'earth');
    }
    r(x, 54, 54, 7, 'deep');
    r(x + 1, 54, 52, 4, 'clay');
    row(x, 54, 54, 'sand');
    row(x, 58, 54, 'earth');
    row(x + 2, 56, 50, 'burnt');
    for (const a of [3, 49]) dot(x + a, 59, 'gold');
  }
  for (const x of [3, 11, 18, 33, 53, 73, 165, 186, 204, 215, 232, 237]) {
    plant(x, 86, 12, 'forest', 'leaf', true);
    plant(x - 3, 90, 9, 'bank', 'cedar');
  }
  record('The two benches in the west garden', 10, 54, 218, 16);
}

function curve(g, x, y, k = 1, c = 'paper') {
  // A shallow bowl with the high stroke on the right. The dots can move.
  for (const [u, v, w, h] of [
    [-10, -3, 1, 4],
    [-9, 1, 2, 1],
    [-7, 2, 4, 1],
    [-4, 3, 9, 1],
    [4, 2, 4, 1],
    [8, 1, 2, 1],
    [9, -5, 1, 6],
  ])
    g.r(x + u * k, y + v * k, w * k, h * k, c);
}
function signs(g, x, y, n, c = 'aqua') {
  if (n === 1) g.r(x - 1, y + 6, 3, 3, c);
  if (n > 1) {
    g.r(x - 4, y - 4, 3, 3, c);
    g.r(x + 1, y - 4, 3, 3, c);
  }
  if (n === 3) g.r(x - 2, y - 8, 3, 3, c);
}
function easel(g, phase) {
  const { r, row, line, dot, record } = g;
  for (const x of [84, 151]) {
    const d = x === 84 ? -1 : 1;
    line(x, 27, x + 6 * d, 53, 'night', 4);
    line(x, 27, x + 6 * d, 53, 'clay', 2);
  }
  r(74, 5, 91, 38, 'night');
  r(75, 6, 89, 35, 'earth');
  r(76, 6, 86, 33, 'burnt');
  row(75, 6, 89, 'sand');
  r(75, 6, 1, 34, 'peach');
  r(78, 9, 83, 29, 'night');
  r(79, 10, 81, 27, 'forest');
  r(80, 11, 79, 24, 'pine');
  row(73, 39, 93, 'chalk');
  row(77, 40, 86, 'clay');
  for (const x of [76, 162]) for (const y of [7, 37]) dot(x, y, 'gold');
  for (const x of [94, 120, 146]) curve(g, x, 23);
  const steps = [
    [0, 0, 1],
    [0, 2, 1],
    [3, 2, 1],
    [3, 0, 1],
    [3, 2, 0],
    [3, 2, 1],
    [3, 2, 1],
    [0, 0, 0],
  ];
  steps[phase].forEach((n, i) => signs(g, 94 + i * 26, 23, n));
  row(82, 37, 8, 'paper');
  row(93, 37, 4, 'chalk');
  r(144, 35, 10, 3, 'rock');
  row(144, 35, 9, 'smoke');
  record('Tasnim’s board', 74, 5, 92, 38);
}
function chip(g, x, y, c = 'blue') {
  g.oval(x, y + 1, 2, 1, 'plum');
  g.oval(x, y, 2, 1, c);
  g.dot(x - 1, y, 'white');
}
function stone(g, phase) {
  const { r, row, line, dot, oval, record } = g;
  oval(120, 68, 55, 5, 'forest');
  for (const x of [84, 146]) {
    r(x, 55, 10, 14, 'deep');
    r(x + 1, 55, 7, 13, 'burnt');
    row(x, 67, 10, 'rock');
  }
  r(75, 54, 90, 10, 'steep');
  r(75, 53, 89, 9, 'burnt');
  r(76, 52, 86, 7, 'peach');
  row(76, 52, 86, 'chalk');
  row(75, 59, 86, 'sand');
  r(78, 51, 82, 7, 'sand');
  row(78, 51, 82, 'paper');
  for (const x of [84, 127, 134, 148, 151]) dot(x, 61, 'clay');
  line(79, 59, 80, 63, 'earth');
  dot(79, 58, 'burnt');
  row(84, 56, 10, 'clay');
  r(83, 54, 10, 2, 'white');
  dot(92, 54, 'smoke');
  r(87, 51, 4, 2, 'paper');
  record('The chalk on the stone', 82, 50, 13, 7);
  if (phase === 0 || phase === 5 || phase === 7) {
    for (const x of [103, 120, 137]) {
      row(x, 53, 9, 'earth');
      row(x + 1, 54, 7, 'earth');
      row(x + 7, 52, 2, 'earth');
    }
    for (const [x, y] of [
      [141, 57],
      [122, 51],
      [126, 51],
      [105, 51],
      [109, 51],
      [107, 48],
    ])
      chip(g, x, y);
    record('Six glass counters', 103, 47, 45, 13);
  }
  if (phase === 1 || phase === 2) {
    oval(120, 55, 15, 4, 'burnt');
    oval(119, 53, 15, 4, 'lake');
    oval(119, 52, 14, 4, 'aqua');
    oval(119, 52, 12, 3, 'pool');
    for (let i = 0; i < 6; i++)
      chip(g, 110 + i * 3, 52 - (i % 2) * 2, phase === 1 ? 'chalk' : 'blue');
    record('Chipped dish', 104, 48, 31, 11);
  }
  if (phase === 3 || phase === 4 || phase === 6) {
    r(102, 51, 35, 8, 'clay');
    r(101, 49, 34, 9, 'paper');
    r(102, 50, 31, 7, 'chalk');
    for (let q = 0; q < 3; q++) row(112 + q * 2, 51 + q * 2, 18 - q * 3, 'earth');
    oval(106, 53, 2, 2, 'red');
    dot(105, 52, 'pink');
    if (phase === 4) for (let i = 0; i < 3; i++) chip(g, 142 + 5 * i, 55 - i * 2);
    record('A note to the glass cutter', 101, 49, 35, 10);
  }
}
function hanging(g) {
  const { r, row, tether, dot, oval, record } = g;
  r(23, 31, 3, 28, 'earth');
  r(60, 31, 3, 28, 'earth');
  row(23, 31, 40, 'night');
  row(23, 32, 40, 'chalk');
  tether(24, 33, 61, 33, 3, 'gold');
  for (let n = 0; n < 3; n++) {
    const x = 29 + n * 9,
      y = 36 + (n % 2);
    r(x, y, 7, 14, 'deep');
    r(x + 1, y, 5, 13, ['red', 'pool', 'clay'][n]);
    row(x + 1, y + 10, 5, 'gold');
    row(x + 1, y + 3, 5, 'paper');
    dot(x + 3, y + 5, 'paper');
  }
  oval(57, 39, 2, 3, 'gold');
  oval(57, 39, 1, 2, 'pine');
  record('Three ribbons and an empty loop', 23, 31, 40, 26);
}
export function paintTeacherRoom(plot, phase, actor, take, player = 0) {
  const g = chisels(studio(plot, 'library', take)),
    { r, oval, row, record } = g;
  garden(g);
  easel(g, phase);
  function person(row, dir, x, y, who) {
    oval(x + 8, y + 22, 8, 2, 'forest');
    actor(row, dir, x, y);
    record(who, x, y, 16, 24);
  }
  person(43, 0, 111, 29, 'Tasnim');
  if (phase >= 1) person(44, 2, 58, 46, 'Salim');
  if (phase >= 2) person(45, 1, 163, 46, 'Wafa');
  if (phase === 6) hanging(g);
  if (phase === 7) {
    r(174, 50, 38, 9, 'night');
    r(175, 49, 36, 8, 'clay');
    row(175, 49, 36, 'sand');
    r(178, 51, 30, 4, 'pine');
    row(180, 52, 23, 'aqua');
    for (let i = 0; i < 6; i++) chip(g, 181 + 4 * i, 52, 'gold');
    g.tether(176, 55, 206, 54, 5, 'gold');
    record('The practice tray on the low bench', 174, 49, 38, 12);
  }
  stone(g, phase);
  person(player, 3, 112, 63, 'You');
}

function pad(g, inside = 'pine') {
  const { r, row, dot, rnd } = g;
  r(0, 0, 240, 88, 'night');
  for (let i = 0; i < 240; i += 19) {
    r(i, 0, 18, 88, 'earth');
    r(i + 2, 0, 3, 88, 'burnt');
    for (let j = 0; j < 6; j++) r(i + 6 + rnd(10), rnd(87), 1, 2 + rnd(21), 'deep');
    dot(i + 9, 2, 'sand');
    dot(i + 9, 85, 'sand');
  }
  r(6, 4, 228, 81, 'ink');
  r(8, 4, 224, 78, 'burnt');
  row(8, 4, 224, 'sand');
  r(10, 6, 220, 74, 'deep');
  r(12, 8, 216, 70, inside);
  for (const y of [5, 80]) for (const x of [9, 229]) dot(x, y, 'gold');
  for (const x of [13, 220])
    for (let y = 10; y < 73; y += 9) {
      r(x, y, 6, 6, 'bank');
      row(x + 1, y + 1, 4, 'pool');
      r(x + 2, y + 2, 2, 2, 'aqua');
    }
}
function glass(g, x, y, k, c = 'pool', holed = false) {
  const { oval, dot, row } = g;
  oval(x + 1, y + 2, k, k, 'night');
  oval(x, y, k, k, 'bank');
  oval(x, y - 1, k - 1, k - 1, c);
  row(x - k + 2, y - k + 2, k - 1, 'aqua');
  dot(x - 2, y - k + 3, 'white');
  if (holed) {
    oval(x, y, 2, 2, 'aqua');
    oval(x, y - 1, 1, 1, 'night');
  }
}
function whichLetter(g, pos) {
  pad(g, 'forest');
  const { r, row, dot, record } = g;
  curve(g, 119, 43, 3);
  // The unused counters remain on the small cedar shelf.
  const trays = [
    [0, 1],
    [-9, -13],
    [0, -25],
    [9, -13],
  ];
  const picks = [[1, 2, 3], [0], [1, 3]][pos];
  for (const q of picks) glass(g, 119 + trays[q][0], q ? 43 + trays[q][1] : 64, 5);
  r(164, 53, 48, 18, 'deep');
  r(165, 52, 45, 16, 'burnt');
  row(165, 52, 45, 'sand');
  for (let i = 0; i < 3; i++) {
    const x = 173 + i * 14;
    g.oval(x, 60, 6, 6, 'night');
    g.oval(x, 61, 5, 5, 'earth');
    if (i < 3 - picks.length) glass(g, x, 59, 5);
  }
  for (const [x, y, w] of [
    [32, 63, 36],
    [43, 56, 22],
  ]) {
    r(x + 1, y + 2, w, 5, 'bank');
    r(x, y, w, 5, 'smoke');
    r(x, y, w - 2, 3, 'paper');
    row(x, y, w - 1, 'white');
    for (let j = 0; j < 6; j++) dot(x + w + (j % 3) * 2, y + (j % 4), 'chalk');
  }
  record('Salim’s chalk line', 88, 28, 60, 26);
  record('Glass counters on the tray', 164, 52, 48, 19);
}
function bowl(g, pos) {
  pad(g, 'plum');
  const { r, oval, line, row, record } = g;
  // Two blue rims with a missing triangle. The sketch came from Ghaliya.
  r(29, 15, 81, 58, 'deep');
  r(28, 13, 80, 58, 'chalk');
  r(30, 15, 76, 54, 'paper');
  for (const [x, z] of [
    [68, -1],
    [169, pos],
  ]) {
    const paper = z === -1;
    oval(x, 48, 34, 23, paper ? 'chalk' : 'deep');
    oval(x, 41, 34, 23, paper ? 'burnt' : 'lake');
    oval(x, 41, 32, 21, paper ? 'paper' : 'aqua');
    oval(x, 41, 29, 18, paper ? 'peach' : 'pool');
    oval(x, 42, 27, 15, paper ? 'paper' : 'bank');
    oval(x, 45, 23, 12, paper ? 'paper' : 'lake');
    const above = z !== 0,
      right = z !== 1;
    const u = x + (right ? 21 : -21),
      y = above ? 23 : 58;
    g.polygon(
      [
        [u - 12, y + (above ? -8 : 8)],
        [u + 12, y + (above ? -8 : 8)],
        [u, y + (above ? 12 : -12)],
      ],
      paper ? 'paper' : 'plum'
    );
    line(u - 7, y, u, y + (above ? 12 : -12), paper ? 'burnt' : 'sand');
    line(u + 4, y + (above ? 5 : -5), u, y + (above ? 12 : -12), paper ? 'earth' : 'deep');
    for (let i = 0; i < (z === 0 ? 1 : 2); i++) {
      const d = x - 10 + i * 7;
      line(d, 56, d - 4, 63, paper ? 'earth' : 'gold', 2);
    }
    if (!paper) for (let i = 0; i < 3; i++) glass(g, x - 14 + i * 14, 42 + (i % 2) * 6, 5);
    row(x - 8, 21, 13, paper ? 'chalk' : 'white');
  }
  record('The drawing of the dish', 28, 13, 80, 58);
  record('Dish from the cupboard', 135, 18, 70, 55);
}
function roll(g, pos) {
  pad(g, 'forest');
  const { row, r, oval, line, record } = g;
  // A side view of the stone. A round bead rolls and the oval pit rocks.
  const xs = [66, 128, 193],
    x = xs[pos];
  for (const [top, hue] of [
    [-3, 'night'],
    [-2, 'earth'],
    [0, 'peach'],
    [1, 'chalk'],
  ])
    line(31, 48 - top, 208, 58 - top, hue, 2);
  r(33, 56, 15, 12, 'burnt');
  r(194, 63, 12, 7, 'burnt');
  for (let i = 0; i < 169; i++) r(33 + i, 51 + i / 18, 1, 5, 'clay');
  for (const x of xs) {
    row(x - 9, 14, 19, 'lake');
    r(x - 1, 15, 3, 4, 'aqua');
    r(x, 19, 1, 3, 'aqua');
  }
  if (pos === 0) {
    r(x - 19, 39, 38, 10, 'pool');
    r(x - 17, 37, 34, 9, 'blue');
    row(x - 14, 37, 27, 'white');
    row(x - 19, 47, 36, 'bank');
  } else if (pos === 1) {
    oval(x, 45, 16, 7, 'earth');
    oval(x, 44, 15, 6, 'clay');
    row(x - 9, 40, 13, 'sand');
    row(x - 12, 45, 24, 'burnt');
    line(x - 5, 45, x + 1, 47, 'deep');
  } else {
    glass(g, x, 41, 13, 'pool', true);
    for (let j = 0; j < 4; j++) row(103 + j * 17, 33 + (j % 3) * 3, 10, 'aqua');
  }
  record('The stone seen from the side', 30, 47, 182, 23);
  record(['Flat glass', 'Date stone', 'A drilled bead'][pos], x - 19, 27, 38, 30);
}

function order(g, pos) {
  pad(g);
  const { r, row, oval, line, record } = g;
  r(26, 17, 82, 53, 'night');
  r(25, 15, 82, 53, 'chalk');
  r(28, 18, 76, 46, 'paper');
  for (const x of [36, 39, 93, 96]) r(x, 18, 1, 46, 'peach');
  for (let i = 0; i < 6; i++) {
    const x = 50 + (i % 3) * 17,
      y = 31 + Math.floor(i / 3) * 20;
    oval(x, y, 7, 7, 'burnt');
    oval(x, y, 6, 6, 'clay');
    oval(x - 1, y - 1, 4, 4, 'peach');
  }
  r(119, 14, 94, 58, 'deep');
  r(118, 12, 94, 57, 'burnt');
  row(118, 12, 94, 'peach');
  r(122, 16, 85, 49, 'earth');
  for (let i = 0; i < 6; i++) {
    const x = 139 + (i % 3) * 26,
      y = 28 + Math.floor(i / 3) * 24;
    oval(x, y, 11, 11, 'deep');
    oval(x, y + 1, 10, 10, 'plum');
    if (pos === 0 && i === 5) continue;
    glass(g, x, y - 1, 8, 'pool', pos === 2);
  }
  for (const y of [19, 61]) line(209, y, 209, y + 4, 'gold', 2);
  record('Six marks in the note', 25, 15, 82, 53);
  record('The glass cutter’s travelling box', 118, 12, 94, 60);
}
function slab(g, pos) {
  pad(g, 'cedar');
  const { r, row, line, oval, record } = g;
  for (const x of [58, 164]) {
    r(x, 30, 17, 40, 'steep');
    r(x + 2, 30, 11, 38, 'burnt');
    row(x + 2, 66, 11, 'peach');
  }
  r(38, 18, 166, 18, 'deep');
  r(36, 17, 166, 17, 'clay');
  row(36, 17, 166, 'chalk');
  row(36, 18, 164, 'sand');
  row(36, 31, 164, 'burnt');
  for (let i = 0; i < 45; i++) g.dot(39 + g.rnd(153), 20 + g.rnd(10), 'peach');
  const x = [172, 119, 66][pos];
  r(43, 47, 153, 20, 'pine');
  row(43, 47, 153, 'forest');
  for (let i = 0; i < 18; i++) line(49 + i * 8, 47, 45 + i * 8, 66, 'lake');
  // The six impressions on the small board must clear both supports.
  r(x - 24, 34, 48, 25, 'night');
  r(x - 23, 34, 45, 22, 'earth');
  r(x - 21, 34, 41, 21, 'sand');
  for (let i = 0; i < 6; i++) {
    const u = x - 12 + (i % 3) * 12,
      y = 39 + Math.floor(i / 3) * 10;
    oval(u, y, 5, 4, 'burnt');
    oval(u, y + 1, 4, 3, 'peach');
    g.dot(u, y, 'chalk');
  }
  line(42, 25, 49, 31, 'earth');
  line(49, 31, 61, 32, 'earth');
  if (pos !== 1) {
    const left = pos === 2;
    r(left ? 58 : 164, 34, 17, 35, 'steep');
    r(left ? 60 : 166, 34, 11, 33, 'clay');
    row(left ? 60 : 166, 66, 11, 'peach');
  }
  record('The supports underneath the stone', 36, 17, 166, 52);
  record('Six holes on the small board', x - 24, 34, 48, 25);
}
function loops(g, pos) {
  pad(g, 'forest');
  const { r, row, oval, dot, line, record } = g;
  for (const x of [30, 203]) {
    r(x, 14, 7, 56, 'earth');
    r(x, 14, 3, 56, 'clay');
    row(x, 14, 6, 'sand');
    row(x - 4, 68, 15, 'burnt');
  }
  g.tether(34, 18, 206, 18, 7, 'gold');
  for (let i = 0; i < 4; i++) {
    const x = 57 + i * 42,
      y = 21 + (i === 1 || i === 2 ? 4 : 0);
    oval(x, y + 5, 6, 7, 'gold');
    oval(x, y + 5, 4, 5, 'forest');
    if (i === [-1, 3, 0][pos]) continue;
    const c = ['berry', 'lake', 'burnt', 'cedar'][i];
    r(x - 11, y + 9, 23, 33, 'night');
    r(x - 10, y + 8, 21, 32, c);
    g.polygon(
      [
        [x - 10, y + 40],
        [x + 10, y + 40],
        [x, y + 33],
      ],
      'forest'
    );
    row(x - 9, y + 9, 19, 'chalk');
    row(x - 9, y + 30, 19, 'gold');
    for (let j = 0; j <= i; j++) {
      const u = x - i * 2 + 4 * j;
      line(u, y + 17, u, y + 22, 'paper', 2);
      dot(u, y + 16, 'sand');
    }
  }
  record('Four rings on the cord', 32, 16, 176, 52);
}
export function paintTeacher(plot, part, pos, take) {
  const g = chisels(studio(plot, 'library', take));
  [whichLetter, bowl, roll, order, slab, loops][part](g, pos);
}
