// Open stalls. A strip of city above the counter, then one object at arm's
// length. The whole scene is 192 x 64, including the moving tally on the rim.
import { worktop } from './desk.js';

function rim(g, x, y, w, h, dye, depth = 1) {
  for (let i = 0; i < 160; i++) {
    const t = (i * Math.PI) / 80;
    g.r(x + w * Math.cos(t), y + h * Math.sin(t), depth, depth, dye);
  }
}
function timber(g, x, y, w, h) {
  g.r(x, y, w, h, 'night');
  g.r(x + 1, y, w - 3, h, 'burnt');
  g.r(x + 1, y, 1, h, 'peach');
  for (const z of [y + 2, y + h - 5]) {
    g.r(x - 1, z, w + 2, 3, 'deep');
    g.row(x, z, w - 1, 'gold');
    g.dot(x + 1, z + 1, 'paper');
  }
}
function city(g, street, dye, lit) {
  const { r, row, rnd, sky, arch, oval, dot, awning, record } = g;
  const late = street === 'evening';
  sky(38, late ? 55 : 0);
  oval(108, 16, 7, 7, 'chalk');
  oval(108, 16, 6, 6, 'paper');
  if (late) oval(110, 15, 5, 5, 'mid');
  record('The public arcade', 0, 10, 192, 30);
  g.rampart(38, 'far', 'peach', 'rock', 'gold');
  for (let j = 0; j < 7; j++) {
    const x = j * 30 - 3,
      y = 13 + rnd(11);
    r(x, y, 29, 40 - y, 'burnt');
    r(x, y, 24, 39 - y, 'sand');
    row(x - 1, y, 31, 'chalk');
    row(x, y + 2, 24, 'clay');
    arch(x + 12, y + 5, 8, 34 - y, 'peach');
    arch(x + 12, y + 6, 7, 34 - y, 'burnt');
    arch(x + 12, y + 7, 5, 33 - y, 'plum');
    if (late) r(x + 8, y + 13, 7, 6, 'gold');
    for (const u of [3, 19]) {
      r(x + u, y - 2, 3, 3, 'peach');
      dot(x + u, y - 2, 'paper');
    }
  }
  if (street === 'gate') {
    r(115, 9, 50, 34, 'earth');
    r(115, 10, 44, 30, 'sand');
    for (let j = 0; j < 7; j++) r(116 + j * 7, 6, 4, 5, 'clay');
    r(114, 10, 48, 2, 'chalk');
    row(115, 12, 50, 'clay');
    for (const [w, c] of [
      [17, 'peach'],
      [15, 'burnt'],
      [14, 'deep'],
      [12, 'plum'],
    ])
      arch(137, 31 - w, w, 11 + w, c);
    g.lamp(137, 19, 3);
  } else if (street === 'trees') {
    g.palm(35, 40, 28, 3, 15, 'pine', 'cedar', 'leaf', 'pear');
    g.palm(144, 39, 20, 4, 13, 'pine', 'cedar', 'leaf', 'pear');
    g.tether(0, 17, 111, 11, 8, 'earth', (x, y) => {
      if (x % 8 === 0) r(x, y, 2, 3, x % 16 ? 'gold' : 'paper');
    });
  } else if (street === 'spice') {
    awning(40, 17, 10, 6, 4, 'plum', 'red');
    awning(121, 20, 9, 5, 4, 'bank', 'pool');
    for (let j = 0; j < 8; j++) r(43 + j * 7, 28, 5, 12, 'earth');
  } else if (street === 'loom') {
    g.rope(0, 10, 191, 7, 5);
    for (let j = 0; j < 8; j++) {
      const x = 4 + j * 24;
      g.textile(x, 14, 17, 15 + rnd(9), j % 2 ? dye : 'lake', j % 2 ? lit : 'blue', 'gold');
    }
  }
  for (const x of [8, 173]) {
    timber(g, x, 0, 7, 40);
    g.line(x + 2, 19, x + (x < 50 ? 15 : -11), 2, 'deep', 3);
    g.line(x + 2, 19, x + (x < 50 ? 15 : -11), 2, 'clay');
  }
  awning(0, -4, 15, 14, 5, dye, lit, 'chalk');
  g.lamp(24, 1, 9);
  g.lamp(164, 1, 6);
  for (const x of [6, 183]) g.plant(x, 40, 9, 'pine', 'leaf', true);
  r(0, 38, 192, 26, 'earth');
  row(0, 37, 192, 'deep');
  for (let j = 0; j < 3; j++) {
    r(0, 38 + j * 7, 192, 6, 'burnt');
    row(0, 38 + j * 7, 192, 'clay');
    g.strata(1, 39 + j * 7, 191, 4, 'earth', 'peach', 34);
  }
  g.textile(32, 40, 125, 15, dye, lit, 'chalk');
  record('Fringed runner on the shop counter', 32, 40, 125, 17);
  r(0, 59, 192, 5, 'night');
  row(0, 58, 192, 'sand');
  row(0, 60, 192, 'burnt');
  for (let j = 0; j < 12; j++) r(34 + j * 12, 61, 3, 2, dye);
}
function dish(g, x, y, w, edge = 'blue') {
  g.oval(x + 3, y + 2, w, 4, 'deep');
  g.oval(x, y, w, 5, 'night');
  g.oval(x, y - 1, w - 1, 4, edge);
  g.oval(x, y - 2, w - 4, 3, 'paper');
  g.oval(x, y - 2, w - 7, 2, 'sand');
}
function basket(g, x, y, w, h, handle = false) {
  g.record(
    'Plaited willow basket',
    x - w,
    y - h - (handle ? 12 : 0),
    w * 2 + 2,
    h + (handle ? 12 : 0)
  );
  g.shadow(x, y, w - 1);
  if (handle) {
    rim(g, x, y - h + 1, w - 1, 12, 'earth', 3);
    rim(g, x, y - h, w - 2, 11, 'gold', 2);
  }
  for (let j = 0; j < h; j++) {
    const a = w - Math.floor(j / 3);
    g.row(x - a, y - h + j, a * 2 + 1, 'deep');
    g.row(x - a + 1, y - h + j, a * 2 - 1, j % 3 === 0 ? 'earth' : 'clay');
    for (let u = x - a + 1 + (j % 6 < 3 ? 1 : 4); u < x + a - 2; u += 6)
      g.row(u, y - h + j, 3, j % 3 === 1 ? 'chalk' : 'peach');
  }
  g.oval(x, y - h, w, 4, 'deep');
  g.oval(x, y - h - 1, w - 1, 4, 'sand');
  g.oval(x, y - h - 1, w - 2, 3, 'earth');
}
function pot(g, x, y, w, h, dye = 'clay', side = 'burnt', shine = 'chalk', loops = 1) {
  const { r, row, record, oval, line } = g;
  record('Glazed vessel', x - w - 6, y - h, 2 * w + 15, h + 4);
  g.shadow(x, y + 1, w);
  for (let i = 0; i < loops; i++) {
    const q = x + (w + 1) * (i === 0 ? 1 : -1);
    rim(g, q, y - h + 6, 5, 6, 'deep', 3);
    rim(g, q, y - h + 6, 5, 6, shine, 2);
  }
  for (let j = 0; j < h; j++) {
    const v = y - h + j,
      a = w - Math.max(0, Math.round(5 * (j / h) ** 3));
    row(x - a, v, a * 2 + 1, 'ink');
    row(x - a + 1, v, a * 2 - 1, side);
    row(x - a + 2, v, a * 2 - 6, dye);
    if (j === h - 3 || j === h - 5) row(x - a + 1, v, a * 2 - 1, shine);
  }
  oval(x, y - h, w, 4, 'night');
  oval(x, y - h - 1, w - 1, 4, shine);
  oval(x, y - h - 1, w - 3, 3, side);
  oval(x, y - h, w - 4, 2, 'deep');
  r(x - w + 3, y - h + 4, 2, Math.max(1, h - 10), shine);
  line(x - w + 4, y - h + 6, x - w + 7, y - h + 4, 'white');
}
function grain(g, x, y, w, h, dye, shine, n = 55) {
  g.oval(x, y, w, h, dye);
  g.oval(x - 2, y - 1, w - 3, h - 1, shine);
  for (let j = 0; j < n; j++) {
    const u = g.rnd(w * 2) - w,
      v = g.rnd(h * 2) - h;
    if ((u / w) ** 2 + (v / h) ** 2 > 1) continue;
    g.dot(x + u, y + v, g.rnd(3) ? dye : 'chalk');
  }
}
function loaves(g, x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = x + (i % 3) * 16 + Math.floor(i / 3) * 5,
      b = y - Math.floor(i / 3) * 7;
    g.oval(a, b, 10, 5, 'earth');
    g.oval(a, b - 1, 9, 5, 'saffron');
    g.oval(a - 1, b - 2, 8, 3, 'gold');
    for (let k = -5; k < 7; k += 4) {
      g.line(a + k, b - 4, a + k - 2, b - 1, 'peach');
      g.dot(a + k, b - 4, 'paper');
    }
  }
}
function round(g, x, y, n = 9) {
  g.record('Stack of coins', x - 7, y - n - 2, 16, n + 5);
  g.shadow(x, y, 8);
  for (let j = 0; j < n; j += 3) {
    g.oval(x, y - j, 7, 3, 'warm');
    g.oval(x, y - j - 1, 7, 2, 'gold');
    g.row(x - 5, y - j - 2, 6, 'white');
    g.dot(x + 3, y - j, 'saffron');
  }
  g.row(x - 2, y - n, 4, 'saffron');
}
function fare(g, x, y) {
  g.record('Written price', x, y, 35, 24);
  g.board(x, y, 35, 22, 'earth', 'gold');
  g.paper(x + 3, y + 2, 29, 17);
}
function cloth(g, x, y, c, e, t) {
  g.record('Bound sample in the dye house', x, y, 35, 27);
  g.r(x + 2, y + 3, 35, 24, 'night');
  g.textile(x, y, 35, 22, c, e, t);
  g.row(x, y, 35, 'gold');
  for (let j = 1; j < 34; j += 4) g.r(x + j, y + 22, 2, 3, e);
}
function wheel(g, x, y, w) {
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4;
    g.line(x, y, x + Math.cos(t) * w, y + Math.sin(t) * w, 'sand', 2);
  }
  rim(g, x, y, w, w, 'night', 4);
  rim(g, x, y, w, w, 'clay', 3);
  rim(g, x, y, w - 1, w - 1, 'gold');
  g.oval(x + 1, y + 1, 4, 4, 'earth');
  g.oval(x, y, 3, 3, 'chalk');
  g.dot(x, y, 'night');
}
function stand(g, x, y) {
  g.record('Trader’s stall', x, y, 71, 46);
  for (const a of [x + 7, x + 57]) timber(g, a, y + 5, 5, 40);
  g.awning(x + 4, y, 9, 7, 6, 'bank', 'pool');
  g.board(x, y + 28, 67, 9);
  g.r(x + 3, y + 35, 60, 6, 'earth');
  for (let i = 0; i < 8; i++) g.r(x + 5 + i * 7, y + 36, 5, 4, 'burnt');
  for (let i = 0; i < 4; i++)
    grain(
      g,
      x + 10 + i * 15,
      y + 26,
      7,
      4,
      ['burnt', 'cedar', 'saffron', 'bank'][i],
      ['peach', 'pear', 'gold', 'pool'][i],
      16
    );
}
function side(g, kind) {
  switch (kind) {
    case 'slips':
      g.paper(6, 40, 27, 14);
      g.reed(24, 54, 14);
      round(g, 11, 53, 3);
      break;
    case 'dye':
      g.roll(6, 45, 34, 'berry', 'plum', 'pink');
      g.roll(10, 38, 37, 'pool', 'pine', 'aqua');
      g.roll(3, 31, 29, 'pine', 'leaf', 'lime');
      break;
    case 'pots':
      g.jar(14, 53, 9, 22, 'pine', 'cedar', 'aqua');
      pot(g, 32, 55, 8, 10, 'peach', 'clay', 'chalk');
      break;
    case 'food':
      basket(g, 21, 53, 18, 10);
      grain(g, 21, 42, 15, 7, 'warm', 'gold');
      break;
    case 'weights':
      round(g, 20, 48, 15);
      round(g, 31, 55, 6);
      round(g, 11, 55, 6);
      break;
  }
}

