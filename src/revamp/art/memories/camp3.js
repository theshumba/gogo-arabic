import { p, blue, red, teal, peg, plank, cord, mat, hoop } from './frame.js';
function light({ r, d }, x, y) {
  r(x + 2, y, 5, 3, p.ink);
  r(x + 3, y + 1, 3, 3, p.gilt);
  r(x + 1, y + 3, 7, 10, p.ink);
  r(x, y + 4, 9, 2, p.walnut);
  r(x + 1, y + 4, 7, 1, p.straw);
  r(x + 2, y + 5, 5, 6, p.oak);
  r(x + 2, y + 6, 4, 5, p.gilt);
  r(x + 3, y + 6, 2, 4, p.frost);
  r(x + 1, y + 11, 7, 1, p.straw);
  d(x + 6, y + 10, p.ivory);
}
function pedestal(g) {
  g.oval(14, 23, 13, 2, p.walnut, 0.6);
  peg(g, 11, 3, 21);
  plank(g, 2, 13, 24, 5);
}
export default {
  forked: [
    [
      'The two names',
      'the chart tent',
      -20,
      19,
      25,
      31,
      (g) => {
        const { r, d, l, oval } = g;
        oval(9, 28, 7, 2, p.walnut, 0.6);
        peg(g, 6, 0, 30);
        for (const [y, t] of [
          [4, teal],
          [13, red],
        ]) {
          plank(g, 0, y, 20, 9, t[1], t[3]);
          for (let j = 0; j < 4; j++) {
            r(19 + j, y + 1 + j, 1, 7 - j * 2, t[0]);
            if (j < 3) r(18 + j, y + 2 + j, 1, 5 - j * 2, t[2]);
          }
          r(3, y + 4, 10, 1, p.gilt);
          d(14, y + 4, p.ivory);
          l(6, y + 3, 9, y + 5, p.ivory);
        }
      },
    ],
    [
      'A fork in the road',
      'the chart tent',
      -24,
      38,
      38,
      25,
      ({ r, oval }) => {
        for (const [x, y, c] of [
          [18, 21, p.gilt],
          [18, 16, p.gilt],
          [12, 12, blue[3]],
          [6, 8, blue[3]],
          [4, 3, blue[3]],
          [24, 12, red[3]],
          [30, 8, red[3]],
          [33, 3, red[3]],
        ]) {
          oval(x, y, 4, 2, p.walnut);
          oval(x, y - 1, 3, 1, c);
          r(x - 2, y - 2, 3, 1, p.ivory);
        }
      },
      -5,
    ],
  ],
  motif: [
    [
      'Rabia’s folded flap',
      'pattern board',
      2,
      1,
      27,
      20,
      (g) => {
        const { r, d } = g;
        mat(g, 0, 0, 27, 17, red);
        r(1, 2, 25, 6, red[1]);
        r(1, 1, 25, 5, red[2]);
        r(2, 5, 23, 1, red[4]);
        hoop(g, 13, 7, 4, 4, red, p.gilt);
        d(12, 6, p.frost);
      },
    ],
    [
      'The first window',
      'pattern board',
      3,
      13,
      24,
      19,
      (g) => {
        const { r, d } = g;
        plank(g, 0, 0, 24, 5);
        mat(g, 2, 3, 20, 13, blue);
        r(8, 5, 8, 8, blue[0]);
        r(9, 6, 6, 6, p.gilt);
        r(10, 7, 4, 4, teal[2]);
        d(10, 7, p.ivory);
      },
    ],
  ],
  watches: [
    [
      'Lamps for both roads',
      'peak marker',
      20,
      15,
      29,
      26,
      (g) => {
        pedestal(g);
        light(g, 1, 1);
        light(g, 18, 1);
      },
      2,
      [14, 9],
    ],
    [
      'Two halves of a disc',
      'peak marker',
      20,
      15,
      29,
      26,
      (g) => {
        pedestal(g);
        hoop(g, 14, 8, 10, 8, blue, p.gilt);
        g.r(14, 0, 2, 16, p.walnut);
        g.r(13, 2, 1, 11, p.cedar);
        g.r(16, 3, 1, 8, p.ivory);
        g.r(8, 6, 3, 3, blue[2]);
        g.r(18, 6, 3, 3, red[2]);
      },
    ],
  ],
  refill: [
    [
      'Lids for the cups',
      'coffee',
      -13,
      6,
      14,
      14,
      (g) => {
        plank(g, 0, 7, 14, 7);
        for (let j = 9; j >= 3; j -= 3) {
          g.oval(7, j, 6, 2, blue[0]);
          g.oval(7, j - 1, 5, 1, blue[3]);
          g.d(5, j - 2, blue[4]);
        }
        g.r(5, 0, 4, 2, p.gilt);
      },
    ],
    [
      'The return tray',
      'coffee',
      -20,
      7,
      21,
      12,
      (g) => {
        const { oval, r, d } = g;
        oval(10, 6, 10, 5, p.ink);
        oval(10, 5, 10, 4, p.straw);
        oval(10, 5, 8, 3, p.cedar);
        for (const x of [4, 10]) {
          r(x, 1, 5, 6, p.walnut);
          r(x + 1, 1, 3, 5, p.ivory);
          r(x, 1, 5, 1, p.straw);
          d(x + 1, 0, p.ivory);
        }
      },
    ],
  ],
  peg: [
    [
      'A rail at the turn',
      'poles',
      4,
      10,
      36,
      20,
      (g) => {
        const { l } = g;
        peg(g, 0, 1, 13);
        peg(g, 20, 1, 12);
        peg(g, 30, 7, 13);
        plank(g, 1, 3, 23, 6);
        for (let y = 0; y < 5; y++)
          l(24, 3 + y, 33, 9 + y, [p.ink, p.straw, p.oak, p.cedar, p.ink][y]);
      },
    ],
    [
      'A lamp at shoulder height',
      'poles',
      27,
      -9,
      18,
      28,
      (g) => {
        peg(g, 0, 0, 28);
        plank(g, 1, 1, 16, 4);
        cord(g, 12, 4, 12, 7);
        light(g, 8, 7);
      },
      2,
      [12, 14],
    ],
  ],
};
