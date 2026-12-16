import { paint as p, threads } from '../craft/pixel.js';
const blue = threads.azure,
  green = threads.pine,
  lime = threads.olive;
function slip({ r, d }, x, y, c) {
  r(x + 1, y + 1, 9, 10, p.walnut);
  r(x, y, 9, 10, p.ink);
  r(x + 1, y + 1, 7, 8, p.gilt);
  r(x + 1, y + 1, 6, 7, p.ivory);
  r(x + 2, y + 3, 5, 1, p.timber);
  r(x + 2, y + 5, 3, 1, p.cedar);
  r(x + 5, y + 6, 2, 2, c);
  d(x + 5, y + 6, p.ink);
}
function piece({ r, d }, x, y, c) {
  r(x + 1, y + 1, 10, 12, p.walnut);
  r(x, y, 10, 12, p.ink);
  r(x + 1, y + 1, 8, 10, c[1]);
  r(x + 1, y + 1, 7, 8, c[2]);
  r(x + 2, y + 1, 2, 8, c[3]);
  r(x + 6, y + 1, 1, 8, c[3]);
  r(x + 1, y + 9, 8, 1, c[4]);
  for (let i = 1; i <= 8; i += 2) d(x + i, y + 11, c[3]);
}
export default {
  change: [
    [
      'A blue roll of small coins',
      'coin desk',
      26,
      7,
      13,
      8,
      ({ r, d }) => {
        r(1, 3, 12, 5, p.walnut);
        r(0, 1, 12, 6, p.ink);
        r(1, 2, 8, 4, blue[2]);
        r(1, 2, 7, 1, blue[4]);
        r(9, 2, 2, 4, p.oak);
        r(9, 2, 1, 2, p.ivory);
        r(4, 0, 1, 7, blue[3]);
        r(3, 0, 5, 1, blue[0]);
        d(5, 1, p.sky);
      },
    ],
    [
      'Coach receipts',
      'coin desk',
      26,
      4,
      16,
      13,
      (g) => {
        slip(g, 5, 0, p.red);
        slip(g, 1, 2, blue[2]);
        g.r(3, 2, 5, 1, blue[1]);
      },
    ],
  ],
  hem: [
    [
      'Two stitches in a card',
      'cutting table',
      25,
      0,
      18,
      12,
      ({ r, d }) => {
        r(1, 1, 17, 11, p.walnut);
        r(0, 0, 17, 11, p.ink);
        r(1, 1, 15, 9, p.ivory);
        for (const x of [2, 9]) {
          r(x, 2, 6, 6, p.cedar);
          r(x + 1, 3, 4, 4, p.straw);
          d(x + 2, 5, p.red);
          r(x + 3, 4, 1, 2, p.red);
        }
        d(3, 4, p.red);
        d(13, 6, p.red);
        r(6, 9, 5, 1, p.oak);
      },
    ],
    [
      'Edging roll',
      'cutting table',
      25,
      0,
      18,
      16,
      (g) => {
        const { r, d } = g;
        r(1, 3, 16, 6, p.ink);
        r(1, 4, 14, 4, p.straw);
        r(1, 4, 14, 1, p.ivory);
        for (const x of [3, 10]) {
          r(x, 6, 5, 9, p.ink);
          r(x + 1, 6, 3, 8, p.red);
          r(x + 1, 10, 3, 1, p.gilt);
          d(x + 2, 12, p.straw);
        }
        r(6, 2, 6, 6, p.walnut);
        r(7, 3, 4, 4, p.blush);
        r(7, 4, 4, 1, p.ivory);
        r(7, 6, 4, 1, p.gilt);
      },
    ],
  ],
  cart: [
    [
      'A bench by the gate',
      'wall',
      209,
      3,
      35,
      19,
      ({ r, d }) => {
        r(0, 14, 35, 5, p.ink, 0.25);
        for (const x of [2, 28]) {
          r(x, 0, 4, 18, p.ink);
          r(x + 1, 1, 2, 16, p.timber);
          r(x + 1, 1, 2, 1, p.gilt);
        }
        for (const y of [2, 7, 10]) {
          r(0, y, 34, 4, p.ink);
          r(1, y + 1, 32, 2, p.cedar);
          r(1, y + 1, 32, 1, p.straw);
          d(2, y + 1, p.timber);
          d(31, y + 1, p.timber);
        }
        r(7, 8, 12, 6, blue[0]);
        r(8, 8, 10, 5, blue[2]);
        r(8, 8, 10, 1, blue[4]);
        r(10, 9, 1, 4, blue[3]);
      },
    ],
    [
      'Two painted rails',
      'wall',
      185,
      2,
      62,
      19,
      ({ r, d }) => {
        for (const x of [0, 55]) {
          r(x + 2, 6, 5, 13, p.ink, 0.32);
          r(x + 1, 1, 4, 16, p.ink);
          r(x + 2, 2, 2, 14, p.cedar);
          r(x + 2, 2, 1, 14, p.gilt);
          for (const y of [0, 10]) {
            r(x, y, 6, 9, p.ink);
            r(x + 1, y + 1, 4, 6, p.timber);
            r(x + 1, y + 1, 4, 2, p.straw);
            r(x + 1, y + 4, 4, 2, p.ivory);
            d(x + 1, y + 1, p.ivory);
          }
        }
      },
    ],
  ],
  greens: [
    [
      'Paired fabric samples',
      'shelf',
      33,
      0,
      27,
      23,
      (g) => {
        const { r, l } = g;
        l(2, 8, 13, 1, p.walnut);
        l(13, 1, 24, 8, p.walnut);
        r(12, 0, 3, 3, p.ink);
        r(13, 0, 1, 2, p.gilt);
        r(0, 7, 26, 3, p.ink);
        r(1, 8, 24, 1, p.oak);
        piece(g, 2, 9, green);
        piece(g, 12, 9, lime);
      },
    ],
    [
      'Cotton between two greens',
      'cutting table',
      0,
      9,
      25,
      14,
      (g) => {
        piece(g, 0, 0, green);
        piece(g, 14, 0, lime);
        g.r(10, 1, 4, 10, p.gilt);
        g.r(11, 1, 2, 10, p.ivory);
      },
    ],
  ],
  partners: [
    [
      'A pair of clipped slips',
      'desk',
      25,
      -1,
      17,
      13,
      (g) => {
        slip(g, 6, 0, blue[2]);
        slip(g, 0, 2, p.red);
        g.r(5, 0, 6, 4, p.walnut);
        g.r(6, 0, 4, 3, p.oak);
        g.r(6, 0, 4, 1, p.gilt);
        g.r(7, 2, 2, 1, p.ivory);
      },
    ],
    [
      'A little folded screen',
      'desk',
      25,
      -6,
      17,
      15,
      ({ r, l }) => {
        r(0, 11, 17, 4, p.walnut);
        for (let x = 0; x < 16; x++) {
          const dy = Math.floor(Math.abs(7 - x) / 3);
          r(x, dy, 1, 12, p.ink);
          if (x !== 0 && x !== 15 && x !== 7) {
            r(x, dy + 1, 1, 10, x < 7 ? p.straw : p.ivory);
            r(x, dy + 2, 1, 1, p.cedar);
            r(x, dy + 9, 1, 1, p.timber);
          }
        }
        l(2, 9, 5, 5, p.red);
        l(10, 5, 13, 8, blue[1]);
      },
    ],
  ],
};
