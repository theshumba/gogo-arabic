import { p, blue, red, leaf, rose, peg, plank, cord, hoop, mat } from './frame.js';
export default {
  guestTent: [
    [
      'A brush bag at the door',
      "Sahm's tent",
      5,
      23,
      16,
      21,
      (g) => {
        const { r, d } = g;
        cord(g, 2, 10, 7, 0);
        cord(g, 7, 0, 13, 10);
        r(1, 8, 14, 11, p.ink);
        r(2, 8, 12, 9, p.cedar);
        r(3, 9, 10, 6, p.oak);
        mat(g, 2, 7, 12, 8, rose);
        r(6, 1, 3, 2, p.ink);
        d(7, 1, p.gilt);
      },
    ],
    [
      'Sahm’s better seat',
      "Sahm's tent",
      61,
      45,
      20,
      13,
      (g) => {
        const { r, oval, d } = g;
        oval(10, 8, 9, 4, p.walnut);
        r(0, 3, 20, 6, p.ink);
        r(1, 1, 18, 9, blue[0]);
        r(2, 1, 16, 8, blue[1]);
        r(3, 0, 14, 8, blue[2]);
        r(2, 1, 16, 5, blue[3]);
        r(3, 1, 13, 1, blue[4]);
        r(1, 7, 18, 1, p.gilt);
        r(8, 2, 4, 4, blue[2]);
        d(10, 4, p.gilt);
      },
    ],
  ],
  wellDog: [
    [
      'The back way by the palm',
      'water jars',
      25,
      -15,
      24,
      20,
      (g) => {
        const { r, d, l } = g;
        plank(g, 0, 1, 24, 18, p.straw);
        r(7, 8, 2, 8, p.timber);
        r(8, 10, 1, 5, p.cedar);
        for (const [a, b] of [
          [3, 5],
          [3, 9],
          [8, 4],
          [12, 5],
          [13, 9],
        ]) {
          l(8, 8, a, b, leaf[0]);
          l(8, 7, a, b - 1, leaf[2]);
          d(a, b, leaf[1]);
        }
        l(12, 15, 19, 13, blue[2]);
        l(19, 13, 19, 8, blue[2]);
        l(19, 8, 16, 8, blue[1]);
        l(16, 8, 18, 6, blue[1]);
        l(16, 8, 18, 10, blue[1]);
      },
    ],
    [
      'The keeper’s tally',
      'water jars',
      21,
      -12,
      28,
      18,
      (g) => {
        const { r, d, oval } = g;
        plank(g, 0, 0, 28, 5);
        for (let i = 0; i < 23; i++) {
          const y = 9 - Math.round((i - 11) ** 2 / 22);
          r(i + 3, y, 1, 2, p.walnut);
          d(i + 3, y, p.straw);
        }
        for (const x of [6, 11, 16, 22]) {
          const y = 10 - Math.round((x - 14) ** 2 / 22);
          oval(x, y, 2, 3, p.ink);
          r(x - 1, y - 2, 3, 4, x < 14 ? p.ivory : blue[0]);
          d(x - 1, y - 2, x < 14 ? p.frost : blue[3]);
        }
        r(13, 11, 3, 6, p.red);
        r(13, 13, 3, 1, p.gilt);
      },
    ],
  ],
  knots: [
    [
      'Nine knotted days',
      'rope',
      -26,
      -29,
      28,
      26,
      (g) => {
        const { d, r } = g;
        plank(g, 2, 0, 23, 5);
        for (let j = 0; j < 9; j++) {
          const at = (j) => [
            13 + Math.round(10 * Math.sin((j * Math.PI * 2) / 9)),
            13 - Math.round(10 * Math.cos((j * Math.PI * 2) / 9)),
          ];
          cord(g, ...at(j), ...at(j + 1));
        }
        for (let j = 0; j < 9; j++) {
          const x = 13 + Math.round(10 * Math.sin((j * Math.PI * 2) / 9)),
            y = 13 - Math.round(10 * Math.cos((j * Math.PI * 2) / 9));
          r(x - 2, y - 2, 5, 5, p.ink);
          r(x - 1, y - 1, 3, 3, j % 3 === 2 ? p.red : p.oak);
          d(x, y - 1, p.ivory);
          d(x - 1, y, p.straw);
        }
      },
    ],
    [
      'Three wells in clay',
      'rope',
      -26,
      -18,
      27,
      16,
      (g) => {
        const { r, d } = g;
        plank(g, 0, 0, 27, 16, p.cedar);
        for (let j = 0; j < 3; j++) {
          const x = 4 + j * 7;
          hoop(g, x + 2, 6, 3, 3, red, p.straw);
          for (let i = 0; i < 3; i++) {
            r(x + i * 2, 10, 1, 3, p.walnut);
            d(x + i * 2, 10, p.gilt);
          }
        }
      },
    ],
  ],
  dyed: [
    [
      'Twisted thread',
      'dye line',
      -19,
      -4,
      18,
      27,
      (g) => {
        const { d, r } = g;
        plank(g, 0, 0, 18, 5);
        hoop(g, 9, 14, 7, 11, rose, p.walnut);
        for (let i = 0; i < 4; i++) {
          let x = [5, 3, 3, 5][i];
          cord(g, x - 1, 7 + 4 * i, x + 2, 5 + 4 * i, p.ivory);
        }
        r(7, 2, 4, 6, p.red);
        r(7, 6, 4, 1, p.straw);
        d(8, 2, p.gilt);
      },
    ],
    [
      'A year in the sun',
      'dye line',
      -13,
      2,
      25,
      22,
      (g) => {
        const { r, d } = g;
        plank(g, 0, 0, 25, 5);
        for (const [x, c, a] of [
          [2, red[3], p.gilt],
          [13, rose[2], rose[3]],
        ]) {
          r(x, 4, 10, 16, p.ink);
          r(x + 1, 4, 8, 14, c);
          r(x + 1, 4, 1, 12, a);
          r(x + 1, 15, 8, 1, a);
          r(x + 4, 1, 2, 5, p.walnut);
          d(x + 4, 1, p.gilt);
        }
        for (let i = 0; i < 3; i++) r(4 + 2 * i, 17, 1, 5, p.ivory);
      },
    ],
  ],
  reins: [
    [
      'Two colours on a scoop',
      'trough',
      4,
      2,
      25,
      13,
      (g) => {
        const { r, d, oval } = g;
        r(7, 4, 18, 5, p.ink);
        r(10, 5, 6, 3, red[2]);
        r(16, 5, 8, 3, blue[2]);
        r(11, 5, 5, 1, red[3]);
        r(16, 5, 7, 1, blue[3]);
        r(15, 5, 2, 3, p.straw);
        oval(6, 6, 6, 5, p.ink);
        oval(6, 5, 5, 4, p.gilt);
        oval(6, 5, 4, 3, p.timber);
        oval(6, 6, 3, 2, p.cedar);
        d(5, 3, p.gilt);
      },
    ],
    [
      'Whose turn to feed',
      'trough',
      1,
      1,
      30,
      15,
      (g) => {
        for (const x of [0, 24]) peg(g, x, 2, 13);
        plank(g, 2, 3, 26, 5);
        hoop(g, 9, 6, 4, 6, red, p.timber);
        hoop(g, 20, 6, 4, 6, blue, p.timber);
        g.r(7, 4, 5, 2, p.straw);
        g.r(18, 4, 5, 2, p.straw);
      },
    ],
  ],
};
