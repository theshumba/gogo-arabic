// Six corners in the Marketplace. A different working landmark behind each table.
import { paint as p, threads as c, workbench } from '../../art/craft/pixel.js';
import { braid, textile, fronds, rolls, thread, letter } from '../../art/craft/details.js';
import { flysheet, post, flags, ochre, linen } from '../../art/craft/canvaswork.js';
import { cupola } from '../../art/craft/stone.js';
import { sitting } from './twilight.js';
const { ink, shade, oak, walnut, timber, cedar, gilt, ivory } = p;
const { pine, lagoon, brick, plum, indigo, mulberry, olive } = c;
const {
  sky,
  houses,
  roll,
  light,
  glow,
  stool,
  parapet,
  wall,
  windowBox,
  twilight,
  sunlight,
  pottery,
  basket,
} = sitting;
const evenings = {
  ...twilight,
  sky: ['#24133a', '#412058', '#763572', '#b64967', '#e67845', '#ffb54c', '#ffdd85'],
  wall: ['#301837', '#60273d', '#a54b44', '#da7f4a', '#ffbb65'],
  brick: ['#31183a', '#68304a', '#a85049', '#e78649', '#ffe486'],
};
const mornings = {
  ...sunlight,
  sky: ['#1b769b', '#3091b8', '#68caca', '#a4e7d3', '#ffe9a7', '#ffe6a0', '#ffeea4'],
  wall: ['#5d2938', '#954444', '#dc6545', '#fba254', '#ffda86'],
  brick: ['#3f2542', '#823950', '#cf5f48', '#f49150', '#ffcd77'],
};
const rugs = [mulberry, lagoon, pine, brick, plum, indigo];

