import { p, blue, red, leaf, peg, plank, cord } from './frame.js';
const gauge = { name: 'rain vessel', x: 178, y: 238 };
function basket(g, x, y, t, filled = false) {
  const { r, d, oval } = g;
  oval(x + 7, y + 5, 6, 5, p.ink);
  oval(x + 7, y + 5, 5, 4, p.straw);
  oval(x + 7, y + 6, 4, 4, p.timber);
  r(x + 1, y + 6, 13, 9, p.ink);
  r(x + 2, y + 7, 11, 7, p.cedar);
  for (let i = 0; i < 5; i++) r(x + 2 + i * 2, y + 9, 1, 4, i % 2 ? p.oak : p.straw);
  if (filled)
    for (let i = 0; i < 3; i++) {
      r(x + 3 + i * 3, y + 3 + (i % 2), 3, 5, p.ink);
      r(x + 4 + i * 3, y + 4 + (i % 2), 1, 3, p.ivory);
    }
  r(x, y + 6, 15, 4, p.ink);
  r(x + 1, y + 7, 13, 2, t[2]);
  r(x + 2, y + 7, 10, 1, t[3]);
  r(x + 1, y + 12, 11, 1, t[2]);
  d(x + 4, y + 7, p.ivory);
}
function boot({ r, d }, x, y, t) {
  r(x + 1, y, 7, 9, p.ink);
  r(x, y + 5, 10, 6, p.ink);
  r(x + 2, y + 1, 5, 7, t[1]);
  r(x + 2, y + 1, 5, 2, t[3]);
  r(x + 1, y + 6, 8, 3, t[2]);
  r(x + 3, y + 2, 1, 4, t[3]);
  d(x + 3, y + 1, p.frost);
  d(x + 7, y + 6, p.ivory);
}
function stones(g) {
  const { r, oval, d } = g;
  oval(15, 18, 14, 2, p.ink, 0.4);
  r(2, 7, 26, 12, p.shade);
  for (let row = 0; row < 2; row++) {
    for (let x = 3; x < 27; x += 8) {
      const y = row * 5 + 8;
      r(x, y, 7, 4, p.timber);
      r(x, y, 7, 2, p.oak);
      r(x + 2, y, 5, 1, p.straw);
      d(x + 1, y + 3, p.cedar);
    }
  }
  r(1, 6, 28, 3, p.ink);
  r(2, 6, 26, 2, p.ivory);
  r(3, 7, 23, 1, p.straw);
}
export default {
  logPile: [
    [
      'One short load',
      'woodpile',
      20,
      5,
      22,
      19,
      (g) => {
        g.oval(11, 16, 10, 2, p.ink, 0.48);
        basket(g, 3, 1, red, true);
      },
    ],
    [
      'Measure from below',
      'woodpile',
      27,
      -14,
      10,
      35,
      (g) => {
        g.oval(5, 32, 5, 2, p.shade, 0.5);
        peg(g, 2, 1, 32, p.sky);
        plank(g, 0, 1, 9, 30, blue[2]);
        for (let i = 0; i < 6; i++) g.r(2, 4 + i * 4, i % 2 ? 2 : 5, 1, p.ivory);
      },
    ],
  ],
  ridgeLight: [
    [
      'The soup basket',
      "Salwa's house",
      1,
      35,
      19,
      22,
      (g) => {
        cord(g, 2, 7, 9, 1);
        cord(g, 9, 1, 16, 7);
        plank(g, 0, 6, 19, 4);
        basket(g, 2, 7, red);
      },
    ],
    [
      'Light for a neighbour',
      "Salwa's house",
      1,
      34,
      17,
      22,
      (g) => {
        const { r, d, oval } = g;
        plank(g, 0, 0, 16, 5);
        r(7, 4, 3, 6, p.ink);
        r(8, 4, 1, 6, p.straw);
        oval(8, 14, 7, 7, p.ink);
        oval(8, 14, 6, 6, blue[2]);
        oval(8, 14, 4, 5, p.sky);
        oval(8, 14, 2, 4, p.frost);
        plank(g, 2, 6, 13, 4, blue[2]);
        r(3, 19, 11, 2, p.ink);
        r(5, 19, 7, 1, p.sky);
        d(11, 12, p.frost);
      },
      2,
      [8, 14],
    ],
  ],
  boots: [
    [
      'A rack of two heights',
      'the weather hut',
      59,
      35,
      25,
      30,
      (g) => {
        const { r } = g;
        peg(g, 1, 0, 29);
        peg(g, 19, 0, 29);
        plank(g, 1, 1, 23, 5);
        plank(g, 1, 15, 23, 5);
        for (let j = 0; j < 2; j++) {
          r(4 + j * 10, 2, 4, 4, p.straw);
          boot(g, 3 + j * 10, 4, red);
          boot(g, 3 + j * 10, 17, blue);
        }
      },
    ],
    [
      'A checked strip',
      'the weather hut',
      60,
      38,
      23,
      25,
      (g) => {
        const { r } = g;
        peg(g, 0, 0, 25);
        peg(g, 17, 0, 25);
        plank(g, 0, 0, 23, 5);
        for (const x of [2, 11]) boot(g, x, 3, leaf);
        for (let i = 0; i < 2; i++)
          for (let j = 0; j < 7; j++) r(9 + 3 * i, 3 + j * 3, 3, 3, (i + j) % 2 ? red[2] : p.ivory);
        r(9, 2, 6, 2, p.walnut);
      },
    ],
  ],
  clapper: [
    [
      'Cloth for the far field',
      gauge,
      13,
      -16,
      19,
      33,
      (g) => {
        const { r, d, oval } = g;
        oval(7, 31, 6, 1, p.shade, 0.48);
        peg(g, 0, 0, 32);
        r(4, 3, 15, 15, p.ink);
        r(5, 4, 13, 13, p.oak);
        r(6, 4, 11, 11, p.gilt);
        r(9, 6, 6, 7, p.straw);
        r(10, 8, 4, 3, p.ivory);
        d(6, 4, p.ivory);
      },
    ],
    [
      'The second bell',
      gauge,
      12,
      -12,
      21,
      30,
      (g) => {
        const { r, d, oval } = g;
        oval(10, 27, 10, 2, p.ink, 0.45);
        peg(g, 0, 3, 25);
        peg(g, 15, 3, 25);
        plank(g, 0, 2, 21, 6, red[2]);
        r(2, 0, 17, 3, p.ink);
        r(3, 1, 15, 2, p.blush);
        r(9, 7, 3, 6, p.ink);
        oval(10, 21, 2, 2, p.ink);
        d(10, 21, p.ivory);
        oval(10, 15, 5, 6, p.ink);
        oval(10, 15, 4, 5, p.oak);
        r(7, 13, 3, 6, p.straw);
        r(4, 17, 13, 4, p.ink);
        r(5, 18, 11, 2, p.gilt);
        r(8, 13, 1, 4, p.ivory);
      },
    ],
  ],
  terraceWall: [
    [
      'Baskets on the ledge',
      "Fawzi's store",
      63,
      36,
      32,
      26,
      (g) => {
        const { r, d, oval } = g;
        stones({
          ...g,
          r: (x, y, ...v) => r(x, y + 5, ...v),
          d: (x, y, ...v) => d(x, y + 5, ...v),
          oval: (x, y, ...v) => oval(x, y + 5, ...v),
        });
        basket(g, 0, 0, red);
        basket(g, 15, 0, leaf);
      },
    ],
    [
      'A drain in blue tile',
      "Fawzi's store",
      63,
      41,
      31,
      23,
      (g) => {
        const { r, d, oval } = g;
        stones(g);
        oval(16, 14, 6, 5, p.shade);
        r(10, 14, 13, 6, p.shade);
        r(11, 16, 11, 5, blue[2]);
        r(12, 16, 9, 3, p.sky);
        r(13, 17, 8, 1, p.mist);
        d(16, 19, p.frost);
        r(9, 10, 2, 8, blue[2]);
        r(21, 10, 2, 8, blue[2]);
        r(10, 9, 12, 3, p.deep);
        r(11, 9, 10, 1, p.mist);
      },
    ],
  ],
};
