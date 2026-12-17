// The court sits under a barrel roof above the water; every joint is
// drawn at the native pixel scale used by the traveller.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
import { gardens } from './calls.js';
import { valid, point, cell } from './floor.js';
export const view = [352, 256],
  pitch = 20,
  originX = 26,
  originY = 58;
export const xy = (n) => {
  const [x, y] = point(n);
  return [originX + 10 + pitch * x, originY + 10 + pitch * y];
};
export const pick = (x, y) =>
  cell(Math.floor((x - originX) / pitch), Math.floor((y - originY) / pitch));
const tiles = [
  ['#925847', '#c68456', '#d39461', '#f8bf73', '#723c38'],
  ['#3b3659', '#615177', '#695677', '#9581a3', '#322d4b'],
  ['#754038', '#ad6346', '#bb6b4d', '#e59160', '#683541'],
  ['#784839', '#b4693e', '#c67b4b', '#e79b54', '#58382e'],
  ['#824750', '#a6594d', '#af5e50', '#f89a60', '#5e3543'],
  ['#4d6377', '#74919b', '#829ea7', '#a9cac8', '#30495c'],
  ['#2a5562', '#3b7c80', '#428988', '#71ac9e', '#263e55'],
  ['#703a56', '#974955', '#a25053', '#d8815d', '#4f2b4a'],
];
const places = [
  'Oasis',
  'Library',
  'Marketplace',
  'Farmland',
  'Camp',
  'Mountain',
  'Coast',
  'Palace',
];
const enamel = ['oasis', 'library', 'market', 'farm', 'camp', 'mountain', 'coast', 'palace'];
export function colours(ctx, garden, mark) {
  const i = places.indexOf(gardens[garden].district);
  const g = chisels(
    studio(
      (x, y, w, h, c) => {
        ctx.fillStyle = c;
        ctx.fillRect(x, y, w, h);
      },
      enamel[i],
      mark,
      view
    )
  );
  const [base, flat, plain, rim, groove] = tiles[i];
  Object.assign(g.p, {
    base,
    flat,
    plain,
    rim,
    groove,
    beam: '#196375',
    beamLight: '#54c3b9',
    beamShade: '#102d47',
    ice: '#92e4ec',
    floe: '#59aacb',
    wind: '#ecffff',
    pin: '#ffca4a',
    link: '#ffeb9a',
    pulse: '#47fbff',
    stripe: '#f48042',
    leafDark: '#17475a',
    leafLight: '#89ab58',
    hands: '#10344c',
    flour: '#fffbda',
  });
  g.place = i;
  g.garden = garden;
  return g;
}
function dome(g, x, y, w, c, shade) {
  g.r(x - w, y, 2 * w, 54 - y, c);
  g.oval(x, y, w, w, c);
  g.oval(x + 2, y, Math.max(2, w - 2), w - 1, shade);
  g.r(x, y - w - 5, 1, 6, shade);
  g.dot(x, y - w - 5, 'chalk');
  g.row(x - w - 1, y, 2 * w + 2, c);
  for (let i = -w + 2; i < w - 1; i += 4) g.r(x + i, y + 3, 2, 3, shade);
}
function topiary(g, x, y, height, c) {
  const { line, oval } = g;
  line(x, y - height, x - 2, y, c, 2);
  const b = y - height;
  for (let i = -2; i <= 2; i++) {
    const a = x + i * 4,
      d = b - 6 + i * i * 2;
    line(x, b, a, d, c, 2);
    oval(a, d, 3, 2, c);
    line(a, d, a + Math.sign(i) * 4, d + 3, c);
  }
}
function landscape(g) {
  const { r, row, oval, line, dot, polygon, rnd, place: i } = g;
  const night = [1, 4, 7].includes(i);
  for (const [a, b, c] of [
    [0, 22, 'sky'],
    [22, 12, 'mid'],
    [34, 11, 'haze'],
    [45, 15, 'low'],
  ])
    r(0, a, 352, b, c);
  if (night) for (let k = 0; k < 70; k++) dot(rnd(352), rnd(36), 'paper');
  const sun = 51 + ((g.garden * 7) % 4) * 82;
  oval(sun, 24, 13, 13, 'haze');
  oval(sun, 23, 11, 11, 'cloud');
  oval(sun, 23, 9, 9, 'white');
  if (night) oval(sun + 4, 20, 8, 8, 'sky');
  for (let j = 0; j < 11; j++) {
    const x = rnd(352),
      y = 15 + rnd(20);
    row(x, y, 14 + rnd(14), 'cloud');
    row(x + 3, y - 1, 8, 'cloud');
  }
  for (let x = -40; x < 402; x += 23 + rnd(19)) {
    const y = 31 + rnd(11) - (i === 5 ? 12 : 0);
    polygon(
      [
        [x - 41, 53],
        [x, y],
        [x + 38, 53],
      ],
      'far'
    );
    polygon(
      [
        [x, y],
        [x + 13, y + 6],
        [x + 38, 53],
        [x + 9, 53],
      ],
      'rock'
    );
    if (i === 5)
      polygon(
        [
          [x - 13, y + 8],
          [x, y],
          [x + 14, y + 8],
          [x + 1, y + 5],
        ],
        'frost'
      );
  }
  for (let x = -5; x < 360; x += 16 + rnd(17)) {
    const y = 42 + rnd(7),
      w = 5 + rnd(6);
    if ([1, 7].includes(i)) dome(g, x, y, w, 'rock', 'steep');
    else if (i === 6) {
      r(x, y - 14, 1, 18, 'steep');
      polygon(
        [
          [x + 1, y - 13],
          [x + 1, y],
          [x + 10, y],
        ],
        'chalk'
      );
      polygon(
        [
          [x - 7, y],
          [x + 13, y],
          [x + 9, y + 4],
          [x - 3, y + 4],
        ],
        'steep'
      );
    } else if (i === 4) {
      polygon(
        [
          [x - 15, 50],
          [x, y - 7],
          [x + 15, 50],
        ],
        'steep'
      );
      polygon(
        [
          [x - 13, 50],
          [x, y - 7],
          [x - 3, 50],
        ],
        'rock'
      );
    } else {
      r(x - w, y, w * 2, 50 - y, 'rock');
      r(x, y, w, 50 - y, 'steep');
      row(x - w - 1, y - 1, 2 * w + 2, 'far');
      dot(x - 2, y + 2, 'gold');
      if (i === 0 || i === 3) topiary(g, x + 7, 51, 13 + rnd(7), 'steep');
      if (i === 2) for (let j = -w; j < w; j += 4) r(x + j, y + 1, 4, 3, j % 8 ? 'red' : 'chalk');
    }
  }
  for (let k = 0; k < 7; k++) row(rnd(352), 46 + rnd(5), 4 + rnd(11), 'low');
  line(0, 50, 351, 50, 'ink');
}
function glass(g) {
  const { r, line, row, dot, oval, rnd } = g;
  for (let i = 0; i < 10; i++) {
    const x = i * 40 - 5;
    r(x, 0, 3, 50, 'beamShade');
    r(x, 0, 1, 50, 'beamLight');
    dot(x, 17, 'paper');
    if (i % 3 === 0) continue;
    const a = x + 9 + rnd(4);
    for (let j = 0; j < 2; j++) line(a + 4 * j, 35, a + 4 * j + 13, 18, 'cloud', j ? 1 : 2);
  }
  for (const x of [16, 123, 228]) {
    for (let j = 0; j <= 108; j++) {
      const y = Math.round(36 * (1 - Math.sqrt(1 - Math.pow((j - 54) / 54, 2))));
      r(x + j, y, 1, 6, 'ink');
      r(x + j, y + 1, 1, 3, 'beam');
      dot(x + j, y + 1, 'beamLight');
      dot(x + j, y + 4, 'gold');
      if (j % 12 === 0) dot(x + j, y + 3, 'paper');
    }
  }
  r(0, 0, 352, 5, 'ink');
  row(0, 2, 352, 'gold');
  row(0, 3, 352, 'burnt');
  for (const x of [16, 123, 228, 335]) {
    r(x - 4, 3, 9, 53, 'ink');
    r(x - 2, 5, 5, 50, 'beam');
    r(x - 2, 8, 1, 43, 'beamLight');
    for (const y of [6, 12, 39, 47]) {
      r(x - 6, y, 13, 4, 'ink');
      row(x - 5, y + 1, 11, 'gold');
      row(x - 4, y + 2, 9, 'burnt');
    }
    oval(x, 16, 4, 4, 'night');
    oval(x, 16, 2, 2, 'gold');
    dot(x - 1, 15, 'paper');
  }
  for (const [y, h, c] of [
    [50, 10, 'ink'],
    [51, 1, 'chalk'],
    [52, 1, 'gold'],
    [53, 4, 'beam'],
    [56, 1, 'beamLight'],
  ])
    r(0, y, 352, h, c);
  for (let x = 8; x < 352; x += 8) dot(x, 54, 'white');
  for (const x of [39, 105, 141, 210, 246, 313]) {
    const n = rnd(6) + 12;
    r(x, 3, 1, n, 'ink');
    r(x - 3, n + 2, 7, 11, 'ink');
    r(x - 2, n + 3, 5, 8, 'saffron');
    r(x - 1, n + 4, 3, 6, 'paper');
    row(x - 4, n + 2, 9, 'gold');
    row(x - 3, n + 11, 7, 'gold');
    dot(x, n + 13, 'chalk');
  }
}
function leaves(g, x, y, w) {
  const { line, oval, dot, rnd } = g;
  for (let j = 0; j < w; j++) {
    const a = x + rnd(17) - 8,
      b = y - rnd(11);
    line(x, y, a, b, 'forest');
    oval(a, b, 2 + rnd(2), 3, 'forest');
    oval(a - 1, b - 1, 2, 2, rnd(3) ? 'cedar' : 'leaf');
    dot(a - 1, b - 2, 'lime');
    if (j % 5 === 0) {
      oval(a, b, 1, 1, 'peach');
      dot(a, b, 'chalk');
    }
  }
}
function banks(g) {
  const { r, row, line, dot, oval, record } = g;
  for (const x of [13, 339]) {
    r(x - 13, 51, 26, 196, 'ink');
    r(x - 12, 53, 24, 189, 'bank');
    r(x - 10, 56, 20, 187, 'lake');
    for (let i = 0; i < 58; i++) {
      const a = x + g.rnd(15) - 9,
        b = 62 + g.rnd(178);
      row(a, b, 3 + g.rnd(4), g.rnd(4) ? 'pool' : 'aqua');
    }
    for (let i = 0; i < 6; i++) {
      const y = 60 + 33 * i;
      r(x - 9, y, 19, 15, 'ink');
      r(x - 7, y + 2, 15, 11, 'clay');
      line(x - 5, y + 4, x - 5, y + 11, 'sand');
      row(x - 8, y + 3, 17, 'chalk');
      row(x - 6, y + 11, 13, 'burnt');
      leaves(g, x, y + 2, 11);
      record('Raised planter', x - 10, y - 12, 21, 27);
    }
    const side = x === 13 ? 23 : 326;
    r(side, 50, 3, 195, 'ink');
    r(side + 1, 53, 1, 190, 'peach');
    for (let y = 58; y < 242; y += 10) dot(side + 1, y, 'chalk');
  }
  r(0, 238, 352, 18, 'night');
  row(0, 238, 352, 'gold');
  for (let x = 0; x < 352; x += 20) {
    r(x + 1, 240, 19, 9, 'earth');
    r(x + 2, 241, 17, 2, 'clay');
    row(x + 1, 240, 18, 'sand');
    oval(x + 10, 244, 3, 3, 'ink');
    oval(x + 10, 244, 2, 2, 'beam');
    dot(x + 10, 243, 'aqua');
  }
  row(0, 249, 352, 'peach');
  row(0, 250, 352, 'clay');
  row(0, 252, 352, 'burnt');
}
export function roof(ctx, id, mark) {
  const g = colours(ctx, id, mark);
  landscape(g);
  glass(g);
  g.record(gardens[id].district + ' beyond the glass roof', 0, 0, 352, 50);
  g.r(26, 58, 300, 180, 'groove');
  for (let i = 0; i < 135; i++) {
    const [x, y] = xy(i);
    g.r(x - 10, y - 10, 19, 19, g.rnd(4) ? 'flat' : 'plain');
    g.row(x - 9, y - 10, 17, 'rim');
    g.dot(x - 10, y - 10, 'base');
    g.dot(x + 8, y + 8, 'base');
    if (i % 2 === 0) g.dot(x - 8 + g.rnd(15), y + g.rnd(8) - 5, 'rim');
    if ((x + y) % 60 === 4) g.row(x - 5, y + 6, 2, 'base');
    if (i % 15 === 7 || Math.floor(i / 15) === 4) {
      g.row(x - 9, y - 7, 18, 'base');
      g.row(x - 9, y + 6, 18, 'base');
      g.r(x - 7, y - 9, 1, 18, 'base');
      g.r(x + 6, y - 9, 1, 18, 'base');
      for (const k of [-1, 1]) g.dot(x + 6 * k, y - 7, 'rim');
    }
  }
  illumination(ctx, g);
  banks(g);
  frame(g);
}
export function worldAt(n) {
  return valid(n) ? xy(n) : [-30, -30];
}
// Narrow paths of sunset cross the tiles at the angle of the glazing.
// Keeping the stained glass on the still layer leaves game marks legible.
function illumination(ctx, g) {
  const { r, oval, dot, line, polygon, rnd } = g;
  const dark = [1, 4, 7].includes(g.place);
  ctx.save();
  ctx.globalAlpha = dark ? 0.25 : 0.18;
  r(26, 58, 300, 180, 'ink');
  ctx.globalAlpha = dark ? 0.08 : 0.12;
  for (let i = 0; i < 5; i++) {
    const x = i * 85 + 29;
    polygon(
      [
        [x, 58],
        [x + 65, 58],
        [x - 18, 238],
        [x - 83, 238],
      ],
      dark ? 'frost' : 'gold'
    );
    polygon(
      [
        [x, 58],
        [x + 7, 58],
        [x - 76, 238],
        [x - 83, 238],
      ],
      'chalk'
    );
  }
  ctx.globalAlpha = dark ? 0.16 : 0.12;
  for (const n of [58, 60, 63, 228, 233, 236]) {
    r(26, n, 300, n < 80 ? 3 : 4, 'ink');
  }
  for (let i = 0; i < 3; i++) {
    const k = 2 + i * 5;
    for (let j = 0; j < 4; j++) oval(36 + 20 * k, 91, 9 + 4 * j, 6 + 4 * j, 'saffron');
  }
  ctx.globalAlpha = 0.24;
  for (let i = 0; i < 2; i++) r(26 + i * 294, 58, 6, 180, 'ink');
  for (const x of [15, 123, 228, 335]) {
    line(x, 58, x - 67, 229, 'ink', 3);
    line(x + 5, 58, x - 62, 229, 'ink', 1);
  }
  ctx.restore();
  for (let i = 0; i < 56; i++) {
    const x = 28 + rnd(294),
      y = 60 + rnd(172);
    if ((x + (y - 58) / 2) % 85 < 40) dot(x, y, 'rim');
  }
}
function vine(g, x, top, len) {
  const { line, oval, dot, rnd } = g;
  let a = x;
  for (let n = 0; n < len; n += 4) {
    const b = top + n,
      d = a + rnd(5) - 2;
    line(a, b, d, b + 4, 'forest', 2);
    for (const s of [-1, 1]) {
      oval(d + s * 3, b + 2, 3, 2, 'forest');
      oval(d + s * 3, b + 2, 2, 1, s < 0 ? 'cedar' : 'leaf');
      dot(d + s * 4, b + 2, 'pear');
    }
    if (n % 12 === 0) {
      oval(a, b + 4, 2, 2, 'berry');
      oval(a, b + 3, 2, 1, 'pink');
      dot(a, b + 3, 'gold');
    }
    a = d;
  }
}
function frame(g) {
  const { r, row, line, dot, oval, polygon } = g;
  for (const x of [10, 130, 230, 342]) {
    vine(g, x, 4, 17);
    vine(g, x - 7, 4, 9);
  }
  for (const x of [4, 346]) {
    for (let j = 0; j < 6; j++) {
      const y = 251 - j * 6;
      const s = x === 4 ? 1 : -1;
      const end = x + s * (13 + Math.abs(3 - j) * 4);
      line(x, 255, end, y, 'ink', 2);
      polygon(
        [
          [x, 255],
          [end, y - 2],
          [end + s * 5, y + 3],
          [x, 255],
        ],
        'forest'
      );
      line(x, 254, end, y, 'cedar');
      dot(end, y - 2, 'pear');
    }
  }
  for (const x of [77, 176, 275]) {
    r(x - 32, 31, 65, 24, 'ink');
    r(x - 31, 32, 63, 22, 'burnt');
    r(x - 30, 33, 61, 20, 'deep');
    row(x - 28, 32, 57, 'gold');
    row(x - 29, 53, 59, 'peach');
    for (const s of [-1, 1]) {
      const a = x + s * 30;
      r(a - 1, 22, 3, 11, 'ink');
      r(a, 22, 1, 11, 'sand');
      oval(a, 42, 3, 4, 'night');
      oval(a, 42, 2, 3, 'gold');
      dot(a - 1, 41, 'paper');
      for (const y of [33, 52]) dot(a, y, 'gold');
    }
    g.record('Brass word plate', x - 32, 31, 65, 24);
  }
}
