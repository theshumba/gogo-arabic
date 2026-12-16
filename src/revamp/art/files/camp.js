// Near detail on the tent mat, the low line of the ridge in the distance.
// A visitor can follow the rope on the little picture back to its peg.
import { worktop } from './desk.js';
function tent(g, x, y, w, shade = 'berry', light = 'clay') {
  const { r, polygon, line, row, record } = g;
  const h = Math.floor(w * 0.42),
    p = Math.floor(w * 0.43),
    k = Math.floor(w * 0.11);
  record('Stitched shelter', x - 5, y - h - 4, w + 10, h + 7);
  g.oval(x + Math.floor(w / 2), y, Math.floor(w / 2) + 3, 2, 'deep');
  polygon(
    [
      [x, y],
      [x + 3, y - h + 6],
      [x + p, y - h],
      [x + w - 4, y - h + 6],
      [x + w, y],
    ],
    'ink'
  );
  polygon(
    [
      [x + 1, y - 1],
      [x + 4, y - h + 7],
      [x + p, y - h + 1],
      [x + w - 5, y - h + 7],
      [x + w - 2, y - 1],
    ],
    shade
  );
  polygon(
    [
      [x + p, y - h + 3],
      [x + w - 5, y - h + 7],
      [x + w - 3, y - 2],
      [x + p + Math.floor(w / 4), y - 2],
    ],
    'earth'
  );
  polygon(
    [
      [x + p - k, y],
      [x + p, y - h + 4],
      [x + p + k, y],
    ],
    'night'
  );
  r(x + p, y - h - 3, 2, h + 4, 'ink');
  r(x + p, y - h - 3, 1, h, 'peach');
  row(x + p - 1, y - h - 3, 3, 'sand');
  line(x + 3, y - h + 6, x + p, y - h, light);
  line(x + p, y - h, x + w - 4, y - h + 6, light);
  line(x + 3, y - h + 6, x - 4, y, 'chalk');
  line(x + w - 4, y - h + 6, x + w + 4, y, 'sand');
  for (const n of [x - 5, x + w + 3]) r(n, y - 2, 2, 4, 'earth');
  for (let j = 0; j < 2; j++) {
    line(x + 1, y - 4 - j * 3, x + p - k - 1, y - 4 - j * 3, j ? light : 'sand');
    line(x + p + k + 2, y - 4 - j * 3, x + w - 3, y - 4 - j * 3, j ? light : 'sand');
  }
  if (w > 40) g.lamp(x + p + 6, y - h + 4, 2);
}
function fire(g, x, y, n = 1) {
  const { r, oval, dot, line, record } = g;
  record('Hearth stones', x - 16, y - 21, 34, 25);
  oval(x, y, 17, 4, 'deep');
  oval(x, y - 1, 13, 3, 'warm');
  for (let i = -12; i <= 12; i += 6) {
    const t = y + 3 - Math.floor(Math.abs(i) / 4);
    oval(x + i, t, 3, 2, 'night');
    r(x + i - 3, t - 2, 5, 2, 'earth');
    r(x + i - 2, t - 2, 3, 1, 'peach');
  }
  if (!n) return;
  for (let j = -2; j <= 2; j++) {
    let h = 12 - 3 * Math.abs(j) + (j === 1 ? 4 : 0),
      a = x + 4 * j;
    g.polygon(
      [
        [a - 3, y],
        [a + 3, y],
        [a + 1, y - h],
        [a, y - h - 3],
      ],
      'flame'
    );
    line(a - 2, y - 2, a + 1, y - h + 3, 'gold', 2);
    r(a - 1, y - 4, 3, 3, 'paper');
    dot(a - 1, y - h - 6, 'gold');
  }
}
function horizon(g, n, kind) {
  const { r, rnd, oval, ridge, row, dot } = g;
  g.record('The far bank and the ridge', 0, 0, 192, 60);
  for (let i = 0; i < n; i++) rnd(10);
  const dusk = kind !== 'day',
    night = kind === 'night';
  g.sky(35, night ? 60 : dusk ? 20 : 0);
  const sun = n % 2 ? 148 : 39;
  oval(sun, night ? 10 : 15, 8, 8, dusk ? 'sand' : 'cloud');
  oval(sun, night ? 10 : 15, 7, 7, night ? 'paper' : 'chalk');
  if (night) oval(sun + 3, 8, 6, 6, 'mid');
  let peaks = [[0, 22]];
  for (let i = 0; i < 15; i++) peaks.push([5 + 16 * i, 15 + rnd(12)]);
  ridge(42, peaks, night ? 'rock' : 'far', night ? 'low' : 'haze');
  r(0, 31, 192, 30, night ? 'earth' : dusk ? 'burnt' : 'sand');
  for (let k = 0; k < 3; k++)
    for (let x = 0; x < 192; x++) {
      const h = 28 + Math.round(3 * Math.cos(x / (12 + 8 * k) + n / 2 + k)) + k * 5;
      r(
        x,
        h,
        1,
        8,
        night
          ? ['steep', 'earth', 'rock'][k]
          : dusk
            ? ['rock', 'burnt', 'clay'][k]
            : ['burnt', 'peach', 'sand'][k]
      );
      if (!k || x % 33 > 9) dot(x, h, dusk ? 'peach' : 'chalk');
    }
  for (let i = 0; i < 75; i++)
    row(
      rnd(192),
      39 + rnd(21),
      rnd(6) + 1,
      i % 3 === 0 ? (dusk ? 'sand' : 'chalk') : dusk ? 'burnt' : 'peach'
    );
  if (n % 3 !== 2) tent(g, n % 2 ? 8 : 148, 36, 32, 'plum', 'pink');
  if (n % 4 !== 1) g.plant(n % 2 ? 179 : 7, 47, 6, 'pine', dusk ? 'cedar' : 'pear');
  r(0, 59, 192, 5, 'ink');
  row(0, 59, 192, 'earth');
}
function entrance(g, left = true) {
  const { r, polygon } = g;
  for (let j = 0; j < 2; j++) {
    const points = ([x, y]) => [j ? 191 - x : x, y];
    polygon(
      [
        [0, 0],
        [53, 0],
        [42, 8],
        [15, 19],
        [25, 59],
        [0, 59],
      ].map(points),
      'night'
    );
    polygon(
      [
        [0, 0],
        [50, 0],
        [13, 16],
        [21, 59],
        [0, 59],
      ].map(points),
      j ? 'berry' : 'burnt'
    );
    for (let i = 0; i < 3; i++) {
      const x = i * 4;
      g.line(...points([42 - x, 0]), ...points([12 - x, 14]), i === 1 ? 'gold' : 'red');
      g.line(...points([12 - x, 20]), ...points([20 - x, 58]), i === 1 ? 'clay' : 'earth');
    }
    r(j ? 176 : 0, 15, 16, 5, 'deep');
    r(j ? 177 : 0, 15, 15, 2, 'gold');
  }
  g.tether(0, 1, 191, 1, 7, 'night');
  g.lamp(left ? 55 : 137, 7, 4);
}
function board(g, cloth = 'pine') {
  g.board(-2, 35, 196, 25, 'earth', 'peach');
  g.record('Stitched mat for the work', 17, 36, 159, 20);
  g.textile(
    17,
    36,
    159,
    20,
    cloth,
    cloth === 'pine' ? 'pool' : 'red',
    cloth === 'pine' ? 'aqua' : 'chalk'
  );
}
function cup(g, x, y, c = 'lake', shine = 'aqua', tea = 'burnt') {
  const { r, row, oval, record } = g;
  record('A cup of tea', x - 9, y - 16, 24, 18);
  g.shadow(x, y, 11);
  oval(x + 9, y - 9, 6, 5, 'night');
  oval(x + 9, y - 9, 5, 4, 'gold');
  oval(x + 9, y - 9, 3, 3, 'earth');
  r(x - 9, y - 13, 18, 10, 'night');
  oval(x, y - 3, 8, 3, 'night');
  r(x - 8, y - 13, 16, 10, c);
  oval(x, y - 4, 7, 2, c);
  r(x - 6, y - 10, 2, 6, shine);
  row(x - 8, y - 5, 16, 'gold');
  oval(x, y - 13, 9, 3, 'ink');
  oval(x, y - 13, 8, 2, 'chalk');
  oval(x, y - 13, 7, 1, tea);
  row(x - 5, y - 14, 4, 'gold');
}
function bell(g, x, y) {
  const { r, oval, line, row, record } = g;
  record('Cast brass bell', x - 11, y - 22, 23, 26);
  oval(x, y + 1, 3, 3, 'deep');
  r(x - 1, y, 3, 3, 'sand');
  for (const [c, i] of [
    ['ink', 0],
    ['saffron', 1],
  ])
    g.polygon(
      [
        [x - 11 + i, y],
        [x - 6 + i, y - 12],
        [x - 5, y - 17 + i],
        [x + 5, y - 17 + i],
        [x + 6 - i, y - 12],
        [x + 11 - i, y],
      ],
      c
    );
  line(x - 4, y - 15, x - 7, y - 4, 'gold', 2);
  row(x - 10, y - 3, 21, 'night');
  row(x - 9, y - 2, 18, 'gold');
  row(x - 6, y - 10, 13, 'warm');
  r(x - 4, y - 19, 9, 4, 'night');
  r(x - 3, y - 18, 7, 2, 'sand');
  oval(x, y - 20, 2, 2, 'gold');
  r(x - 2, y - 21, 5, 1, 'paper');
}
function post(g, x, y, v) {
  g.r(x - 2, y, 5, v, 'ink');
  g.r(x - 1, y, 3, v - 1, 'burnt');
  g.r(x - 1, y, 1, v - 1, 'peach');
  g.row(x - 3, y + 1, 7, 'sand');
}
function star(g, x, y) {
  g.oval(x, y, 2, 1, 'gold');
  g.r(x, y - 3, 1, 7, 'chalk');
  g.dot(x, y, 'white');
}
export const plates = {
  guestTent: [
    'dusk',
    'The host’s place between two stacks of cushions',
    (g) => {
      entrance(g);
      g.textile(16, 37, 159, 19, 'berry', 'red', 'sand');
      for (let i = 0; i < 3; i++) {
        g.roll(
          29,
          47 - i * 8,
          38 - i * 4,
          i === 1 ? 'blue' : 'red',
          i === 1 ? 'pine' : 'berry',
          'chalk'
        );
        g.roll(125, 49 - i * 8, 32 + i * 3, i === 2 ? 'pool' : 'berry', 'earth', 'gold');
      }
      g.oval(94, 49, 24, 5, 'ink');
      g.oval(94, 47, 22, 4, 'saffron');
      g.oval(94, 46, 21, 3, 'gold');
      cup(g, 90, 45, 'berry', 'pink');
      g.jar(108, 46, 6, 22, 'saffron', 'gold', 'paper');
    },
  ],
  wellDog: [
    'day',
    'Paw marks beside the well',
    (g) => {
      const { oval, r, row, line } = g;
      for (let j = 0; j < 2; j++) post(g, 88 + 58 * j, 6, 40);
      g.board(82, 7, 71, 6);
      oval(117, 51, 38, 5, 'earth');
      r(82, 34, 70, 15, 'earth');
      oval(117, 48, 35, 6, 'earth');
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 5; i++) {
          const x = 82 + 14 * i,
            y = 34 + j * 6 + (i === 0 || i === 4 ? 2 : 4);
          r(x, y, 13, 5, (i + j) % 2 ? 'burnt' : 'clay');
          row(x + 1, y, 11, 'peach');
        }
      oval(117, 35, 36, 8, 'deep');
      oval(117, 34, 35, 7, 'chalk');
      oval(117, 34, 30, 5, 'bank');
      oval(117, 36, 25, 2, 'blue');
      line(116, 10, 116, 23, 'deep', 2);
      line(116, 10, 116, 22, 'sand');
      g.jar(116, 34, 7, 13, 'burnt', 'peach', 'sand');
      for (let i = 0; i < 4; i++) {
        const x = 32 + i * 12,
          y = 38 + i * 5 - (i % 2 ? 6 : 0);
        oval(x, y, 2, 2, 'burnt');
        for (let j = -1; j < 2; j++) r(x + 3 + j, y - 2 + j * 2, 1, 1, 'earth');
      }
    },
  ],
  knots: [
    'dusk',
    'Nine knots across the two uprights',
    (g) => {
      for (const x of [19, 175]) post(g, x, 9, 47);
      g.rope(19, 15, 175, 15, 21);
      for (let i = 0; i < 9; i++) {
        const x = 33 + i * 16,
          t = (x - 19) / 156,
          y = Math.round(15 + 84 * t * (1 - t));
        g.oval(x, y, 5, 4, 'night');
        g.oval(x, y - 1, 4, 3, 'peach');
        g.oval(x, y - 1, 2, 2, 'earth');
        g.line(x + 3, y - 4, x - 2, y + 3, 'sand', 2);
        g.dot(x + 2, y - 3, 'white');
        if (i % 3 === 2) {
          g.r(x - 2, y + 3, 5, 9, 'berry');
          g.r(x - 1, y + 3, 3, 7, 'red');
          g.row(x - 2, y + 5, 5, 'gold');
        }
      }
      g.roll(115, 49, 47, 'red', 'berry', 'gold');
    },
  ],
  dyed: [
    'day',
    'Two lengths of red rising from a dye pot',
    (g) => {
      for (const x of [21, 168]) post(g, x, 4, 50);
      g.rope(21, 6, 168, 8, 5);
      for (const [x, c, d] of [
        [35, 'red', 'pink'],
        [69, 'berry', 'peach'],
        [103, 'warm', 'sand'],
      ]) {
        g.r(x, 10, 28, 32, 'deep');
        g.r(x, 10, 27, 30, c);
        g.row(x, 10, 27, d);
        g.r(x + 3, 12, 2, 24, d);
        g.r(x + 21, 14, 3, 26, 'earth');
        g.row(x, 35, 26, d);
        g.row(x, 37, 26, d);
        for (let j = 0; j < 6; j++) g.r(x + 3 + j * 4, 40, 1, 4, d);
      }
      g.oval(142, 53, 20, 3, 'burnt');
      g.jar(142, 53, 16, 23, 'berry', 'red', 'sand', 'pink');
      g.reed(143, 33, 11, 'earth');
    },
  ],
  reins: [
    'dusk',
    'Two leads and a bundle of sweet grass',
    (g) => {
      board(g);
      entrance(g, false);
      post(g, 72, 5, 45);
      g.board(42, 6, 61, 6, 'burnt', 'sand');
      for (const [x, c, d] of [
        [55, 'red', 'pink'],
        [90, 'lake', 'aqua'],
      ]) {
        g.oval(x, 24, 10, 17, 'ink');
        g.oval(x, 24, 9, 16, c);
        g.oval(x, 24, 7, 14, 'deep');
        g.oval(x, 24, 5, 12, 'clay');
        g.r(x - 1, 7, 2, 33, d);
        g.medallion(x, 34, 5, c);
        g.r(x - 2, 39, 5, 8, c);
        g.row(x - 2, 42, 5, 'gold');
      }
      for (let j = 0; j < 15; j++)
        g.line(139, 50, 117 + g.rnd(39), 20 + g.rnd(14), ['pear', 'leaf', 'lime', 'gold'][j % 4]);
      g.board(127, 39, 20, 5, 'warm', 'sand');
    },
  ],
  tentPlot: [
    'day',
    'A plan laid between two neighbours',
    (g) => {
      tent(g, 13, 45, 48, 'lake', 'aqua');
      tent(g, 134, 47, 46, 'red', 'gold');
      for (const [x, y] of [
        [62, 40],
        [107, 40],
        [75, 55],
        [120, 55],
      ])
        post(g, x, y - 6, 8);
      g.rope(62, 36, 107, 36, 2);
      g.rope(75, 51, 120, 51, 1);
      g.line(62, 36, 75, 51, 'paper');
      g.line(107, 36, 120, 51, 'paper');
      post(g, 88, 9, 37);
      g.polygon(
        [
          [89, 11],
          [122, 17],
          [90, 22],
        ],
        'berry'
      );
      g.line(89, 11, 122, 17, 'gold');
      g.line(91, 14, 105, 16, 'pink');
    },
  ],
  skin: [
    'day',
    'One long empty hook above the mat',
    (g) => {
      for (const x of [26, 163]) post(g, x, 5, 51);
      g.board(20, 8, 151, 6);
      for (let i = 0; i < 5; i++) {
        let x = 40 + i * 27;
        g.r(x - 1, 10, 3, 12, 'night');
        g.r(x, 10, 1, 10, 'sand');
        g.row(x, 20, 5, 'gold');
        g.r(x + 4, 17, 1, 4, 'gold');
        if (i === 2) continue;
        g.line(x, 15, x - 10, 29, 'earth', 2);
        g.line(x, 15, x + 9, 30, 'earth', 2);
        g.oval(x, 36, 11, 15, 'deep');
        g.oval(x - 1, 36, 9, 14, 'burnt');
        g.oval(x - 3, 35, 6, 11, 'clay');
        g.r(x - 6, 28, 2, 10, 'peach');
        g.board(x - 4, 21, 8, 6);
        g.row(x - 9, 39, 18, i === 1 ? 'blue' : 'gold');
      }
      g.oval(94, 52, 9, 2, 'peach');
    },
  ],
  starChild: [
    'night',
    'Seven bright stars between the canvas and the ridge',
    (g) => {
      const path = [
        [26, 19],
        [50, 23],
        [68, 16],
        [87, 21],
        [111, 9],
        [133, 11],
        [139, 22],
      ];
      path.forEach(([x, y], i) => {
        if (i) {
          let [a, b] = path[i - 1];
          g.line(a, b, x, y, 'cloud');
        }
        star(g, x, y);
      });
      tent(g, 98, 55, 64, 'plum', 'pink');
      fire(g, 44, 51);
      g.roll(64, 46, 33, 'berry', 'earth', 'gold');
    },
  ],
  offering: [
    'dusk',
    'Eleven threads for one gift',
    (g) => {
      board(g, 'berry');
      entrance(g, false);
      g.parcel(54, 22, 76, 31, 'pine', 'paper');
      for (let j = 0; j < 11; j++) {
        const x = 60 + j * 6;
        g.r(x, 22, 3, 32, ['gold', 'lake', 'berry', 'blue', 'warm'][j % 5]);
        g.dot(x + 1, 22, 'white');
      }
      g.row(55, 36, 74, 'red');
      g.row(55, 37, 74, 'gold');
      g.medallion(94, 36, 9, 'red');
      g.roll(132, 46, 32, 'pool', 'pine', 'aqua');
    },
  ],
  saltTea: [
    'dusk',
    'A line of white grains beside the cup',
    (g) => {
      board(g);
      entrance(g);
      g.jar(48, 51, 12, 27, 'pool', 'blue', 'aqua', 'paper');
      cup(g, 92, 52, 'red', 'sand');
      g.jar(139, 51, 13, 32, 'burnt', 'peach', 'gold', 'chalk');
      g.r(59, 43, 21, 3, 'deep');
      g.row(60, 43, 19, 'gold');
      g.oval(76, 43, 6, 3, 'gold');
      g.oval(77, 42, 4, 2, 'white');
      for (let i = 0; i < 15; i++) g.dot(61 + g.rnd(20), 46 + g.rnd(8), 'white');
    },
  ],
  forked: [
    'day',
    'Two route names on one post',
    (g) => {
      g.polygon(
        [
          [21, 59],
          [123, 59],
          [103, 42],
          [166, 30],
          [158, 30],
          [88, 41],
          [37, 32],
          [30, 32],
          [78, 44],
        ],
        'chalk'
      );
      g.polygon(
        [
          [48, 59],
          [102, 59],
          [98, 44],
          [153, 32],
          [149, 32],
          [89, 42],
          [36, 32],
          [34, 32],
          [82, 44],
        ],
        'sand'
      );
      post(g, 96, 5, 47);
      for (const [x, y, t, c] of [
        [30, 10, -1, 'pine'],
        [85, 23, 1, 'red'],
      ]) {
        g.polygon(
          [
            [x, y + 7],
            [x + 8, y],
            [x + 70, y],
            [x + 71, y + 14],
            [x + 8, y + 14],
          ],
          'deep'
        );
        g.board(x + 5, y, 65, 13, c, 'sand');
        const start = x + (t > 0 ? 55 : 14);
        g.line(start, y + 3, start + t * 5, y + 6, 'chalk', 2);
        g.line(start, y + 10, start + t * 5, y + 6, 'chalk', 2);
        for (let j = 0; j < 4; j++) g.row(x + 22 + j * 7, y + 5 + (j % 2), 4, 'sand');
        g.row(x + 24, y + 8, 23, 'peach');
      }
    },
  ],
  motif: [
    'night',
    'A woven satchel and a half-finished pattern',
    (g) => {
      board(g, 'berry');
      entrance(g);
      g.oval(69, 26, 23, 22, 'night');
      g.oval(69, 26, 20, 20, 'sand');
      g.oval(69, 26, 17, 17, 'plum');
      g.board(41, 19, 55, 36, 'deep', 'gold');
      g.textile(44, 21, 49, 27, 'pine', 'blue', 'chalk');
      g.row(45, 29, 47, 'gold');
      g.r(66, 31, 6, 15, 'berry');
      g.medallion(69, 36, 5, 'red');
      g.paper(105, 28, 43, 23);
      g.textile(107, 29, 39, 17, 'berry', 'gold', 'aqua');
      g.reed(140, 52, 17, 'sand');
    },
  ],
  watches: [
    'night',
    'Two lamps on one side and darkness on the other',
    (g) => {
      tent(g, 69, 50, 54, 'lake', 'blue');
      post(g, 27, 6, 48);
      post(g, 164, 6, 48);
      g.board(9, 9, 35, 5);
      g.board(150, 9, 32, 5);
      g.lamp(16, 13, 11);
      g.lamp(36, 13, 10);
      g.line(172, 13, 172, 24, 'night', 2);
      g.row(170, 24, 5, 'peach');
      for (const x of [22, 40, 57, 128, 146, 161]) g.oval(x, 55, 6, 2, x < 100 ? 'peach' : 'deep');
    },
  ],
  refill: [
    'dusk',
    'Nine cups around a brass pot',
    (g) => {
      board(g, 'berry');
      entrance(g);
      g.jar(96, 38, 13, 35, 'saffron', 'gold', 'white', 'warm');
      for (let j = 0; j < 9; j++)
        cup(
          g,
          33 + (j < 4 ? j * 36 + 8 : (j - 4) * 30),
          j < 4 ? 38 : 55,
          j % 2 ? 'pool' : 'pine',
          'aqua'
        );
    },
  ],
  peg: [
    'night',
    'A single peg in the path of three pairs of feet',
    (g) => {
      g.polygon(
        [
          [0, 59],
          [69, 59],
          [160, 30],
          [149, 30],
        ],
        'peach'
      );
      g.polygon(
        [
          [16, 59],
          [58, 59],
          [154, 30],
          [151, 30],
        ],
        'sand'
      );
      g.rope(0, 2, 91, 39, 6);
      post(g, 92, 33, 21);
      g.rope(88, 40, 96, 40, 2);
      g.rope(89, 43, 96, 43, 1);
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 5; i++) {
          let x = 28 + j * 12 + i * 9,
            y = 55 - i * 3 - (i % 2 ? 3 : 0);
          g.oval(x, y, 3, 1, 'burnt');
          g.dot(x - 4, y, 'earth');
        }
      g.r(111, 47, 13, 4, 'rock');
      g.row(112, 47, 10, 'peach');
    },
  ],
  tentPost: [
    'day',
    'A sealed letter and the four holes left in the sand',
    (g) => {
      for (let j = 0; j < 4; j++) {
        let x = 85 + (j % 2) * 67 + Math.floor(j / 2) * 16,
          y = j < 2 ? 35 : 48;
        g.oval(x, y, 5, 2, 'chalk');
        g.oval(x, y - 1, 4, 2, 'earth');
      }
      for (let i = 0; i < 3; i++) g.rope(100, 54 - i, 146, 53 - i, 1);
      g.roll(26, 47, 55, 'lake', 'pine', 'aqua');
      g.roll(25, 39, 54, 'red', 'berry', 'pink');
      g.board(28, 17, 49, 25, 'paper', 'chalk');
      g.line(28, 17, 51, 31, 'peach', 2);
      g.line(51, 31, 74, 17, 'peach', 2);
      g.medallion(52, 31, 6, 'berry');
    },
  ],
  cheeseList: [
    'dusk',
    'An open store list and a cut round of cheese',
    (g) => {
      board(g);
      entrance(g);
      g.paper(36, 17, 49, 37);
      g.row(41, 33, 36, 'red');
      g.reed(77, 53, 19);
      g.oval(130, 50, 25, 5, 'night');
      g.r(108, 30, 42, 17, 'saffron');
      g.oval(129, 47, 21, 5, 'warm');
      g.oval(129, 30, 21, 6, 'gold');
      g.oval(129, 30, 18, 4, 'chalk');
      g.polygon(
        [
          [130, 30],
          [153, 29],
          [153, 54],
          [141, 54],
          [130, 45],
        ],
        'earth'
      );
      g.polygon(
        [
          [130, 30],
          [141, 34],
          [141, 50],
          [130, 45],
        ],
        'peach'
      );
      g.polygon(
        [
          [136, 38],
          [164, 43],
          [154, 51],
          [135, 48],
        ],
        'saffron'
      );
      g.polygon(
        [
          [136, 38],
          [164, 43],
          [154, 46],
        ],
        'paper'
      );
    },
  ],
  bell: [
    'night',
    'A brass bell tied with a blue tassel',
    (g) => {
      tent(g, 108, 50, 54, 'berry', 'pink');
      post(g, 36, 1, 55);
      g.board(19, 3, 74, 6, 'earth', 'sand');
      g.r(68, 9, 4, 13, 'night');
      g.r(69, 9, 2, 12, 'gold');
      bell(g, 70, 40);
      g.rope(46, 8, 68, 12, 7);
      g.r(50, 15, 6, 21, 'pine');
      g.r(50, 16, 3, 21, 'blue');
      g.row(49, 29, 8, 'gold');
      g.row(49, 31, 8, 'aqua');
      g.roll(30, 49, 65, 'pool', 'bank', 'blue');
    },
  ],
  wordless: [
    'dusk',
    'A storyteller’s picture cards',
    (g) => {
      board(g, 'berry');
      entrance(g);
      for (let j = 0; j < 3; j++) {
        const x = 29 + j * 46;
        g.board(x, 14 + j * 2, 39, 34, 'paper', 'chalk');
        g.r(x + 3, 18 + j * 2, 33, 24, ['lake', 'pine', 'plum'][j]);
      }
      g.oval(47, 30, 8, 8, 'gold');
      g.oval(50, 28, 7, 7, 'lake');
      star(g, 57, 26);
      g.line(93, 38, 89, 25, 'chalk', 3);
      g.line(93, 38, 99, 25, 'chalk', 3);
      g.row(87, 36, 17, 'sand');
      g.polygon(
        [
          [128, 39],
          [140, 25],
          [152, 39],
        ],
        'gold'
      );
      g.polygon(
        [
          [135, 39],
          [140, 31],
          [144, 39],
        ],
        'earth'
      );
      g.roll(51, 49, 61, 'lake', 'bank', 'aqua');
    },
  ],
  fireWool: [
    'night',
    'Old hearth stones and wool over the new glow',
    (g) => {
      fire(g, 40, 49, 0);
      post(g, 81, 4, 50);
      post(g, 169, 4, 50);
      g.rope(81, 6, 169, 6, 4);
      for (let j = 0; j < 4; j++) {
        let x = 94 + j * 16;
        g.oval(x, 19, 7, 11, 'ink');
        g.oval(x - 1, 19, 6, 10, j === 2 ? 'peach' : 'paper');
        g.oval(x, 18, 3, 7, j === 2 ? 'burnt' : 'sand');
        g.oval(x, 18, 1, 6, 'deep');
        g.r(x - 3, 8, 5, 3, 'berry');
      }
      fire(g, 124, 53);
      g.roll(10, 53, 40, 'pine', 'bank', 'blue');
    },
  ],
};
export function drawCamp(plot, id, take, turn = 0, chosen = null) {
  const [sky, label, draw] = plates[id];
  const n = Object.keys(plates).indexOf(id);
  const g = worktop(plot, take, sky === 'day' ? 'oasis' : 'camp');
  horizon(g, n, sky);
  g.record(label, 22, 5, 148, 51);
  draw(g);
  for (let j = 0; j < Math.min(turn, 8); j++) g.r(56 + j * 10, 60, 6, 2, 'gold');
  if (chosen != null) {
    g.record('Camp seal', 164, 37, 19, 19);
    g.medallion(173, 46, 8, chosen ? 'red' : 'lake');
  }
}