function court(b, t, k) {
  const { r, d, rand } = b;
  r(0, 90, 352, 54, t.wall[2]);
  for (let y = 90; y < 145; y += 6)
    for (let x = 0 - (y % 12); x < 352; x += 13) {
      r(x, y, 12, 5, t.wall[3], 0.5);
      if (!rand(5)) {
        r(x, y, 11, 1, t.wall[4]);
        d(x + 3, y + 1, t.wall[4]);
      }
    }
  for (let i = 0; i < 18; i++) r(0, 90 + i, 352, 1, shade, (18 - i) / 45);
  const v = rugs[k];
  if (!k) {
    for (let i = 0; i < 12; i++) {
      b.oval(
        176,
        115,
        105 - i * 3,
        26 - i,
        [ink, v[2], linen[2], v[0], v[3], v[1], v[0], v[3], v[1], v[2], v[0], v[1]][i]
      );
    }
    for (let j = 0; j < 22; j++) {
      const a = (j * Math.PI) / 11,
        x = 176 + Math.round(90 * Math.cos(a)),
        y = 115 + Math.round(21 * Math.sin(a));
      b.gem(x, y, 3, pine[1]);
      d(x, y, ivory);
    }
  } else if (k === 4) {
    textile(b, 118, 95, 47, 40, v, olive);
    textile(b, 188, 95, 47, 40, v, olive);
  } else if (k === 3) {
    for (let x of [142, 208]) {
      b.oval(x, 114, 25, 13, ink);
      b.oval(x, 113, 24, 12, linen[2]);
      b.oval(x, 113, 21, 10, v[2]);
      b.oval(x, 113, 17, 8, pine[2]);
    }
  } else if (k === 5) {
    textile(b, 68, 92, 216, 46, v, linen);
    for (let x of [77, 250]) {
      r(x, 97, 20, 36, v[1]);
      for (let j = 1; j <= 3; j++) {
        b.gem(x + 10, 91 + j * 12, 6, brick[2]);
        b.gem(x + 10, 91 + j * 12, 3, linen[3]);
      }
    }
  } else textile(b, 104, 97, 147, 35, v, k === 1 ? mulberry : pine);
}
function arch(b, x, y, width, height, t) {
  const { r, d } = b;
  const m = x + width / 2;
  for (let i = 0; i < width; i++) {
    const v = Math.abs(x + i - m) / (width * 0.5),
      a = Math.round(y + v * v * height * 0.46);
    r(x + i, a, 1, y + height - a, ink);
    r(x + i, a + 1, 1, 4, i % 9 > 3 ? t[3] : t[2]);
    r(x + i, a + 5, 1, 3, t[0]);
  }
  for (const i of [x, x + width - 5]) {
    r(i, (y + height * 0.45) | 0, 5, Math.floor(height * 0.55), t[1]);
    r(i + 1, (y + height * 0.45) | 0, 1, Math.floor(height * 0.55), t[3]);
    d(i, y + height - 2, t[4]);
  }
}
function wheel(b, x, y, radius, u) {
  const { oval, l, d } = b;
  for (let i = radius; i > radius - 4; i--)
    oval(
      x,
      y,
      i,
      i,
      i === radius ? ink : i === radius - 1 ? u[3] : i === radius - 2 ? u[1] : walnut
    );
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      dx = Math.round((radius - 3) * Math.cos(a)),
      dy = Math.round((radius - 3) * Math.sin(a));
    l(x, y, x + dx, y + dy, u[2]);
    d(x + dx, y + dy, gilt);
  }
  oval(x, y, 3, 3, ink);
  oval(x, y, 2, 2, gilt);
  d(x + 1, y, p.red);
}
function cart(b, x, y, v) {
  const { r, oval, l } = b;
  oval(x + 26, y, 44, 4, ink, 0.45);
  for (let j of [9, 44]) wheel(b, x + j, y - 14, 10, v);
  for (let i = 0; i < 4; i++)
    roll(b, x + 5 + i * 4, y - 30 - i * 7, [plum, lagoon, brick, linen][i], 42 - i * 7);
  for (let i = 0; i < 3; i++) {
    l(x, y - 23 + i, x - 34, y - 7 + i, i === 0 ? gilt : walnut);
    r(x + 56, y - 26 + i, 6, 2, v[2]);
  }
  r(x, y - 28, 56, 15, ink);
  for (let i = 0; i < 3; i++) {
    r(x + 1, y - 27 + i * 4, 54, 3, v[1]);
    r(x + 2, y - 27 + i * 4, 52, 1, v[3]);
  }
  for (let a of [2, 14, 37, 50]) {
    r(x + a, y - 33, 4, 19, ink);
    r(x + a + 1, y - 31, 2, 16, oak);
  }
  for (let j of [8, 45]) wheel(b, x + j, y - 9, 10, ochre);
}
function hanging(b, x, y, height, v) {
  const { r, d, l } = b;
  r(x, y, 1, height, ink);
  for (let j = 0; j < height; j += 3) d(x, y + j, gilt);
  for (let j of [-1, 1]) l(x, y + height - 5, x + 5 * j, y + height, gilt);
  light(b, x, y + height + 6, v);
}
function parlour(b, t, v) {
  const { r, oval } = b;
  wall(b, -3, -12, 358, 105, t, v);
  for (let x of [16, 268]) {
    arch(b, x, 11, 67, 70, pine);
    r(x + 9, 47, 48, 25, pine[1]);
    // Stacked seats leave a single spot empty against the wall.
    for (let j = 0; j < (x === 16 ? 4 : 2); j++)
      roll(b, x + 11, 77 - j * 11, j % 2 ? plum : pine, 43);
    glow(b, x + 33, 39, 18);
    hanging(b, x + 33, 1, 34, plum);
  }
  for (let x of [92, 222]) {
    textile(b, x, 16, 38, 61, indigo, linen);
    braid(b, x - 3, 11, 44, v, brick);
  }
  arch(b, 138, 3, 76, 86, v);
  for (let j = 0; j < 6; j++) {
    r(149, 41 + j * 5, 53, 2, walnut);
    r(150 + j * 10, 40, 2, 35, cedar);
  }
  for (let dx of [-1, 0, 1]) hanging(b, 176 + dx * 19, 6, dx ? 19 : 36, lagoon);
  r(136, 79, 80, 10, walnut);
  r(137, 78, 78, 2, oak);
  braid(b, 138, 81, 77, v, indigo);
  for (let i = 0; i < 3; i++) roll(b, 70 + i * 30, 91, i % 2 ? lagoon : brick, 28);
  roll(b, 221, 91, brick, 28);
  roll(b, 276, 91, lagoon, 28);
  for (let x of [43, 308]) {
    stool(b, x, 121);
    pottery(b, x - 4, 105, pine);
    oval(x + 11, 101, 5, 2, gilt);
  }
}
function scales(b, x, y) {
  const { r, d, l, oval } = b;
  oval(x, y, 37, 3, shade, 0.56);
  r(x - 15, y - 8, 31, 9, ink);
  r(x - 12, y - 6, 25, 4, timber);
  r(x - 13, y - 8, 27, 2, gilt);
  r(x - 3, y - 51, 7, 43, walnut);
  r(x - 1, y - 49, 2, 40, gilt);
  for (let i = -2; i <= 2; i++) l(x - 34, y - 45 + i, x + 34, y - 49 + i, i === -1 ? gilt : walnut);
  oval(x, y - 47, 4, 4, walnut);
  oval(x, y - 47, 2, 2, ivory);
  for (const dx of [1, -1]) {
    const a = x + dx * 31,
      base = y - 19 - 2 * dx;
    for (let z of [-11, 0, 11]) l(a, base - 27, a + z, base, gilt);
    oval(a, base + 1, 13, 4, ink);
    oval(a, base, 12, 3, oak);
    r(a - 12, base - 2, 25, 1, gilt);
    if (dx === 1) {
      r(a - 4, base - 8, 9, 7, timber);
      r(a - 3, base - 9, 5, 2, gilt);
      d(a - 1, base - 5, gilt);
    } else {
      rolls(b, a - 3, base - 3, lagoon);
    }
  }
}
function weighhouse(b, t, v) {
  const { r } = b;
  wall(b, 0, -3, 352, 95, t, pine);
  for (let x of [34, 259]) {
    windowBox(b, x, 28, t, pine);
    textile(b, x + 40, 21, 26, 40, mulberry, linen);
  }
  arch(b, 101, 6, 150, 79, v);
  for (let x of [107, 239]) post(b, x, 33, 51, ochre);
  scales(b, 176, 81);
  r(0, 70, 104, 17, walnut);
  r(248, 70, 104, 17, walnut);
  for (let x of [0, 248]) {
    r(x, 68, 104, 4, oak);
    braid(b, x, 75, 104, indigo, v);
    for (let j = 0; j < 3; j++) rolls(b, x + 32 + 13 * j, 66, j % 2 ? plum : pine);
    letter(b, x + 70, 66, v);
  }
  for (let x of [82, 270]) hanging(b, x, 0, 22, indigo);
  basket(b, 46, 118, true);
  pottery(b, 72, 111, plum);
  stool(b, 309, 112);
  letter(b, 298, 90, v);
  thread(b, 319, 93, mulberry);
}
function caravan(b, t, v) {
  const { r } = b;
  for (let x of [-10, 258]) {
    wall(b, x, 21, 105, 79, t, indigo);
    arch(b, x + 16, 29, 74, 68, indigo);
    cupola(b, x + 51, 22, 23, indigo, ochre);
    hanging(b, x + 50, 34, 22, v);
  }
  flags(b, 82, 30, 189, 17, v, lagoon);
  for (let x of [103, 236]) {
    post(b, x, 66, 32, ochre);
    light(b, x, 66, indigo);
    r(x - 2, 67, 4, 1, ivory);
  }
  cart(b, 266, 108, v);
  basket(b, 73, 122, true);
  basket(b, 49, 116, false);
  pottery(b, 32, 123, mulberry);
}

