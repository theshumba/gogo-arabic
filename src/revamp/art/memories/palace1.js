import { p, blue, teal, plank, peg, note } from './frame.js';
function cushion(g, x, y, t) {
  const { r } = g;
  r(x, y, 16, 7, p.ink);
  r(x + 1, y + 1, 14, 5, t[1]);
  r(x + 1, y + 1, 13, 2, t[2]);
  r(x + 2, y + 1, 9, 1, t[3]);
  r(x + 7, y + 3, 2, 1, p.straw);
}
function seat(g, x, y, tall) {
  const { r, oval, d } = g;
  const top = y - (tall ? 11 : 6);
  oval(x + 8, y, 8, 2, p.shade, 0.5);
  for (const z of [x + 1, x + 10]) peg(g, z, tall ? top - 15 : top, tall ? 26 : 6, p.gilt);
  if (tall) {
    plank(g, x + 3, top - 14, 10, 10, p.deep, p.gilt);
    for (let j = -2; j <= 2; j++)
      r(x + 6 + Math.abs(j), top - 9 + j, 5 - 2 * Math.abs(j), 1, teal[3]);
    d(x + 8, top - 9, p.ivory);
  }
  cushion(g, x, top - 5, tall ? blue : teal);
}
function border(g, x, y, c) {
  const { r } = g;
  r(x + 4, y - 1, 2, 14, c);
  r(x, y + 6, 10, 1, c);
  r(x + 3, y + 4, 4, 3, c);
  r(x + 4, y + 4, 1, 2, p.gilt);
}
function portrait(g, x, y) {
  const { r, oval, l } = g;
  plank(g, x, y, 20, 19, p.deep);
  oval(x + 10, y + 8, 7, 6, teal[2]);
  r(x + 3, y + 12, 14, 5, p.red);
  r(x + 6, y + 6, 8, 7, p.walnut);
  oval(x + 10, y + 6, 5, 4, p.straw);
  oval(x + 10, y + 5, 5, 3, p.ivory);
  l(x + 6, y + 7, x + 5, y + 15, p.straw);
  l(x + 7, y + 7, x + 6, y + 14, p.ivory);
  l(x + 13, y + 12, x + 14, y + 16, p.gilt);
}
export default {
  tallSeat: [
    [
      'The footrest',
      'the small council room',
      39,
      52,
      24,
      31,
      (g) => {
        seat(g, 1, 27, true);
        plank(g, 8, 24, 15, 7, p.oak);
        g.r(9, 25, 13, 2, blue[2]);
        g.r(13, 25, 5, 1, p.sky);
      },
    ],
    [
      'Two heights',
      'the small council room',
      32,
      52,
      34,
      31,
      (g) => {
        seat(g, 13, 26, true);
        seat(g, 0, 29, false);
      },
    ],
  ],
  doubleSheet: [
    [
      'Tied pairs',
      'desk',
      17,
      -1,
      25,
      16,
      (g) => {
        note(g, 0, 1, 10, 13);
        note(g, 13, 1, 10, 13);
        border(g, 0, 1, p.grass);
        border(g, 13, 1, p.red);
      },
    ],
    [
      'Cut corners',
      'desk',
      15,
      0,
      27,
      16,
      (g) => {
        const { r, d } = g;
        for (const x of [0, 15]) {
          note(g, x, 0, 10, 13, p.ivory, p.deep);
          if (x === 0) {
            r(x + 8, 0, 2, 2, p.timber);
            d(x + 7, 0, p.walnut);
            d(x + 9, 2, p.walnut);
          } else for (let j = 0; j < 5; j++) r(x + 5 + j, 0, 1, j + 1, p.timber);
        }
        r(11, 7, 3, 3, p.ivory);
        r(11, 10, 2, 1, p.straw);
        d(11, 11, p.gilt);
      },
    ],
  ],
  splash: [
    [
      'A sloping cover',
      'fountain',
      -8,
      37,
      25,
      23,
      (g) => {
        const { r } = g;
        plank(g, 0, 12, 24, 8);
        note(g, 6, 5, 12, 10);
        for (const x of [0, 19]) peg(g, x, x ? 6 : 1, x ? 16 : 21, p.gilt);
        for (let i = 0; i < 25; i++) {
          const y = Math.floor(i / 4);
          r(i, y, 1, 7, p.ink);
          r(i, y + 1, 1, 4, blue[2]);
          r(i, y + 1, 1, 1, p.sky);
          if (i % 4 === 2) r(i, y + 1, 1, 4, p.mist);
        }
      },
    ],
    [
      'The far ledge',
      'fountain',
      -3,
      38,
      28,
      17,
      (g) => {
        plank(g, 0, 1, 28, 16, p.timber, p.gilt);
        note(g, 2, 0, 10, 12);
        note(g, 15, 0, 10, 12, p.ivory, blue[2]);
        g.r(1, 12, 26, 2, p.straw);
        g.r(2, 12, 24, 1, p.gilt);
      },
    ],
  ],
  queue: [
    [
      'Reed or envelope',
      'the petition register',
      0,
      52,
      29,
      28,
      (g) => {
        const { r, l } = g;
        for (const x of [0, 14]) {
          peg(g, x + 4, 3, 24);
          plank(g, x, 0, 14, 17, p.deep, p.straw);
        }
        l(3, 13, 10, 3, p.oak);
        l(4, 13, 11, 3, p.gilt);
        r(8, 5, 3, 4, p.gilt);
        r(16, 5, 10, 8, p.ivory);
        l(16, 5, 21, 9, p.cedar);
        l(21, 9, 25, 5, p.cedar);
        r(20, 8, 3, 3, p.red);
      },
    ],
    [
      'Two first places',
      'the petition register',
      -1,
      57,
      31,
      19,
      (g) => {
        const { r, oval } = g;
        plank(g, 0, 0, 31, 19);
        oval(9, 10, 7, 7, p.ink);
        oval(9, 9, 6, 6, p.sky);
        oval(9, 9, 5, 5, blue[2]);
        plank(g, 17, 3, 14, 13, p.oak);
        for (const x of [8, 23]) {
          r(x, 6, 2, 7, p.ivory);
          r(x - 1, 7, 2, 2, p.ivory);
        }
      },
    ],
  ],
  wrongPortrait: [
    [
      'Painter and sitter',
      'the frame',
      11,
      -16,
      26,
      29,
      (g) => {
        const { r, l, d } = g;
        portrait(g, 2, 1);
        for (const [x, w] of [
          [0, 14],
          [14, 10],
        ]) {
          plank(g, x, 20, w, 7, p.straw);
          r(x + 2, 23, w - 4, 1, p.timber);
        }
        l(17, 18, 23, 12, p.ink);
        l(18, 18, 24, 12, p.gilt);
        d(17, 18, p.ivory);
      },
    ],
    [
      'The fold in the caption',
      'the frame',
      11,
      -16,
      26,
      31,
      (g) => {
        portrait(g, 2, 1);
        plank(g, 1, 20, 22, 9, blue[2], p.mist);
        note(g, 12, 17, 12, 10);
        g.r(3, 23, 6, 1, p.mist);
        g.r(5, 25, 5, 1, p.sky);
      },
    ],
  ],
};
