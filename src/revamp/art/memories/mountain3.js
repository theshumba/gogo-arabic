import { p, blue, red, leaf, peg, plank, cord, hoop, mat } from './frame.js';
const seat = { name: 'bench', x: 416, y: 254 },
  ford = { name: 'crossing stone', x: 289, y: 308 },
  table = { name: 'long table', x: 96, y: 238 };
function bowl(g, x, y, t) {
  const { r, d, oval } = g;
  oval(x + 6, y + 9, 6, 2, p.ink, 0.48);
  for (let i = 0; i < 4; i++) {
    r(x + i, y + i * 2 + 1, 13 - i * 2, 4, p.ink);
    r(x + i + 1, y + i * 2 + 2, 11 - i * 2, 2, t[2]);
    d(x + i + 2, y + i * 2 + 2, p.ivory);
  }
  oval(x + 6, y + 2, 6, 2, t[0]);
  oval(x + 6, y + 2, 5, 1, p.straw);
  r(x + 2, y + 5, 9, 1, t[3]);
  r(x + 4, y + 8, 5, 1, p.ivory);
}
function flag(g, x, y, t, cut) {
  const { r, d, oval } = g;
  oval(x + 7, y + 8, 7, 3, p.ink, 0.44);
  r(x, y + 1, 14, 8, p.ink);
  r(x + 2, y, 10, 10, p.ink);
  r(x + 1, y + 2, 12, 6, t[1]);
  r(x + 2, y + 1, 10, 6, t[2]);
  r(x + 2, y + 1, 10, 1, t[3]);
  r(x + 3, y + 4, 8, 1, p.straw);
  if (!cut) {
    r(x + 2, y + 2, 3, 9, t[3]);
    r(x + 3, y + 2, 1, 8, p.ivory);
  } else {
    for (let i = 0; i < 6; i++) r(x + i + 2, y + 2, 1, 7 - i, p.straw);
    d(x + 3, y + 2, p.frost);
  }
}
export default {
  fineGuest: [
    [
      'A seat for two',
      seat,
      35,
      -5,
      25,
      24,
      (g) => {
        const { r, oval } = g;
        oval(12, 21, 12, 2, p.ink, 0.5);
        peg(g, 1, 0, 22);
        peg(g, 18, 0, 22);
        plank(g, 2, 3, 21, 9);
        plank(g, 0, 13, 25, 5, p.timber);
        mat(g, 3, 10, 19, 6, leaf);
        r(6, 7, 12, 1, p.oak);
      },
    ],
    [
      'A rail for scarves',
      seat,
      34,
      -11,
      31,
      29,
      (g) => {
        g.oval(15, 26, 15, 2, p.shade, 0.36);
        peg(g, 0, 1, 26);
        peg(g, 25, 1, 26);
        plank(g, 1, 2, 29, 5);
        for (const [x, t, h] of [
          [5, red, 13],
          [13, blue, 18],
          [21, leaf, 15],
        ]) {
          mat(g, x, 4, 5, h, t);
          g.r(x + 1, 6, 1, h - 4, t[3]);
          g.d(x + 3, 5, p.ivory);
        }
      },
    ],
  ],
  coil: [
    [
      'A keeper’s loop',
      'the upper shelter',
      51,
      44,
      24,
      21,
      (g) => {
        const { r, d } = g;
        plank(g, 0, 1, 24, 6, p.timber);
        hoop(g, 12, 12, 8, 8, red);
        hoop(g, 12, 12, 6, 6, red);
        r(10, 1, 4, 6, p.ink);
        r(11, 2, 2, 4, p.oak);
        d(11, 2, p.ivory);
        r(13, 15, 3, 5, p.blush);
        r(16, 16, 2, 5, p.red);
      },
    ],
    [
      'A board with two sides',
      'the upper shelter',
      53,
      44,
      21,
      19,
      (g) => {
        const { r, d } = g;
        cord(g, 1, 7, 10, 0);
        cord(g, 10, 0, 19, 7);
        plank(g, 0, 5, 21, 14, blue[2]);
        g.gem(10, 11, 4, p.sky);
        g.gem(10, 11, 2, p.ivory);
        r(18, 7, 1, 10, p.straw);
        d(4, 8, p.ivory);
      },
    ],
  ],
  shortCut: [
    [
      'A path for feet',
      ford,
      -19,
      -31,
      22,
      28,
      (g) => {
        const { r, d, oval } = g;
        oval(11, 26, 10, 1, p.ink, 0.4);
        peg(g, 8, 0, 27);
        plank(g, 0, 1, 22, 17, blue[2]);
        for (const [x, y] of [
          [5, 9],
          [13, 5],
        ]) {
          r(x, y + 1, 4, 3, p.ivory);
          r(x + 1, y + 5, 2, 2, p.gilt);
          d(x + 2, y, p.frost);
          d(x, y, p.gilt);
        }
      },
      99998,
    ],
    [
      'The road for wheels',
      ford,
      -23,
      -25,
      24,
      24,
      (g) => {
        const { r, oval, l, d } = g;
        oval(12, 21, 12, 2, p.shade, 0.48);
        oval(12, 11, 11, 11, p.ink);
        oval(12, 11, 10, 10, p.oak);
        oval(12, 11, 8, 8, p.walnut);
        oval(12, 11, 7, 7, p.shade);
        for (let i = 0; i < 4; i++) {
          const a = (Math.PI * i) / 4,
            x = 8 * Math.cos(a),
            y = 8 * Math.sin(a);
          l(12 - x, 11 - y, 12 + x, 11 + y, p.straw);
          l(11 - x, 11 - y, 11 + x, 11 + y, p.cedar);
        }
        oval(12, 11, 4, 4, p.ink);
        oval(12, 11, 3, 3, p.red);
        r(11, 10, 3, 2, p.blush);
        d(11, 10, p.ivory);
      },
      99998,
    ],
  ],
  flatDough: [
    [
      'Two painted bowls',
      table,
      1,
      -2,
      31,
      13,
      (g) => {
        bowl(g, 1, 1, blue);
        bowl(g, 16, 1, red);
      },
    ],
    [
      'Square and folded',
      table,
      1,
      -2,
      32,
      15,
      (g) => {
        flag(g, 1, 1, red, false);
        flag(g, 16, 2, blue, true);
      },
    ],
  ],
  highClass: [
    [
      'An arrow for class',
      'weather post',
      -4,
      11,
      22,
      18,
      (g) => {
        const { r, l, d } = g;
        plank(g, 0, 0, 22, 17, p.deep);
        for (let i = 0; i < 2; i++) {
          const x = 5 + i * 11,
            y = i ? 12 : 4,
            k = i ? -1 : 1;
          r(x - 1, 4, 3, 9, p.ivory);
          for (let j = 0; j < 4; j++) l(x - j, y + k * j, x + j, y + k * j, p.ivory);
        }
        r(9, 8, 4, 7, p.ink);
        r(10, 9, 2, 6, p.red);
        d(10, 10, p.blush);
        d(10, 9, p.ivory);
      },
    ],
    [
      'The reading terrace',
      'weather post',
      -5,
      11,
      25,
      20,
      (g) => {
        const { r, d } = g;
        for (const x of [0, 11]) {
          plank(g, x, 2, 14, 14, red[2]);
          r(x + 2, 1, 10, 12, p.walnut);
          r(x + 2, 2, 9, 10, p.ivory);
          for (let i = 0; i < 3; i++) r(x + 3, 4 + i * 3, 6, 1, p.oak);
        }
        r(10, 4, 4, 15, p.ink);
        r(11, 4, 2, 14, leaf[2]);
        d(11, 16, leaf[4]);
        r(12, 5, 1, 9, leaf[3]);
      },
    ],
  ],
};