function clay(b, t, v) {
  const { r, oval, d } = b;
  wall(b, -3, 31, 358, 61, t, v);
  for (let x of [26, 244]) {
    post(b, x, 22, 74);
    post(b, x + 83, 22, 74);
    for (let y of [46, 70, 94]) {
      r(x, y, 88, 6, ink);
      r(x + 1, y, 86, 2, oak);
      for (let j = 0; j < 3; j++)
        pottery(b, x + 17 + 24 * j, y - 1, [indigo, brick, pine][(j + y) % 3]);
    }
    flysheet(b, x - 13, 11, 112, 15, 6, indigo, linen, 1);
  }
  // Broad domed kiln with vent and blackened mouth.
  oval(176, 77, 49, 42, ink);
  oval(176, 76, 48, 39, t.wall[1]);
  oval(170, 74, 41, 36, t.wall[3]);
  r(127, 73, 98, 20, t.wall[2]);
  r(157, 28, 38, 11, walnut);
  r(159, 30, 34, 6, t.wall[3]);
  braid(b, 155, 26, 42, brick, linen);
  for (let y of [46, 56, 66, 76, 86]) {
    const n = Math.round(Math.sqrt(1 - ((y - 75) / 40) ** 2) * 43);
    r(176 - n, y, n * 2, 1, t.wall[1], 0.57);
    for (let j = 176 - n + 6; j < 176 + n - 2; j += 10) d(j, y + 2, t.wall[4]);
  }
  arch(b, 152, 56, 48, 38, ochre);
  oval(176, 89, 16, 4, brick[1]);
  oval(176, 87, 12, 3, brick[3]);
  glow(b, 176, 85, 18);
  stool(b, 56, 119);
  pottery(b, 55, 102, v);
  thread(b, 70, 101, mulberry);
  pottery(b, 290, 110, mulberry);
  basket(b, 310, 123, false);
}
function kitchen(b, t, v) {
  const { r, d, l, oval } = b;
  wall(b, -4, -8, 360, 102, t, lagoon);
  for (const x of [86, 144, 202]) {
    arch(b, x, 4, 52, 70, lagoon);
    for (let j = 0; j < 4; j++) r(x + 8 + j * 11, 33, 6, 24, pine[1]);
    hanging(b, x + 26, 14, 13, v);
  }
  for (const x of [4, 272]) {
    windowBox(b, x + 8, 18, t, indigo);
    r(x, 44, 77, 5, walnut);
    r(x + 1, 44, 75, 2, oak);
    for (let j = 0; j < 3; j++) {
      const a = x + 7 + j * 24;
      l(a + 5, 48, a + 5, 60, gilt);
      for (let z of [-3, 0, 3]) {
        r(a + z + 5, 56, 1, 9, olive[2]);
        oval(a + 4 + z, 62, 2, 4, j === 2 ? brick[2] : olive[1]);
        d(a + 3 + z, 60, j === 2 ? brick[3] : olive[3]);
      }
    }
  }
  for (let j of [0, 269]) braid(b, j, -1, 84, indigo, linen);
  r(0, 74, 352, 16, walnut);
  r(0, 73, 352, 3, oak);
  braid(b, 0, 78, 352, lagoon, v);
  for (let x of [36, 105, 253, 329]) pottery(b, x, 74, x % 2 ? brick : v);
  for (let x of [135, 211]) basket(b, x, 74, x < 170);
  oval(176, 68, 18, 11, ink);
  oval(174, 66, 16, 10, walnut);
  r(161, 68, 27, 2, gilt);
  r(152, 59, 49, 6, ink);
  r(158, 59, 37, 2, gilt);
  r(162, 62, 22, 2, oak);
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 15; k++)
      d(171 + j * 5 + Math.round(1.5 * Math.sin(k * 0.55 + j)), 57 - k, ivory, 0.8 - k * 0.04);
  basket(b, 32, 116, true);
  pottery(b, 57, 109, brick);
  basket(b, 74, 124, true);
  stool(b, 293, 118);
  rolls(b, 282, 96, indigo);
  fronds(b, 320, 98, pine);
  pottery(b, 320, 115, lagoon);
}

