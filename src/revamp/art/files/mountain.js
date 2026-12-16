// Above the snow line. A low sunset on one slope, blue shade on the
// other. The windows look towards the same pass on the two sides of the village.
import { worktop } from './desk.js';
function spruce(g, x, y, h) {
  const { r, row, line, dot } = g;
  r(x - 1, y - h, 3, h, 'steep');
  for (let i = 0; i < 3; i++) {
    const b = y - h + Math.floor(i * h * 0.24),
      w = Math.floor(h * 0.15) + i,
      k = Math.floor(h * 0.35);
    for (let a = 0; a <= k; a++) {
      const d = Math.round((w * a) / k);
      row(x - d, b + a, d * 2 + 1, 'forest');
      if (d) row(x - d, b + a, d, 'cedar');
      if (a < 3) row(x - d, b + a, d + 1, 'frost');
    }
    line(x, b, x - w, b + k, 'pear');
    if (h > 16) {
      dot(x - 1, b + 4, 'spray');
      row(x + 2, b + k - 1, 2, 'leaf');
    }
  }
  r(x - 3, y - 1, 7, 2, 'sky');
}
function crag(g, x, y, w, night) {
  const { polygon, line, r, dot } = g;
  polygon(
    [
      [x - w, 37],
      [x - 8, y + 5],
      [x - 4, y + 5],
      [x, y],
      [x + 7, y + 6],
      [x + 9, y + 5],
      [x + w, 37],
    ],
    night ? 'steep' : 'rock'
  );
  polygon(
    [
      [x - w, 37],
      [x - 8, y + 5],
      [x - 4, y + 5],
      [x, y],
      [x + 2, y + 5],
      [x - 5, y + 20],
      [x - 3, y + 15],
      [x - 14, 37],
    ],
    night ? 'rock' : 'leaf'
  );
  polygon(
    [
      [x - 14, y + 12],
      [x - 8, y + 5],
      [x - 5, y + 5],
      [x, y],
      [x + 7, y + 6],
      [x + 9, y + 5],
      [x + 17, y + 13],
      [x + 7, y + 9],
      [x + 10, y + 14],
      [x + 2, y + 7],
      [x - 4, y + 15],
      [x - 4, y + 8],
    ],
    night ? 'mid' : 'frost'
  );
  line(x - 10, y + 8, x - 4, y + 5, night ? 'sky' : 'cloud');
  r(x - 2, y + 3, 3, 1, 'paper');
  dot(x + 3, y + 6, 'mid');
}
function lodge(g, x, y, w, h, n = 0) {
  const { r, row, polygon, record, dot, oval } = g;
  const t = y - h,
    peak = x + Math.floor(w * 0.38);
  record('Stone house in the pass', x - 3, t - 10, w + 7, h + 12);
  oval(x + Math.floor(w / 2), y, Math.floor(w * 0.58), 2, 'leaf');
  r(x, t, w, h, 'forest');
  r(x + 1, t + 1, w - 2, h - 1, n ? 'steep' : 'clay');
  r(peak, t + 1, w - (peak - x) - 1, h - 1, n ? 'rock' : 'peach');
  r(x + w - 8, t - 8, 4, 10, 'deep');
  row(x + w - 9, t - 9, 6, 'frost');
  polygon(
    [
      [x - 4, t + 2],
      [peak, t - 8],
      [x + w + 4, t + 2],
    ],
    'deep'
  );
  polygon(
    [
      [x - 4, t],
      [peak, t - 9],
      [x + w + 4, t],
      [peak, t - 5],
    ],
    'frost'
  );
  row(x - 2, t + 3, w + 5, 'ink');
  row(x - 1, t + 4, w + 3, 'earth');
  const light = n ? 'flame' : 'gold';
  for (let a = x + 3; a < x + w - 4; a += 8) {
    r(a, t + 6, 5, 6, 'deep');
    r(a + 1, t + 7, 3, 3, light);
    r(a + 2, t + 7, 1, 3, 'white');
    dot(a + 1, t + 6, 'chalk');
  }
  if (h > 16) {
    r(peak - 4, y - 10, 9, 10, 'night');
    r(peak - 3, y - 9, 6, 9, 'burnt');
    row(peak - 5, y - 11, 10, 'chalk');
    dot(peak + 1, y - 4, 'gold');
  }
}
function outside(g, n, mood) {
  const { sky, r, row, oval, line, rnd, dot, ridge, record } = g;
  const night = mood === 'night';
  record('Snow rim and distant houses', 0, 0, 192, 64);
  for (let i = 0; i < n; i++) rnd(19);
  if (night) {
    r(0, 0, 192, 40, 'ink');
    r(0, 6, 192, 30, 'steep');
    r(0, 17, 192, 20, 'rock');
    for (let k = 0; k < 78; k++) dot(rnd(192), rnd(19), 'frost');
  } else sky(33);
  const sun = n % 2 ? 39 : 148;
  oval(sun, 10, 8, 8, night ? 'rock' : 'chalk');
  oval(sun, 10, 6, 6, 'white');
  if (night) oval(sun + 3, 8, 5, 5, 'steep');
  const peaks = [[0, 21]];
  for (let i = 0; i < 15; i++) peaks.push([8 + i * 15, 10 + rnd(12)]);
  ridge(38, peaks, night ? 'steep' : 'far', night ? 'rock' : 'cloud');
  crag(g, 14 + rnd(8), 6 + rnd(8), 45, night);
  crag(g, 92 + rnd(15), 5 + rnd(6), 50, night);
  crag(g, 164 + rnd(10), 6 + rnd(5), 41, night);
  for (let i = 0; i < 36; i++) {
    const x = rnd(192);
    row(x, rnd(7) + 19, 1 + rnd(8), night ? 'rock' : 'mid');
  }
  r(0, 32, 192, 32, night ? 'cedar' : 'pear');
  for (let x = 0; x < 192; x += 8) if (x % 24 || n % 2) spruce(g, x + rnd(5), 35, 5 + rnd(7));
  g.polygon(
    [
      [0, 30],
      [61, 33],
      [143, 36],
      [192, 28],
      [192, 64],
      [0, 64],
    ],
    night ? 'leaf' : 'frost'
  );
  r(0, 52, 192, 12, night ? 'mid' : 'spray');
  for (let i = 0; i < 134; i++) row(rnd(192), 38 + rnd(26), rnd(5) + 1, night ? 'cedar' : 'mid');
  if (mood !== 'clear') {
    lodge(g, n % 2 ? 148 : 15, 37, 28, 15, night);
  }
  if (n % 2) {
    spruce(g, 4, 45, 31);
    spruce(g, 13, 47, 21);
    spruce(g, 184, 44, 28);
  } else {
    spruce(g, 178, 43, 22);
    spruce(g, 188, 45, 31);
    spruce(g, 4, 43, 20);
  }
  if (mood === 'snow')
    for (let i = 0; i < 140; i++) {
      const x = rnd(192),
        y = rnd(52);
      line(x, y, x + 1, y - 1, 'white');
    }
}
function counter(g, n = 0) {
  const { r, row, strata, record } = g;
  record('Hand hewn table', 0, 37, 192, 27);
  r(0, 38, 192, 26, 'deep');
  for (let y = 39; y < 63; y += 8) {
    r(0, y, 192, 7, 'burnt');
    row(0, y, 192, 'peach');
    strata(0, y + 2, 192, 4, 'clay', 'earth', 32);
  }
  row(0, 38, 192, 'chalk');
  if (n) g.textile(20, 40, 152, 18, n === 1 ? 'lake' : 'berry', n === 1 ? 'pine' : 'red', 'chalk');
}
function house(g, night = false, frame = false) {
  const { r, row, record, line, dot } = g;
  record('Shuttered windows facing the pass', 0, 0, 192, 40);
  for (const [x, w] of frame
    ? [
        [0, 52],
        [140, 52],
      ]
    : [
        [0, 10],
        [57, 80],
        [183, 9],
      ]) {
    r(x, 0, w, 40, 'earth');
    for (let y = 1; y < 38; y += 7) {
      r(x, y, w, 6, night ? 'deep' : 'burnt');
      row(x, y + 1, w, 'clay');
      r(x + 1, y + 2, 2, 3, 'peach');
      dot(x + w - 3, y + 3, 'peach');
    }
  }
  for (const x of frame ? [47, 137] : [7, 54, 132, 181]) {
    r(x, 0, 7, 40, 'ink');
    r(x + 1, 0, 4, 40, 'burnt');
    r(x + 1, 0, 1, 37, 'sand');
    for (const y of [4, 29]) {
      r(x - 1, y, 9, 3, 'night');
      dot(x + 2, y + 1, 'gold');
    }
  }
  r(0, 0, 192, 4, 'night');
  row(1, 3, 192, 'peach');
  r(0, 33, 192, 7, 'deep');
  r(0, 34, 192, 2, 'sand');
  if (!frame) {
    g.board(63, 6, 67, 23, night ? 'ink' : 'plum', 'peach');
    for (let i = 0; i < 7; i++) {
      const x = 69 + i * 9;
      line(x, 10, x - 3, 14, 'peach');
      line(x, 10, x + 3, 14, 'peach');
      dot(x, 15, 'gold');
    }
  }
  for (const x of frame ? [39, 155] : [15, 173]) g.lamp(x, 3, 3);
}
function steam(g, x, y, n) {
  for (let j = 0; j < n; j++) {
    const a = x + j * 7;
    for (let t = 0; t < 11; t++) {
      g.row(a + Math.round(Math.sin((t + j) / 2) * 1.4), y - t, 2, t % 4 ? 'frost' : 'spray');
    }
  }
}
function cutStone(g, x, y, w, h, snow = true) {
  const { r, row, dot } = g;
  r(x, y, w, h, 'forest');
  r(x + 1, y + 1, w - 2, h - 2, 'rock');
  r(x + 1, y + 1, w - 3, Math.floor(h / 2), 'leaf');
  r(x + 1, y + 3, 2, h - 4, 'mid');
  row(x + 4, y + h - 3, 4, 'steep');
  dot(x + w - 3, y + 2, 'pear');
  if (snow) {
    r(x + 1, y - 1, w - 2, 3, 'pear');
    r(x + 1, y - 2, w - 3, 3, 'frost');
    r(x + 3, y, 3, 3, 'spray');
    dot(x + 4, y + 1, 'frost');
  }
}
function knot(g, x, y) {
  g.oval(x, y, 4, 4, 'deep');
  g.oval(x, y - 1, 3, 3, 'clay');
  g.line(x - 2, y + 1, x + 2, y - 2, 'sand', 2);
  g.dot(x, y - 2, 'white');
}
function rail(g, x, y, h = 28) {
  g.board(x, y, 7, h, 'earth', 'peach');
  g.r(x - 1, y - 2, 10, 4, 'rock');
  g.r(x, y - 3, 8, 3, 'frost');
  g.dot(x + 2, y + 6, 'gold');
}
function mug(g, x, y, c = 'lake', tea = 'earth') {
  const { r, row, oval, dot } = g;
  g.shadow(x, y, 14);
  oval(x + 9, y - 10, 7, 7, 'ink');
  oval(x + 9, y - 10, 6, 6, c);
  oval(x + 9, y - 10, 4, 4, 'night');
  r(x - 10, y - 15, 21, 13, 'ink');
  r(x - 8, y - 15, 17, 13, c);
  r(x - 6, y - 10, 3, 6, 'blue');
  r(x - 7, y - 1, 14, 2, 'ink');
  row(x - 7, y - 3, 14, 'gold');
  oval(x, y - 15, 11, 4, 'ink');
  oval(x, y - 15, 10, 3, 'paper');
  oval(x, y - 14, 8, 2, tea);
  row(x - 5, y - 15, 5, 'peach');
  dot(x + 3, y - 14, 'sand');
}
function mark(g, x, y, t = 'gold') {
  g.r(x - 1, y - 3, 3, 7, 'night');
  g.r(x - 3, y - 1, 7, 3, 'night');
  g.r(x, y - 2, 1, 5, t);
  g.r(x - 2, y, 5, 1, t);
  g.dot(x, y, 'white');
}
export const plates = {
  quilt: [
    'night',
    'Five folded blankets and six bed pegs',
    (g) => {
      house(g, true);
      counter(g, 1);
      const { r, dot, oval, row, line } = g;
      for (let i = 0; i < 6; i++) {
        const x = 67 + i * 10;
        oval(x + 3, 15, 3, 3, 'ink');
        oval(x + 3, 14, 2, 2, 'peach');
        dot(x + 3, 13, 'paper');
        if (i !== 5) {
          r(x + 1, 16, 5, 9, ['red', 'lake', 'pine', 'plum', 'burnt'][i]);
          row(x + 1, 21, 5, 'sand');
        }
      }
      for (let i = 0; i < 5; i++) {
        const j = i % 3,
          y = 48 - j * 10,
          x = (i < 3 ? 43 : 103) + j * 2,
          c = ['red', 'lake', 'berry', 'cedar', 'burnt'][i];
        r(x - 2, y + 1, 54, 9, 'ink');
        r(x + 1, y - 1, 49, 10, c);
        row(x + 1, y - 1, 49, 'pink');
        row(x + 2, y + 6, 46, 'deep');
        for (let k = 0; k < 2; k++) r(x + 8 + 32 * k, y, 3, 8, 'chalk');
        for (let k = 16; k < 38; k += 6) {
          line(x + k, y + 2, x + k + 2, y + 4, 'gold');
          line(x + k + 2, y + 4, x + k + 4, y + 2, 'gold');
        }
        oval(x + 1, y + 4, 5, 5, 'night');
        oval(x + 1, y + 3, 4, 4, 'sand');
        oval(x + 1, y + 3, 3, 3, c);
        row(x, y + 3, 4, 'paper');
      }
      g.reed(159, 55, 7);
    },
  ],
  soupPot: [
    'dawn',
    'The soup, a warm ladle and a note for tomorrow',
    (g) => {
      house(g);
      counter(g, 2);
      const { r, oval, row, dot, line } = g;
      g.paper(121, 29, 39, 23);
      g.medallion(148, 44, 7);
      g.reed(156, 56, 8);
      g.shadow(79, 53, 31);
      for (const x of [49, 108]) {
        oval(x, 33, 11, 6, 'ink');
        oval(x, 32, 9, 4, 'sand');
        oval(x, 32, 7, 3, 'night');
      }
      oval(79, 38, 31, 17, 'ink');
      oval(79, 37, 29, 16, 'lake');
      oval(73, 36, 21, 15, 'pool');
      r(49, 28, 61, 10, 'lake');
      oval(79, 29, 32, 10, 'ink');
      oval(79, 28, 30, 9, 'chalk');
      oval(79, 28, 28, 7, 'burnt');
      oval(79, 29, 26, 6, 'flame');
      for (let i = 0; i < 34; i++)
        r(59 + g.rnd(39), 26 + g.rnd(6), 3, 2, ['gold', 'cedar', 'burnt', 'white'][i % 4]);
      line(93, 30, 124, 10, 'ink', 4);
      line(94, 29, 124, 10, 'sand', 2);
      oval(91, 30, 6, 2, 'earth');
      row(52, 38, 54, 'gold');
      r(57, 40, 4, 5, 'aqua');
      dot(61, 46, 'spray');
      steam(g, 63, 19, 4);
    },
  ],
  icyStep: [
    'snow',
    'A film of ice on the top stair',
    (g) => {
      const { r, row, line } = g;
      for (let j = 3; j >= 0; j--) {
        const x = 33 + j * 6,
          y = 13 + j * 12;
        cutStone(g, x, y, 106 - j * 2, 15, false);
        r(x + 2, y, 102 - j * 2, 6, j ? 'mid' : 'sky');
        row(x + 2, y, 101 - j * 2, 'frost');
        for (let i = 0; i < 12; i++) row(x + 5 + g.rnd(80), y + g.rnd(5), 6, 'pear');
      }
      for (let i = 0; i < 3; i++) {
        let x = 61 + i * 18;
        line(x, 18, x + 10, 13, 'frost', 2);
        line(x + 5, 18, x + 14, 14, 'aqua');
      }
      mark(g, 97, 13, 'spray');
      mark(g, 59, 18, 'white');
      for (let j = 0; j < 4; j++) {
        const a = 74 + j * 9,
          b = 52 - j * 7;
        g.oval(a, b, 4, 2, 'rock');
        g.oval(a + 3, b - 3, 3, 1, 'leaf');
      }
      rail(g, 21, 11, 32);
      rail(g, 153, 20, 38);
      g.rope(153, 25, 136, 15, 4);
      g.line(22, 14, 45, 37, 'earth', 3);
      g.line(22, 14, 45, 37, 'sand');
    },
  ],
  roofGoat: [
    'clear',
    'A white goat on the clinic roof',
    (g) => {
      const { r, row, line, oval, dot, polygon } = g;
      // A real mountain goat in silhouette. Four separate hooves and a lifted tail.
      r(16, 40, 125, 24, 'earth');
      r(20, 42, 117, 22, 'peach');
      r(115, 23, 11, 21, 'deep');
      g.board(113, 21, 15, 5);
      polygon(
        [
          [7, 41],
          [69, 23],
          [150, 41],
        ],
        'night'
      );
      polygon(
        [
          [10, 39],
          [69, 23],
          [146, 39],
        ],
        'clay'
      );
      for (let y = 30; y <= 40; y += 4) {
        const start = 70 - (y - 24) * 4;
        row(start, y, 2 * (70 - start), 'earth');
        row(start + 2, y - 1, 2 * (68 - start), 'peach');
      }
      for (const x of [44, 95]) {
        g.arch(x, 46, 10, 23, 'burnt');
        g.arch(x, 48, 8, 21, 'ink');
        r(x - 4, 52, 7, 10, 'gold');
        r(x - 1, 49, 1, 15, 'earth');
      }
      row(6, 40, 143, 'ink');
      r(7, 41, 140, 2, 'rock');
      row(8, 40, 138, 'frost');
      for (let j = 0; j < 18; j++) r(9 + j * 8, 43, 4, 4, 'earth');
      // A pair of board steps at the quiet end of the roof.
      for (let y = 0; y < 5; y++) cutStone(g, 140 + y * 5, 39 + y * 5, 22, 6, false);
      g.record('Goat standing on the ridge', 45, 3, 45, 27);
      for (const [x, y] of [
        [51, 28],
        [57, 26],
        [72, 26],
        [78, 27],
      ]) {
        line(x, 18, x - 1, y - 1, 'ink', 3);
        line(x + 1, 17, x, y - 3, 'chalk');
        row(x - 2, y, 4, 'night');
      }
      oval(64, 16, 16, 7, 'ink');
      oval(64, 15, 15, 6, 'paper');
      row(59, 20, 14, 'smoke');
      polygon(
        [
          [71, 12],
          [77, 5],
          [82, 7],
          [79, 19],
          [70, 20],
        ],
        'chalk'
      );
      r(76, 7, 8, 9, 'ink');
      r(77, 7, 6, 8, 'paper');
      r(81, 10, 7, 5, 'ink');
      r(81, 10, 6, 4, 'chalk');
      r(81, 14, 2, 4, 'white');
      line(79, 7, 77, 3, 'ink', 2);
      line(77, 3, 72, 2, 'ink');
      line(82, 7, 82, 2, 'earth', 2);
      line(79, 10, 74, 9, 'smoke', 2);
      line(50, 14, 46, 10, 'ink', 3);
      line(50, 14, 46, 10, 'paper');
      r(73, 14, 6, 2, 'red');
      dot(76, 16, 'gold');
    },
  ],
  earthCup: [
    'dawn',
    'Clay at the bottom of Badr’s cup',
    (g) => {
      counter(g, 1);
      g.paper(121, 31, 35, 18);
      g.reed(143, 52, 15);
      g.jar(57, 49, 14, 32, 'clay', 'earth', 'pink');
      mug(g, 91, 52, 'pine', 'burnt');
      g.oval(91, 38, 7, 2, 'earth');
      g.row(86, 38, 5, 'clay');
      g.dot(89, 37, 'paper');
      mug(g, 121, 56, 'berry', 'spray');
      for (let j = 0; j < 23; j++)
        g.row(69 + g.rnd(23), 50 + g.rnd(6), 1 + g.rnd(3), j % 2 ? 'earth' : 'peach');
      steam(g, 85, 30, 2);
    },
  ],
  logPile: [
    'snow',
    'A low end in the wood stack',
    (g) => {
      const { r, row, line, oval, dot } = g;
      rail(g, 24, 17, 39);
      rail(g, 152, 18, 38);
      g.line(25, 23, 153, 23, 'deep', 2);
      g.row(25, 23, 128, 'sand');
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < [8, 5, 5, 3][j]; i++) {
          const x = 38 + 14 * i + (j % 2) * 6,
            y = 49 - j * 10;
          line(x, y, x + 12, y - 4, 'night', 8);
          line(x + 1, y - 1, x + 12, y - 4, 'burnt', 6);
          row(x + 9, y - 4, 7, 'peach');
          oval(x + 3, y, 8, 7, 'ink');
          oval(x + 3, y - 1, 7, 6, 'earth');
          oval(x + 3, y - 1, 5, 5, 'peach');
          oval(x + 3, y - 1, 3, 3, 'burnt');
          oval(x + 3, y - 1, 2, 2, 'sand');
          dot(x + 3, y - 1, 'deep');
          if (j === 3 || i > 5) {
            r(x - 3, y - 8, 14, 3, 'frost');
            dot(x - 1, y - 5, 'white');
          }
        }
      for (let i = 0; i < 10; i++) r(109 + g.rnd(33), 54 + g.rnd(6), 4, 1, 'earth');
    },
  ],
  ridgeLight: [
    'night',
    'One lamp seen by both houses',
    (g) => {
      const { r, row, oval, line, dot } = g;
      lodge(g, 19, 52, 45, 24, 1);
      lodge(g, 133, 52, 43, 25, 1);
      r(71, 0, 51, 64, 'ink');
      r(74, 0, 45, 64, 'earth');
      r(78, 5, 37, 39, 'plum');
      r(80, 6, 33, 37, 'night');
      r(82, 7, 29, 31, 'warm');
      r(84, 9, 25, 27, 'flame');
      r(86, 11, 21, 22, 'gold');
      for (const x of [79, 111]) {
        r(x, 4, 4, 40, 'deep');
        r(x, 5, 1, 37, 'peach');
      }
      for (const y of [6, 39]) {
        r(75, y, 42, 5, 'night');
        row(75, y, 42, 'sand');
      }
      oval(97, 24, 11, 11, 'chalk');
      g.lamp(96, 10, 6);
      for (let j = 0; j < 5; j++) row(75, 46 + j * 4, 43, 'burnt');
      for (const x of [44, 150]) {
        line(x, 55, 97, 53, 'mid');
        dot(x, 55, 'white');
      }
    },
  ],
  boots: [
    'dawn',
    'One pair at the hearth and prints going downhill',
    (g) => {
      const { r, line, row, oval, dot } = g;
      house(g);
      counter(g);
      for (const [x, y, c, h] of [
        [51, 49, 'earth', 'burnt'],
        [99, 54, 'burnt', 'clay'],
      ]) {
        g.shadow(x + 16, y, 21);
        g.board(x, y - 34, 22, 26, c, 'sand');
        r(x + 1, y - 28, 20, 24, 'ink');
        r(x + 2, y - 28, 18, 23, c);
        r(x, y - 12, 31, 12, 'ink');
        oval(x + 28, y - 6, 11, 6, 'ink');
        r(x + 2, y - 13, 26, 10, h);
        oval(x + 28, y - 7, 10, 5, h);
        r(x - 1, y - 36, 25, 6, 'deep');
        r(x, y - 35, 23, 4, 'paper');
        row(x + 1, y - 31, 21, 'peach');
        r(x, y - 3, 38, 4, 'ink');
        row(x + 1, y - 3, 35, 'peach');
        for (let a = 2; a < 38; a += 6) r(x + a, y + 1, 3, 2, 'night');
        for (let j = 0; j < 3; j++) {
          const z = y - 26 + j * 5;
          line(x + 10, z, x + 19, z + 4, 'chalk');
          line(x + 19, z, x + 10, z + 4, 'sand');
          dot(x + 10, z, 'gold');
        }
        row(x + 25, y - 11, 8, 'sand');
      }
      for (let i = 0; i < 6; i++) {
        const x = 18 + i * 5,
          y = 32 - Math.floor(i * 0.72) - (i % 2);
        row(x - 2, y, 6, 'frost');
        oval(x, y, 2, 1, 'rock');
        row(x + 1, y - 1, 2, 'forest');
      }
      g.roll(138, 48, 37, 'lake', 'bank', 'blue');
    },
  ],
  clapper: [
    'dawn',
    'A noon bell and the short end of the rope',
    (g) => {
      const { r, row, line, oval, dot, polygon } = g;
      for (const x of [49, 133]) {
        cutStone(g, x, 0, 13, 64, false);
        for (let y = 5; y < 64; y += 10) row(x + 1, y, 12, 'forest');
        g.board(x - 1, 4, 15, 6);
        g.board(x - 1, 49, 15, 6);
      }
      g.board(43, 2, 108, 9, 'burnt', 'sand');
      r(44, 1, 106, 3, 'frost');
      r(143, 2, 3, 6, 'pear');
      g.board(93, 8, 8, 12);
      oval(97, 47, 6, 5, 'ink');
      oval(97, 46, 4, 4, 'warm');
      polygon(
        [
          [70, 43],
          [76, 37],
          [82, 21],
          [90, 16],
          [104, 16],
          [112, 21],
          [118, 37],
          [124, 43],
        ],
        'ink'
      );
      polygon(
        [
          [74, 42],
          [79, 37],
          [84, 21],
          [92, 17],
          [102, 17],
          [110, 22],
          [116, 37],
          [121, 42],
        ],
        'saffron'
      );
      polygon(
        [
          [81, 38],
          [86, 22],
          [92, 18],
          [98, 18],
          [95, 37],
        ],
        'gold'
      );
      line(87, 24, 84, 33, 'chalk', 2);
      for (const y of [25, 34]) {
        r(83, y, 28, 2, 'earth');
        row(84, y, 26, 'chalk');
      }
      r(70, 40, 55, 6, 'deep');
      r(71, 40, 53, 3, 'gold');
      row(73, 40, 48, 'white');
      line(97, 49, 95, 55, 'night', 3);
      line(97, 49, 95, 55, 'sand');
      for (let i = 0; i < 4; i++) line(96, 54, 93 + i * 2, 57 + (i % 2), 'earth');
      dot(97, 12, 'gold');
    },
  ],
  terraceWall: [
    'snow',
    'Two terraces meeting at a fallen wall',
    (g) => {
      const { r, row, line, oval } = g;
      lodge(g, 36, 32, 35, 17);
      lodge(g, 109, 35, 38, 18, 1);
      r(0, 39, 71, 25, 'steep');
      r(112, 47, 80, 17, 'rock');
      for (const x of [-11, 12, 35, 58, 126, 149, 172])
        for (let j = 0; j < 3; j++)
          cutStone(g, x - (j % 2) * 6, (x < 90 ? 32 : 41) + 10 * j, 23, 11, !j);
      for (const [x, y, w] of [
        [73, 47, 22],
        [87, 39, 19],
        [99, 52, 24],
        [120, 44, 15],
        [65, 55, 18],
      ]) {
        oval(x + w / 2, y + 8, Math.floor(w / 2) + 2, 2, 'steep');
        cutStone(g, x, y, w, 10, false);
        row(x + 1, y + 3, 6, 'smoke');
      }
      line(81, 40, 87, 44, 'ink', 2);
      line(87, 44, 83, 47, 'ink', 2);
      cutStone(g, 87, 33, 14, 7);
    },
  ],
  fineGuest: [
    'night',
    'A full bowl and an untouched spoon',
    (g) => {
      house(g, true, true);
      counter(g, 2);
      const { r, row, line, oval, dot } = g;
      g.paper(51, 38, 51, 15);
      g.roll(30, 42, 39, 'pine', 'forest', 'blue');
      g.shadow(105, 54, 24);
      oval(105, 43, 23, 13, 'ink');
      oval(105, 42, 21, 12, 'clay');
      oval(105, 40, 21, 10, 'peach');
      oval(105, 38, 24, 8, 'ink');
      oval(105, 37, 22, 7, 'chalk');
      oval(105, 37, 19, 5, 'earth');
      oval(107, 38, 16, 4, 'warm');
      row(95, 36, 14, 'flame');
      row(103, 39, 6, 'peach');
      dot(100, 38, 'gold');
      for (let i = 0; i < 8; i++) r(90 + i * 4, 46, 2, 2, 'paper');
      line(132, 51, 155, 42, 'ink', 3);
      line(132, 50, 155, 41, 'gold', 2);
      oval(155, 42, 7, 4, 'deep');
      oval(155, 41, 6, 3, 'sand');
      oval(156, 41, 4, 2, 'earth');
      steam(g, 96, 27, 3);
      g.lamp(97, 3, 2);
    },
  ],
  coil: [
    'clear',
    'An old rope with one pale frayed length',
    (g) => {
      counter(g, 1);
      const { r, oval, row, line, dot } = g;
      g.board(28, 24, 9, 32);
      g.rope(32, 27, 54, 36, 3);
      knot(g, 32, 27);
      g.board(146, 22, 9, 35);
      g.rope(118, 39, 150, 26, 2);
      knot(g, 150, 27);
      for (let i = 0; i < 4; i++) {
        const y = 47 - i * 6;
        oval(88, y, 37, 11, 'ink');
        oval(88, y - 1, 36, 10, 'burnt');
        oval(88, y - 3, 35, 9, 'sand');
        oval(88, y - 3, 30, 6, 'earth');
        oval(88, y - 2, 28, 5, 'deep');
        for (let j = 0; j < 20; j++) {
          let a = ((j + 0.17 * i) * Math.PI) / 10;
          let u = 88 + 33 * Math.cos(a),
            v = y - 3 + 7 * Math.sin(a);
          line(u, v - 1, u + 1, v + 2, 'peach');
          dot(u, v, 'chalk');
        }
      }
      line(78, 24, 78, 56, 'night', 5);
      r(79, 25, 3, 30, 'red');
      row(79, 39, 3, 'chalk');
      g.rope(105, 36, 120, 48, 2);
      g.rope(133, 49, 159, 54, 1);
      for (let i = 0; i < 5; i++) {
        line(119, 49, 123 + i, 43 + i * 2, 'paper');
        line(133, 50, 130 - i, 47 + i * 2, 'chalk');
      }
    },
  ],
  shortCut: [
    'dawn',
    'The long path and the shortcut at the ridge',
    (g) => {
      const { line, oval, row, polygon } = g;
      polygon(
        [
          [0, 64],
          [0, 27],
          [24, 31],
          [48, 40],
          [84, 29],
          [144, 30],
          [192, 36],
          [192, 64],
        ],
        'rock'
      );
      polygon(
        [
          [0, 31],
          [42, 39],
          [82, 29],
          [132, 31],
          [192, 35],
          [192, 64],
          [0, 64],
        ],
        'pear'
      );
      const trace = (list, col, w) => {
        for (let j = 0; j + 1 < list.length; j++) line(...list[j], ...list[j + 1], col, w);
      };
      const a = [
          [89, 65],
          [87, 53],
          [45, 50],
          [38, 46],
          [54, 41],
          [111, 43],
          [129, 37],
          [129, 32],
        ],
        b = [
          [87, 54],
          [94, 49],
          [95, 39],
          [123, 34],
          [131, 33],
        ];
      trace(a, 'cedar', 6);
      trace(a, 'paper', 4);
      trace(b, 'steep', 4);
      trace(b, 'sand', 2);
      for (let i = 0; i < 5; i++) spruce(g, 11 + i * 5, 49 + (i % 2) * 10, 16 + g.rnd(6));
      lodge(g, 119, 34, 30, 14, 1);
      spruce(g, 168, 50, 27);
      rail(g, 69, 28, 31);
      g.board(60, 30, 27, 7, 'burnt', 'peach');
      g.board(63, 38, 29, 7, 'pine', 'blue');
      row(64, 33, 15, 'paper');
      line(66, 31, 63, 33, 'white');
      line(63, 33, 66, 35, 'white');
      row(68, 41, 19, 'white');
      line(84, 39, 88, 41, 'white');
      line(88, 41, 85, 43, 'white');
      for (const [x, y] of [
        [94, 48],
        [101, 41],
        [118, 36],
      ]) {
        oval(x, y, 3, 2, 'forest');
        row(x - 1, y - 1, 4, 'mid');
      }
    },
  ],
  flatDough: [
    'dawn',
    'A low ball of dough and yesterday’s flour mark',
    (g) => {
      house(g, false);
      counter(g);
      const { r, row, oval, dot } = g;
      g.shadow(103, 56, 31);
      oval(103, 43, 34, 14, 'deep');
      oval(103, 43, 32, 13, 'lake');
      oval(103, 40, 31, 12, 'pool');
      oval(103, 37, 34, 12, 'ink');
      oval(103, 36, 32, 11, 'aqua');
      oval(103, 36, 30, 10, 'pine');
      oval(103, 37, 27, 8, 'bank');
      oval(103, 39, 23, 5, 'clay');
      oval(104, 38, 22, 5, 'peach');
      oval(104, 37, 19, 4, 'paper');
      for (let i = 0; i < 14; i++) dot(90 + g.rnd(25), 36 + g.rnd(4), 'peach');
      r(132, 15, 5, 31, 'night');
      r(133, 15, 3, 28, 'sand');
      row(132, 24, 11, 'paper');
      for (let j = 0; j < 4; j++) row(133, 21 + 5 * j, 3, 'earth');
      g.jar(48, 53, 13, 31, 'burnt', 'clay', 'paper', 'white');
      r(39, 39, 19, 8, 'paper');
      row(43, 43, 9, 'sand');
      g.roll(149, 47, 25, 'red', 'earth', 'sand');
      for (let i = 0; i < 35; i++) g.dot(49 + g.rnd(27), 51 + g.rnd(7), 'white');
    },
  ],
  highClass: [
    'clear',
    'A lesson on the upper terrace, benches waiting below',
    (g) => {
      const { r, row, line } = g;
      for (let i = 0; i < 9; i++) cutStone(g, 2 + i * 23, 39, 24, 10);
      g.board(49, 3, 77, 34, 'pine', 'sand');
      for (const x of [51, 118]) g.board(x, 34, 5, 7);
      for (let i = 0; i < 4; i++) {
        let x = 60 + i * 15;
        for (let t = 0; t <= i; t++) line(x + t * 3, 11, x + t * 3, 17, 'frost');
        row(x - 1, 21, 11, 'aqua');
      }
      line(59, 30, 114, 30, 'peach');
      g.roll(93, 28, 25, 'berry', 'deep', 'gold');
      g.reed(62, 34, 12);
      for (const x of [16, 77, 136]) {
        for (const k of [0, 27]) r(x + 5 + k, 54, 5, 8, 'night');
        g.board(x, 48, 41, 8);
      }
      g.paper(22, 47, 20, 8);
    },
  ],
  shutter: [
    'night',
    'The unlatched shutter and a white mark on the wall',
    (g) => {
      house(g, true, true);
      const { r, row, line, dot } = g;
      g.board(18, 2, 42, 42, 'earth', 'sand');
      for (let i = 0; i < 5; i++) {
        const x = 21 + i * 7;
        r(x, 5, 6, 36, 'burnt');
        r(x + 1, 5, 1, 36, 'peach');
      }
      for (let j = 0; j < 2; j++) {
        r(20, 8 + j * 25, 39, 6, 'night');
        row(22, 9 + j * 25, 34, 'peach');
        for (let i = 0; i < 3; i++) dot(24 + i * 15, 11 + j * 25, 'gold');
      }
      line(26, 32, 49, 14, 'deep', 4);
      line(26, 32, 49, 14, 'sand');
      g.polygon(
        [
          [127, 6],
          [161, 1],
          [161, 48],
          [127, 44],
        ],
        'ink'
      );
      g.polygon(
        [
          [129, 8],
          [159, 3],
          [159, 45],
          [129, 42],
        ],
        'earth'
      );
      for (let i = 0; i < 4; i++) {
        const x = 131 + 7 * i;
        r(x, 9 - i, 6, 31 + 2 * i, 'clay');
        r(x, 9 - i, 1, 31 + 2 * i, 'peach');
      }
      for (let i = 0; i < 2; i++) {
        const k = i * 23;
        line(127, 11 + k, 158, 8 + k, 'ink', 4);
        line(127, 12 + k, 158, 9 + k, 'sand');
        r(128, 10 + k, 3, 6, 'deep');
        dot(133, 13 + k, 'gold');
      }
      g.board(147, 23, 22, 5);
      g.oval(165, 25, 3, 3, 'gold');
      for (let i = 0; i < 4; i++) line(172 + i, 23, 179 + i, 21 + i * 2, 'spray');
      counter(g);
      g.roll(39, 46, 48, 'berry', 'earth', 'gold');
      g.paper(102, 39, 28, 15);
      g.reed(119, 56, 20);
    },
  ],
  bundledHerbs: [
    'snow',
    'Five bundles, their labels out of order',
    (g) => {
      const { r, row, line, oval } = g;
      counter(g, 1);
      for (const x of [20, 160]) rail(g, x, 5, 48);
      g.rope(22, 7, 164, 7, 4);
      for (let i = 0; i < 5; i++) {
        let x = 39 + 27 * i,
          y = 9 + (i % 4 === 2 ? 2 : 1);
        line(x, y - 2, x, y + 24, 'ink', 3);
        line(x + 1, y + 1, x + 1, y + 24, 'sand');
        for (let j = -3; j <= 3; j++) {
          let u = x + 3 * j,
            v = y + 22 + g.rnd(7),
            c = ['red', 'pink', 'gold', 'lime', 'blue'][i];
          line(x, y + 4, u, v, 'pine', 2);
          oval(u, v, 3, 5, 'forest');
          oval(u, v - 1, 2, 4, c);
          g.dot(u - 1, v - 3, 'white');
          g.row(u - 2, v, 2, 'sand');
        }
        knot(g, x, y + 4);
        r(x - 7, y + 10, 14, 3, 'deep');
        row(x - 6, y + 10, 12, 'sand');
        g.paper(x - 8, 44 + (i % 2) * 2, 16, 9);
        g.dot(x - 3, 49, 'ink');
      }
    },
  ],
  seaHat: [
    'dawn',
    'A straw hat with an icy brim and a fishing float',
    (g) => {
      const { r, row, oval, line, dot } = g;
      counter(g, 2);
      g.parcel(31, 23, 46, 27, 'lake', 'chalk');
      g.shadow(94, 52, 33);
      oval(90, 44, 43, 9, 'ink');
      oval(90, 43, 42, 8, 'peach');
      oval(90, 42, 40, 7, 'gold');
      oval(90, 42, 33, 4, 'sand');
      oval(90, 33, 22, 13, 'earth');
      r(68, 26, 45, 15, 'earth');
      r(70, 26, 41, 15, 'peach');
      oval(90, 26, 21, 9, 'chalk');
      r(70, 26, 41, 11, 'sand');
      for (let i = 0; i < 6; i++) {
        let y = 24 + i * 3;
        for (let j = 0; j < 7; j++) row(74 + j * 5 + (i % 2) * 2, y, 3, 'peach');
      }
      r(69, 35, 43, 6, 'lake');
      row(69, 35, 43, 'blue');
      row(73, 41, 35, 'ink');
      r(91, 35, 5, 6, 'gold');
      for (let i = 0; i < 8; i++) {
        let x = 54 + g.rnd(32);
        r(x, 43 + g.rnd(4), 7, 2, 'frost');
        dot(x + 2, 42, 'white');
      }
      line(123, 54, 169, 6, 'deep', 3);
      line(123, 53, 169, 5, 'sand');
      line(169, 5, 159, 34, 'paper');
      oval(159, 39, 5, 8, 'ink');
      oval(159, 38, 4, 7, 'red');
      r(156, 34, 7, 5, 'white');
      dot(161, 41, 'chalk');
    },
  ],
  nabils: [
    'night',
    'One name, two entries and a single supper token',
    (g) => {
      house(g, true);
      counter(g);
      const { r, row, line, dot } = g;
      g.board(37, 14, 112, 39, 'berry', 'sand');
      for (let k = 0; k < 2; k++) {
        const x = 40 + k * 54;
        r(x, 16, 51, 34, 'sand');
        r(x, 15, 49, 32, 'paper');
        row(x + 2, 19, 45, 'peach');
        for (let i = 0; i < 4; i++) {
          let y = 22 + i * 6;
          r(x + 3, y, 41, 4, i === 1 ? 'chalk' : 'paper');
          row(x + 25, y + 2, 19, 'earth');
          row(x + 31, y + 1, 5, 'earth');
          row(x + 25, y + 1, 3, 'earth');
          dot(x + 32, y - 1, 'burnt');
          row(x + 5, y + 2, 8 + g.rnd(6), 'peach');
          if (i === 1) {
            r(x + 18, y, 4, 4, k ? 'lake' : 'red');
            dot(x + 19, y + 1, 'white');
          }
        }
      }
      line(92, 17, 92, 51, 'clay');
      g.medallion(133, 45, 10, 'red');
      g.oval(133, 45, 6, 5, 'red');
      g.oval(133, 46, 6, 3, 'sand');
      g.row(127, 44, 13, 'paper');
      for (const x of [131, 134]) g.r(x, 40, 1, 3, 'gold');
      g.reed(149, 54, 15);
    },
  ],
  snowPath: [
    'snow',
    'A path under fresh snow and an empty well bucket',
    (g) => {
      const { r, row, line, oval, dot } = g;
      const c = 101;
      oval(c, 48, 38, 10, 'mid');
      for (let i = 0; i < 4; i++) cutStone(g, 71 + i * 15, 33, 16, 17);
      oval(c, 33, 31, 9, 'ink');
      oval(c, 32, 30, 8, 'frost');
      oval(c, 32, 24, 6, 'cedar');
      oval(c, 33, 21, 4, 'forest');
      row(91, 33, 13, 'sky');
      for (const x of [73, 123]) rail(g, x, 4, 32);
      g.board(68, 5, 66, 5);
      r(69, 2, 65, 4, 'frost');
      r(81, 4, 3, 4, 'spray');
      g.board(70, 17, 68, 5);
      for (let i = 0; i < 4; i++) r(95 + 3 * i, 15, 3, 10, i % 2 ? 'peach' : 'chalk');
      line(101, 22, 101, 34, 'chalk', 2);
      g.jar(145, 53, 10, 19, 'lake', 'pool', 'aqua', 'pine');
      g.rope(136, 37, 152, 37, -9);
      for (let i = 0; i < 11; i++) {
        const x = 68 - i * 5,
          y = 46 + Math.floor(i * 1.4) + (i % 2) * 2;
        oval(x, y, 3, 1, 'mid');
        row(x - 2, y, 3, 'leaf');
        dot(x + 2, y + 1, 'frost');
      }
      line(42, 48, 49, 21, 'deep', 3);
      line(42, 48, 49, 21, 'peach');
      g.board(35, 44, 15, 11, 'cedar', 'pear');
      r(34, 53, 17, 3, 'frost');
    },
  ],
};
export function drawMountain(plot, id, take, turn = 0, chosen = null) {
  const [mood, label, draw] = plates[id];
  const g = worktop(plot, take, 'mountain');
  outside(g, Object.keys(plates).indexOf(id), mood);
  g.record(label, 18, 3, 160, 56);
  draw(g);
  for (let k = 0; k < Math.min(8, turn); k++) {
    g.r(58 + k * 10, 60, 7, 3, 'ink');
    g.r(59 + k * 10, 60, 5, 2, 'gold');
  }
  if (chosen != null) {
    g.record('The keeper’s seal', 165, 36, 20, 20);
    g.medallion(175, 46, 9, chosen ? 'red' : 'lake');
  }
}
