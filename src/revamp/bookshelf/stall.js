// One native pixel grid. The stall moves with the reader. Each window opens
// on the world that lent the book. Every small prop has a surface beneath it.
import { tools, inks, ornament } from '../life/pixels.js';
import { draw, outfit } from '../character/tailor.js';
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
  violet,
  night,
  charcoal,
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
export const width = 224,
  height = 112;
const trim = [jade, red, plum, pine, rust, charcoal, sea, violet, red];
const volumes = [red, jade, rust, sea, oak, violet, plum, leaf];
function windowLight(t, nightfall, location, phase, put) {
  const { r, dot, oval, line } = t;
  put('The lending window', 'arch', 73, 1, 78, 51);
  for (let j = 0; j < 48; j++) {
    const n = Math.max(0, Math.ceil(23 - j * 1.4));
    for (const [d, c] of [
      [0, ink],
      [1, ochre],
      [3, gold],
      [4, edge],
      [
        6,
        nightfall
          ? j > 21
            ? plum
            : j > 12
              ? violet
              : night
          : j > 21
            ? cream
            : j > 15
              ? water
              : air,
      ],
    ]) {
      if (j >= d) r(73 + n + d, j + 1, 78 - 2 * (n + d), 1, c);
    }
  }
  oval(102, 17, 5, 5, nightfall ? linen : glint);
  if (nightfall) {
    oval(104, 15, 4, 4, violet);
    for (let j = 0; j < 6; j++)
      dot(92 + j * 8, 10 + ((j * 7) % 11), j % 4 === phase ? gold : cream);
  } else {
    r(113 + phase, 17, 14, 2, glint);
    r(116 + phase, 15, 6, 2, glint);
    r(82, 23, 14, 1, cream);
  }
  if ([4, 5, 6].includes(location)) {
    for (const [x, y, z] of [
      [101, 22, violet],
      [122, 18, charcoal],
      [134, 25, edge],
      [96, 31, stone],
    ]) {
      for (let j = 0; j < 21; j++) {
        const a = Math.min(j, Math.min(x - 79, 144 - x));
        r(x - a, y + j, 2 * a, 1, z);
        r(x - a, y + j, a, 1, j < 4 && location === 5 ? glint : sand);
      }
    }
    r(79, 40, 66, 8, location === 6 ? sea : sand);
    for (let x = 0; x < 6; x++)
      r(81 + 10 * x + ((phase + x) % 3), 42 + (x % 4), 6, 1, location === 6 ? air : ochre);
  } else {
    for (let j = 0; j < 6; j++) {
      const a = 79 + j * 11,
        b = 25 + ((7 * j + location * 5) % 10);
      r(a, b, 11, 48 - b, nightfall ? night : ochre);
      r(a, b, 9, 48 - b, nightfall ? charcoal : sand);
      r(a, b, 11, 1, nightfall ? plum : glint);
      if (j % 2 === 0) oval(a + 5, b, 4, 4, nightfall ? violet : trim[location]);
      r(a + 2, b + 3, 3, 5, nightfall ? gold : edge);
    }
    for (const [x, y] of [
      [91, 29],
      [128, 23],
    ]) {
      line(x + 2, 47, x, y, dark);
      line(x + 1, 47, x - 1, y, oak);
      for (let j = -3; j <= 3; j++) {
        const a = x + j * 4,
          b = y - 8 + j * j;
        line(x, y, a, b, pine);
        line(x, y + 1, a, b + 1, nightfall ? jade : leaf);
        if (Math.abs(j) > 1) line(a, b, a + Math.sign(j), b + 3, nightfall ? jade : green);
      }
    }
  }
  // Sill, rails and sun through the recess.
  for (let j = 0; j < 9; j++) r(79 + j * 8, 42, 2, 6, dark);
  r(79, 41, 66, 2, edge);
  r(79, 41, 66, 1, sand);
  r(71, 48, 82, 4, dark);
  r(71, 48, 82, 2, linen);
  if (!nightfall) for (let j = 0; j < 57; j++) r(78 + Math.floor(j * 0.47), 52 + j, 67, 1, ray);
}
function bookcase(t, x, location, colour, finished, put) {
  const { r, box, gem, dot } = t;
  put('The long shelf', 'cupboard', x, 5, 58, 52);
  box(x, 5, 58, 52, oak);
  r(x + 2, 9, 54, 43, edge);
  for (let k = 0; k < 3; k++) {
    const y = 21 + 13 * k;
    r(x + 4, y - 11, 50, 11, dark);
    for (let j = 0; j < 12; j++) {
      const a = x + 5 + j * 4,
        b = j * 3 + x + location + k * 7,
        h = 7 + (b % 5);
      const c = volumes[b % volumes.length];
      if (j >= 9 && k === 1) continue;
      r(a, y - h, 3, h, c);
      r(a, y - h, 1, h, shade);
      r(a, y - h + 1, 3, 1, b % 2 ? linen : gold);
      if (j % 3 === 0) r(a, y - 3, 3, 1, glint);
      if (b % 4 === 0) dot(a + 1, y - 5, glint);
    }
    if (k === 1) ornament(t, 'Leaf pot', x + 47, y, colour);
    r(x + 3, y, 52, 1, sand);
    r(x + 4, y + 1, 50, 1, ink);
    for (let i = 0; i < Math.min(12, finished - 12 * k); i++) {
      r(x + 6 + 4 * i, y - 4, 2, 4, gold);
      dot(x + 6 + 4 * i, y - 4, glint);
    }
  }
  box(x - 1, 2, 60, 6, colour);
  for (let j = 0; j < 7; j++) gem(x + 5 + j * 8, 5, gold);
  for (let j = 0; j < 3; j++) {
    box(x + 3 + j * 17, 49, 17, 6, ochre);
    r(x + 10 + j * 17, 52, 3, 1, ink);
  }
}
function table(t, put, x, y, w, colour, items) {
  const { r, box, shadow, gem } = t;
  put('Cedar reading desk', 'surface', x, y, w, 21);
  shadow(x, y + 19, w);
  for (let j of [2, w - 7]) box(x + j, y + 10, 5, 11, oak);
  box(x + 1, y + 5, w - 2, 12, edge);
  r(x + 3, y + 13, w - 6, 2, ochre);
  box(x, y, w, 12, sand);
  r(x + 6, y + 1, w - 12, 9, colour);
  r(x + 7, y + 2, w - 14, 1, gold);
  for (const j of [4, w - 5]) gem(x + j, y + 6, cream);
  for (const [j, key] of items) {
    put(key, 'desk detail', x + j - 4, y, 9, 9);
    ornament(t, key, x + j, y + 9, key === 'Leaf pot' ? rust : colour);
  }
}
function light(t, x, phase, put) {
  const { r, box, gem, aureole } = t;
  put('Brass lamp', 'hanging lamp', x - 4, 0, 9, 24);
  r(x, 0, 1, 13, ink);
  gem(x, 10, gold);
  box(x - 4, 13, 9, 9, edge);
  r(x - 2, 14, 5, 7, gold);
  r(x - 1, 15, 3, 4 + (phase % 2), glint);
  gem(x, 23, gold);
  aureole(x, 17, 13, gold);
}
function carpet(t, x, y, w, h, c) {
  const { r, box, tile, gem } = t;
  box(x, y, w, h, c);
  tile(x + 2, y + 2, w - 4, h - 4, 0, c, gold);
  r(x + 6, y + 6, w - 12, h - 12, dark);
  r(x + 7, y + 7, w - 14, h - 14, c);
  for (let j = 0; j < w - 21; j += 8) for (const b of [10, h - 11]) gem(x + 11 + j, y + b, gold);
  for (let j = 0; j < h - 1; j += 3)
    for (const a of [-2, w]) r(x + a, y + j, 2, 1, j % 2 ? gold : ink);
}
function chest(t, x, y, w, put, open) {
  const { r, box, shadow, gem } = t;
  put('Three drawers', 'catalogue', x, y, w, 24);
  shadow(x, y + 22, w);
  box(x, y, w, 23, edge);
  box(x - 1, y - 1, w + 2, 7, ochre);
  for (let j = 0; j < 3; j++) {
    const a = x + 2 + j * 14;
    box(a, y + 6, 14, 15, oak);
    r(a + 2, y + 8, 10, 7, sand);
    r(a + 3, y + 9, 8, 4, linen);
    r(a + 5, y + 11, 4, 1, edge);
    r(a + 5, y + 16, 4, 2, dark);
    if (open === j) {
      put('A hidden edition', 'drawer', a - 1, y + 7, 16, 24);
      box(a - 1, y + 7, 16, 24, dark);
      for (let k = 0; k < 3; k++) {
        box(a + 1, y + 9 + k * 4, 12, 7, [plum, jade, red][k]);
        r(a + 4, y + 11 + 4 * k, 7, 2, glint);
      }
      box(a - 1, y + 22, 16, 9, ochre);
      gem(a + 7, y + 26, gold);
    }
  }
  ornament(t, 'Scroll', x + 12, y + 3);
  ornament(t, 'Ink pot', x + 33, y + 3);
}
export function stall(
  g,
  {
    phase = 0,
    location = 0,
    stage = 'offer',
    avatar = outfit(0),
    finished = 0,
    open = -1,
    host = 1,
    volume = 'Book',
    put = () => {},
  } = {}
) {
  const t = tools(g),
    { r, dot, box, tile, oval, gem } = t;
  const circle = stage === 'circle',
    late = circle || stage === 'find',
    c = circle ? plum : trim[location];
  r(0, 0, width, height, oak);
  for (let i = 0; i < 8; i++)
    for (let j = -1; j < 15; j++) {
      const x = 16 * j + (i % 2) * 8,
        y = 48 + i * 8;
      r(x, y, 15, 7, late ? ochre : linen);
      r(x, y, 15, 1, late ? sand : cream);
      if ((i + j) % 3 === 0) r(x + 4, y + 4, 6, 1, late ? oak : limestone);
    }
  r(0, 2, width, 45, late ? violet : limestone);
  tile(0, 0, width, 8, 5, c, gold);
  tile(0, 36, width, 9, 2, edge, sand);
  r(0, 45, width, 2, ink);
  r(0, 47, width, 3, shade);
  windowLight(t, late, location, phase, put);
  for (const x of [5, 161])
    bookcase(t, x, location, c, Math.max(0, finished - (x === 5 ? 0 : 36)), put);
  const person = (x, y, fit, face, label, active = false) => {
    put(label, 'person', x - 8, y - 23, 16, 24);
    oval(x, y, 8, 2, deepShade);
    draw(
      g,
      active ? { ...fit, gesture: 15 } : fit,
      x - 8,
      y - 23,
      face,
      0,
      active ? 'emote' : 'idle',
      phase
    );
  };
  if (circle) {
    carpet(t, 47, 53, 130, 54, c);
    put('Circle carpet', 'rug', 47, 53, 130, 54);
    for (const [x, y, n, dir, label] of [
      [78, 75, 5, 'right', 'First reader'],
      [146, 75, 4, 'left', 'Second reader'],
      [112, 58, host, 'down', 'The host'],
      [112, 100, null, 'up', 'Your cushion'],
      [54, 98, 6, 'right', 'Waiting to read'],
      [170, 98, 3, 'left', 'Layla at the door'],
    ]) {
      box(x - 9, y - 3, 19, 9, red);
      person(x, y, n === null ? avatar : outfit(n), dir, label, x === 112 && n !== null);
    }
    table(t, put, 90, 60, 45, jade, [
      [11, 'Letter'],
      [23, volume],
      [34, 'Teacup'],
    ]);
    for (const x of [6, 187])
      table(t, put, x, 66, 31, rust, [
        [10, 'Teapot'],
        [21, 'Teacup'],
      ]);
  } else {
    carpet(t, 69, 52, 86, 55, c);
    put('Bookstall runner', 'rug', 69, 52, 86, 55);
    for (let k = 0; k < 8; k++) gem(84 + k * 8, 88, cream);
    person(112, 58, outfit(host), 'down', 'Keeper of this shelf', stage === 'offer');
    table(t, put, 81, 57, 62, c, [
      [11, 'Ink pot'],
      [23, 'Letter'],
      [35, volume],
      [50, 'Lantern'],
    ]);
    chest(t, 8, 68, 46, put, open);
    table(t, put, 170, 63, 42, c, [
      [10, 'Leaf pot'],
      [21, 'Scroll'],
      [32, 'Book'],
    ]);
    person(191, 101, outfit(6), 'up', 'Copyist');
    person(
      stage === 'find' ? 60 : 112,
      stage === 'find' ? 105 : 99,
      avatar,
      stage === 'find' ? 'left' : 'up',
      'You'
    );
    if (stage === 'find') {
      if (open >= 0) {
        const centre = 17 + 14 * open;
        for (let j = 0; j < 4; j++) {
          r(centre - 4 + j, 59 + j, 9 - 2 * j, 1, ink);
          r(centre - 3 + j, 59 + j, 7 - 2 * j, 1, gold);
        }
        dot(centre, 63, ink);
      }
    } else {
      person(59, 64, outfit(4), 'right', 'Returning a book');
    }
  }
  for (const x of [68, 155]) light(t, x, phase, put);
  if (!late) for (let i = 0; i < 11; i++) dot(88 + ((13 * i + phase) % 47), 18 + 5 * i, glint);
}
