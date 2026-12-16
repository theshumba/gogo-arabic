import { p, blue, red, teal, leaf, peg, plank, mat, hoop, note, shade } from './frame.js';
const gift = 'the collation room',
  chairs = 'the council hall',
  silence = 'the writing room',
  law = 'the amendment room',
  post = 'the address desk';
function legs(g, x, y, w, t) {
  for (const u of [x + 1, x + w - 7]) peg(g, u, y, 12);
  plank(g, x, y - 7, w, 13, t);
}
function box(g, x, y) {
  const { r, d } = g;
  plank(g, x, y, 14, 10, p.cedar);
  r(x + 1, y + 4, 12, 1, p.walnut);
  r(x + 6, y + 4, 2, 3, p.gilt);
  for (const j of [0, 4, 8]) d(x + 2 + j, y + 2, p.ivory);
}
function shutter(g, x, y) {
  const { r, d } = g;
  plank(g, x, y, 19, 17, p.oak);
  for (const j of [3, 7, 11, 15]) r(x + j, y + 2, 1, 13, p.cedar);
  for (const i of [3, 11]) {
    r(x, y + i, 6, 3, p.walnut);
    r(x, y + i, 5, 1, p.gilt);
    d(x + 3, y + i + 1, p.straw);
  }
}
function flower(g, x, y, t) {
  const { r } = g;
  r(x - 1, y - 2, 3, 5, t[3]);
  r(x - 2, y - 1, 5, 3, t[2]);
  r(x, y, 1, 1, p.gilt);
}
export default {
  closedGift: [
    [
      'Four brass feet',
      gift,
      33,
      54,
      29,
      27,
      (g) => {
        const { r, l } = g;
        legs(g, 0, 15, 29, p.timber);
        for (const x of [3, 21]) peg(g, x, 11, 8);
        r(4, 2, 21, 15, p.sky, 0.5);
        box(g, 7, 6);
        r(2, 1, 25, 1, p.mist);
        r(2, 2, 2, 14, p.sky);
        r(25, 2, 2, 14, p.sky);
        r(2, 15, 24, 2, p.mist);
        l(4, 7, 9, 2, p.ivory);
        l(18, 8, 24, 2, p.mist);
      },
    ],
    [
      'The covered tray',
      gift,
      30,
      46,
      35,
      34,
      (g) => {
        const { r } = g;
        shade(g, 0, 0, 35, 34, teal);
        plank(g, 2, 20, 31, 8);
        box(g, 9, 13);
        r(23, 13, 6, 9, p.ivory);
        r(24, 16, 3, 1, p.timber);
        r(22, 11, 8, 3, p.timber);
      },
    ],
  ],
  hundredSeats: [
    [
      'Four reserved spaces',
      chairs,
      8,
      80,
      32,
      29,
      (g) => {
        const { r, oval } = g;
        plank(g, 0, 0, 32, 29, p.deep);
        r(14, 2, 5, 25, p.ink);
        for (let j = 0; j < 4; j++) {
          const y = 5 + j * 6;
          oval(16, y, 2, 2, p.ivory);
          r(16, y, 1, 1, p.deep);
          for (const x of [3, 8, 20]) r(x, y - 1, 4, 3, blue[3]);
          oval(27, y, 2, 2, j % 2 ? p.blush : p.gilt);
        }
      },
    ],
    [
      'Fold against the wall',
      chairs,
      67,
      85,
      47,
      22,
      (g) => {
        const { r, l } = g;
        for (let i = 0; i < 4; i++) {
          const x = 1 + i * 11;
          plank(g, x, 1, 11, 13, red[2]);
          for (const j of [2, 5, 8]) r(x + j, 2, 1, 9, p.straw);
          for (const t of [0, 1]) {
            l(x + 1 + t, 15, x + 5 + t, 11, p.timber);
            l(x + 1 + t, 15, x + 5 + t, 19, p.walnut);
            l(x + 5 + t, 11, x + 9 + t, 15, p.timber);
            l(x + 5 + t, 19, x + 9 + t, 15, p.walnut);
          }
        }
      },
    ],
  ],
  silentClerks: [
    [
      'Turn to answer',
      silence,
      -6,
      58,
      36,
      23,
      (g) => {
        const { r, oval, l } = g;
        legs(g, 0, 11, 36, p.oak);
        for (const x of [5, 30]) {
          oval(x, 7, 4, 5, p.ink);
          r(x - 3, 2, 7, 3, p.deep);
          r(x - 2, 2, 4, 1, p.sky);
        }
        hoop(g, 18, 10, 9, 7, teal, p.cedar);
        r(13, 10, 10, 2, p.gilt);
        l(19, 7, 23, 10, p.straw);
        l(19, 14, 23, 11, p.gilt);
        r(12, 3, 7, 5, p.ivory);
      },
    ],
    [
      'One open book',
      silence,
      -2,
      57,
      32,
      24,
      (g) => {
        const { r } = g;
        legs(g, 0, 11, 32, p.timber);
        note(g, 2, 0, 14, 15, p.ivory, p.timber);
        note(g, 16, 0, 14, 15, p.ivory, p.timber);
        r(15, 1, 2, 15, leaf[2]);
        r(15, 1, 1, 13, leaf[3]);
        r(1, 15, 30, 2, p.straw);
      },
    ],
  ],
  rule: [
    [
      'A reason on the sign',
      law,
      0,
      38,
      30,
      36,
      (g) => {
        const { r, l, oval } = g;
        for (const x of [4, 24])
          for (const y of [3, 6, 9]) {
            oval(x, y, 2, 3, p.walnut);
            r(x - 1, y - 1, 1, 3, p.gilt);
          }
        plank(g, 0, 10, 29, 14, p.deep);
        for (const y of [13, 16, 19]) r(5, y, 19 - (y % 5), 1, p.straw);
        plank(g, 0, 24, 29, 11, p.straw);
        r(4, 26, 2, 7, p.timber);
        l(5, 26, 12, 31, p.timber);
        l(7, 32, 11, 29, p.cedar);
        r(15, 28, 10, 1, p.timber);
        r(15, 30, 7, 1, p.timber);
      },
    ],
    [
      'The path of the shutter',
      law,
      4,
      53,
      30,
      38,
      (g) => {
        const { d, r } = g;
        shutter(g, 5, 0);
        for (const [x, y] of [
          [1, 24],
          [4, 28],
          [9, 31],
          [15, 32],
          [21, 31],
          [26, 28],
          [29, 24],
        ]) {
          r(x - 1, y - 1, 2, 2, p.walnut);
          d(x - 1, y - 1, p.gilt);
        }
      },
    ],
  ],
  lateInvite: [
    [
      'The post table',
      post,
      -19,
      43,
      34,
      24,
      (g) => {
        const { r, oval } = g;
        legs(g, 0, 12, 34, p.ivory);
        r(2, 15, 30, 5, p.ivory);
        r(2, 17, 30, 1, p.cedar);
        for (const x of [10, 23]) hoop(g, x, 12, 7, 4, blue, p.mist);
        oval(17, 7, 8, 3, p.timber);
        r(10, 3, 15, 5, p.oak);
        r(10, 6, 15, 1, p.ivory);
        oval(17, 3, 7, 3, p.straw);
        flower(g, 16, 2, red);
      },
    ],
    [
      'The return bag',
      post,
      39,
      38,
      24,
      27,
      (g) => {
        const { r, l } = g;
        peg(g, 9, 0, 6);
        l(2, 12, 11, 3, p.timber);
        l(12, 3, 21, 11, p.timber);
        mat(g, 1, 10, 22, 14, blue);
        note(g, 7, 5, 13, 14, p.ivory, p.red);
        for (let j = 0; j < 4; j++) r(10, 10 + j, j * 2 + 1, 1, p.oak);
        r(3, 15, 18, 8, blue[2]);
        r(4, 15, 16, 2, blue[3]);
        r(10, 16, 3, 4, p.gilt);
      },
    ],
  ],
};
