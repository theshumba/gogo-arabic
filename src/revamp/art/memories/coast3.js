import { p, blue, teal, plank, peg, cord } from './frame.js';
function hoop(g, y) {
  g.r(1, y, 18, 4, p.ink);
  g.r(2, y, 16, 3, p.deep);
  g.r(3, y, 13, 2, blue[2]);
  g.r(5, y, 6, 1, p.sky);
}
function arc(g, y, c) {
  const { r, d } = g;
  for (let j = 0; j < 34; j++) {
    const t = y + Math.round((j - 16) ** 2 / 67);
    r(1 + j, t, 1, 5, p.ink);
    r(1 + j, t + 1, 1, 3, c);
    if (j % 3 !== 2) d(1 + j, t + 1, p.straw);
  }
}
export default {
  wrongRock: [
    [
      'The red hood',
      'the pole',
      -5,
      6,
      17,
      21,
      (g) => {
        const { r, oval, d } = g;
        r(6, 0, 6, 5, p.ink);
        r(8, 1, 2, 4, p.oak);
        r(2, 7, 13, 12, p.ink);
        r(3, 8, 11, 9, p.red);
        r(4, 8, 8, 8, p.blush);
        r(6, 8, 4, 7, p.gilt);
        r(7, 10, 2, 4, p.ivory);
        oval(8, 7, 8, 4, p.ink);
        oval(8, 6, 6, 3, p.timber);
        r(2, 6, 12, 1, p.oak);
        r(4, 4, 6, 1, p.straw);
        r(1, 17, 15, 3, p.ink);
        r(3, 17, 11, 1, p.straw);
        d(12, 10, p.gilt);
      },
      2,
      [8, 12],
    ],
    [
      'Marker for the rock',
      'the pole',
      -13,
      8,
      24,
      24,
      (g) => {
        const { d } = g;
        plank(g, 5, 0, 17, 5);
        cord(g, 9, 3, 9, 7);
        for (let y = -9; y <= 9; y++)
          for (let x = -9; x <= 9; x++) {
            const t = x * x + y * y;
            if (t > 84 || t < 13) continue;
            d(
              9 + x,
              14 + y,
              t >= 68 ? p.walnut : t >= 50 ? p.gilt : t >= 23 ? p.deep : y > 0 ? p.oak : p.ink
            );
          }
        d(6, 7, p.frost);
      },
    ],
  ],
  wetMail: [
    [
      'Covers in the sun',
      'the dispatch office',
      5,
      41,
      31,
      22,
      (g) => {
        const { r, d } = g;
        cord(g, 0, 0, 12, 3);
        cord(g, 12, 3, 30, 0);
        for (const [x, y] of [
          [1, 5],
          [13, 7],
        ]) {
          plank(g, x, y, 11, 10, p.ivory);
          r(x + 1, y + 1, 9, 7, p.ivory);
          for (let j = 0; j < 5; j++) {
            d(x + 1 + j, y + 1 + j, p.oak);
            d(x + 9 - j, y + 1 + j, p.oak);
          }
          r(x + 4, y + 4, 3, 2, p.red);
          r(x + 3, 0, 3, y + 2, p.walnut);
          r(x + 4, 1, 1, y + 1, p.straw);
        }
        r(26, 0, 3, 6, p.walnut);
        r(27, 0, 1, 5, p.straw);
      },
    ],
    [
      'Loop and buckle',
      'the dispatch office',
      61,
      43,
      23,
      27,
      (g) => {
        const { r, d, l } = g;
        cord(g, 1, 11, 11, 1, p.oak);
        cord(g, 11, 1, 20, 11, p.oak);
        r(9, 0, 5, 4, p.ink);
        r(10, 1, 3, 2, p.straw);
        plank(g, 1, 9, 21, 17, teal[1], teal[3]);
        r(2, 10, 19, 7, teal[2]);
        r(3, 10, 16, 1, teal[4]);
        l(2, 14, 9, 19, p.ink);
        l(21, 14, 12, 19, p.ink);
        r(8, 15, 7, 7, p.ink);
        r(9, 16, 5, 5, p.gilt);
        r(10, 17, 3, 2, p.cedar);
        d(9, 16, p.frost);
      },
    ],
  ],
  cargoCat: [
    [
      'The scrap book',
      'record table',
      18,
      -1,
      20,
      16,
      (g) => {
        const { r, oval } = g;
        plank(g, 0, 2, 19, 14, p.ivory);
        r(0, 0, 19, 14, p.ink);
        r(1, 1, 17, 12, teal[2]);
        r(3, 1, 1, 12, p.straw);
        r(5, 1, 12, 1, teal[4]);
        oval(11, 9, 3, 2, p.ink);
        for (const [x, y] of [
          [6, 6],
          [9, 4],
          [12, 4],
          [15, 6],
        ])
          r(x, y, 2, 2, p.ink);
      },
    ],
    [
      'The cat’s place',
      'record table',
      15,
      -41,
      34,
      16,
      (g) => {
        const { r, oval } = g;
        plank(g, 0, 10, 34, 6);
        oval(17, 7, 15, 6, p.ink);
        oval(17, 7, 14, 5, blue[2]);
        for (const x of [7, 12, 17, 22, 27]) r(x, 3, 2, 8, p.sky);
        oval(17, 4, 9, 3, p.deep);
        r(12, 5, 8, 1, blue[2]);
        r(4, 9, 24, 1, blue[4]);
      },
    ],
  ],
  returnedBarrel: [
    [
      'The blue hoop',
      'the storehouse',
      34,
      57,
      21,
      26,
      (g) => {
        const { r, d, oval } = g;
        oval(10, 23, 10, 3, p.shade, 0.5);
        plank(g, 1, 2, 18, 21);
        for (const x of [4, 9, 14]) {
          r(x, 3, 1, 19, p.walnut);
          r(x + 1, 3, 1, 18, p.oak);
        }
        hoop(g, 7);
        hoop(g, 17);
        oval(10, 4, 10, 4, p.ink);
        oval(10, 4, 9, 3, p.straw);
        oval(10, 4, 7, 2, p.walnut);
        d(13, 6, p.ink);
      },
    ],
    [
      'A wave in two halves',
      'the storehouse',
      36,
      37,
      18,
      15,
      (g) => {
        const { r, d, oval, l } = g;
        for (const x of [5, 13]) cord(g, x, 0, x, 4);
        oval(9, 8, 8, 7, p.ink);
        oval(9, 8, 7, 6, p.oak);
        for (let j = 0; j < 13; j++) {
          const y = 7 + Math.round(2 * Math.sin(j * 0.59));
          r(3 + j, y, 1, 3, p.deep);
          d(3 + j, y, p.mist);
        }
        l(9, 2, 10, 13, p.walnut);
        r(5, 4, 2, 2, p.ivory);
        r(12, 4, 2, 2, p.ivory);
      },
    ],
  ],
  bentPlank: [
    [
      'Matching strips',
      'repair bench',
      4,
      1,
      36,
      15,
      (g) => {
        arc(g, 0, p.cedar);
        arc(g, 6, p.oak);
      },
    ],
    [
      'A gap under the line',
      'repair bench',
      3,
      1,
      38,
      15,
      (g) => {
        arc(g, 4, p.timber);
        for (const x of [0, 32]) peg(g, x, 2, 11, p.straw);
        cord(g, 2, 2, 35, 2, p.ivory);
      },
    ],
  ],
};
