import {
  p,
  blue,
  red,
  leaf,
  teal,
  rose,
  violet,
  peg,
  plank,
  hoop,
  shade,
  cord,
  mat,
} from './frame.js';
const path = [
  [5, 4],
  [9, 3],
  [12, 6],
  [16, 6],
  [20, 8],
  [23, 10],
  [27, 9],
];
function chart(cut) {
  return (g) => {
    const { r, d, l } = g;
    plank(g, 0, 0, 33, 15, blue[0]);
    r(1, 1, 31, 12, cut ? blue[0] : blue[1]);
    for (const x of [1, 29]) {
      r(x, 0, 3, 15, p.cedar);
      r(x, 1, 2, 12, p.straw);
      d(x, 1, p.ivory);
    }
    if (!cut) path.slice(1).forEach(([x, y], i) => l(...path[i], x, y, blue[3]));
    for (const [x, y] of path) {
      r(x - 1, y, 3, 2, cut ? p.ivory : p.oak);
      r(x, y - 1, 1, 3, cut ? p.ivory : p.gilt);
      d(x, y, p.frost);
      d(x - 1, y + 1, cut ? blue[2] : p.straw);
    }
  };
}
const stripes = [
  red[3],
  p.lemon,
  blue[3],
  p.ivory,
  rose[2],
  leaf[3],
  p.straw,
  violet[3],
  teal[3],
  p.blush,
  p.gilt,
];
export default {
  tentPlot: [
    [
      'Breakfast between the tents',
      'a family tent',
      78,
      23,
      28,
      27,
      (g) => {
        mat(g, 3, 17, 22, 8, rose);
        shade(g, 1, 0, 26, 24, teal);
        g.oval(14, 19, 4, 2, p.walnut);
        g.oval(14, 18, 4, 2, p.straw);
        g.d(13, 17, p.ivory);
      },
    ],
    [
      'Five steps round a bend',
      'a family tent',
      72,
      46,
      48,
      25,
      ({ oval, r, d }) => {
        for (const [x, y] of [
          [5, 5],
          [15, 6],
          [25, 9],
          [33, 14],
          [41, 20],
        ]) {
          oval(x, y + 1, 5, 3, p.walnut, 0.67);
          oval(x, y, 4, 3, p.timber);
          oval(x, y - 1, 4, 2, p.straw);
          r(x - 3, y - 2, 5, 1, p.ivory);
          d(x + 2, y, p.oak);
        }
      },
      -8,
    ],
  ],
  skin: [
    [
      'The blue tag',
      'the supply tent',
      61,
      17,
      14,
      24,
      (g) => {
        const { r, d } = g;
        peg(g, 4, 0, 22);
        plank(g, 0, 1, 14, 5);
        cord(g, 3, 4, 1, 9);
        cord(g, 3, 4, 9, 9);
        r(0, 8, 12, 11, p.ink);
        r(1, 9, 10, 9, blue[2]);
        r(1, 9, 10, 2, blue[3]);
        r(3, 13, 6, 1, p.ivory);
        r(3, 15, 4, 1, p.ivory);
        d(5, 9, p.gilt);
      },
    ],
    [
      'Which way to the water',
      'the supply tent',
      51,
      23,
      25,
      20,
      (g) => {
        const { r, d } = g;
        plank(g, 0, 3, 25, 6);
        for (let i = 0; i < 3; i++) {
          const x = 1 + i * 8;
          peg(g, x, 1, 19);
          r(x, 4, 7, 10, p.ink);
          r(x + 1, 5, 5, 8, i === 1 ? blue[2] : p.cedar);
          for (let y = 0; y < 3; y++) {
            let s = (i === 1 ? 1 : -1) * y;
            r(x + 3 - y, 8 + s, 2 * y + 1, 1, p.ivory);
          }
          d(x + 3, 5, p.gilt);
        }
      },
    ],
  ],
  starChild: [
    ['The window chart', 'chart table', 6, 1, 33, 15, chart(true)],
    ['A line of seven beads', 'chart table', 6, 1, 33, 15, chart(false)],
  ],
  offering: [
    [
      'A length of the gift cloth',
      'bags',
      13,
      -10,
      18,
      27,
      (g) => {
        const { r, d } = g;
        peg(g, 6, 0, 26);
        cord(g, 8, 1, 2, 7);
        cord(g, 8, 1, 14, 7);
        plank(g, 0, 6, 17, 4);
        r(2, 8, 13, 15, p.ink);
        stripes.forEach((c, i) => {
          r(3 + i, 9, 1, 13 + (i % 3), c);
          d(3 + i, 10, p.ivory);
        });
        r(2, 18, 13, 2, p.ink);
        r(3, 18, 11, 1, p.gilt);
      },
    ],
    [
      'A seal in clay',
      'bags',
      14,
      -3,
      20,
      19,
      (g) => {
        const { r, l, d } = g;
        plank(g, 0, 8, 20, 10);
        hoop(g, 10, 8, 9, 8, red, p.oak);
        for (let i = 0; i < 11; i += 2) l(10, 12, 5 + i, 4 + Math.abs(i - 5) * 0.5, p.timber);
        r(7, 10, 7, 1, p.straw);
        r(9, 11, 3, 2, p.gilt);
        d(9, 11, p.ivory);
      },
    ],
  ],
  saltTea: [
    [
      'A loop for sugar',
      'coffee',
      21,
      -4,
      13,
      22,
      (g) => {
        const { r, d, oval } = g;
        peg(g, 4, 0, 21);
        hoop(g, 6, 6, 6, 5, blue, p.timber);
        r(5, 3, 3, 5, p.cedar);
        r(5, 3, 1, 5, p.straw);
        r(4, 9, 4, 9, p.ink);
        r(5, 9, 2, 7, p.gilt);
        oval(6, 17, 4, 3, p.ink);
        oval(6, 16, 3, 2, p.straw);
        d(5, 15, p.frost);
        r(4, 9, 5, 2, blue[3]);
      },
    ],
    [
      'Salt on its own shelf',
      'coffee',
      20,
      -1,
      18,
      19,
      (g) => {
        const { r, d } = g;
        for (const x of [0, 12]) peg(g, x, 8, 11, red[3]);
        plank(g, 0, 9, 18, 7, red[2], red[3]);
        r(4, 3, 10, 8, red[0]);
        r(5, 3, 8, 7, p.straw);
        r(5, 3, 6, 6, p.ivory);
        r(5, 6, 8, 2, red[2]);
        hoop(g, 9, 3, 5, 3, red, p.frost);
        d(9, 7, p.gilt);
      },
    ],
  ],
};
