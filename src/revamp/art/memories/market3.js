import { paint as p, threads } from '../craft/pixel.js';
const mint = threads.olive,
  blue = threads.azure,
  berry = threads.mulberry;
function rail({ r, d }, x, y, w) {
  r(x + 1, y + 1, w, 3, p.walnut);
  r(x, y, w, 3, p.ink);
  r(x + 1, y, w - 2, 1, p.gilt);
  r(x + 1, y + 1, w - 2, 1, p.cedar);
  for (const u of [x + 2, x + w - 5]) {
    r(u, y + 2, 3, 3, p.walnut);
    d(u, y + 2, p.oak);
  }
}
function tray({ r, d }, x, y, w) {
  r(x + 1, y + 2, w, 7, p.walnut);
  r(x, y, w, 8, p.ink);
  r(x + 1, y + 1, w - 2, 6, p.gilt);
  r(x + 2, y + 2, w - 4, 4, p.timber);
  r(x + 1, y + 6, w - 2, 1, p.oak);
  d(x + 1, y + 1, p.ivory);
}
export default {
  cup: [
    [
      'Mint in a cup',
      'the pottery',
      20,
      0,
      20,
      26,
      (g) => {
        const { r, d, l } = g;
        rail(g, 1, 19, 18);
        r(4, 10, 13, 4, p.ink);
        r(5, 13, 11, 4, p.ink);
        r(6, 16, 9, 3, p.ink);
        r(5, 11, 11, 2, p.straw);
        r(6, 13, 9, 3, p.cedar);
        r(7, 16, 7, 2, p.timber);
        r(6, 11, 9, 1, p.walnut);
        d(10, 14, p.ink);
        d(11, 15, p.ink);
        for (const [x, y] of [
          [4, 4],
          [15, 3],
          [9, 1],
          [3, 9],
          [16, 8],
          [1, 13],
          [1, 18],
          [3, 22],
        ]) {
          if (y < 12) l(x + 1, y + 1, 10, 11, mint[1]);
          else l(3, y + 1, 3, y - 4, mint[1]);
          r(x, y, 4, 3, mint[1]);
          r(x, y, 3, 2, mint[2]);
          d(x, y, mint[4]);
          d(x + 1, y, mint[3]);
        }
      },
    ],
    [
      'Paint and crack',
      'the pottery',
      29,
      7,
      23,
      16,
      ({ r, d, l }) => {
        r(1, 1, 22, 15, p.walnut);
        r(0, 0, 22, 15, p.ink);
        r(1, 1, 20, 13, p.oak);
        r(2, 2, 18, 11, p.timber);
        for (const x of [4, 13]) {
          r(x, 4, 6, 7, p.straw);
          r(x + 1, 9, 4, 3, p.cedar);
          r(x, 4, 6, 1, p.ivory);
          d(x + 2, 5, p.ink);
        }
        l(6, 5, 6, 10, p.ink);
        l(15, 5, 17, 8, p.ink);
        l(17, 8, 15, 11, p.ink);
      },
    ],
  ],
  pepper: [
    [
      'A small copper scoop',
      'goods shelf',
      2,
      -9,
      26,
      11,
      ({ r, d, oval }) => {
        r(8, 5, 17, 4, p.ink);
        r(11, 6, 13, 2, p.cedar);
        r(12, 6, 12, 1, p.gilt);
        d(23, 7, p.walnut);
        oval(7, 5, 7, 5, p.ink);
        oval(7, 5, 6, 4, p.cedar);
        oval(7, 4, 5, 3, p.straw);
        oval(7, 4, 4, 2, p.timber);
        r(5, 2, 3, 1, p.ivory);
        d(5, 5, p.ink);
        d(7, 4, p.ink);
        d(9, 5, p.ink);
      },
    ],
    [
      'Three measures of pepper',
      'goods shelf',
      0,
      -8,
      32,
      10,
      (g) => {
        const { r, d } = g;
        tray(g, 1, 1, 30);
        for (let i = 0; i < 3; i++) {
          const x = 4 + i * 8;
          r(x + 1, 3 - i, 5, 4 + i, p.ink);
          r(x, 5 - i, 7, 2 + i, p.ink);
          d(x + 2, 3 - i, p.oak);
          d(x + 3, 5, p.timber);
          d(x + 5, 5 - i, p.oak);
        }
      },
    ],
  ],
  point: [
    [
      'A rail for samples',
      'counter',
      3,
      8,
      37,
      15,
      (g) => {
        const { r, d } = g;
        r(2, 8, 33, 6, p.ink);
        for (const [i, c] of [mint, berry, blue].entries()) {
          const x = 4 + i * 10;
          r(x + 1, 1, 5, 11, p.ink);
          r(x, 4, 7, 7, p.ink);
          r(x + 1, 4, 5, 6, c[2]);
          r(x + 2, 2, 3, 7, c[3]);
          r(x + 1, 1, 5, 1, p.straw);
          r(x + 1, 7, 5, 2, p.ivory);
          d(x + 2, 4, p.frost);
        }
        rail(g, 1, 10, 35);
      },
    ],
    [
      'A slate and chalk',
      'counter',
      11,
      8,
      23,
      15,
      ({ r, d, oval }) => {
        r(1, 1, 22, 14, p.walnut);
        r(0, 0, 22, 14, p.ink);
        r(1, 1, 20, 12, p.oak);
        r(2, 2, 18, 10, blue[0]);
        oval(8, 6, 4, 3, p.mist);
        oval(8, 6, 3, 2, blue[0]);
        d(8, 6, p.ivory);
        r(11, 12, 7, 1, p.ivory);
        r(14, 4, 4, 1, p.mist);
        r(14, 6, 3, 1, p.mist);
      },
    ],
  ],
  supper: [
    [
      'Copper disc',
      'lantern',
      -9,
      1,
      14,
      21,
      ({ r, d, oval }) => {
        r(5, 2, 9, 2, p.walnut);
        r(6, 2, 7, 1, p.straw);
        r(5, 4, 1, 6, p.ink);
        oval(5, 13, 5, 6, p.ink);
        oval(5, 13, 4, 5, p.cedar);
        oval(5, 12, 3, 4, p.gilt);
        oval(5, 12, 2, 3, p.timber);
        r(4, 9, 2, 1, p.ivory);
        d(5, 12, p.gilt);
      },
    ],
    [
      'A folded place card',
      'bench',
      10,
      2,
      13,
      11,
      ({ r, l }) => {
        r(1, 8, 12, 3, p.walnut);
        r(3, 1, 8, 9, p.ink);
        r(2, 4, 10, 6, p.ink);
        r(3, 4, 7, 5, p.gilt);
        r(4, 2, 5, 4, p.ivory);
        r(4, 5, 5, 1, p.red);
        r(4, 7, 3, 1, p.timber);
        l(9, 2, 11, 8, p.cedar);
      },
    ],
  ],
  eggs: [
    [
      'Cloth around each row',
      'council table',
      17,
      -2,
      27,
      17,
      ({ r, d }) => {
        r(1, 5, 24, 8, p.ink);
        r(3, 12, 20, 4, p.ink);
        r(3, 6, 20, 6, p.cedar);
        r(4, 12, 18, 3, p.oak);
        for (let i = 5; i < 22; i += 3) r(i, 11, 1, 4, p.timber);
        r(1, 4, 24, 5, blue[1]);
        r(2, 4, 22, 3, blue[3]);
        r(3, 7, 6, 5, blue[3]);
        r(4, 7, 2, 5, blue[4]);
        for (const x of [4, 8, 12, 16, 20]) {
          r(x, 2, 3, 4, p.gilt);
          r(x + 1, 1, 1, 4, p.ivory);
          d(x, 2, p.ivory);
        }
      },
    ],
    [
      'Two egg trays',
      'council table',
      16,
      -3,
      27,
      18,
      (g) => {
        for (const [x, y] of [
          [4, 0],
          [0, 8],
        ]) {
          tray(g, x, y, 23);
          for (let j = 0; j < 5; j++)
            for (let t = 0; t < 2; t++) {
              g.r(x + 2 + 4 * j, y + 2 + 2 * t, 3, 1, p.ink);
              g.d(x + 2 + 4 * j, y + 3 + 2 * t, p.cedar);
            }
        }
      },
    ],
  ],
};