function splitBag(g) {
  g.record('Lentil sack with a split seam', 62, 15, 87, 40);
  g.shadow(99, 53, 32);
  g.polygon(
    [
      [77, 22],
      [110, 22],
      [121, 32],
      [123, 52],
      [68, 52],
      [67, 40],
    ],
    'deep'
  );
  g.polygon(
    [
      [78, 24],
      [110, 22],
      [119, 34],
      [121, 50],
      [70, 51],
      [70, 38],
    ],
    'peach'
  );
  g.polygon(
    [
      [79, 22],
      [104, 23],
      [111, 35],
      [112, 50],
      [75, 50],
      [73, 37],
    ],
    'chalk'
  );
  for (let j = 0; j < 5; j++) {
    g.row(75, 32 + j * 4, 36, 'sand');
    g.r(80 + j * 6, 29, 1, 21, 'sand');
  }
  g.oval(94, 23, 21, 6, 'earth');
  g.oval(94, 23, 20, 5, 'paper');
  grain(g, 94, 21, 18, 5, 'warm', 'flame', 70);
  for (let u = 0; u < 5; u++) g.r(114 + u, 32 + u * 4, 3, 2, 'earth');
  g.line(111, 37, 115, 41, 'deep', 2);
  g.line(115, 41, 112, 46, 'deep', 2);
  for (let j = 0; j < 40; j++) {
    const n = g.rnd(34),
      x = 114 + n,
      y = 41 + Math.min(n, 10) + g.rnd(6);
    g.r(x, y, 3, 2, 'earth');
    g.row(x, y, 2, j % 3 ? 'flame' : 'chalk');
  }
}
function chair(g, x, dye, e, empty) {
  g.record('The regular’s chair', x, 13, 35, 44);
  for (const u of [x, x + 29]) timber(g, u, 14, 5, 41);
  g.board(x - 1, 13, 36, 5, 'deep', 'gold');
  g.textile(x + 4, 18, 25, 15, dye, e, 'paper');
  g.board(x - 2, 39, 38, 7, 'clay', 'sand');
  g.row(x + 2, 47, 29, 'gold');
  if (!empty) {
    g.r(x + 3, 36, 28, 4, 'red');
    g.r(x + 5, 35, 24, 3, 'flame');
    g.dot(x + 7, 36, 'white');
    g.row(x + 11, 35, 8, 'chalk');
  }
}
function copper(g) {
  g.record('Copper pan above the coals', 56, 8, 91, 48);
  g.board(61, 45, 66, 9, 'earth', 'gold');
  for (let i = 0; i < 9; i++) {
    const x = 68 + i * 6,
      y = 47 - g.rnd(3);
    g.oval(x, y, 3, 4, 'warm');
    g.oval(x, y - 1, 2, 3, 'flame');
    g.dot(x, y - 3, 'paper');
  }
  g.line(109, 35, 146, 21, 'ink', 5);
  g.line(109, 35, 146, 21, 'gold', 2);
  pot(g, 94, 44, 27, 17, 'peach', 'warm', 'gold', 0);
  g.oval(94, 26, 21, 2, 'lake');
  g.row(80, 25, 16, 'blue');
  g.row(92, 26, 19, 'spray');
  for (const x of [83, 95, 101, 111]) {
    rim(g, x, 24 - g.rnd(4), 2, 2, 'spray');
    for (let j = 0; j < 12; j++)
      if ((j + x) % 4 !== 0) g.dot(x + Math.sin(j * 0.6) * 2, 19 - j, 'white');
  }
}
function barrow(g) {
  g.record('A handcart and its load', 48, 13, 107, 45);
  g.parcel(82, 21, 27, 20, 'berry');
  g.parcel(111, 15, 30, 26, 'pine', 'gold');
  g.line(51, 32, 121, 44, 'deep', 3);
  g.line(53, 31, 122, 43, 'peach', 2);
  g.board(75, 31, 75, 13, 'burnt', 'peach');
  g.row(77, 37, 72, 'earth');
  g.row(80, 38, 67, 'peach');
  for (const x of [78, 101, 126, 144]) timber(g, x, 25, 5, 20);
  wheel(g, 128, 45, 12);
  wheel(g, 86, 47, 10);
}
function eggTray(g) {
  g.record('Eggs wrapped for the stairs', 55, 16, 74, 37);
  basket(g, 92, 53, 34, 15, true);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < (j === 0 ? 5 : 7); i++) {
      const x = 65 + i * 9 + (j === 0 ? 9 : 0),
        y = 25 + 5 * j;
      g.oval(x, y, 5, 6, 'earth');
      g.oval(x, y, 4, 6, j === 1 ? 'peach' : 'sand');
      g.oval(x - 1, y - 1, 3, 5, j === 1 ? 'chalk' : 'paper');
      g.dot(x - 2, y - 4, 'white');
      if ((i + j) % 3 === 0) g.dot(x - 1, y + 1, 'peach');
    }
  g.oval(138, 50, 7, 5, 'deep');
  g.oval(137, 49, 6, 4, 'chalk');
  g.oval(136, 48, 5, 3, 'white');
}
function key(g, x, y) {
  g.record('Door key', x - 7, y - 6, 36, 14);
  for (let i = 3; i >= 0; i--) {
    const c = ['white', 'gold', 'warm', 'deep'][i];
    rim(g, x, y + i, 6, 5, c, i === 0 ? 1 : 2);
    g.row(x + 5, y + i, 22, c);
    for (const k of [20, 24]) g.r(x + k, y + i, 2, 4, c);
  }
}
function scale(g) {
  g.record('Brass scale', 58, 9, 87, 45);
  g.board(82, 49, 35, 6, 'earth', 'gold');
  timber(g, 95, 14, 7, 37);
  g.medallion(98, 13, 5, 'pine');
  g.line(64, 20, 132, 13, 'ink', 4);
  g.line(64, 20, 132, 13, 'gold', 2);
  for (const [x, y] of [
    [70, 21],
    [127, 15],
  ]) {
    for (const a of [x - 12, x + 12]) g.line(x, y, a, y + 20, 'deep', 2);
    for (const a of [x - 12, x + 12]) g.line(x, y, a, y + 20, 'gold');
    dish(g, x, y + 21, 14, 'peach');
  }
  grain(g, 70, 40, 11, 4, 'deep', 'earth', 45);
  g.board(121, 24, 12, 11, 'plum', 'chalk');
  g.r(124, 22, 6, 2, 'gold');
}
function placard(g, x, y) {
  g.record('Sign with a space left bare', x, y, 75, 40);
  for (let a of [x + 6, x + 60]) timber(g, a, y + 9, 7, 31);
  g.board(x, y, 74, 31, 'pine', 'chalk');
  g.r(x + 3, y + 3, 68, 25, 'bank');
  g.r(x + 5, y + 5, 64, 21, 'paper');
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 6; i++) {
      if (j === 1 && i < 3) continue;
      const b = y + 9 + 6 * j,
        u = x + 8 + i * 10;
      g.row(u, b, 5 + g.rnd(4), j === 1 ? 'red' : 'earth');
      g.dot(u + 4, b - 2, 'plum');
      g.r(u + 6, b - 1, 1, 2, 'clay');
    }
  g.row(x + 9, y + 16, 26, 'peach');
}
function needle(g, x, y) {
  g.record('Thread on a needle', x - 2, y - 28, 45, 31);
  g.tether(x + 5, y - 22, x + 38, y - 19, 18, 'red');
  g.line(x, y - 26, x + 26, y, 'ink', 2);
  g.line(x, y - 26, x + 26, y, 'white');
  rim(g, x + 3, y - 23, 2, 2, 'chalk');
  g.r(x + 3, y - 23, 3, 1, 'berry');
}
export const plates = {
  sack: ['spice', 'pine', 'pool', 'slips', splitBag],
  regulars: [
    'evening',
    'berry',
    'red',
    'pots',
    (g) => {
      chair(g, 57, 'pine', 'pool', true);
      chair(g, 111, 'berry', 'red', false);
      dish(g, 160, 51, 16);
      pot(g, 157, 49, 8, 13, 'chalk', 'sand', 'aqua');
    },
  ],
  handles: [
    'trees',
    'bank',
    'pool',
    'pots',
    (g) => {
      pot(g, 85, 46, 21, 28, 'lake', 'blue', 'aqua', 2);
      pot(g, 125, 53, 16, 17, 'peach', 'warm', 'gold', 2);
      for (let j = 0; j < 3; j++) rim(g, 61 + 9 * j, 51 + j, 6, 4, 'chalk', 2);
    },
  ],
  wandering: [
    'gate',
    'berry',
    'warm',
    'food',
    (g) => {
      stand(g, 53, 11);
      g.roll(128, 49, 28, 'peach', 'burnt', 'gold');
      for (let i = 0; i < 7; i++) g.r(132 + i * 3, 50, 1, i % 2 ? 2 : 4, 'earth');
      g.line(48, 49, 48, 60, 'chalk');
      g.line(55, 49, 55, 60, 'chalk');
    },
  ],
  simmer: ['evening', 'pine', 'pool', 'food', copper],
  change: [
    'gate',
    'bank',
    'blue',
    'slips',
    (g) => {
      for (let j = 0; j < 3; j++) round(g, 58 + j * 14, 46 + j * 4, 17 - j * 6);
      g.shadow(116, 52, 21);
      g.medallion(116, 34, 18, 'saffron');
      rim(g, 116, 33, 16, 15, 'paper');
      rim(g, 116, 33, 13, 12, 'gold');
      for (let j = 0; j < 16; j++)
        g.dot(116 + Math.cos((j * Math.PI) / 8) * 10, 33 + Math.sin((j * Math.PI) / 8) * 9, 'warm');
      g.parcel(149, 36, 30, 18, 'red');
    },
  ],
  hem: [
    'loom',
    'berry',
    'red',
    'dye',
    (g) => {
      cloth(g, 58, 23, 'plum', 'berry', 'chalk');
      cloth(g, 73, 28, 'red', 'plum', 'sand');
      g.paper(80, 34, 22, 12);
      g.row(75, 48, 33, 'white');
      for (let i = 0; i < 6; i++) g.dot(76 + 5 * i, 49, 'gold');
      needle(g, 108, 53);
      g.roll(143, 46, 34, 'plum', 'deep', 'chalk');
    },
  ],
  cart: ['gate', 'pine', 'cedar', 'weights', barrow],
  greens: [
    'loom',
    'bank',
    'blue',
    'dye',
    (g) => {
      cloth(g, 59, 21, 'forest', 'pine', 'aqua');
      cloth(g, 103, 22, 'leaf', 'pear', 'lime');
      g.roll(76, 48, 52, 'pine', 'forest', 'aqua');
      g.roll(114, 51, 42, 'leaf', 'cedar', 'pear');
    },
  ],
  partners: [
    'trees',
    'pine',
    'cedar',
    'slips',
    (g) => {
      g.parcel(68, 20, 63, 31, 'berry', 'gold');
      g.paper(60, 32, 30, 17);
      g.paper(110, 34, 29, 17);
      g.medallion(67, 47, 5, 'pool');
      g.medallion(132, 49, 5, 'red');
    },
  ],
  cup: [
    'evening',
    'bank',
    'pool',
    'pots',
    (g) => {
      dish(g, 97, 52, 39, 'aqua');
      pot(g, 96, 49, 23, 26, 'paper', 'sand', 'blue');
      for (const x of [82, 87, 91, 105, 110]) g.r(x, 38, 2, 2, 'lake');
      for (const [x, y, u, v] of [
        [95, 25, 100, 31],
        [100, 31, 97, 37],
        [97, 37, 103, 42],
      ])
        g.line(x, y, u, v, 'earth');
      g.dot(97, 30, 'night');
      g.dot(99, 34, 'night');
      g.roll(146, 48, 32, 'pine', 'forest', 'blue');
    },
  ],
  pepper: ['spice', 'berry', 'red', 'food', scale],
  point: [
    'spice',
    'pine',
    'pool',
    'slips',
    (g) => {
      for (let i = 0; i < 3; i++) {
        const x = 64 + 36 * i;
        g.board(x - 15, 20, 31, 30, 'bank', 'gold');
        if (i === 0) loaves(g, x, 37, 1);
        else if (i === 1) pot(g, x - 3, 43, 8, 13, 'peach', 'warm', 'gold');
        else g.plant(x, 44, 13, 'cedar', 'pear', true);
      }
      g.reed(73, 55, 29);
    },
  ],
  supper: [
    'evening',
    'berry',
    'warm',
    'pots',
    (g) => {
      dish(g, 74, 43, 22);
      grain(g, 74, 41, 16, 6, 'peach', 'gold');
      pot(g, 111, 42, 14, 15, 'lake', 'pool', 'chalk', 2);
      g.oval(111, 26, 10, 2, 'warm');
      g.paper(87, 42, 34, 15);
      loaves(g, 138, 50, 3);
    },
  ],
  eggs: ['gate', 'pine', 'pool', 'slips', eggTray],
  apology: [
    'trees',
    'bank',
    'pool',
    'weights',
    (g) => {
      g.jar(83, 50, 18, 37, 'peach', 'warm', 'paper');
      for (const z of [24, 31, 38]) g.row(68, z, 30, 'bank');
      for (const x of [109, 132, 142]) {
        g.polygon(
          [
            [x, 53],
            [x + 3, 39],
            [x + 12, 42],
            [x + 10, 51],
          ],
          'deep'
        );
        g.polygon(
          [
            [x + 1, 51],
            [x + 4, 40],
            [x + 11, 43],
            [x + 9, 50],
          ],
          'peach'
        );
        g.row(x + 4, 45, 6, 'bank');
      }
    },
  ],
  sign: [
    'trees',
    'berry',
    'red',
    'dye',
    (g) => {
      placard(g, 57, 14);
      needle(g, 146, 54);
    },
  ],
  noon: [
    'spice',
    'pine',
    'cedar',
    'weights',
    (g) => {
      fare(g, 58, 16);
      fare(g, 97, 16);
      g.r(57, 38, 77, 4, 'deep');
      g.reed(95, 56, 31);
      g.paper(66, 40, 26, 15);
      g.oval(152, 49, 18, 6, 'earth');
      g.oval(152, 48, 18, 6, 'chalk');
      g.line(150, 48, 165, 51, 'clay');
      g.r(149, 28, 3, 20, 'plum');
      g.r(149, 28, 1, 20, 'gold');
    },
  ],
  dough: [
    'evening',
    'berry',
    'red',
    'food',
    (g) => {
      basket(g, 80, 53, 28, 15);
      loaves(g, 60, 37, 8);
      dish(g, 128, 51, 30, 'gold');
      loaves(g, 119, 43, 2);
      key(g, 117, 49);
    },
  ],
  friends: [
    'gate',
    'bank',
    'blue',
    'weights',
    (g) => {
      fare(g, 81, 14);
      g.board(58, 35, 85, 17, 'earth', 'gold');
      for (let i = 0; i < 5; i++) {
        g.paper(61 + i * 16, 37, 13, 12, 'chalk');
        g.dot(66 + i * 16, 40, 'red');
        round(g, 66 + i * 16, 53, 4);
      }
    },
  ],
};

export function drawMarket(plot, id, take, turn = 0, chosen = null) {
  const [street, dye, lit, kind, subject] = plates[id];
  const g = worktop(plot, take, street === 'evening' ? 'camp' : 'market');
  city(g, street, dye, lit);
  side(g, kind);
  subject(g);
  for (let i = 0; i < Math.min(turn, 8); i++) g.r(53 + i * 11, 60, 5, 2, 'gold');
  if (chosen != null) {
    g.record('Shopkeeper’s stamp', 169, 41, 16, 16);
    g.medallion(177, 50, 7, chosen ? 'red' : 'pine');
  }
}
