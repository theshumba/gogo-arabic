import { p, blue, teal, red, leaf, plank, peg, cord, mat, note } from './frame.js';
const gate = 'the palace gate',
  wall = 'the palace',
  hall = 'the manuscript hall',
  crossing = { name: 'reading stand', x: 401, y: 226 },
  water = 'east channel';
function palm(g, x, y) {
  const { r, l } = g;
  r(x - 1, y, 3, 10, p.timber);
  r(x - 1, y, 1, 8, p.straw);
  for (let j = 0; j < 4; j++) {
    l(x, y, x + 5 - j, y - 5 + j * 3, leaf[(j % 2) + 1]);
    l(x + 1, y, x + 6 - j, y - 5 + j * 3, leaf[(j % 2) + 2]);
  }
}
function casement(g, x, y) {
  const { r } = g;
  plank(g, x, y, 29, 27, p.deep);
  r(x + 4, y + 3, 21, 18, blue[3]);
  r(x + 4, y + 8, 21, 12, p.sky);
  r(x + 4, y + 17, 21, 4, p.mist);
  r(x + 13, y + 1, 3, 23, p.walnut);
  r(x + 14, y + 2, 1, 22, p.gilt);
  r(x + 3, y + 10, 23, 2, p.walnut);
}
function rail(g, x, y) {
  for (const u of [x, x + 21]) peg(g, u, y, 25);
  plank(g, x, y + 3, 27, 6);
}
export default {
  button: [
    [
      'Turned hem',
      gate,
      -8,
      30,
      25,
      32,
      (g) => {
        const { r, l, oval } = g;
        peg(g, 10, 0, 30);
        plank(g, 1, 2, 23, 5);
        r(1, 6, 23, 14, p.ink);
        r(2, 7, 21, 10, blue[2]);
        r(4, 7, 17, 2, blue[3]);
        r(4, 7, 17, 21, p.ink);
        r(5, 7, 14, 19, blue[1]);
        r(6, 7, 11, 17, blue[2]);
        l(6, 7, 12, 12, p.straw);
        l(18, 7, 12, 12, p.straw);
        r(12, 12, 1, 14, p.gilt);
        oval(12, 14, 2, 2, p.oak);
        r(11, 12, 2, 2, p.ivory);
        for (let j = 0; j <= 6; j++) r(18 - j, 18 + j, j + 1, 1, teal[3]);
        r(15, 21, 3, 3, p.gilt);
        r(15, 21, 2, 1, p.ivory);
      },
    ],
    [
      'Gate badge',
      gate,
      31,
      36,
      19,
      24,
      (g) => {
        const { r, oval } = g;
        peg(g, 7, 0, 6);
        r(5, 4, 10, 8, leaf[1]);
        r(6, 4, 8, 6, leaf[3]);
        r(9, 4, 2, 6, p.gilt);
        oval(10, 15, 9, 8, p.walnut);
        oval(10, 15, 8, 7, p.oak);
        oval(10, 14, 7, 6, p.gilt);
        oval(10, 14, 4, 4, p.timber);
        r(6, 14, 8, 6, p.timber);
        r(8, 14, 4, 6, p.gilt);
        r(9, 12, 2, 2, p.ivory);
        r(4, 10, 2, 2, p.ivory);
      },
    ],
  ],
  footsteps: [
    [
      'On brass rings',
      crossing,
      -15,
      -17,
      31,
      33,
      (g) => {
        const { r } = g;
        for (const x of [0, 24]) peg(g, x, 1, 31);
        plank(g, 0, 0, 30, 6);
        mat(g, 4, 8, 21, 19, red);
        for (const x of [8, 20]) {
          r(x, 2, 3, 8, p.ink);
          r(x + 1, 2, 1, 7, p.gilt);
        }
        for (let j = 0; j < 8; j++) {
          r(24 - j, 19 + j, j + 1, 1, p.straw);
          for (let i = 2; i <= j; i += 3) r(24 - j + i, 19 + j, 1, 1, j % 2 ? p.red : p.timber);
        }
      },
    ],
    [
      'A silver reflection',
      crossing,
      -8,
      -5,
      31,
      23,
      (g) => {
        const { r } = g;
        for (const x of [1, 24]) peg(g, x, 7, 16);
        plank(g, 0, 0, 31, 19, p.mist);
        mat(g, 3, 1, 25, 12, red);
        r(2, 13, 27, 4, p.mist);
        r(4, 16, 22, 1, p.sky);
        for (let x = 6; x < 28; x += 5) r(x, 14, 2, 2, p.blush);
      },
    ],
  ],
  longSpeech: [
    [
      'The three things',
      hall,
      53,
      60,
      36,
      22,
      (g) => {
        const { r } = g;
        for (const x of [1, 28]) peg(g, x, 10, 12);
        plank(g, 0, 8, 35, 10);
        for (let i = 0; i < 3; i++) {
          const x = 2 + i * 11;
          note(g, x, 0, 9, 13, p.ivory, p.timber);
          r(x + 1, 2, 7, 2, blue[2]);
          r(x + 2, 2, 4, 1, p.sky);
        }
        r(1, 11, 33, 2, p.straw);
      },
    ],
    [
      'The short route',
      hall,
      53,
      48,
      26,
      34,
      (g) => {
        const { r } = g;
        for (const x of [0, 19]) peg(g, x, 1, 32);
        plank(g, 0, 1, 25, 24);
        note(g, 2, 1, 20, 23);
        r(2, 23, 21, 3, p.straw);
        r(1, 0, 22, 3, p.oak);
        r(2, 1, 19, 1, p.gilt);
        r(16, 2, 2, 20, blue[2]);
        for (const y of [5, 11, 17]) {
          r(5, y, 11, 2, p.straw);
          r(12, y, 5, 1, blue[2]);
          r(5, y, 7, 1, p.timber);
        }
      },
    ],
  ],
  audienceBird: [
    [
      'The curtains drawn',
      wall,
      30,
      70,
      33,
      32,
      (g) => {
        const { r } = g;
        casement(g, 2, 2);
        plank(g, 0, 0, 33, 6);
        for (const s of [0, 1]) {
          for (let i = 0; i < 23; i++) {
            let w = 4 + Math.floor(Math.abs(11 - i) * 0.55);
            const x = s ? 31 - w : 2;
            r(x, 5 + i, w, 1, p.deep);
            r(x + 1, 5 + i, w - 2, 1, blue[2]);
            r(x + 2, 5 + i, 1, 1, blue[3]);
          }
          r(s ? 25 : 1, 15, 7, 3, p.oak);
          r(s ? 25 : 1, 15, 6, 1, p.gilt);
        }
      },
    ],
    [
      'Sky in the frame',
      wall,
      30,
      70,
      33,
      32,
      (g) => {
        const { r, l } = g;
        casement(g, 2, 2);
        plank(g, 1, 9, 19, 20, p.sky);
        r(5, 12, 11, 2, p.ivory);
        r(5, 13, 2, 11, p.ivory);
        l(8, 22, 14, 16, p.ivory);
        for (const y of [11, 22]) r(18, y, 4, 4, p.gilt);
      },
    ],
  ],
  ladderBack: [
    [
      'The right half',
      water,
      40,
      -13,
      29,
      29,
      (g) => {
        const { r } = g;
        rail(g, 0, 1);
        for (let j = 0; j < 4; j++) {
          r(6 + (j % 2) * 3, 7 + j * 5, 15 - (j % 2) * 3, 5, p.ink);
          r(7 + (j % 2) * 3, 7 + j * 5, 13 - (j % 2) * 3, 5, p.ivory);
        }
        palm(g, 12, 14);
        r(6, 27, 15, 1, p.ink);
      },
      100015,
    ],
    [
      'A book under the rung',
      water,
      40,
      -13,
      29,
      29,
      (g) => {
        const { r, l } = g;
        rail(g, 0, 1);
        cord(g, 6, 7, 12, 13);
        cord(g, 21, 7, 16, 13);
        plank(g, 4, 11, 19, 17, blue[2], p.sky);
        r(6, 13, 1, 13, p.sky);
        r(6, 25, 13, 1, p.ivory);
        for (const z of [-1, 1]) {
          l(13, 17, 13 + z * 4, 14, p.gilt);
          l(13, 17, 13 + z * 4, 19, p.gilt);
        }
        r(12, 17, 2, 6, p.straw);
      },
      100015,
    ],
  ],
};
