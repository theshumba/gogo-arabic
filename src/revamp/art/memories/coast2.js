import { p, blue, red, cord, plank, hoop, note } from './frame.js';
function flag(g, x, y, w, h) {
  const { r, d } = g;
  r(x, y, w, h, p.ink);
  r(x + 1, y + 1, w - 2, h - 2, red[2]);
  r(x + 1, y + 1, w - 2, 1, red[3]);
  for (let j = 1; j < h - 1; j++) {
    const n = Math.max(1, Math.round((j * (w - 3)) / h));
    r(x + 1, y + j, n, 1, blue[2]);
    r(x + 1 + n, y + j, 1, 1, j % 2 ? p.ivory : p.sky);
  }
  for (let i = 1; i < w - 1; i += 3) d(x + i, y + h - 2, p.ivory);
}
function saucer(g, x, y, body, edge) {
  const { r, oval } = g;
  oval(x, y + 3, 8, 3, p.shade, 0.45);
  oval(x, y + 2, 7, 4, p.ink);
  oval(x, y + 1, 7, 3, body);
  oval(x, y, 8, 3, p.ink);
  oval(x, y, 7, 2, edge);
  oval(x, y - 1, 5, 1, body);
  r(x - 5, y + 1, 3, 1, p.frost);
}
export default {
  gull: [
    [
      'Basma’s lunch',
      'crane',
      13,
      52,
      22,
      16,
      (g) => {
        const { r, d, oval } = g;
        oval(11, 13, 11, 3, p.shade, 0.6);
        plank(g, 2, 5, 18, 10, red[1]);
        r(4, 6, 14, 7, red[2]);
        r(11, 5, 7, 7, p.ivory);
        r(12, 9, 4, 1, p.cedar);
        r(8, 0, 6, 4, p.ink);
        r(9, 1, 4, 3, p.gilt);
        r(0, 3, 22, 5, p.ink);
        r(1, 4, 20, 3, red[2]);
        r(1, 4, 19, 1, red[3]);
        d(2, 4, p.frost);
        r(5, 7, 3, 3, p.oak);
      },
    ],
    [
      'Netted bread bag',
      'crane',
      15,
      21,
      23,
      28,
      (g) => {
        const { r, oval, l } = g;
        for (const u of [3, 19]) cord(g, 11, 1, u, 16, blue[3]);
        oval(11, 18, 10, 9, blue[0]);
        oval(11, 17, 9, 9, p.oak);
        oval(10, 15, 8, 6, p.straw);
        r(7, 11, 6, 1, p.ivory);
        r(9, 13, 3, 1, p.oak);
        for (const k of [0, 4, 8, 12]) {
          l(2 + k, 15, 6 + k, 24, blue[2]);
          l(6 + k, 15, 2 + k, 24, blue[2]);
        }
        r(1, 14, 20, 3, blue[1]);
        r(1, 14, 19, 1, p.sky);
        r(6, 24, 11, 2, blue[2]);
        r(9, 0, 5, 3, p.deep);
        r(10, 0, 3, 1, p.sky);
      },
    ],
  ],
  sailPatch: [
    ['Sewn samples', 'cutting table', 18, 1, 20, 14, (g) => flag(g, 0, 0, 19, 13)],
    [
      'The first pennant',
      'cutting table',
      25,
      -15,
      18,
      25,
      (g) => {
        const { r, d } = g;
        r(0, 0, 4, 25, p.ink);
        r(1, 1, 2, 23, p.cedar);
        r(1, 0, 2, 2, p.straw);
        for (let j = 0; j < 12; j++) {
          let size = 14 - Math.abs(5 - j) * 2;
          r(3, j + 2, size + 1, 1, p.ink);
          if (j && j < 11) r(3, j + 2, size - 1, 1, j > 5 ? blue[2] : red[2]);
          if (j === 5) r(3, j + 2, 13, 1, p.ivory);
        }
        d(6, 4, p.gilt);
        r(0, 22, 8, 3, p.walnut);
        r(1, 22, 6, 1, p.straw);
      },
    ],
  ],
  earlyBoat: [
    [
      'A meal with the ticket',
      'ticket counter',
      23,
      -5,
      17,
      22,
      (g) => {
        note(g, 1, 0, 13, 12, p.ivory, p.deep);
        cord(g, 7, 11, 7, 15);
        saucer(g, 8, 16, p.cedar, p.gilt);
      },
    ],
    [
      'Supper under a cover',
      'ticket counter',
      23,
      -4,
      19,
      17,
      (g) => {
        const { r, oval } = g;
        saucer(g, 9, 10, p.deep, p.sky);
        oval(9, 8, 6, 5, p.ink);
        oval(9, 8, 5, 4, p.straw);
        oval(8, 7, 4, 3, p.ivory);
        r(3, 10, 13, 1, p.frost);
        r(7, 1, 5, 3, p.ink);
        r(8, 1, 3, 2, p.gilt);
      },
    ],
  ],
  soldFish: [
    [
      'A pair of stubs',
      'ferry post',
      -2,
      6,
      23,
      21,
      (g) => {
        hoop(g, 11, 6, 7, 6, blue);
        note(g, 1, 8, 10, 11);
        note(g, 12, 7, 10, 11, p.mist, p.deep);
        cord(g, 4, 10, 18, 9, p.sky);
      },
    ],
    [
      'The wooden bream',
      'ferry post',
      1,
      15,
      26,
      20,
      (g) => {
        const { r, d, oval, l } = g;
        cord(g, 5, 0, 24, 1);
        cord(g, 6, 0, 1, 10);
        l(15, 9, 23, 1, p.ink);
        l(16, 9, 24, 1, p.ink);
        l(17, 10, 25, 2, p.ink);
        l(16, 9, 24, 1, p.oak);
        saucer(g, 9, 10, p.walnut, p.cedar);
        oval(11, 9, 5, 3, p.ink);
        oval(11, 9, 4, 2, p.straw);
        r(4, 7, 3, 5, p.oak);
        r(7, 8, 6, 1, p.ivory);
        d(13, 9, p.deep);
        d(5, 8, p.straw);
        d(5, 10, p.straw);
      },
    ],
  ],
  hardKnot: [
    [
      'Practice loops',
      'anchor',
      0,
      -1,
      21,
      18,
      (g) => {
        const { r, oval } = g;
        const twine = [p.walnut, p.oak, p.straw, p.ivory, p.gilt];
        hoop(g, 6, 6, 5, 5, twine, p.deep);
        hoop(g, 15, 7, 5, 5, twine, p.deep);
        cord(g, 9, 9, 10, 15);
        cord(g, 11, 10, 17, 16);
        oval(10, 9, 4, 3, p.walnut);
        r(7, 7, 7, 3, p.oak);
        r(8, 7, 4, 2, p.ivory);
      },
    ],
    [
      'The moving end',
      'anchor',
      2,
      -1,
      16,
      15,
      (g) => {
        const { r, d } = g;
        cord(g, 5, 1, 13, 9);
        r(1, 3, 9, 4, p.walnut);
        r(2, 3, 7, 3, p.oak);
        r(3, 3, 6, 1, p.ivory);
        r(9, 6, 6, 8, p.ink);
        r(10, 7, 4, 7, p.red);
        r(10, 7, 3, 4, p.blush);
        r(11, 9, 2, 1, p.straw);
        d(13, 13, p.ink);
      },
    ],
  ],
};
