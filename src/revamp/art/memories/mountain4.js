import { p, blue, red, leaf, rose, teal, peg, plank, mat, cord, note } from './frame.js';
const bed = { name: 'herb bed', x: 400, y: 96 };
function knot(g, x, t) {
  const { r, oval, d } = g;
  r(x + 2, 0, 3, 18, p.ink);
  r(x + 3, 1, 1, 15, p.straw);
  oval(x + 3, 10, 4, 4, t[0]);
  oval(x + 3, 9, 3, 3, t[2]);
  r(x + 1, 8, 4, 1, t[3]);
  d(x + 2, 7, p.ivory);
  r(x + 1, 13, 2, 5, t[2]);
  r(x + 4, 13, 2, 3, t[3]);
}
function doorLeaf(frame, tie) {
  const g = {
    r: (x, y, w, h, ...v) => frame.r(24 - x - w, y, w, h, ...v),
    d: (x, y, ...v) => frame.d(23 - x, y, ...v),
  };
  const { r, d } = g;
  plank(g, 1, 1, 11, 16, p.cedar);
  r(3, 4, 7, 2, p.timber);
  r(3, 12, 7, 2, p.timber);
  r(6, 3, 1, 11, p.walnut);
  if (!tie) {
    mat(g, 12, 4, 8, 11, red);
    d(16, 8, p.straw);
  } else {
    r(1, 6, 20, 5, p.ink);
    r(2, 7, 18, 3, blue[2]);
    r(2, 7, 17, 1, p.sky);
    mat(g, 15, 5, 5, 12, blue);
    r(12, 6, 8, 4, blue[2]);
    r(13, 7, 6, 1, p.mist);
  }
}
export default {
  shutter: [
    ['A square of felt', 'the workshop', -2, 34, 24, 19, (g) => doorLeaf(g, false)],
    ['Blue on a pine shutter', 'the workshop', -2, 34, 24, 19, (g) => doorLeaf(g, true)],
  ],
  bundledHerbs: [
    [
      'Names riding loose',
      bed,
      9,
      3,
      45,
      24,
      (g) => {
        const { r, d } = g;
        peg(g, 0, 0, 23);
        peg(g, 39, 0, 23);
        cord(g, 2, 3, 42, 3);
        for (const [x, t] of [
          [6, leaf],
          [17, teal],
          [28, rose],
        ]) {
          r(x + 1, 2, 2, 11, p.gilt);
          for (let i = 0; i < 3; i++) {
            g.oval(x + 3 * i, 14 + (i % 2), 3, 6, t[0]);
            g.oval(x + 3 * i, 14 + (i % 2), 2, 5, t[2]);
            d(x + 3 * i, 12, t[3]);
          }
          note(g, x + 1, 4, 8, 9);
        }
      },
    ],
    [
      'Pairs at the garden edge',
      bed,
      9,
      13,
      47,
      18,
      (g) => {
        plank(g, 0, 9, 47, 7);
        for (const [x, t] of [
          [1, red],
          [17, blue],
          [33, leaf],
        ])
          for (const k of [0, 6]) {
            peg(g, x + k, 0, 14, t[3]);
            g.r(x + k + 1, 3, 4, 6, t[2]);
            g.r(x + k + 2, 3, 1, 4, t[3]);
            g.d(x + k + 3, 6, p.gilt);
          }
      },
    ],
  ],
  seaHat: [
    [
      'A summer hat above the coats',
      'the lower shelter',
      63,
      38,
      24,
      26,
      (g) => {
        const { r, oval, d } = g;
        plank(g, 0, 10, 24, 6);
        for (const [x, t] of [
          [3, red],
          [13, blue],
        ]) {
          mat(g, x, 13, 7, 11, t);
          r(x + 3, 14, 1, 9, p.straw);
        }
        oval(12, 9, 11, 4, p.ink);
        oval(12, 8, 10, 3, p.straw);
        r(6, 2, 13, 8, p.ink);
        r(8, 0, 9, 3, p.ink);
        r(7, 3, 11, 5, p.oak);
        r(8, 1, 9, 6, p.gilt);
        r(7, 6, 11, 3, blue[2]);
        d(10, 2, p.frost);
        r(7, 6, 8, 1, blue[3]);
      },
    ],
    [
      'Two houses by the water',
      'the lower shelter',
      50,
      46,
      27,
      19,
      (g) => {
        const { r, l, d } = g;
        plank(g, 0, 0, 27, 18, p.deep);
        r(13, 2, 1, 13, p.gilt);
        r(7, 3, 1, 9, p.ivory);
        for (let y = 0; y < 6; y++) {
          l(6, 5 + y, 6 - Math.floor(y * 0.7), 5 + y, p.ivory);
          r(
            19 - Math.floor(y * 0.65),
            5 + y,
            2 + 2 * Math.floor(y * 0.65),
            1,
            y < 4 ? p.ivory : p.sky
          );
        }
        r(3, 11, 9, 2, p.oak);
        r(5, 13, 5, 1, p.straw);
        r(3, 14, 9, 1, p.sky);
        r(16, 11, 9, 2, blue[3]);
        d(9, 5, p.gilt);
      },
    ],
  ],
  nabils: [
    [
      'Two trades in brass',
      'register board',
      4,
      5,
      32,
      16,
      (g) => {
        const { r, d, oval } = g;
        plank(g, 0, 0, 32, 16, p.timber);
        for (const y of [2, 12]) r(3, y, 10, 2, p.gilt);
        r(5, 4, 6, 8, p.straw);
        for (const y of [5, 7, 9]) r(5, y, 6, 1, p.cedar);
        d(6, 4, p.ivory);
        oval(22, 7, 5, 5, p.ivory);
        oval(22, 7, 4, 4, p.timber);
        r(16, 7, 13, 3, p.straw);
        r(17, 10, 11, 4, p.oak);
        for (const x of [18, 20, 22, 24, 26]) r(x, 10, 1, 3, p.straw);
      },
    ],
    [
      'The two houses',
      'register board',
      0,
      0,
      40,
      24,
      (g) => {
        for (const [x, t] of [
          [2, red],
          [32, blue],
        ]) {
          mat(g, x, 2, 6, 19, t);
          g.r(x, 1, 6, 3, p.ink);
          g.r(x + 1, 1, 4, 2, p.gilt);
          g.d(x + 1, 1, p.ivory);
        }
      },
    ],
  ],
  snowPath: [
    [
      'A turn with the small pail',
      'well',
      10,
      11,
      15,
      19,
      (g) => {
        const { r, d, oval } = g;
        cord(g, 7, 0, 7, 5);
        oval(7, 10, 6, 6, p.ink);
        oval(7, 9, 5, 5, p.straw);
        oval(7, 10, 4, 4, p.walnut);
        r(1, 9, 13, 9, p.ink);
        r(2, 10, 11, 7, blue[2]);
        r(2, 10, 11, 1, p.sky);
        r(4, 11, 2, 5, blue[3]);
        r(3, 16, 9, 1, p.straw);
        d(4, 11, p.ivory);
      },
    ],
    [
      'The pine between two lengths',
      'well',
      6,
      11,
      20,
      20,
      (g) => {
        plank(g, 0, 0, 20, 4);
        knot(g, 2, red);
        knot(g, 11, leaf);
      },
    ],
  ],
};
