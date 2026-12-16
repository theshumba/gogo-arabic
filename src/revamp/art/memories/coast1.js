import { p, blue, red, teal, cord, peg, plank, hoop, shade } from './frame.js';
function float(g, x, y) {
  const { r, oval, d } = g;
  oval(x, y, 5, 7, p.ink);
  oval(x, y, 4, 6, p.oak);
  oval(x - 1, y, 3, 5, p.straw);
  r(x - 4, y - 2, 9, 4, p.red);
  r(x - 3, y - 1, 5, 1, p.blush);
  r(x - 2, y - 4, 2, 2, p.frost);
  d(x, y, p.gilt);
  r(x - 2, y + 1, 5, 1, p.ivory);
  r(x - 2, y + 4, 2, 1, p.oak);
}
function band(g, x, y, w, t) {
  const { r, d } = g;
  r(x, y, w, 6, t[0]);
  r(x + 1, y + 1, w - 2, 4, t[2]);
  r(x + 2, y + 2, w - 4, 1, t[3]);
  for (let j = 0; j < w - 4; j += 4) {
    r(x + 2 + j, y + 3, j % 3 ? 3 : 1, 1, p.ivory);
    d(x + 3 + j, y + 2, p.straw);
  }
}
function marker(g, tile) {
  const { r, oval, d } = g;
  oval(9, 28, 7, 2, p.shade, 0.5);
  peg(g, 6, 0, 29, p.ivory);
  r(5, 7, 9, 21, p.ink);
  r(6, 7, 7, 20, p.ivory);
  for (let j = 0; j < 6; j++) r(7, 8 + 3 * j, j % 2 ? 3 : 5, 2, j % 2 ? p.deep : p.red);
  if (tile) {
    plank(g, 0, 0, 18, 12, p.oak, p.gilt);
    r(3, 2, 12, 7, p.ivory);
    r(5, 4, 2, 4, p.deep);
    r(10, 3, 2, 4, p.red);
    d(9, 4, p.ink);
  } else {
    r(3, 12, 13, 6, p.ink);
    r(4, 13, 11, 4, blue[2]);
    r(4, 13, 10, 1, p.sky);
    cord(g, 11, 15, 17, 19, p.sky);
    r(16, 19, 2, 6, blue[2]);
  }
}
function oar(g, x) {
  const { r, d } = g;
  r(x + 2, 1, 4, 28, p.ink);
  r(x + 3, 2, 2, 22, p.straw);
  r(x, 16, 8, 12, p.ink);
  r(x + 1, 14, 6, 15, p.ink);
  r(x + 1, 17, 6, 10, p.oak);
  r(x + 2, 15, 4, 12, p.cedar);
  r(x + 2, 17, 1, 8, p.straw);
  r(x + 1, 20, 6, 2, p.gilt);
  d(x + 2, 18, p.ivory);
}
export default {
  borrowedNet: [
    [
      'Cork twins',
      "the fisher's house",
      37,
      34,
      26,
      25,
      (g) => {
        plank(g, 0, 1, 26, 6);
        for (const [x, y] of [
          [6, 14],
          [19, 17],
        ]) {
          cord(g, x, 2, x, y - 5);
          float(g, x, y);
        }
      },
    ],
    [
      'A length of each colour',
      "the fisher's house",
      37,
      36,
      26,
      19,
      (g) => {
        plank(g, 0, 0, 26, 19, p.deep);
        for (const [x, t] of [
          [7, red],
          [19, blue],
        ]) {
          hoop(g, x, 10, 5, 6, t);
          g.r(x - 2, 2, 4, 3, p.oak);
          g.r(x - 1, 1, 2, 3, p.straw);
          g.r(x - 1, 6, 2, 9, t === red ? p.oak : p.sky);
        }
      },
    ],
  ],
  boatNames: [
    [
      'A boat and its time',
      'work board',
      2,
      0,
      34,
      19,
      (g) => {
        plank(g, 1, 1, 32, 17);
        band(g, 2, 3, 26, blue);
        band(g, 2, 10, 26, red);
      },
    ],
    [
      'The striped sail',
      'work board',
      2,
      -4,
      31,
      24,
      (g) => {
        const { r, d } = g;
        plank(g, 0, 0, 31, 24, p.deep);
        r(11, 3, 2, 17, p.oak);
        for (let i = 0; i < 12; i++) r(14, 4 + i, 1 + i, 1, [4, 8].includes(i) ? p.red : p.ivory);
        for (let i = 0; i < 6; i++) r(10 - i, 9 + i, i + 1, 1, p.straw);
        r(5, 17, 21, 2, p.cedar);
        r(8, 19, 15, 1, p.oak);
        r(8, 21, 13, 1, p.sky);
        d(21, 16, p.frost);
      },
    ],
  ],
  crateSalt: [
    [
      'Keep it dry',
      'the cargo store',
      -24,
      45,
      36,
      34,
      (g) => {
        shade(g, 0, 1, 36, 33, blue);
        plank(g, 0, 22, 36, 7, p.cedar);
        g.r(7, 11, 1, 11, p.timber);
        g.r(28, 11, 1, 11, p.timber);
      },
    ],
    [
      'Raised above the spray',
      'the cargo store',
      -19,
      62,
      32,
      19,
      (g) => {
        g.oval(16, 16, 16, 2, p.shade, 0.45);
        for (const x of [2, 24]) peg(g, x, 6, 12, p.blush);
        plank(g, 0, 2, 32, 11);
        for (const y of [5, 8]) g.r(1, y, 30, 1, p.oak);
        for (const x of [2, 24]) {
          g.r(x + 1, 12, 5, 5, p.ink);
          g.r(x + 2, 12, 3, 4, p.red);
        }
      },
    ],
  ],
  tideTable: [
    ['A tile for the day', 'the quay', 94, 7, 19, 31, (g) => marker(g, true), 100047],
    ['A blue tide line', 'the quay', 94, 7, 19, 31, (g) => marker(g, false), 100047],
  ],
  shortOar: [
    [
      'A loop for two',
      'tool rack',
      4,
      -1,
      24,
      31,
      (g) => {
        oar(g, 2);
        oar(g, 14);
        hoop(g, 12, 9, 11, 4, red, p.deep);
        g.r(5, 6, 2, 4, p.straw);
        g.r(17, 6, 2, 4, p.straw);
        g.r(6, 11, 11, 1, p.blush);
      },
    ],
    [
      'Check both ends',
      'tool rack',
      -1,
      -6,
      35,
      14,
      (g) => {
        plank(g, 0, 1, 35, 9, p.ivory);
        for (let i = 4; i < 31; i += 3) g.r(i, 3, 1, i % 2 ? 2 : 4, p.timber);
        for (const x of [1, 29]) {
          g.r(x, 0, 5, 13, teal[0]);
          g.r(x + 1, 1, 3, 11, blue[2]);
          g.r(x + 1, 1, 1, 9, p.sky);
        }
      },
    ],
  ],
};
