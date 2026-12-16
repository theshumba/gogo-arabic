import { p, blue, red, leaf, teal, rose, peg, plank, cord, mat, hoop } from './frame.js';
const bend = { name: 'bush', x: 400, y: 224 };
function mug({ r, d }, x, y) {
  r(x, y + 1, 9, 5, p.deep);
  r(x + 1, y + 2, 7, 3, p.sky);
  r(x - 1, y, 7, 8, p.ink);
  r(x, y + 1, 5, 6, p.ivory);
  r(x + 3, y + 1, 2, 6, p.straw);
  r(x, y + 4, 5, 1, blue[3]);
  d(x + 2, y + 2, p.frost);
}
export default {
  quilt: [
    [
      'A blanket on the lower shelf',
      'shelf',
      5,
      17,
      26,
      10,
      (g) => {
        const { r, d } = g;
        g.oval(13, 8, 13, 1, p.ink);
        r(0, 0, 25, 9, p.ink);
        r(1, 1, 23, 6, red[2]);
        r(2, 1, 20, 1, red[3]);
        r(2, 4, 21, 1, p.ivory);
        r(4, 1, 2, 6, p.ivory);
        r(19, 1, 2, 6, p.ivory);
        d(5, 1, p.frost);
      },
    ],
    [
      'A quilt pieced from six houses',
      'hearth',
      53,
      13,
      22,
      27,
      (g) => {
        const { r, d } = g;
        cord(g, 1, 8, 11, 1);
        cord(g, 11, 1, 20, 8);
        r(9, 0, 4, 3, p.ink);
        d(10, 1, p.ivory);
        plank(g, 0, 6, 22, 5);
        r(1, 8, 20, 17, p.ink);
        for (let i = 0; i < 6; i++) {
          const x = 2 + (i % 3) * 6,
            y = 9 + Math.floor(i / 3) * 7,
            t = [blue, red, teal, rose, leaf, blue][i];
          r(x, y, 6, 7, t[1]);
          r(x, y, 5, 6, t[2]);
          r(x + 1, y + 2, 3, 2, t[3]);
          d(x + 2, y + 2, p.gilt);
          d(x + 4, y + 5, p.ivory);
        }
        r(2, 23, 18, 1, p.gilt);
        for (let x = 2; x < 20; x += 3) r(x, 24, 1, 3, p.straw);
      },
    ],
  ],
  soupPot: [
    [
      'Today and tomorrow',
      'the hearth kitchen',
      66,
      37,
      23,
      19,
      (g) => {
        plank(g, 0, 0, 23, 6);
        for (const [x, t] of [
          [2, blue],
          [12, red],
        ]) {
          g.r(x + 2, 2, 3, 5, p.ivory);
          mat(g, x, 5, 9, 12, t);
        }
      },
    ],
    [
      'Morning bread marker',
      'the hearth kitchen',
      64,
      39,
      27,
      14,
      (g) => {
        plank(g, 0, 2, 27, 12, p.timber);
        g.r(2, 6, 22, 2, p.ink);
        for (let x = 3; x < 27; x += 5) g.d(x, 10, p.straw);
        const { r, oval, d } = g;
        oval(17, 6, 6, 6, p.walnut);
        oval(17, 5, 5, 5, p.oak);
        oval(17, 5, 3, 3, p.gilt);
        d(16, 4, p.frost);
        r(15, 5, 4, 1, p.ivory);
      },
    ],
  ],
  icyStep: [
    [
      'A blue handrail at the turn',
      bend,
      16,
      -12,
      27,
      23,
      (g) => {
        peg(g, 0, 2, 17);
        peg(g, 20, 6, 17);
        for (let y = 0; y < 7; y++)
          g.l(2, 4 + y, 23, 8 + y, [p.ink, p.straw, blue[4], blue[3], blue[2], blue[1], p.ink][y]);
        g.r(11, 5, 2, 9, p.gilt);
      },
    ],
    [
      'The lower path',
      bend,
      18,
      2,
      26,
      13,
      ({ oval, r }) => {
        for (const [x, y] of [
          [6, 8],
          [19, 5],
        ]) {
          oval(x, y + 1, 6, 3, p.walnut, 0.55);
          oval(x, y, 5, 4, red[0]);
          oval(x, y - 1, 4, 3, red[2]);
          r(x - 2, y - 3, 4, 2, red[3]);
          r(x - 3, y - 4, 3, 1, p.ivory);
        }
      },
      -15,
    ],
  ],
  roofGoat: [
    [
      'The garden gate',
      'the clinic',
      -21,
      42,
      26,
      22,
      (g) => {
        peg(g, 0, 0, 22, leaf[4]);
        peg(g, 20, 0, 22, leaf[4]);
        for (let i = 0; i < 4; i++) plank(g, 5 + i * 4, 5, 4, 15);
        for (const y of [6, 14]) plank(g, 3, y, 20, 4);
        g.r(15, 7, 10, 5, leaf[0]);
        g.r(16, 8, 8, 3, leaf[2]);
        g.r(16, 8, 7, 1, leaf[4]);
        g.d(22, 9, p.ivory);
      },
    ],
    [
      'Hay on the garden side',
      'the clinic',
      -14,
      48,
      23,
      17,
      (g) => {
        for (const x of [1, 16]) peg(g, x, 6, 11);
        for (let i = 0; i < 12; i++) {
          g.l(10 + (i % 3), 10, 2 + ((i * 7) % 20), i % 6, i % 2 ? p.straw : p.gilt);
          g.l(7 + i, 10, 4 + i, i % 4, p.oak);
        }
        plank(g, 0, 6, 23, 8);
        for (const x of [3, 17]) g.r(x, 6, 2, 8, p.walnut);
      },
    ],
  ],
  earthCup: [
    [
      'A blue stand for two',
      'water',
      -16,
      12,
      24,
      22,
      (g) => {
        for (const x of [0, 18]) peg(g, x, 8, 14, blue[3]);
        plank(g, 0, 9, 24, 8, blue[2], blue[3]);
        mug(g, 3, 2);
        mug(g, 13, 2);
      },
    ],
    [
      'A sample of the glaze',
      'water',
      6,
      -17,
      20,
      18,
      (g) => {
        cord(g, 1, 9, 9, 0);
        cord(g, 9, 0, 18, 9);
        hoop(g, 10, 10, 9, 7, red, p.straw);
        g.r(5, 6, 10, 7, p.ivory);
        g.r(5, 6, 4, 7, blue[3]);
        g.r(6, 7, 2, 3, blue[4]);
        g.d(8, 8, p.frost);
      },
    ],
  ],
};
