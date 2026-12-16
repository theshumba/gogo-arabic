import { p, blue, red, leaf, teal, plank, peg, note, cord, hoop } from './frame.js';
function bell(g, x, y) {
  const { r, oval } = g;
  r(x + 5, y, 4, 16, p.ink);
  r(x + 6, y + 1, 2, 14, p.oak);
  oval(x + 7, y + 8, 6, 6, p.ink);
  oval(x + 7, y + 8, 5, 5, p.oak);
  oval(x + 6, y + 8, 4, 5, p.gilt);
  r(x + 4, y + 6, 2, 4, p.ivory);
  r(x, y + 10, 14, 4, p.ink);
  r(x + 1, y + 10, 12, 2, p.straw);
  r(x + 2, y + 11, 5, 1, p.ivory);
}
function flags(g, x, y, t, fork) {
  const { r, d } = g;
  r(x, y, 10, 12, p.ink);
  r(x + 1, y, 8, 11, t[2]);
  r(x + 2, y + 1, 2, 8, t[3]);
  r(x + 1, y, 8, 1, p.gilt);
  if (fork) {
    for (let i = 0; i < 4; i++) {
      r(x + i, y + 12, 1, 4 - i, p.ink);
      r(x + 9 - i, y + 12, 1, 4 - i, p.ink);
      if (i > 0) {
        r(x + i, y + 11, 1, 4 - i, t[2]);
        r(x + 9 - i, y + 11, 1, 4 - i, t[2]);
      }
    }
  } else {
    r(x + 1, y + 9, 8, 1, p.gilt);
  }
  d(x + 6, y + 4, p.mist);
}
const office = 'the library office',
  wait = 'the waiting room',
  home = "the keeper's room",
  board = { name: 'notice board', x: 208, y: 246 };
