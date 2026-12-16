import { paint as p, threads } from '../craft/pixel.js';
const sea = threads.azure,
  green = threads.pine,
  red = threads.brick;
function marker({ r, d }, x, y, n, h, c) {
  r(x + 1, y + 1, n, h, p.walnut);
  r(x, y, n, h, p.ink);
  r(x + 1, y + 1, n - 2, h - 2, p.cedar);
  r(x + 2, y + 2, n - 4, h - 4, c);
  r(x + 1, y + 1, n - 2, 1, p.gilt);
  for (const u of [x + 1, x + n - 2]) {
    d(u, y + 1, p.oak);
    d(u, y + h - 2, p.timber);
  }
}
function stake({ r, d }, x, y, h) {
  r(x, y, 4, h, p.ink);
  r(x + 1, y + 1, 2, h - 2, p.cedar);
  r(x + 1, y + 1, 1, h - 2, p.straw);
  r(x, y, 4, 1, p.walnut);
  d(x + 1, y, p.gilt);
}
function stand(g) {
  const { r, d } = g;
  stake(g, 11, 0, 35);
  r(0, 4, 27, 5, p.ink);
  r(1, 5, 25, 2, p.cedar);
  r(1, 5, 24, 1, p.gilt);
  d(13, 6, p.walnut);
}
export default {
  fence: [
    [
      'A pale notch and a knot',
      'pasture gate',
      -5,
      -5,
      17,
      23,
      (g) => {
        const { r, d, l } = g;
        stake(g, 4, 0, 22);
        r(3, 1, 6, 3, p.ink);
        r(4, 1, 4, 1, p.straw);
        r(3, 7, 7, 4, p.walnut);
        r(4, 7, 5, 2, p.ivory);
        r(2, 9, 8, 1, p.gilt);
        l(8, 9, 13, 15, p.walnut, 2);
        l(8, 9, 12, 15, p.straw);
        r(9, 9, 3, 3, p.oak);
        d(9, 9, p.ivory);
        d(12, 15, p.walnut);
      },
    ],
    [
      'A pair of flat stones',
      'pasture gate',
      -10,
      12,
      36,
      9,
      ({ oval, r }) => {
        for (const x of [7, 28]) {
          oval(x, 4, 6, 3, p.walnut);
          oval(x, 3, 6, 2, p.oak);
          oval(x, 2, 5, 2, p.straw);
          r(x - 3, 1, 5, 1, p.ivory);
          r(x - 2, 3, 2, 1, p.cedar);
        }
      },
    ],
  ],
  blueSeed: [
    [
      'Pressed blue flower',
      'seed table',
      28,
      -1,
      16,
      17,
      (g) => {
        const { d, r, l } = g;
        marker(g, 0, 0, 15, 16, p.ivory);
        l(6, 12, 9, 6, green[1]);
        l(8, 11, 11, 9, green[3]);
        for (const [x, y] of [
          [5, 5],
          [7, 3],
          [9, 5],
          [7, 7],
        ])
          r(x, y, 3, 3, sea[2]);
        d(8, 6, p.gilt);
        d(7, 4, p.sky);
        r(3, 12, 4, 1, p.leaf);
      },
    ],
    [
      'Trial pots',
      'seed table',
      11,
      0,
      32,
      16,
      ({ r, d }) => {
        for (const [x, c] of [
          [7, sea],
          [19, green],
        ]) {
          r(x + 5, 1, 2, 13, p.ink);
          r(x + 5, 2, 1, 11, p.straw);
          r(x + 6, 0, 7, 6, p.ink);
          r(x + 6, 1, 6, 4, c[2]);
          r(x + 7, 1, 4, 1, c[4]);
          r(x, 8, 10, 4, p.ink);
          r(x + 1, 10, 8, 6, p.ink);
          r(x + 2, 10, 6, 5, p.cedar);
          r(x + 1, 9, 8, 2, p.straw);
          r(x + 2, 9, 6, 1, p.walnut);
          d(x + 3, 12, p.oak);
        }
      },
    ],
  ],
  yoke: [
    [
      'The midday rest',
      'the stable',
      65,
      54,
      23,
      18,
      (g) => {
        marker(g, 0, 0, 22, 17, p.timber);
        for (const x of [3, 9, 15]) {
          g.r(x, 3, 4, 10, x === 9 ? p.ivory : green[1]);
          g.r(x, 4, 4, 1, x === 9 ? p.straw : green[3]);
          if (x !== 9) for (const y of [7, 10]) g.r(x + 1, y, 2, 1, p.gilt);
        }
      },
    ],
    [
      'The short road',
      'the stable',
      65,
      54,
      23,
      18,
      (g) => {
        marker(g, 0, 0, 22, 17, p.gilt);
        const { r, l } = g;
        l(4, 12, 8, 8, sea[2], 2);
        l(8, 8, 14, 8, sea[2], 2);
        l(14, 8, 17, 4, sea[2], 2);
        r(11, 6, 2, 6, p.timber);
        r(5, 3, 3, 3, green[2]);
        r(16, 3, 3, 3, p.red);
        r(4, 11, 2, 2, p.ivory);
      },
    ],
  ],
  hay: [
    [
      'Red cords on the western bundles',
      'straw',
      0,
      1,
      36,
      28,
      ({ r, l, d }) => {
        for (const x of [7, 22]) {
          const turn = x === 7 ? 3 : -2;
          l(x + turn, 3, x, 9, red[0], 3);
          l(x, 9, x, 21, red[0], 3);
          l(x, 21, x + 3, 25, red[0], 3);
          l(x + turn + 1, 4, x + 1, 10, red[3]);
          r(x + 1, 9, 2, 13, red[2]);
          r(x + 1, 11, 1, 8, red[3]);
          l(x + 1, 21, x + 3, 25, red[2], 2);
          r(x - 1, 15, 6, 4, red[1]);
          r(x, 15, 4, 2, red[3]);
          d(x, 15, p.straw);
        }
      },
    ],
    [
      'Striped load marker',
      'straw',
      15,
      12,
      18,
      21,
      (g) => {
        stake(g, 7, 2, 19);
        marker(g, 0, 0, 17, 13, p.ivory);
        for (const x of [3, 7, 11]) {
          g.r(x, 2, 2, 9, sea[2]);
          g.r(x, 4, 2, 2, sea[3]);
        }
      },
    ],
  ],
  coat: [
    [
      'Three strips over the carrots',
      'bed',
      350,
      -25,
      29,
      36,
      (g) => {
        stand(g);
        for (const [x, c] of [
          [2, sea],
          [11, red],
          [21, green],
        ]) {
          const { r, d } = g;
          r(x, 5, 5, 11, c[0]);
          r(x + 1, 6, 3, 9, c[3]);
          r(x + 2, 15, 5, 6, c[1]);
          r(x + 3, 14, 3, 6, c[2]);
          r(x + 1, 5, 3, 2, p.gilt);
          d(x + 3, 20, c[4]);
        }
      },
      100012,
    ],
    [
      'A patch on the spare coat',
      'bed',
      350,
      -25,
      29,
      36,
      (g) => {
        stand(g);
        const { r, d } = g;
        r(2, 6, 23, 10, sea[0]);
        r(6, 8, 15, 19, sea[0]);
        r(3, 7, 21, 8, sea[2]);
        r(7, 7, 13, 18, sea[2]);
        r(8, 8, 3, 15, sea[3]);
        r(13, 7, 2, 18, sea[1]);
        r(18, 11, 5, 4, p.oak);
        r(19, 11, 3, 3, p.gilt);
        r(8, 22, 11, 2, sea[1]);
        r(9, 6, 9, 2, p.ivory);
        for (const y of [9, 13, 17, 21]) d(13, y, p.gilt);
      },
      100012,
    ],
  ],
};
