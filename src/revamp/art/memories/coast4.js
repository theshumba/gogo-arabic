import { p, blue, leaf, cord, plank, peg, hoop, note } from './frame.js';
function rail(g, x, y, w) {
  for (const a of [x, x + w - 6]) peg(g, a, y, 10);
  plank(g, x, y, w, 5, p.oak);
}
function seat(g) {
  const { r, oval } = g;
  oval(15, 18, 13, 3, p.shade, 0.5);
  for (const a of [6, 19]) peg(g, a, 1, 19);
  plank(g, 1, 0, 29, 12);
  plank(g, 0, 11, 31, 6, p.oak);
  r(1, 13, 28, 1, p.straw);
  r(12, 1, 7, 9, p.straw);
  r(15, 2, 1, 7, p.ink);
  r(14, 3, 1, 1, p.ink);
  r(14, 8, 4, 1, p.ink);
}
function sail(g, x, y) {
  for (let j = 0; j < 6; j++) g.r(x + 2, y + j, j + 1, 1, p.frost);
  g.r(x, y + 6, 10, 1, p.gilt);
  g.r(x + 2, y + 7, 6, 1, p.oak);
  g.r(x + 1, y, 1, 7, p.straw);
}
export default {
  hatAgain: [
    [
      'Claim box',
      { name: 'crates', x: 384, y: 241 },
      4,
      -15,
      24,
      22,
      (g) => {
        const { r, oval } = g;
        rail(g, 0, 12, 24);
        plank(g, 3, 1, 18, 13, blue[2], p.sky);
        r(2, 1, 20, 5, p.ink);
        r(3, 2, 18, 2, p.sky);
        oval(12, 8, 5, 2, p.oak);
        r(9, 5, 6, 4, p.straw);
        r(8, 7, 8, 1, p.deep);
        r(7, 8, 10, 1, p.ivory);
      },
    ],
    [
      'Which Water House',
      { name: 'crates', x: 384, y: 241 },
      4,
      -16,
      24,
      25,
      (g) => {
        rail(g, 0, 14, 24);
        cord(g, 5, 14, 9, 10);
        cord(g, 17, 14, 13, 10);
        plank(g, 3, 0, 17, 14, leaf[2], leaf[3]);
        sail(g, 6, 3);
      },
    ],
  ],
  shutIsland: [
    [
      'A resting seal',
      'route board',
      2,
      0,
      24,
      17,
      (g) => {
        const { r, oval, d, l } = g;
        plank(g, 0, 0, 24, 17, p.deep);
        r(2, 13, 20, 1, p.sky);
        oval(12, 12, 9, 2, p.cedar);
        oval(12, 9, 7, 3, p.mist);
        oval(7, 7, 4, 4, p.mist);
        r(3, 7, 5, 2, p.ivory);
        d(6, 6, p.ink);
        r(3, 7, 2, 1, p.walnut);
        l(11, 8, 13, 10, p.sky);
        l(17, 9, 21, 6, p.mist);
        l(17, 9, 21, 9, p.sky);
      },
    ],
    [
      'Lookout route',
      'route board',
      2,
      0,
      24,
      17,
      (g) => {
        const { r, oval } = g;
        plank(g, 0, 0, 24, 17, p.straw);
        r(3, 3, 4, 4, p.red);
        cord(g, 5, 5, 11, 11, p.grass);
        cord(g, 11, 11, 16, 8, p.grass);
        hoop(g, 17, 8, 4, 4, leaf, p.ink);
        oval(17, 7, 2, 2, p.mist);
        r(4, 11, 4, 2, p.deep);
      },
    ],
  ],
  quaySeat: [
    [
      'Leaf and sail',
      'first stop',
      -8,
      -1,
      31,
      21,
      (g) => {
        const { r, oval, l } = g;
        seat(g);
        r(2, 2, 10, 8, p.deep);
        r(19, 2, 10, 8, p.deep);
        sail(g, 19, 2);
        oval(7, 6, 4, 3, p.leaf);
        l(4, 8, 10, 4, p.ivory);
      },
    ],
    [
      'Twinned parcels',
      'first stop',
      -8,
      -3,
      31,
      24,
      (g) => {
        const { r } = g;
        seat(g);
        plank(g, 1, 18, 29, 5, p.timber);
        for (const [x, c] of [
          [3, p.red],
          [16, p.grass],
        ]) {
          plank(g, x, 9, 12, 10, p.straw);
          r(x + 5, 10, 2, 9, c);
          r(x + 1, 13, 10, 2, c);
          r(x + 4, 12, 4, 3, c);
          r(x + 5, 12, 1, 2, p.ivory);
        }
        cord(g, 11, 15, 21, 20, p.red);
        cord(g, 11, 20, 21, 15, p.grass);
      },
    ],
  ],
  shyPilot: [
    [
      'The welcome',
      { name: 'mooring post', x: 498, y: 242 },
      -2,
      -13,
      24,
      25,
      (g) => {
        const { r } = g;
        rail(g, 1, 15, 22);
        plank(g, 0, 2, 12, 16, p.deep);
        plank(g, 12, 0, 12, 17, p.deep);
        for (let j = 0; j < 3; j++) {
          r(2, 6 + j * 3, 7 - j, 1, p.ivory);
          r(15, 5 + j * 3, 6 - j, 1, p.sky);
        }
        r(11, 5, 2, 2, p.gilt);
        r(11, 13, 2, 2, p.gilt);
      },
    ],
    [
      'The pilot’s silk',
      { name: 'mooring post', x: 498, y: 242 },
      1,
      -25,
      23,
      37,
      (g) => {
        const { r, oval } = g;
        oval(6, 34, 6, 2, p.shade, 0.6);
        peg(g, 1, 1, 35, p.straw);
        for (let j = 0; j < 14; j++) {
          const w = Math.min(j, 13 - j) * 2 + 5;
          r(5, j + 3, w, 1, p.walnut);
          if (j > 0 && j < 13) r(5, j + 3, w - 2, 1, j % 4 ? p.straw : p.gilt);
        }
        r(7, 5, 2, 10, p.cedar);
        r(10, 9, 4, 1, p.frost);
        cord(g, 4, 19, 9, 22, p.straw);
        r(8, 22, 2, 6, p.gilt);
      },
    ],
  ],
  extraName: [
    [
      'The travelling slip',
      'permit desk',
      20,
      -5,
      21,
      20,
      (g) => {
        const { r } = g;
        hoop(g, 9, 6, 6, 6, blue);
        plank(g, 0, 6, 19, 14, p.timber);
        r(2, 10, 15, 2, p.oak);
        note(g, 10, 5, 9, 12, p.ivory, p.deep);
        cord(g, 8, 1, 13, 6, p.sky);
      },
    ],
    [
      'One hand in two places',
      'permit desk',
      16,
      -1,
      25,
      16,
      (g) => {
        const { r, d } = g;
        plank(g, 0, 1, 25, 15, p.ivory);
        r(12, 2, 2, 12, p.grass);
        for (const k of [3, 15]) {
          for (let i = 0; i < 3; i++) r(k, 3 + i * 3, 6 - i, 1, p.cedar);
          r(k + 5, 10, 3, 2, p.deep);
          d(k + 4, 11, p.deep);
          d(k + 7, 9, p.deep);
        }
      },
    ],
  ],
};
