// Classroom drawn on the same 16 px grid as the people sheet.
// Four sides of the central rug are kept clear for the next errand.
import { inks, swatch, tools, ornament } from '../life/pixels.js';
import { draw } from '../character/tailor.js';
import { frameRect } from '../shell/looks.js';
const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  night,
  stone,
  limestone,
  leaf,
  pine,
  green,
  jade,
  sea,
  water,
  air,
  plum,
  shade,
  deepShade,
  ray,
  linen,
} = inks;
const navy = swatch(13),
  blue = swatch(12);
export const desks = [
  { name: 'Look', x: 161, y: 86, dir: 'up', hit: [85, 0, 151, 87] },
  { name: 'Copy', x: 106, y: 114, dir: 'left', hit: [0, 75, 122, 78] },
  { name: 'Listen', x: 210, y: 114, dir: 'right', hit: [195, 75, 125, 78] },
  { name: 'Deliver', x: 160, y: 146, dir: 'down', hit: [93, 136, 128, 87] },
];
function hall(t) {
  const { r, line, box, tile, place, gem } = t;
  r(0, 0, 320, 224, night);
  r(7, 4, 306, 207, ink);
  r(10, 62, 300, 147, stone);
  for (let j = 0; j < 9; j++)
    for (let i = 0; i < 18; i++) {
      const x = 16 + i * 16,
        y = 63 + 16 * j;
      const hue = (i + j) % 2 ? linen : limestone;
      r(x, y, 15, 15, hue);
      r(x, y, 15, 1, cream);
      r(x + 1, y + 1, 1, 12, ray);
      r(x + 12, y + 11, 2, 1, shade);
      if ((i + 2 * j) % 7 === 0) line(x + 3, y + 7, x + 8, y + 4, shade);
      if (i === 0 || i === 17) {
        tile(x + 1, y + 1, 13, 13, 2, ochre, sand);
        gem(x + 7, y + 7, cream);
      }
    }
  r(16, 61, 288, 8, shade);
  place('Limestone and butter yellow tiles', 'floor', 10, 62, 300, 147);
  r(8, 4, 304, 58, sand);
  tile(10, 8, 300, 21, 0, sand, ray);
  tile(10, 9, 300, 9, 1, blue, sea);
  r(10, 16, 300, 2, cream);
  r(10, 42, 300, 20, edge);
  for (let i = 11; i < 304; i += 8) {
    r(i, 42, 7, 18, oak);
    r(i + 1, 43, 1, 13, ochre);
    r(i + 5, 44, 1, 12, shade);
  }
  box(8, 38, 304, 6, ochre);
  box(7, 1, 306, 9, edge);
  r(8, 4, 304, 1, sand);
  for (const x of [7, 303]) {
    box(x, 4, 10, 208, edge);
    r(x + 2, 8, 2, 198, ochre);
    for (const y of [13, 44, 57, 184, 198]) box(x - 2, y, 14, 6, oak);
  }
  place('Indigo frieze and cedar panelling', 'wall', 8, 2, 304, 60);
  for (const x of [7, 184]) {
    box(x, 203, 129, 11, oak);
    r(x + 2, 206, 125, 2, sand);
    tile(x + 2, 209, 125, 4, 1, edge, ochre);
  }
  for (let i = 0; i < 4; i++) {
    const y = 203 + 5 * i;
    r(136, y, 48, 5, dark);
    r(136, y, 48, 3, ochre);
    r(140, y, 40, 5, rust);
    for (const u of [142, 175]) r(u, y, 2, 3, gold);
  }
  place('Rug at the door', 'step', 136, 203, 48, 20);
  for (let i = 0; i < 4; i++) {
    const a = 4 * i;
    box(88 + a, 73 + a, 144 - a * 2, 83 - a * 2, [navy, jade, cream, sea][i]);
  }
  tile(94, 79, 132, 71, 5, navy, sea);
  box(101, 86, 118, 57, jade);
  for (let i = 0; i < 7; i++) {
    const u = 112 + 16 * i;
    for (const y of [96, 132]) {
      for (let j = -6; j <= 6; j++) r(u + Math.abs(j) - 6, y + j, 13 - 2 * Math.abs(j), 1, sea);
      gem(u, y, air);
    }
    if (i % 2) gem(u, 113, water);
  }
  for (let i = 0; i < 8; i++) {
    const n = 22 - i * 3;
    for (let j = -n; j <= n; j++)
      r(
        160 + (Math.abs(j) - n),
        114 + j,
        (n - Math.abs(j)) * 2 + 1,
        1,
        [ink, cream, red, rust, ochre, gold, cream, jade][i]
      );
  }
  for (const x of [84, 232]) for (let y = 76; y <= 150; y += 3) r(x, y, 4, 1, y % 2 ? linen : sea);
  place('Diamond carpet and four open aisles', 'rug', 84, 73, 152, 83);
}
function day(t, x, late) {
  const { r, box, line, oval, dot, place, gem } = t;
  for (let k = 0; k < 5; k++)
    for (let j = -19 + k; j <= 19 - k; j++) {
      const y = 5 + k + Math.round((Math.abs(j) / (19 - k)) ** 1.55 * 13);
      r(x + j, y, 1, 52 - y, [ink, oak, ochre, cream, late ? navy : sea][k]);
    }
  for (let i = 0; i < 25; i++) r(x - 14 + i, 51, 1, 4, shade);
  r(x - 14, 23, 29, 25, late ? blue : air);
  r(x - 14, 32, 29, 15, late ? plum : glint);
  if (late) {
    gem(x + 6, 21, cream);
    dot(x - 9, 24, glint);
    dot(x + 2, 17, gold);
    oval(x - 4, 25, 3, 3, cream);
    oval(x - 6, 24, 3, 3, blue);
  } else {
    oval(x - 6, 23, 4, 4, gold);
    r(x + 3, 25, 7, 1, glint);
  }
  for (const i of [-14, -6, 0, 7]) {
    const y = 31 + ((i + 22) % 8);
    r(x + i, y, 7, 48 - y, late ? navy : sand);
    r(x + i, y, 6, 1, late ? plum : cream);
    r(x + i + 2, y + 3, 2, 3, late ? gold : oak);
  }
  r(x - 9, 36, 1, 12, oak);
  for (let k = 0; k < 5; k++)
    oval(x - 9 + Math.round(Math.sin(k * 3) * 5), 35 + k, 4, 3, k % 2 ? leaf : green);
  for (const s of [-1, 1]) {
    line(x, 10, x + 12 * s, 21, dark);
    box(x + 16 * s - 4, 21, 9, 30, jade);
    for (let j = 0; j < 5; j++) {
      r(x + 16 * s - 3, 24 + j * 5, 7, 3, sea);
      r(x + 16 * s - 3, 25 + j * 5, 7, 1, water);
    }
  }
  r(x - 13, 21, 26, 1, oak);
  r(x, 10, 1, 40, oak);
  box(x - 21, 46, 42, 6, ochre);
  if (!late) for (let i = 0; i < 30; i++) r(x - 11 + Math.floor(i * 0.5), 52 + i, 20, 1, ray);
  place('Window over the Library roofs', 'window', x - 21, 4, 42, 50);
}
function archive(t, x, done) {
  const { box, r, dot, tile, place } = t;
  box(x, 15, 48, 55, edge);
  tile(x + 3, 18, 42, 9, 7, oak, sand);
  for (let j = 0; j < 3; j++) {
    const y = 27 + j * 12;
    r(x + 2, y, 44, 12, ink);
    for (let i = 0; i < 6; i++) {
      const n = j * 6 + i;
      box(x + 3 + i * 7, y + 1, 7, 10, done[n] ? jade : oak);
      if (done[n]) {
        r(x + 5 + i * 7, y + 4, 3, 4, cream);
        r(x + 5 + i * 7, y + 6, 3, 1, red);
      } else dot(x + 6 + i * 7, y + 5, gold);
    }
  }
  r(x + 1, 65, 46, 2, sand);
  r(x + 1, 70, 48, 4, shade);
  place('Eighteen pigeonholes for finished slips', 'case', x, 15, 48, 55);
}
const borders = [red, blue, jade, plum];
function bench(t, x, y, i, objects, ready) {
  const { r, box, dot, shadow, place, tile, put } = t;
  shadow(x, y + 26, 48, 5);
  box(x + 2, y + 5, 6, 23, edge);
  box(x + 40, y + 5, 6, 23, edge);
  box(x + 5, y + 13, 38, 10, oak);
  tile(x + 8, y + 18, 32, 4, 1, oak, ochre);
  box(x, y, 48, 18, ochre);
  r(x + 1, y + 2, 46, 12, sand);
  for (const a of [2, 34]) {
    r(x + a, y + 5, 12, 1, shade);
    r(x + a + 5, y + 10, 7, 1, ray);
  }
  r(x + 1, y + 14, 46, 1, cream);
  const hue = borders[i];
  box(x + 14, y + 1, 20, 19, hue);
  tile(x + 15, y + 3, 18, 13, 8, hue, ray);
  for (let j = 15; j < 34; j += 3) r(x + j, y + 20, 1, 2, gold);
  for (const a of [3, 43]) dot(x + a, y + 16, gold);
  place(
    ['Slate desk', 'Copying table', 'The listening desk', 'Dispatch table'][i],
    'desk',
    x,
    y,
    48,
    28
  );
  for (const [n, u, v] of objects) put(n, x + u, y + v, hue);
  if (ready) put('Letter', x + 24, y + 15, hue);
}
function board(t, k, n) {
  const { r, box, dot, line, place, oval, gem } = t;
  box(117, 6, 86, 45, oak);
  box(120, 9, 80, 39, dark);
  r(122, 12, 76, 34, pine);
  // Twelve pieces of chalk are clipped at the rail as their words are found.
  for (let i = 0; i < 12; i++) {
    const x = 192 - 6 * i;
    r(x, 40, 4, 4, ink);
    r(x + 1, 41, 2, 2, i < n ? gold : jade);
  }
  for (let i = 0; i < 17; i++) dot(125 + ((13 * i) % 70), 16 + ((7 * i) % 21), shade);
  r(124, 32, 72, 1, sea);
  r(134, 21, 50, 1, jade);
  // A picture on either side, with a single isolated lesson shape in the middle.
  box(128, 21, 12, 9, cream);
  r(134, 21, 1, 9, oak);
  r(136, 24, 3, 1, stone);
  r(130, 25, 2, 1, stone);
  line(184, 30, 191, 17, cream);
  line(186, 26, 190, 17, glint);
  line(184, 24, 189, 18, sand);
  r(182, 29, 5, 1, gold);
  const path = (a, color = cream) => {
    for (let i = 1; i < a.length; i++) {
      const [x, y] = a[i - 1],
        [u, v] = a[i];
      line(160 + x, 31 + y, 160 + u, 31 + v, color);
      line(160 + x, 30 + y, 160 + u, 30 + v, color);
    }
  };
  const round = (x, y, a = 4, b = 3) => {
    oval(160 + x, 31 + y, a, b, glint);
    oval(160 + x, 31 + y, a - 1, b - 2, pine);
  };
  const point = (x, y) => gem(160 + x, 31 + y, gold);
  const under = () =>
    path([
      [3, -4],
      [4, 0],
      [3, 3],
      [-1, 5],
      [-5, 6],
    ]);
  const bowl = () =>
    path([
      [8, -5],
      [9, -2],
      [7, 0],
      [-5, 0],
      [-8, -1],
      [-9, -3],
      [-8, -5],
    ]);
  const hook = () =>
    path([
      [4, -3],
      [4, 0],
      [2, 4],
      [-2, 5],
      [-7, 4],
      [-9, 2],
      [-9, -1],
      [-8, -3],
    ]);
  if (k === 1) {
    r(159, 16, 2, 16, cream);
    dot(158, 16, glint);
  }
  if ([2, 3, 4].includes(k)) {
    bowl();
    if (k === 2) point(0, 4);
    else {
      point(-2, -8);
      point(2, -8);
      if (k === 4) point(0, -12);
    }
  }
  if ([5, 6, 7].includes(k)) {
    path([
      [-6, -6],
      [-4, -8],
      [0, -8],
      [5, -6],
      [8, -6],
      [1, -5],
      [-4, -3],
      [-6, 0],
      [-6, 3],
      [-3, 5],
      [5, 5],
      [9, 4],
    ]);
    if (k !== 6) point(1, k === 5 ? 0 : -12);
  }
  if (k === 8 || k === 9) {
    path([
      [0, -8],
      [3, -5],
      [4, -1],
      [2, 0],
      [-4, 0],
      [-5, -2],
    ]);
    if (k === 9) point(0, -12);
  }
  if (k === 10 || k === 11) {
    under();
    if (k === 11) point(3, -8);
  }
  if (k === 12 || k === 13) {
    path([
      [9, -5],
      [9, -1],
      [7, 0],
      [5, -1],
      [5, -4],
      [5, -1],
      [3, 0],
      [1, -1],
      [1, -4],
      [1, 1],
      [0, 4],
      [-4, 5],
      [-8, 4],
      [-9, 2],
      [-8, -2],
    ]);
    if (k === 13) {
      point(3, -8);
      point(7, -8);
      point(5, -12);
    }
  }
  if (k === 14 || k === 15) {
    path([
      [0, 0],
      [6, -6],
      [9, -6],
      [11, -4],
      [10, -1],
      [8, 0],
      [0, 0],
      [-2, -3],
      [-2, 2],
      [-5, 5],
      [-9, 5],
      [-12, 3],
      [-12, -1],
    ]);
    if (k === 15) point(6, -10);
  }
  if (k === 16 || k === 17) {
    path([
      [-3, -13],
      [-2, -1],
      [3, -6],
      [7, -5],
      [7, -2],
      [5, 0],
      [-6, 0],
    ]);
    if (k === 17) point(4, -10);
  }
  if (k === 18 || k === 19) {
    path([
      [2, -9],
      [-2, -9],
      [-5, -7],
      [-4, -4],
      [-1, -3],
      [5, -5],
      [-2, -3],
      [-6, 0],
      [-6, 3],
      [-3, 5],
      [7, 4],
    ]);
    if (k === 19) point(-1, -13);
  }
  if (k === 20 || k === 21) {
    round(6, -5, 3, 3);
    if (k === 20) {
      path([
        [9, -5],
        [9, -2],
        [7, 0],
        [-5, 0],
        [-8, -1],
        [-9, -3],
        [-8, -5],
      ]);
      point(6, -11);
    } else {
      path([
        [9, -5],
        [9, 0],
        [6, 3],
        [1, 5],
        [-5, 5],
        [-8, 3],
        [-7, -3],
      ]);
      point(4, -11);
      point(8, -11);
    }
  }
  if (k === 22) {
    path([
      [7, -14],
      [8, -1],
      [4, 0],
      [-6, 0],
      [-8, -2],
      [-7, -5],
    ]);
    path([
      [0, -8],
      [-2, -6],
      [1, -5],
      [0, -4],
      [-3, -4],
    ]);
  }
  if (k === 23) {
    path([
      [4, -14],
      [4, 0],
    ]);
    hook();
  }
  if (k === 24) {
    round(3, -3);
    path([
      [0, -3],
      [-4, 0],
      [-3, 6],
    ]);
  }
  if (k === 25) {
    hook();
    point(-2, -5);
  }
  if (k === 26)
    path([
      [2, -10],
      [5, -6],
      [5, -3],
      [2, -1],
      [-3, -1],
      [-4, -4],
      [-2, -7],
      [2, -9],
    ]);
  if (k === 27) {
    round(1, -3, 3, 3);
    under();
  }
  if (k === 28) {
    path([
      [6, -6],
      [3, -7],
      [-1, -4],
      [-1, -2],
      [5, -2],
      [6, 0],
      [3, 2],
      [-5, 2],
      [-8, 0],
      [-7, -4],
    ]);
    point(-2, 6);
    point(2, 6);
  }
  if (k === 29) {
    line(149, 21, 154, 19, gold);
    line(166, 36, 171, 34, gold);
    round(3, -11, 3, 3);
    line(164, 22, 158, 25, glint);
  }
  if (k === 30) round(0, -10, 3, 3);
  if (k === 31)
    path(
      [
        [-6, -9],
        [-6, -5],
        [-4, -4],
        [0, -6],
        [0, -11],
        [0, -6],
        [2, -5],
        [5, -7],
        [5, -12],
      ],
      gold
    );
  if (k === 32) {
    line(156, 19, 164, 16, gold);
    line(156, 22, 164, 19, gold);
  }
  if (k === 33) {
    round(1, -5, 4, 5);
    point(-1, -13);
    point(3, -13);
  }
  if (k === 34)
    path([
      [2, -8],
      [-2, -9],
      [-4, -6],
      [-2, -4],
      [3, -5],
      [-5, -1],
    ]);
  if (k === 35)
    path([
      [5, -14],
      [3, -6],
      [-4, 0],
      [5, 0],
      [2, -5],
      [-6, -13],
    ]);
  if (k === 36) {
    path([
      [-9, -11],
      [-8, 0],
    ]);
    path([
      [0, -6],
      [3, -1],
      [-4, 0],
    ]);
    path([
      [9, -4],
      [9, 1],
      [4, 5],
    ]);
  }
  r(116, 49, 88, 3, edge);
  r(116, 49, 88, 1, sand);
  r(127, 47, 6, 2, glint);
  r(182, 45, 9, 4, limestone);
  place('Lesson slate with twelve chalk places', 'slate', 116, 6, 88, 46);
}
function hamper(t, x, y, num) {
  const { shadow, r, box, place, oval, put } = t;
  shadow(x - 18, y - 1, 37, 5);
  for (let n = -16; n <= 16; n++) {
    const d = Math.floor((n / 8) ** 2);
    r(x + n, y - 15 + d, 1, 15 - d * 2, edge);
    r(x + n, y - 13 + d, 1, 11 - d * 2, n % 3 === 0 ? oak : ochre);
    if (Math.abs(n) < 16) r(x + n, y - 12 + d, 1, 3, oak);
  }
  for (const j of [-7, -5]) r(x - 14, y + j, 29, 1, sand);
  oval(x, y - 13, 18, 4, ink);
  oval(x, y - 13, 16, 3, dark);
  for (let i = 0; i < 4; i++)
    put(
      ['Thread', 'Scroll', 'Letter', 'Ink pot'][i],
      x - 12 + 8 * i,
      y - 12 + (i % 2),
      swatch((num + i) % 20)
    );
  box(x - 17, y - 11, 35, 3, ochre);
  place('Basket of supplies', 'basket', x - 18, y - 22, 37, 26);
}
function lamp(t, x, y, f) {
  const { line, dot, box, place, aureole, r } = t;
  line(x, 4, x, y, dark);
  box(x - 4, y - 1, 9, 4, ochre);
  r(x - 6, y + 3, 13, 1, dark);
  box(x - 4, y + 4, 9, 10, f % 4 === 0 ? sand : gold);
  r(x - 1, y + 5, 3, 7, glint);
  dot(x, y + 14, cream);
  box(x - 3, y + 13, 7, 3, oak);
  aureole(x, y + 8, 16, gold);
  place('Pierced lamp', 'lamp', x - 6, 4, 13, y + 12);
}
function person(g, t, people, name, x, y, row, dir, step = 0, fit) {
  const { oval, place } = t;
  oval(x + 1, y, 8, 3, shade);
  oval(x + 1, y, 5, 2, deepShade);
  const left = x - 8,
    top = y - 22;
  if (fit) draw(g, fit, left, top, dir, step);
  else if (people) {
    const crop = frameRect(row, dir, step);
    g.drawImage(people, crop.x, crop.y, 16, 24, left, top, 16, 24);
  }
  place(name, 'person', left, top, 16, 24);
}
export function school(g, people, s = {}, f = 1) {
  const t = tools(g),
    things = [];
  t.place = (name, kind, x, y, w, h, note = '') =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
  t.put = (name, x, y, hue = jade) => {
    ornament(t, name, x, y, hue);
    t.place(name, 'prop', x - 4, y - 9, 9, 9);
  };
  const { r, box, place, tile, put, shadow } = t;
  const { number = 1, found = 0, ready = [], done = [], late = false, station = 0 } = s;
  hall(t);
  day(t, 91, late);
  day(t, 229, late);
  archive(t, 19, done.slice(0, 18));
  archive(t, 253, done.slice(18));
  board(t, number, found);
  lamp(t, 22, 7, f);
  lamp(t, 297, 7, f);
  person(g, t, people, 'Tasnim', 187, 74, 43, 'left');
  shadow(133, 71, 46, 4);
  box(133, 54, 46, 19, oak);
  box(131, 53, 50, 13, sand);
  tile(136, 66, 40, 6, 7, edge, ochre);
  place('Teacher’s stand', 'desk', 131, 53, 50, 19);
  put('Book', 156, 63, red);
  put('Ink pot', 138, 64, blue);
  put('Scroll', 169, 64);
  for (const x of [62, 255]) {
    box(x - 10, 90, 21, 13, rust);
    tile(x - 8, 92, 17, 8, 1, plum, sand);
  }
  person(g, t, people, 'Hamid', 62, 98, 44, 'down');
  person(g, t, people, 'Wafa', 255, 98, 45, 'down');
  bench(
    t,
    38,
    99,
    1,
    [
      ['Book', 22, 11],
      ['Ink pot', 35, 10],
      ['Scroll', 9, 13],
    ],
    ready[1]
  );
  bench(
    t,
    231,
    99,
    2,
    [
      ['Teacup', 11, 12],
      ['Book', 25, 10],
      ['Letter', 39, 13],
    ],
    ready[2]
  );
  for (const [x, y] of [
    [35, 151],
    [286, 151],
  ]) {
    shadow(x - 6, y + 9, 13, 4);
    box(x - 5, y - 1, 11, 12, oak);
    box(x - 7, y - 3, 15, 5, rust);
    t.sprig(x, y - 2, 10);
    t.sprig(x + 2, y - 2, 7);
    place('Mint border', 'plant', x - 10, y - 17, 21, 29);
  }
  hamper(t, 62, 182, number);
  hamper(t, 258, 182, number + 1);
  person(g, t, people, 'Najwa', 202, 174, 47, 'left');
  bench(
    t,
    136,
    156,
    3,
    [
      ['Loaf', 10, 13],
      ['Letter', 24, 10],
      ['Thread', 39, 11],
    ],
    ready[3]
  );
  if (ready[0]) put('Letter', 147, 65);
  const actor = s.actor ?? desks[station];
  person(g, t, people, 'Pupil', actor.x, actor.y, s.look ?? 0, actor.dir, actor.step, actor.fit);
  const [px, py] = [
    [119, 58],
    [78, 102],
    [241, 102],
    [179, 159],
  ][station];
  for (let n = 0; n <= 4; n++) {
    r(px - 5 + n, py - 10 + n, 11 - n * 2, 2, ink);
    r(px - 4 + n, py - 10 + n, 9 - n * 2, 1, n === 0 ? glint : gold);
  }
  place('Current task', 'marker', px - 5, py - 10, 11, 6);
  return things;
}
