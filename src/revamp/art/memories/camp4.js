import {
  p,
  blue,
  teal,
  leaf,
  red,
  rose,
  mat,
  peg,
  plank,
  cord,
  note,
  hoop,
  shade,
} from './frame.js';
const camel = { name: 'camel', x: 46, y: 248 };
function wool(g, x, y, t = p.ivory) {
  const { r, d, oval } = g;
  oval(x, y + 5, 4, 7, p.ink);
  oval(x, y + 5, 3, 6, p.straw);
  oval(x - 1, y + 4, 2, 5, t);
  oval(x, y + 4, 1, 4, p.walnut);
  r(x - 2, y, 5, 2, red[2]);
  d(x - 1, y, p.gilt);
}
export default {
  tentPost: [
    [
      'Firyal’s blue strip',
      'welcome post',
      -3,
      -7,
      28,
      14,
      (g) => {
        const { r, d } = g;
        peg(g, 1, 0, 13, blue[4]);
        for (let j = 4; j < 26; j++) {
          const y = 3 + Math.floor(Math.sin(j * 0.31) * 1.6);
          r(j, y, 1, 7, blue[0]);
          r(j, y + 1, 1, 4, j % 11 > 5 ? blue[2] : blue[3]);
          d(j, y + 4, p.ivory);
        }
        r(2, 2, 4, 5, blue[2]);
        d(4, 3, p.gilt);
      },
    ],
    [
      'Forwarding box',
      'welcome post',
      -17,
      1,
      20,
      23,
      (g) => {
        const { r, l, d } = g;
        peg(g, 7, 4, 19);
        plank(g, 2, 5, 16, 14);
        r(5, 8, 10, 3, p.ink);
        r(6, 9, 7, 2, p.ivory);
        r(9, 13, 3, 3, p.gilt);
        for (let i = 0; i <= 6; i++) {
          l(0, 6 + i * 0.5, 9, i * 0.5, [red[0], red[1], red[2], red[2], red[3], red[4], p.ink][i]);
          l(
            10,
            i * 0.5,
            19,
            6 + i * 0.5,
            [red[0], red[1], red[2], red[2], red[3], red[4], p.ink][i]
          );
        }
        d(9, 0, p.ivory);
      },
    ],
  ],
  cheeseList: [
    [
      'The early breakfast slip',
      'sacks',
      32,
      7,
      20,
      31,
      (g) => {
        peg(g, 7, 0, 30);
        plank(g, 0, 1, 20, 21);
        note(g, 2, 2, 15, 17);
        cord(g, 1, 9, 18, 10);
        g.r(6, 10, 11, 12, leaf[1]);
        note(g, 7, 10, 9, 11, p.ivory, leaf[2]);
      },
    ],
    [
      'A reserved breakfast',
      'sacks',
      32,
      20,
      24,
      16,
      (g) => {
        plank(g, 0, 5, 24, 11);
        hoop(g, 12, 6, 11, 5, red, p.straw);
        mat(g, 4, 2, 16, 10, teal);
        for (let j = 5; j < 20; j += 4) g.r(j, 2, 2, 10, p.ivory);
      },
    ],
  ],
  bell: [
    [
      'A bell cover at the gate',
      camel,
      -17,
      -2,
      18,
      30,
      (g) => {
        const { r, l, d } = g;
        peg(g, 1, 0, 30);
        plank(g, 1, 2, 16, 4);
        cord(g, 11, 5, 10, 10);
        for (let y = 0; y < 12; y++) {
          let n = 3 + Math.floor(y / 4);
          r(10 - n, 9 + y, 2 * n + 1, 1, blue[0]);
          r(11 - n, 9 + y, 2 * n - 1, 1, blue[2]);
          d(12 - n, 9 + y, blue[3]);
        }
        r(4, 19, 13, 2, blue[0]);
        r(5, 19, 11, 1, blue[4]);
        r(9, 21, 3, 5, p.oak);
        l(10, 23, 8, 25, p.gilt);
        l(10, 23, 12, 25, p.gilt);
        d(9, 21, p.ivory);
      },
    ],
    [
      'The hour of the herd',
      camel,
      -23,
      -7,
      24,
      34,
      (g) => {
        for (const [x, y, t] of [
          [0, 0, p.ivory],
          [10, 4, blue[1]],
        ]) {
          peg(g, x, y, 32 - y);
          g.r(x + 4, y + 2, 10, 11, p.ink);
          g.r(x + 4, y + 3, 9, 8, t);
          g.r(x + 6, y + 6, 6, 1, p.straw);
        }
      },
    ],
  ],
  wordless: [
    [
      'The moon, the tracks and the tent',
      'record board',
      1,
      2,
      38,
      19,
      (g) => {
        const { r, d, l, oval } = g;
        plank(g, 0, 12, 38, 6);
        for (let j = 0; j < 3; j++) {
          r(j * 12 + 1, 0, 12, 14, p.ink);
          r(j * 12 + 2, 1, 10, 12, p.ivory);
          r(j * 12 + 3, 2, 8, 10, [blue[1], teal[1], rose[1]][j]);
        }
        oval(6, 6, 3, 3, p.gilt);
        oval(8, 5, 2, 3, blue[1]);
        d(8, 4, p.ivory);
        r(16, 5, 2, 4, p.straw);
        r(20, 4, 2, 4, p.gilt);
        l(27, 9, 30, 4, p.gilt);
        l(30, 4, 34, 9, p.gilt);
        r(28, 8, 5, 2, p.oak);
      },
    ],
    [
      'Two listeners’ paddles',
      'record board',
      4,
      6,
      31,
      22,
      (g) => {
        for (const [x, t] of [
          [7, blue],
          [23, red],
        ]) {
          peg(g, x - 3, 6, 16);
          hoop(g, x, 7, 7, 7, t, t[3]);
          g.r(x - 2, 5, 5, 2, p.ivory);
          g.r(x, 4, 1, 4, p.gilt);
        }
      },
    ],
  ],
  fireWool: [
    [
      'A rack by the loom',
      'loom',
      -33,
      14,
      38,
      32,
      (g) => {
        peg(g, 0, 1, 30);
        peg(g, 31, 1, 30);
        plank(g, 0, 3, 37, 6);
        for (const x of [9, 18, 27]) wool(g, x, 9);
      },
    ],
    [
      'A stripe of shade',
      'loom',
      62,
      10,
      36,
      33,
      (g) => {
        shade(g, 1, 0, 34, 32, rose);
        cord(g, 5, 10, 30, 11);
        wool(g, 12, 12);
        wool(g, 23, 12, p.oak);
      },
    ],
  ],
};