export default {
  dayOff: [
    [
      'The keeper today',
      home,
      4,
      33,
      17,
      22,
      (g) => {
        const { r, l, d } = g;
        peg(g, 7, 0, 7);
        for (let i = -7; i <= 7; i++) {
          const j = Math.abs(i);
          r(1 + j, 13 + i, 15 - 2 * j, 1, p.ink);
          if (j < 7) r(2 + j, 13 + i, 13 - 2 * j, 1, i > 0 ? blue[2] : blue[3]);
        }
        l(3, 18, 12, 9, p.mist);
        l(7, 13, 7, 10, p.ivory);
        l(6, 15, 10, 15, p.sky);
        d(8, 2, p.ivory);
      },
    ],
    [
      'Letters tomorrow',
      home,
      -2,
      33,
      22,
      22,
      (g) => {
        const { l, r } = g;
        peg(g, 8, 0, 6, p.gilt);
        l(1, 14, 9, 3, p.walnut);
        l(19, 14, 10, 3, p.walnut);
        note(g, 5, 7, 11, 10);
        plank(g, 1, 13, 19, 8, p.oak);
        for (const x of [3, 7, 11, 15]) r(x, 14, 2, 5, p.timber);
        r(2, 16, 16, 1, p.gilt);
      },
    ],
  ],
  upsideDown: [
    [
      'A thumb mark',
      'desk',
      20,
      -3,
      20,
      17,
      (g) => {
        const { r, oval } = g;
        oval(9, 12, 9, 3, p.shade, 0.4);
        r(2, 6, 16, 6, p.ink);
        r(3, 7, 14, 3, p.cedar);
        oval(5, 8, 5, 5, p.ink);
        oval(5, 8, 4, 4, p.timber);
        r(13, 2, 6, 13, p.ink);
        r(14, 3, 4, 11, p.oak);
        r(14, 4, 1, 8, p.gilt);
        r(17, 5, 2, 7, p.red);
        r(4, 3, 3, 4, p.gilt);
        r(5, 3, 1, 3, p.ivory);
      },
    ],
    [
      'One upright print',
      'desk',
      18,
      -2,
      19,
      17,
      (g) => {
        const { r } = g;
        plank(g, 0, 1, 18, 15, p.ivory, p.straw);
        r(8, 3, 1, 9, p.red);
        for (let i = 0; i < 6; i++) r(9, 4 + i, 1 + i, 1, p.red);
        r(3, 11, 12, 1, p.red);
        r(5, 12, 8, 1, p.red);
      },
    ],
  ],
  smallHand: [
    [
      'Three suns',
      office,
      -9,
      49,
      26,
      22,
      (g) => {
        const { r, oval } = g;
        for (const x of [2, 19]) peg(g, x, 11, 11);
        plank(g, 0, 0, 26, 16, p.oak);
        r(2, 2, 22, 11, p.ivory);
        r(12, 2, 1, 12, p.cedar);
        for (const x of [5, 10, 18]) {
          oval(x, 6, 2, 2, p.oak);
          r(x, 5, 1, 2, p.gilt);
        }
        r(3, 10, 7, 1, p.timber);
        r(15, 10, 6, 1, p.timber);
      },
    ],
    [
      'The window seat',
      office,
      35,
      50,
      30,
      15,
      (g) => {
        const { r } = g;
        plank(g, 0, 5, 30, 10);
        for (const [x, t] of [
          [1, red],
          [15, teal],
        ]) {
          r(x, 1, 14, 9, p.ink);
          r(x + 1, 2, 12, 6, t[2]);
          r(x + 1, 2, 12, 2, t[3]);
          r(x + 3, 2, 7, 1, t[4]);
          r(x + 6, 5, 2, 1, p.straw);
        }
      },
    ],
  ],
  visitorNods: [
    [
      'Again and ready',
      wait,
      32,
      24,
      29,
      23,
      (g) => {
        const { r, l, oval } = g;
        cord(g, 1, 1, 27, 1);
        plank(g, 1, 4, 12, 16, p.ivory, p.oak);
        plank(g, 15, 4, 12, 16, p.ivory, p.oak);
        for (const x of [6, 20]) r(x, 1, 2, 6, p.cedar);
        oval(7, 12, 4, 4, p.deep);
        oval(7, 12, 3, 3, p.ivory);
        r(3, 11, 5, 3, p.ivory);
        l(3, 11, 6, 14, p.deep);
        r(3, 11, 1, 4, p.deep);
        r(18, 15, 6, 1, p.red);
        l(18, 13, 23, 8, p.timber);
      },
    ],
    [
      'The guest’s pen',
      wait,
      -4,
      49,
      23,
      23,
      (g) => {
        const { r, l } = g;
        peg(g, 10, 13, 10);
        plank(g, 2, 11, 20, 8);
        r(6, 6, 10, 9, p.oak);
        for (let i = 0; i < 4; i++) {
          const y = 1 + Math.abs(i - 2);
          r(5 + i * 3, y, 3, 9, p.timber);
          r(5 + i * 3, y, 2, 8, p.straw);
        }
        l(6, 13, 2, 7, p.oak);
        l(2, 12, 20, 5, p.ink);
        l(2, 11, 20, 4, p.red);
        l(5, 9, 20, 3, p.blush);
        r(2, 11, 3, 1, p.gilt);
      },
    ],
  ],
  twoSignals: [
    [
      'Blue for visitors',
      board,
      0,
      -19,
      40,
      32,
      (g) => {
        const { r } = g;
        for (const x of [1, 35]) peg(g, x, 2, 24);
        plank(g, 0, 0, 40, 6);
        bell(g, 13, 4);
        r(6, 5, 1, 9, p.ink);
        flags(g, 2, 14, leaf, false);
        flags(g, 28, 6, blue, true);
      },
    ],
    [
      'Brass and wood',
      board,
      1,
      -20,
      39,
      32,
      (g) => {
        const { r } = g;
        for (const x of [0, 34]) peg(g, x, 1, 25);
        plank(g, 0, 0, 38, 6);
        bell(g, 4, 4);
        plank(g, 21, 6, 13, 10);
        r(10, 18, 2, 12, p.straw);
        r(27, 15, 2, 9, p.straw);
        hoop(g, 11, 26, 4, 4, teal);
        r(25, 21, 6, 4, p.red);
        r(26, 22, 4, 1, p.blush);
      },
    ],
  ],
};
