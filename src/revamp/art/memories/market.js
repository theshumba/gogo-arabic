import { paint as p, threads } from '../craft/pixel.js';
const sea = threads.lagoon,
  rust = threads.brick;

function basket({ r, d }, x, y) {
  r(x + 1, y + 6, 12, 2, p.walnut);
  r(x, y + 1, 13, 3, p.ink);
  r(x + 1, y + 3, 11, 4, p.ink);
  r(x + 2, y + 1, 9, 5, p.cedar);
  r(x + 1, y + 1, 11, 2, p.straw);
  for (let j = 0; j < 4; j++) {
    r(x + 2 + j * 2, y + 3, 1, 2, p.oak);
    d(x + 3 + j * 2, y + 5, p.straw);
  }
  r(x + 1, y, 11, 1, sea[1]);
  r(x + 2, y, 8, 1, sea[4]);
  r(x + 3, y + 1, 4, 3, sea[3]);
  d(x + 6, y + 3, sea[1]);
}
function jug({ r, d }, x, y, c) {
  r(x + 1, y, 5, 9, p.ink);
  r(x, y + 4, 7, 4, p.ink);
  r(x + 2, y + 1, 3, 7, c[2]);
  r(x + 1, y + 4, 5, 3, c[3]);
  r(x + 2, y, 3, 1, p.straw);
  r(x + 2, y + 6, 3, 1, c[4]);
  d(x + 1, y + 4, p.ivory);
}
function wall({ r }, x, y, n) {
  r(x + 1, y + 1, n, 3, p.walnut);
  r(x, y, n, 3, p.ink);
  r(x + 1, y, n - 2, 1, p.gilt);
  r(x + 1, y + 1, n - 2, 1, p.cedar);
  for (const k of [2, n - 5]) {
    r(x + k, y + 2, 3, 3, p.walnut);
    r(x + k, y + 2, 1, 2, p.oak);
  }
}
function lamp({ r, d }, x) {
  r(x + 4, 0, 1, 11, p.walnut);
  r(x + 3, 8, 3, 3, p.ink);
  r(x + 1, 11, 7, 10, p.ink);
  r(x, 11, 9, 2, p.timber);
  r(x + 2, 12, 5, 7, p.oak);
  r(x + 3, 13, 3, 5, p.gilt);
  r(x + 3, 13, 2, 4, p.ivory);
  d(x + 1, 11, p.straw);
  r(x + 2, 19, 5, 1, p.cedar);
  r(x + 3, 21, 3, 1, p.walnut);
}

export const shopMarks = {
  sack: [
    [
      'Blue basket linings',
      'sacks',
      119,
      -19,
      33,
      14,
      (g) => {
        wall(g, 0, 8, 33);
        basket(g, 2, 1);
        basket(g, 17, 1);
      },
    ],
    [
      'A stool with a roll of thread',
      'sacks',
      0,
      21,
      17,
      13,
      ({ r, d }) => {
        for (const x of [2, 11]) {
          r(x, 6, 3, 7, p.ink);
          r(x, 6, 1, 6, p.cedar);
        }
        r(1, 4, 15, 5, p.ink);
        r(2, 4, 13, 3, p.oak);
        r(3, 4, 10, 1, p.gilt);
        r(2, 7, 13, 1, p.timber);
        r(5, 0, 6, 6, sea[0]);
        r(6, 1, 4, 4, sea[3]);
        r(6, 0, 4, 1, p.gilt);
        d(7, 1, p.ivory);
        r(10, 5, 5, 1, sea[2]);
      },
    ],
  ],
  regulars: [
    [
      'Marks for the two places',
      'coffee table',
      0,
      27,
      95,
      10,
      ({ r }) => {
        for (const x of [0, 79]) {
          r(x, 2, 2, 6, p.ivory);
          r(x, 6, 6, 2, p.gilt);
          r(x + 9, 6, 6, 2, p.ivory);
          r(x + 13, 2, 2, 5, p.ivory);
        }
      },
      -5,
    ],
    ['A second reading lamp', 'coffee table', 93, -71, 9, 23, (g) => lamp(g, 0), 2, [4, 15]],
  ],
  handles: [
    [
      'Two sample pots',
      'goods shelf',
      -1,
      -9,
      33,
      14,
      (g) => {
        wall(g, 0, 9, 33);
        jug(g, 3, 0, sea);
        jug(g, 20, 0, rust);
      },
    ],
    [
      'Two guide drawings',
      'potter table',
      1,
      13,
      42,
      9,
      ({ d, r }) => {
        for (const x of [0, 30]) {
          r(x, 0, 11, 9, p.ink);
          r(x + 1, 1, 9, 7, p.walnut);
          r(x + 4, 2, 3, 1, p.ivory);
          r(x + 3, 3, 5, 3, p.ivory);
          d(x + 5, 4, p.timber);
          r(x + 4, 6, 3, 1, p.straw);
        }
      },
    ],
  ],
  wandering: [
    [
      'Tiles beneath the front legs',
      'tomato stall',
      0,
      43,
      48,
      7,
      ({ r, d }) => {
        for (const x of [0, 37]) {
          r(x, 0, 11, 7, sea[0]);
          r(x + 1, 1, 9, 5, sea[2]);
          r(x + 1, 5, 9, 1, sea[4]);
          r(x + 4, 4, 3, 1, p.gilt);
          d(x + 5, 3, p.straw);
        }
      },
      -1,
    ],
    [
      'Measuring cord on the upright',
      'tomato stall',
      0,
      17,
      12,
      24,
      ({ r, d, l }) => {
        for (let i = 0; i < 3; i++) {
          r(1 + i * 2, 3 + i, 1, 13, p.gilt);
          r(2 + i * 2, 4 + i, 1, 12, p.timber);
          r(2 + i * 2, 16 + i, 3, 1, p.straw);
        }
        r(0, 2, 7, 3, p.timber);
        r(0, 2, 6, 1, p.gilt);
        l(5, 4, 8, 20, p.gilt);
        r(7, 18, 4, 5, rust[1]);
        r(8, 18, 2, 4, p.blush);
        d(8, 18, p.ivory);
      },
    ],
  ],
  simmer: [
    [
      'The pair of lids',
      'bench',
      4,
      3,
      40,
      13,
      ({ r, oval }) => {
        for (const [x, w] of [
          [9, 7],
          [27, 5],
        ]) {
          oval(x, 5, w, 4, p.ink);
          oval(x, 4, w - 1, 3, p.cedar);
          oval(x, 4, w - 3, 2, p.straw);
          r(x - 1, 3, 3, 2, p.walnut);
          r(x - 1, 2, 2, 1, p.ivory);
        }
        r(24, 9, 6, 2, sea[3]);
        r(25, 9, 2, 4, sea[4]);
      },
    ],
    [
      'Sanaa’s account',
      'bench',
      12,
      -7,
      20,
      18,
      ({ r }) => {
        r(1, 1, 19, 16, p.walnut);
        r(0, 0, 19, 16, p.ink);
        r(1, 1, 17, 13, p.straw);
        r(2, 2, 15, 11, p.ivory);
        for (let i = 0; i < 3; i++) r(5 + i, 4 + i * 3, 10 - i, 1, p.timber);
        r(3, 10, 3, 2, p.red);
      },
    ],
  ],
};