function curtains(b, t, v) {
  const { r, d } = b;
  for (let x of [6, 253]) {
    post(b, x, 25, 73);
    post(b, x + 88, 25, 73);
    for (let j = 0; j < 3; j++)
      textile(b, x + 2 + j * 28, 39, 27, j === 1 ? 53 : 42, [plum, brick, lagoon][j], linen);
    flysheet(b, x - 8, 18, 106, 22, 10, v, linen, 2);
  }
  for (let x of [105, 230]) {
    post(b, x, 38, 57);
    hanging(b, x + 6, 35, 22, lagoon);
  }
  flysheet(b, 77, 10, 193, 29, 9, brick, linen, 1);
  for (let i = 0; i < 7; i++) {
    const x = 131 + i * 13;
    r(x, 74, 8, 7, v[0]);
    r(x + 1, 74, 6, 6, i % 2 ? lagoon[1] : pine[2]);
    d(x + 1, 75, ivory);
  }
  r(121, 80, 108, 8, walnut);
  r(120, 80, 110, 3, oak);
  for (let i = 0; i < 3; i++) {
    roll(b, 42, 110 - i * 8, [plum, brick, indigo][i], 45 - 2 * i);
    roll(b, 264, 102 - i * 8, [brick, lagoon, plum][i], 50 - 2 * i);
  }
  stool(b, 300, 123);
  rolls(b, 287, 101, v);
  thread(b, 310, 101, indigo);
  basket(b, 27, 119, false);
  thread(b, 35, 127, mulberry);
}
const frames = [parlour, weighhouse, caravan, clay, kitchen, curtains];
const variants = [0, 0, 1, 2, 4, 1, 1, 2, 4, 1, 3, 0, 5, 2, 5, 1, 0, 3, 2, 2, 5, 5, 2, 0];
const tellers = [
  85, 87, 79, 61, 69, 79, 94, 98, 5, 77, 74, 83, 75, 84, 72, 60, 85, 84, 96, 83, 88, 86, 61, 84,
];
const listeners = [
  93, 19, 80, 59, 66, 72, 97, 63, 62, 60, 71, 87, 81, 83, 75, 60, 87, 73, 98, 86, 75, 86, 70, 85,
];
export function composition(book, morning, row = 0) {
  const i = book - 1;
  return {
    book,
    morning,
    k: variants[i],
    seats: [
      { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
      {
        role: morning ? 'Listener' : 'Teller',
        x: 208,
        y: 119,
        row: (morning ? listeners : tellers)[i],
        dir: 'left',
      },
    ],
  };
}
export function scene(info) {
  const { k, morning, book: n } = info;
  const w = workbench({ id: 'market-evening' + n }, 'market');
  w.layer('Last stall', 0, 0, 352, 144, 0, (b) => {
    const t = morning ? mornings : evenings,
      v = rugs[k];
    sky(b, k, morning, t);
    houses(b, k, morning, t);
    parapet(b, t);
    court(b, t, k);
    frames[k](b, t, v);
    for (let x of [129, 195]) {
      roll(b, x, 112, v, 27);
      roll(b, x + 1, 106, k === 3 ? lagoon : brick, 23);
    }
    stool(b, 176, 121);
    if (k === 0) {
      light(b, 176, 99, plum);
    } else if (k === 1 || k === 2) letter(b, 168, 98, v);
    else if (k === 5) thread(b, 172, 100, lagoon);
    else if (k === 4) {
      b.oval(172, 102, 7, 3, ink);
      b.oval(172, 101, 7, 3, p.straw);
      b.oval(184, 102, 3, 3, plum[2]);
      b.r(184, 96, 1, 4, p.leaf);
    } else {
      b.r(168, 98, 6, 7, v[0]);
      b.r(169, 99, 4, 5, oak);
      b.r(180, 98, 6, 7, v[0]);
      b.r(181, 99, 4, 5, oak);
    }
    if (!morning) {
      b.r(0, 0, 352, 144, indigo[0], 0.13);
      glow(b, 175, 107, 23);
    }
  });
  return w.extras[0].canvas;
}
