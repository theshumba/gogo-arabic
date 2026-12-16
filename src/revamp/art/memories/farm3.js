import { paint as p, threads } from '../craft/pixel.js';
const blue = threads.azure,
  red = threads.brick,
  green = threads.olive;
function post({ r, d }, x, y, h) {
  r(x + 1, y + 1, 4, h - 1, p.ink);
  r(x + 2, y + 1, 2, h - 2, p.cedar);
  r(x + 2, y + 1, 1, h - 3, p.oak);
  r(x, y, 6, 3, p.walnut);
  r(x + 1, y, 4, 2, p.gilt);
  d(x + 1, y, p.ivory);
}
function beam({ r, d }, x, y, w, h, inside = p.straw) {
  r(x, y, w, h, p.ink);
  r(x + 1, y + 1, w - 2, h - 2, p.timber);
  r(x + 1, y + 1, w - 2, h - 4, inside);
  d(x + 1, y + 1, p.ivory);
}
function cart(g, x, y, w, c) {
  const { r, oval } = g;
  r(x, y, w, 4, c[1]);
  r(x + 1, y + 1, w - 2, 2, c[2]);
  for (const i of [x + 2, x + w - 3]) {
    oval(i, y + 4, 1, 1, p.ink);
  }
  r(x - 2, y, 3, 1, p.walnut);
}
export default {
  nodding: [
    [
      'A notched joint',
      'delivery bench',
      2,
      -5,
      28,
      11,
      (g) => {
        const { r } = g;
        beam(g, 0, 4, 15, 7);
        r(6, 4, 4, 3, p.ink);
        r(7, 4, 2, 2, p.timber);
        beam(g, 16, 0, 12, 7);
        r(20, 4, 4, 5, p.ink);
        r(21, 4, 2, 4, p.oak);
      },
    ],
    [
      'Two hand prints',
      'delivery bench',
      4,
      -4,
      23,
      11,
      (g) => {
        const { r, d } = g;
        beam(g, 0, 0, 23, 11, p.ivory);
        for (const i of [0, 1]) {
          const xx = i ? 13 : 5;
          r(xx, 4, 5, 3, p.cedar);
          r(xx + 1, 5, 3, 3, p.timber);
          d(xx + 1, 4, p.oak);
          r(xx + (i ? 6 : -2), 3, 1, 3, p.timber);
          d(xx + (i ? 5 : -1), 5, p.cedar);
          for (let k = 0; k < 3; k++) r(xx + k * 2, k === 1 ? 1 : 2, 1, 3, p.timber);
          d(xx + (i ? -1 : 5), 4, p.timber);
          d(xx + (i ? -1 : 5), 3, p.cedar);
        }
      },
    ],
  ],
  picnic: [
    [
      'Samah’s cloth map',
      'water',
      22,
      -14,
      24,
      23,
      (g) => {
        const { r, l, d } = g;
        beam(g, 0, 1, 24, 6);
        r(2, 4, 20, 18, p.ink);
        r(3, 4, 18, 17, p.ivory);
        r(4, 6, 6, 7, green[2]);
        r(11, 6, 8, 4, p.straw);
        r(13, 13, 6, 6, green[3]);
        r(5, 15, 4, 4, p.oak);
        l(6, 4, 12, 15, blue[2]);
        l(12, 15, 12, 19, blue[3]);
        l(4, 10, 18, 16, red[2]);
        for (let i = 0; i < 6; i++) r(15 + i, 5 + i, 6 - i, 1, p.oak);
        d(17, 7, p.ivory);
        r(3, 4, 18, 1, p.timber);
      },
    ],
    [
      'Two beside twelve',
      'water',
      17,
      -12,
      33,
      19,
      (g) => {
        const { r, d, l, oval } = g;
        beam(g, 0, 0, 33, 5, p.oak);
        for (let i = 0; i < 4; i++) {
          const x = 13 + 5 * i;
          l(x, 3, x, 16, p.walnut);
          d(x, 2, p.gilt);

          for (const y of [6, 10, 14]) {
            oval(x, y, 2, 2, red[0]);
            r(x - 1, y - 1, 3, 3, red[2]);
            d(x - 1, y - 1, p.gilt);
          }
        }
        l(6, 3, 6, 14, p.walnut);
        d(6, 2, p.ivory);
        for (const y of [7, 11]) {
          oval(6, y, 2, 2, blue[0]);
          r(5, y - 1, 3, 3, blue[2]);
          d(6, y - 1, blue[4]);
        }
      },
    ],
  ],
  bees: [
    [
      'Stones towards the stall',
      'pomegranate tree',
      -6,
      44,
      21,
      27,
      ({ r, oval, d }) => {
        for (const [x, y] of [
          [16, 4],
          [10, 13],
          [4, 23],
        ]) {
          oval(x, y, 4, 2, green[0]);
          oval(x, y - 1, 3, 2, p.oak);
          r(x - 2, y - 2, 5, 2, p.gilt);
          d(x - 1, y - 3, p.ivory);
        }
      },
    ],
    [
      'A striped shade',
      'pomegranate tree',
      -32,
      28,
      32,
      31,
      (g) => {
        const { r, oval, d } = g;
        oval(16, 27, 15, 3, green[0], 0.5);
        for (const x of [1, 24]) post(g, x, 2, 26);
        beam(g, 0, 0, 32, 9, p.oak);
        for (let j = 0; j < 6; j++) {
          const x = j * 5 + 1,
            c = j % 2 ? p.ivory : p.gilt;
          r(x, 1, 5, 9, p.walnut);
          r(x, 1, 5, 6, c);
          r(x + 1, 6, 3, 3, j % 2 ? p.straw : p.oak);
        }
        beam(g, 2, 18, 28, 6);
        r(12, 13, 7, 5, p.walnut);
        r(13, 14, 5, 4, p.oak);
        r(12, 12, 7, 2, p.ivory);
        d(14, 15, p.ivory);
      },
    ],
  ],
  squeak: [
    [
      'Closing time',
      'the mill',
      -6,
      48,
      20,
      31,
      (g) => {
        const { r, d, l } = g;
        post(g, 1, 0, 31);
        r(5, 2, 9, 3, p.walnut);
        r(5, 2, 9, 1, p.gilt);
        l(12, 4, 12, 23, p.ink);
        l(4, 24, 12, 17, p.oak);
        r(6, 16, 12, 11, p.ink);
        r(7, 17, 10, 8, blue[2]);
        r(8, 17, 3, 7, blue[3]);
        r(7, 23, 10, 2, blue[1]);
        d(13, 20, p.ivory);
      },
    ],
    [
      'The closed signal box',
      'the mill',
      -6,
      54,
      21,
      25,
      (g) => {
        const { r, d } = g;
        post(g, 7, 6, 19);
        beam(g, 1, 2, 19, 15, red[0]);
        beam(g, 0, 0, 21, 5);
        for (const x of [3, 11]) {
          r(x, 4, 7, 10, red[2]);
          r(x, 4, 7, 1, red[3]);
          r(x + 1, 6, 4, 7, red[1]);
          r(x + 2, 6, 3, 6, red[2]);
          d(x === 3 ? 8 : 11, 9, p.gilt);
        }
      },
    ],
  ],
  axle: [
    [
      'The width of the bridge',
      'bag of wheat',
      42,
      14,
      51,
      23,
      (g) => {
        const { r, oval } = g;
        for (const x of [1, 44]) {
          oval(x + 3, 20, 3, 2, p.walnut);
          post(g, x, 1, 20);
          r(x + 1, 6, 4, 4, blue[1]);
          r(x + 1, 7, 4, 2, blue[3]);
        }
        for (let i = 0; i < 6; i++) r(9 + i * 6, 19, 3, 1, p.ivory);
      },
      20,
    ],
    [
      'Which cart goes where',
      'bag of wheat',
      49,
      11,
      30,
      28,
      (g) => {
        const { r, l } = g;
        post(g, 12, 4, 24);
        beam(g, 0, 1, 30, 19, p.ivory);
        cart(g, 5, 4, 7, blue);
        cart(g, 5, 11, 12, red);
        r(14, 5, 11, 2, blue[2]);
        l(23, 3, 26, 6, blue[1]);
        l(23, 8, 26, 6, blue[1]);
        l(18, 14, 20, 12, red[2]);
        l(20, 12, 23, 15, red[2]);
        l(23, 15, 26, 12, red[2]);
        r(24, 12, 3, 1, red[1]);
        r(26, 12, 1, 3, red[1]);
      },
      25,
    ],
  ],
};
