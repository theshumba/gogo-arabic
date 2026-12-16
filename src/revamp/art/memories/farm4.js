import { paint as p, threads } from '../craft/pixel.js';
const sky = threads.azure,
  scarlet = threads.brick,
  leaf = threads.olive;
function peg({ r, d }, x, y, h) {
  r(x, y, 5, h, p.ink);
  r(x + 1, y + 1, 3, h - 2, p.cedar);
  r(x + 1, y + 1, 1, h - 2, p.straw);
  r(x, y, 5, 2, p.walnut);
  r(x + 1, y, 3, 1, p.gilt);
  d(x + 2, y + 2, p.ivory);
}
function board({ r, d }, x, y, w, h, col) {
  r(x, y, w, h, p.ink);
  r(x + 1, y + 1, w - 2, h - 2, p.timber);
  r(x + 2, y + 2, w - 4, h - 4, col);
  r(x + 1, y + 1, w - 2, 1, p.straw);
  d(x + 1, y + 1, p.ivory);
  d(x + w - 2, y + 1, p.oak);
}
function loops(g) {
  const { r, d } = g;
  r(1, 0, 27, 4, p.ink);
  r(2, 1, 25, 2, p.oak);
  r(1, 1, 26, 1, p.straw);
  for (let i = 0; i < 3; i++) {
    let x = 6 + i * 8;
    d(x, 1, p.ivory);
    r(x, 2, 1, 4, p.walnut);
  }
}
function axle(g) {
  const { oval } = g;
  oval(12, 27, 10, 2, p.walnut, 0.4);
  peg(g, 10, 7, 22);
}
export default {
  unripe: [
    [
      'One fruit for the kitchen',
      'apple tree',
      83,
      94,
      15,
      18,
      ({ r, oval, d, l }) => {
        r(6, 4, 1, 6, p.walnut);
        oval(6, 10, 3, 3, leaf[0]);
        oval(6, 10, 2, 2, leaf[3]);
        d(5, 9, p.ivory);
        for (const x of [3, 9]) {
          oval(x, 4, 2, 2, scarlet[0]);
          oval(x, 4, 1, 1, scarlet[2]);
          d(x, 3, scarlet[4]);
        }
        for (const x of [2, 10]) l(6, 4, x, 7, scarlet[2]);
        r(5, 3, 3, 3, scarlet[1]);
        d(6, 3, scarlet[3]);
      },
      82,
    ],
    [
      'The sample cup',
      'apple tree',
      87,
      105,
      16,
      22,
      (g) => {
        const { oval, r, d } = g;
        oval(8, 20, 7, 2, leaf[0], 0.6);
        peg(g, 6, 6, 15);
        oval(8, 11, 6, 3, p.walnut);
        r(2, 7, 13, 5, p.cedar);
        oval(8, 7, 7, 3, p.ink);
        oval(8, 6, 7, 2, p.straw);
        oval(8, 6, 5, 2, p.walnut);
        oval(8, 5, 4, 4, leaf[0]);
        oval(8, 5, 3, 3, leaf[3]);
        r(8, 0, 1, 4, p.walnut);
        r(9, 1, 3, 2, leaf[2]);
        d(7, 4, p.ivory);
        r(2, 8, 13, 2, p.gilt);
        r(2, 10, 13, 1, p.oak);
      },
      88,
    ],
  ],
  shelter: [
    [
      'Six places and three rails',
      'the stable',
      4,
      53,
      29,
      20,
      (g) => {
        const { r, d } = g;
        board(g, 0, 0, 29, 20, p.walnut);
        for (let i = 0; i < 3; i++) {
          const y = 5 + i * 5,
            c = [sky, scarlet, leaf][i];
          r(3, y, 22, 1, p.oak);
          for (let x of [15, 21]) {
            r(x, y - 2, 4, 5, c[0]);
            r(x, y - 1, 4, 3, c[3]);
            d(x + 1, y - 1, c[4]);
          }
        }
      },
    ],
    [
      'The paired hoops',
      'the stable',
      4,
      52,
      30,
      20,
      (g) => {
        const { oval, r, d } = g;
        loops(g);
        for (let x of [6, 14, 22])
          for (let y of [8, 15]) {
            oval(x, y, 4, 4, p.ink);
            oval(x, y, 3, 3, p.straw);
            oval(x, y, 2, 2, p.timber);
            r(x - 1, y - 4, 3, 2, scarlet[2]);
            d(x - 2, y - 2, p.ivory);
          }
      },
    ],
  ],
  missed: [
    [
      'A peg for market day',
      'sheaf',
      130,
      17,
      25,
      30,
      (g) => {
        const { oval, d, r } = g;
        axle(g);
        oval(12, 11, 11, 11, p.ink);
        oval(12, 11, 10, 10, p.cedar);
        oval(12, 11, 8, 8, p.gilt);
        for (const [x, y] of [
          [12, 4],
          [18, 7],
          [19, 13],
          [15, 17],
          [9, 17],
          [5, 13],
          [6, 7],
        ]) {
          oval(x, y, 1, 1, p.walnut);
          d(x, y, p.timber);
        }
        oval(12, 11, 2, 2, p.walnut);
        r(12, 10, 6, 2, scarlet[1]);
        r(17, 8, 4, 6, scarlet[0]);
        r(17, 9, 4, 4, scarlet[2]);
        d(18, 9, p.ivory);
      },
      19,
    ],
    [
      'A pair of tickets',
      'sheaf',
      130,
      17,
      26,
      30,
      (g) => {
        const { r, l } = g;
        axle(g);
        board(g, 0, 1, 26, 5, p.cedar);
        for (const x of [2, 14]) {
          l(x + 4, 4, x + 2, 10, p.walnut);
          l(x + 4, 4, x + 7, 10, p.walnut);
          board(g, x, 8, 10, 13, p.straw);
          r(x + 2, 11, 6, 2, sky[2]);
          r(x + 3, 14, 4, 1, p.cedar);
          r(x + 3, 16, 3, 1, p.cedar);
        }
        r(10, 14, 3, 4, p.ink);
        r(9, 14, 3, 2, p.straw);
        r(13, 14, 4, 4, p.ink);
      },
      19,
    ],
  ],
  forecast: [
    [
      'This morning’s rain',
      'season board',
      41,
      -2,
      18,
      28,
      (g) => {
        const { r, d, oval } = g;
        oval(9, 25, 8, 2, p.walnut, 0.45);
        peg(g, 6, 12, 14);
        board(g, 0, 14, 18, 5, p.cedar);
        r(3, 1, 12, 14, p.ink);
        r(4, 1, 10, 13, sky[3]);
        r(4, 3, 10, 6, sky[1]);
        r(4, 8, 10, 1, sky[4]);
        r(5, 3, 1, 10, p.ivory);
        for (let i = 0; i < 4; i++) r(10, 4 + i * 2, 4, 1, p.gilt);
        r(2, 0, 14, 3, p.ink);
        r(3, 1, 12, 1, p.mist);
        d(5, 1, p.ivory);
      },
    ],
    [
      'Yesterday’s forecast',
      'season board',
      3,
      -3,
      34,
      15,
      (g) => {
        const { r, d, oval } = g;
        board(g, 0, 0, 34, 15, sky[2]);
        oval(8, 6, 3, 3, p.gilt);
        r(5, 8, 10, 2, p.ivory);
        oval(12, 7, 3, 2, p.ivory);
        d(6, 11, sky[4]);
        d(10, 11, sky[4]);
        board(g, 16, 1, 17, 13, p.oak);
        for (let i = 0; i < 3; i++) r(20 + 4 * i, 3, 1, 8, p.cedar);
        r(18, 6, 3, 3, p.ink);
        d(19, 6, p.gilt);
      },
    ],
  ],
  cheese: [
    [
      'The folded receipt',
      'basket',
      2,
      -9,
      11,
      14,
      ({ r, d }) => {
        r(0, 1, 11, 13, p.walnut);
        r(1, 1, 9, 11, p.straw);
        r(1, 1, 9, 9, p.ivory);
        for (let i = 0; i < 4; i++) r(6 + i, 1 + i, 4 - i, 1, p.oak);
        r(2, 5, 6, 1, p.timber);
        r(2, 7, 4, 1, p.timber);
        r(7, 8, 2, 3, p.red);
        r(0, 11, 11, 2, p.cedar);
        d(1, 11, p.straw);
      },
    ],
    [
      'A disc that turns',
      'basket',
      4,
      -6,
      13,
      15,
      ({ r, d, oval, l }) => {
        l(1, 0, 7, 5, p.walnut);
        l(1, 1, 7, 6, p.gilt);
        oval(7, 9, 5, 5, p.ink);
        oval(7, 9, 4, 4, p.gilt);
        oval(7, 9, 3, 3, p.cedar);
        r(5, 7, 5, 4, leaf[1]);
        r(6, 7, 3, 3, leaf[3]);
        d(6, 7, p.ivory);
        d(7, 5, p.walnut);
      },
    ],
  ],
};
