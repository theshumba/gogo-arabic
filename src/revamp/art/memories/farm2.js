import { paint as p, threads } from '../craft/pixel.js';
const blue = threads.azure,
  red = threads.brick,
  green = threads.olive;
function hook({ r, d }, x, y) {
  r(x, y, 3, 5, p.ink);
  r(x + 1, y, 1, 4, p.oak);
  d(x + 1, y + 1, p.gilt);
  r(x + 1, y + 4, 3, 1, p.ink);
  d(x + 3, y + 3, p.walnut);
}
function pole({ r, d }, x, y, h) {
  r(x, y, 3, h, p.ink);
  r(x + 1, y + 1, 1, h - 2, p.oak);
  r(x - 1, y + 1, 5, 2, p.walnut);
  r(x, y, 3, 2, p.straw);
  d(x + 1, y, p.ivory);
}
export default {
  leak: [
    [
      'The three turns',
      'sluice',
      0,
      -5,
      20,
      13,
      ({ r, d }) => {
        r(0, 4, 20, 5, p.ink);
        r(1, 5, 18, 3, p.cedar);
        r(1, 5, 18, 1, p.straw);
        [red, blue, green].forEach((t, i) => {
          const x = i * 6 + 2,
            y = i === 0 ? 0 : 3;
          r(x, y + 1, 4, 7, t[0]);
          r(x + 1, y + 2, 2, 5, t[2]);
          r(x, y, 4, 3, t[1]);
          r(x, y, 4, 2, t[3]);
          r(x + 1, y, 2, 1, t[4]);
          d(x + 1, y + 3, t[3]);
        });
      },
    ],
    [
      'A stone for each allotment',
      'sluice',
      19,
      14,
      21,
      13,
      ({ oval, r, d }) => {
        oval(10, 7, 10, 5, p.ink);
        oval(10, 6, 9, 5, p.timber);
        oval(10, 5, 9, 4, p.straw);
        for (const x of [4, 9, 14]) {
          r(x, 3, 3, 5, p.walnut);
          r(x, 7, 3, 1, p.ivory);
          r(x + 1, 4, 1, 3, p.cedar);
        }
        oval(5, 4, 2, 2, blue[0]);
        r(4, 3, 3, 2, blue[2]);
        d(5, 3, blue[4]);
      },
    ],
  ],
  fruitLadder: [
    [
      'A school door in miniature',
      'apple tree',
      11,
      27,
      13,
      15,
      ({ r, d, l }) => {
        l(2, 6, 6, 0, p.walnut);
        l(6, 0, 10, 5, p.walnut);
        r(0, 4, 13, 11, p.ink);
        r(1, 5, 11, 9, p.oak);
        r(1, 5, 10, 1, p.gilt);
        r(3, 8, 7, 5, p.walnut);
        r(4, 7, 5, 6, p.walnut);
        r(5, 8, 3, 5, blue[2]);
        r(5, 8, 3, 1, blue[3]);
        d(7, 11, p.gilt);
        d(6, 5, p.ivory);
      },
    ],
    [
      'Bands cut from one cloth',
      'apple tree',
      3,
      22,
      21,
      24,
      ({ r, d, l }) => {
        for (const x of [0, 8]) {
          [p.ink, p.oak, p.ink].forEach((c, z) => l(x + z, 22, x + 5 + z, 1, c));
          d(x + 6, 1, p.gilt);
        }
        for (let i = 0; i < 4; i++) {
          const x = 4 - i,
            y = 4 + i * 5;
          r(x, y, 8, 3, p.walnut);
          r(x, y, 8, 1, p.straw);
        }
        for (const [x, y, w] of [
          [0, 16, 5],
          [9, 9, 10],
        ]) {
          r(x, y, w, 5, blue[0]);
          r(x, y + 1, w, 3, blue[2]);
          r(x + 1, y + 1, w - 2, 1, blue[4]);
          r(x + w - 3, y + 2, 2, 5, blue[3]);
          d(x + w - 2, y + 6, blue[1]);
        }
      },
    ],
  ],
  shear: [
    [
      'Loop and flat band',
      'pasture gate',
      18,
      -4,
      22,
      22,
      (g) => {
        const { r, oval } = g;
        pole(g, 9, 3, 18);
        r(0, 1, 22, 14, p.ink);
        r(1, 2, 20, 12, p.cedar);
        r(2, 3, 18, 10, p.straw);
        r(11, 3, 1, 10, p.oak);
        oval(6, 7, 3, 3, red[1]);
        oval(6, 7, 1, 1, p.straw);
        r(5, 10, 3, 2, red[2]);
        r(13, 6, 6, 4, red[1]);
        r(13, 7, 6, 2, red[2]);
        r(14, 7, 4, 1, red[3]);
      },
    ],
    [
      'A pennant for the keeper',
      'pasture gate',
      18,
      -11,
      20,
      29,
      (g) => {
        const { r } = g;
        pole(g, 2, 0, 29);
        for (let x = 0; x < 14; x++) {
          const y = 3 + Math.floor(x / 3),
            h = 11 - 2 * Math.floor(x / 3);
          r(x + 5, y, 1, h, red[0]);
          r(x + 5, y + 1, 1, h - 2, x % 6 === 0 ? red[1] : red[2]);
          r(x + 5, y + 1, 1, 1, red[3]);
        }
        r(7, 6, 2, 5, p.gilt);
      },
    ],
  ],
  hook: [
    [
      'A name facing out',
      'tool rack',
      8,
      1,
      13,
      19,
      (g) => {
        const { r, d } = g;
        r(1, 6, 12, 13, p.ink);
        r(2, 6, 10, 11, p.straw);
        r(2, 6, 9, 9, p.ivory);
        for (const [y, w] of [
          [9, 5],
          [11, 7],
          [13, 4],
        ])
          r(4, y, w, 1, p.timber);
        r(9, 14, 3, 3, red[2]);
        d(10, 14, red[3]);
        r(5, 2, 2, 6, p.walnut);
        hook(g, 4, 0);
      },
    ],
    [
      'Thread back to the garden',
      'tool rack',
      3,
      2,
      27,
      20,
      (g) => {
        const { r, d, l } = g;
        r(11, 2, 16, 17, p.ink);
        r(12, 3, 14, 15, p.ivory);
        r(14, 4, 3, 6, p.straw);
        r(18, 5, 6, 3, p.oak);
        r(14, 12, 4, 4, p.oak);
        r(19, 10, 6, 6, green[2]);
        r(20, 11, 4, 1, green[4]);
        r(20, 13, 4, 1, green[3]);
        for (const [y, t] of [
          [1, blue[0]],
          [0, blue[3]],
        ]) {
          l(3, 4 + y, 6, 15 + y, t);
          l(6, 15 + y, 10, 17 + y, t);
          l(10, 17 + y, 21, 13 + y, t);
        }
        r(20, 12, 3, 3, blue[2]);
        d(21, 12, blue[4]);
        hook(g, 0, 0);
      },
    ],
  ],
  hiss: [
    [
      'A strip of white linen',
      'the preserving kitchen',
      25,
      45,
      29,
      22,
      (g) => {
        const { r, d } = g;
        r(12, 6, 9, 2, p.ink);
        r(13, 6, 7, 1, p.gilt);
        r(14, 7, 3, 4, p.walnut);
        d(15, 7, p.straw);
        for (let x = 0; x < 14; x++) {
          const y = 8 + Math.floor(x / 4) + (x > 11 ? 1 : 0);
          r(14 + x, y, 1, 6, p.walnut);
          r(14 + x, y + 1, 1, 4, x % 5 === 4 ? p.straw : p.ivory);
        }
        r(15, 9, 3, 3, p.straw);
        r(16, 11, 2, 6, p.ivory);
        d(17, 15, p.straw);
      },
    ],
    [
      'A wind vane in red and brass',
      'the preserving kitchen',
      32,
      30,
      24,
      21,
      (g) => {
        const { r, d } = g;
        pole(g, 7, 0, 20);
        r(5, 18, 7, 2, p.ink);
        r(6, 18, 5, 1, p.gilt);
        r(0, 6, 23, 3, p.ink);
        r(1, 7, 21, 1, p.gilt);
        r(0, 4, 5, 7, p.ink);
        r(1, 5, 3, 5, p.straw);
        for (let i = 0; i < 6; i++) {
          r(16 + i, 2 + i, 1, 11 - 2 * i, red[0]);
          if (i < 5) r(16 + i, 3 + i, 1, 9 - 2 * i, red[2]);
          d(16 + i, 3 + i, red[3]);
        }
        r(7, 6, 3, 3, p.timber);
        d(8, 7, p.ivory);
      },
    ],
  ],
};
