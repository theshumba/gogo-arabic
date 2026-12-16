import { paint as p, threads } from '../craft/pixel.js';
const blue = threads.indigo,
  green = threads.pine;
function post({ r, d }) {
  r(2, 0, 5, 32, p.ink);
  r(3, 1, 3, 30, p.timber);
  r(3, 1, 1, 29, p.oak);
  r(0, 0, 9, 5, p.ink);
  r(1, 1, 7, 2, p.cedar);
  r(1, 1, 7, 1, p.gilt);
  r(1, 20, 7, 4, p.ink);
  r(2, 21, 5, 2, p.oak);
  d(3, 21, p.ivory);
  r(4, 28, 2, 1, p.straw);
}
function panel({ r, d }, w, h, tint) {
  r(1, 1, w, h, p.walnut);
  r(0, 0, w, h, p.ink);
  r(1, 1, w - 2, h - 2, p.gilt);
  r(2, 2, w - 4, h - 4, tint);
  d(1, 1, p.ivory);
  d(w - 2, 1, p.cedar);
  d(w - 2, h - 2, p.timber);
}
function sheet({ r, l }, x, y) {
  r(x, y, 13, 8, p.walnut);
  r(x + 1, y, 11, 7, p.straw);
  r(x + 1, y, 11, 5, p.ivory);
  l(x + 1, y, x + 6, y + 4, p.cedar);
  l(x + 6, y + 4, x + 11, y, p.cedar);
}
export default {
  apology: [
    [
      'A dated tile',
      'potter table',
      29,
      0,
      14,
      14,
      (g) => {
        panel(g, 13, 13, p.cedar);
        const { r, d } = g;
        r(3, 3, 7, 1, p.straw);
        r(4, 5, 1, 4, p.red);
        r(6, 6, 2, 1, p.timber);
        r(9, 5, 1, 3, p.timber);
        r(3, 9, 7, 1, p.straw);
        d(6, 8, p.walnut);
      },
    ],
    [
      'Both receipts',
      'potter table',
      29,
      -1,
      15,
      16,
      ({ r, l, d }) => {
        l(2, 5, 4, 0, p.ink);
        r(4, 0, 4, 7, p.ivory);
        r(8, 2, 5, 6, p.straw);
        r(9, 2, 3, 4, p.ivory);
        r(2, 6, 11, 8, p.ink);
        r(1, 8, 13, 5, p.ink);
        r(3, 4, 9, 2, p.walnut);
        r(3, 7, 9, 7, green[1]);
        r(4, 7, 7, 6, green[2]);
        r(4, 7, 2, 5, green[3]);
        r(3, 5, 9, 2, p.gilt);
        d(5, 5, p.ivory);
        r(8, 6, 1, 4, p.oak);
        d(8, 10, p.ivory);
      },
    ],
  ],
  sign: [
    [
      'A pair of hinges',
      'tool rack',
      2,
      -16,
      28,
      14,
      (g) => {
        panel(g, 27, 13, p.timber);
        const { r, d } = g;
        for (const x of [4, 16]) {
          r(x, 2, 6, 9, p.ink);
          r(x + 1, 3, 4, 7, p.oak);
          r(x, 4, x === 4 ? 10 : 6, 5, p.ink);
          r(x + 1, 5, x === 4 ? 8 : 4, 3, p.straw);
          r(x + 3, 3, 2, 7, p.timber);
          r(x + 3, 3, 1, 7, p.ivory);
          d(x + 1, 6, p.walnut);
          d(x + (x === 4 ? 7 : 4), 6, p.walnut);
        }
      },
    ],
    [
      'Mended door',
      'tool rack',
      6,
      -19,
      21,
      20,
      (g) => {
        panel(g, 19, 19, blue[1]);
        const { r, d, l } = g;
        r(5, 4, 9, 13, p.ink);
        r(6, 5, 7, 11, p.cedar);
        r(9, 5, 1, 11, p.walnut);
        r(6, 6, 7, 2, p.straw);
        r(6, 13, 7, 2, p.oak);
        l(6, 13, 12, 7, p.walnut);
        l(6, 12, 12, 6, p.gilt);
        d(11, 10, p.ivory);
      },
    ],
  ],
  noon: [
    [
      'The sun at noon',
      'onion stall',
      12,
      1,
      24,
      21,
      ({ r, oval, d }) => {
        r(10, 0, 3, 19, p.ink);
        r(11, 1, 1, 17, p.oak);
        oval(11, 10, 9, 8, p.ink);
        oval(11, 10, 8, 7, p.cedar);
        oval(11, 10, 7, 6, p.gilt);
        oval(11, 10, 6, 5, p.red);
        oval(11, 10, 3, 3, p.straw);
        r(10, 8, 3, 2, p.ivory);
        for (const [x, y] of [
          [6, 10],
          [16, 10],
          [11, 6],
          [11, 14],
          [7, 7],
          [15, 7],
          [7, 13],
          [15, 13],
        ])
          d(x, y, p.ivory);
      },
    ],
    [
      'A rotating price board',
      'onion stall',
      10,
      2,
      28,
      18,
      (g) => {
        const { r, d } = g;
        panel(g, 27, 16, p.ivory);
        r(13, 1, 12, 14, blue[1]);
        r(12, 0, 2, 17, p.timber);
        r(9, 0, 8, 2, p.ink);
        r(10, 0, 6, 1, p.straw);
        for (const x of [3, 8])
          for (const y of [4, 9]) {
            r(x, y, 3, 3, p.cedar);
            d(x + 1, y, p.walnut);
          }
        for (const [x, y] of [
          [18, 4],
          [16, 9],
          [21, 9],
        ]) {
          r(x, y, 3, 3, p.oak);
          d(x + 1, y, p.gilt);
        }
      },
    ],
  ],
  dough: [
    [
      'A new hook',
      'bread table',
      0,
      -19,
      16,
      33,
      (g) => {
        post(g);
        const { r, d, oval } = g;
        r(4, 5, 9, 2, p.ink);
        r(5, 5, 7, 1, p.straw);
        r(9, 6, 3, 6, p.red);
        r(10, 6, 1, 5, p.blush);
        oval(10, 12, 4, 4, p.ink);
        oval(10, 12, 3, 3, p.gilt);
        oval(10, 12, 1, 1, p.walnut);
        r(8, 15, 5, 7, p.ink);
        r(9, 14, 2, 7, p.gilt);
        r(11, 19, 3, 2, p.straw);
        d(11, 16, p.oak);
      },
    ],
    [
      'A blue case',
      'bread table',
      0,
      -19,
      18,
      33,
      (g) => {
        post(g);
        const { r, d } = g;
        r(2, 5, 15, 15, p.ink);
        r(3, 6, 13, 12, blue[1]);
        r(3, 7, 12, 9, blue[2]);
        r(4, 8, 10, 7, blue[3]);
        r(2, 11, 14, 2, blue[0]);
        r(7, 10, 4, 5, p.walnut);
        r(8, 10, 2, 4, p.straw);
        d(9, 11, p.ivory);
        r(4, 6, 9, 1, p.mist);
      },
    ],
  ],
  friends: [
    [
      'Five at once',
      'coin table',
      7,
      3,
      20,
      14,
      (g) => {
        for (let i = 0; i < 5; i++) sheet(g, i, 4 - i);
        g.r(9, 0, 2, 12, p.red);
        g.r(10, 0, 1, 11, p.blush);
        g.r(6, 3, 8, 3, p.red);
        g.r(7, 4, 5, 1, p.straw);
      },
    ],
    [
      'The wrapper tray',
      'coin table',
      2,
      2,
      27,
      12,
      (g) => {
        const { r } = g;
        panel(g, 26, 11, p.timber);
        sheet(g, 3, 1);
        sheet(g, 10, 2);
        r(0, 7, 26, 4, p.ink);
        r(1, 7, 24, 3, p.cedar);
        r(1, 7, 24, 1, p.gilt);
        r(10, 8, 6, 2, p.timber);
      },
    ],
  ],
};
