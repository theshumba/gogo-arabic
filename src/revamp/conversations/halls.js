// A seat by the canal, the shaded lectern, a ring and a lesson.
// Coordinates are native pixels. The study records the same placements the game draws.
import { tools, inks, ornament } from '../life/pixels.js';
import { draw, outfit } from '../character/tailor.js';
export const width = 224,
  height = 100;
const {
  ink,
  edge,
  oak,
  sand,
  limestone,
  cream,
  glint,
  gold,
  rust,
  red,
  violet,
  night,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  plum,
  shade,
  blush,
  deepShade,
  ray,
  linen,
  ochre,
} = inks;
const tones = {
  DEB: [plum, red, blush],
  TEA: [jade, sea, water],
  TAL: [edge, rust, gold],
  MED: [pine, leaf, lime],
};
function arch(t, x, late, phase) {
  const { r, dot, oval, line } = t;
  for (let y = 0; y < 41; y++) {
    const n = Math.max(0, 14 - y);
    for (const [d, c] of [
      [0, ink],
      [1, ochre],
      [2, gold],
      [3, jade],
      [4, late ? (y < 19 ? night : violet) : y < 20 ? air : cream],
    ])
      if (y >= d) r(x + n + d, 3 + y, 39 - 2 * (n + d), 1, c);
  }
  if (x < 112) oval(x + 19, 16, 4, 4, late ? cream : glint);
  if (late) {
    for (let j = 0; j < 5; j++) dot(x + 9 + 4 * j, 18 - (j % 3) * 3, j === phase ? gold : air);
  } else {
    r(x + 16, 22, 16, 1, glint);
    r(x + 19, 21, 7, 1, glint);
  }
  for (let j = 0; j < 4; j++) {
    const a = x + 4 + 8 * j,
      b = 24 + ((j * 3 + x) % 8);
    r(a, b, 7, 41 - b, late ? plum : sand);
    r(a, b, 7, 2, late ? violet : glint);
    r(a + 4, b + 4, 1, 3, late ? gold : oak);
  }
  for (const a of [x + 12, x + 27]) {
    const b = 24 + (a % 6);
    line(a - 1, 41, a, b, edge);
    for (let i = -2; i <= 2; i++) {
      line(a, b, a + 3 * i, b - 4 + i * i, pine);
      line(a, b - 1, a + 3 * i, b - 5 + i * i, late ? jade : leaf);
    }
  }
  r(x, 42, 39, 2, ink);
  r(x + 1, 41, 37, 1, cream);
}
function carpet(t, p) {
  const { r, gem, oval } = t;
  oval(112, 73, 65, 26, deepShade);
  for (const [k, c] of [
    [0, ink],
    [1, p[2]],
    [2, p[0]],
    [5, gold],
    [6, p[0]],
  ]) {
    for (let y = -25 + k; y <= 25 - k; y++) {
      const h = 60 - Math.max(0, Math.abs(y) * 2 - 23 + k) - k;
      r(112 - h, 71 + y, h * 2 + 1, 1, c);
    }
  }
  for (const s of [-1, 1]) {
    for (let k = -4; k <= 4; k++) gem(112 + 7 * k, 71 + s * 22, k % 2 === 0 ? cream : p[2]);
    for (let k = -1; k <= 1; k++) gem(112 + s * 57, 71 + 7 * k, cream);
  }
  oval(112, 71, 32, 15, p[1]);
  oval(112, 71, 29, 13, p[2]);
  oval(112, 71, 27, 12, p[0]);
  for (let i = 0; i < 4; i++)
    for (const s of [-1, 1]) r(112 + s * (24 - i * 3) - 1, 71 - i * 2, 3, 1, gold);
}
function bench(t, x, y, w, items, put) {
  const { box, r, shadow, gem } = t;
  put('Low table', 'table', x, y, w, 18);
  shadow(x, y + 16, w);
  for (const a of [x + 1, x + w - 6]) {
    box(a, y + 7, 5, 11, oak);
    gem(a + 2, y + 11, gold);
  }
  box(x, y, w, 13, edge);
  r(x + 1, y + 1, w - 2, 8, sand);
  r(x + 2, y + 1, w - 4, 1, cream);
  r(x + 1, y + 9, w - 2, 1, ochre);
  for (const [key, a] of items) {
    put(key, 'on table', x + a - 4, y - 3, 9, 9);
    ornament(t, key, x + a, y + 6, jade);
  }
}
function cushion(t, x, y, fill, light) {
  const { r, oval, dot } = t;
  oval(x, y + 1, 11, 5, shade);
  oval(x, y, 10, 5, ink);
  oval(x, y, 9, 4, fill);
  r(x - 6, y + 2, 13, 1, shade);
  r(x - 6, y - 3, 13, 1, light);
  for (const d of [-1, 1]) {
    dot(x + 5 * d, y, gold);
    r(x + 9 * d, y + 2, 2, 2, ochre);
  }
}
function slate(t, x, y, w, tick) {
  const { box, r, dot, gem } = t;
  box(x, y, w, 27, oak);
  box(x + 2, y + 2, w - 4, 22, jade);
  r(x + 3, y + 3, w - 6, 2, pine);
  for (let j = 0; j < 2; j++)
    for (let a = 0; a < 4; a++) {
      const px = x + w - 9 - a * 8,
        py = y + 9 + j * 7;
      r(px - 3, py, 5, 1, cream);
      r(px - 3, py - 2, 1, 2, cream);
      dot(px, py + 2, gold);
      if ((j + a) % 2) r(px + 1, py - 2, 1, 2, cream);
    }
  gem(x + 9, y + 9, tick ? lime : water);
  if (tick) gem(x + 9, y + 16, lime);
  r(x + 4, y + 23, w - 8, 1, ink);
  r(x + 18, y + 23, 5, 1, glint);
}
function cupboard(t, x, put, colour) {
  const { r, box, dot } = t;
  put('Niche of readers', 'shelves', x, 9, 25, 41);
  box(x, 9, 25, 41, edge);
  for (let j = 0; j < 3; j++) {
    const y = 12 + j * 12;
    r(x + 2, y, 21, 10, ink);
    for (let i = 0; i < 5; i++) {
      const a = x + 3 + 4 * i;
      const h = 5 + ((i * x + j * 7) % 5);
      r(a, y + 10 - h, 3, h, [red, colour, linen, ochre, jade][(j + i) % 5]);
      r(a, y + 11 - h, 3, 1, sand);
      dot(a + 1, y + 8, cream);
    }
    r(x + 1, y + 10, 23, 1, ochre);
  }
}
function datePalm(t, x, h) {
  const { r, line, dot } = t;
  for (let y = h; y < 47; y++) {
    const a = x + Math.floor((y - h) / 10);
    r(a - 3, y, 7, 1, ink);
    r(a - 2, y, 5, 1, y % 5 === 0 ? edge : oak);
    r(a - 2, y, 2, 1, y % 5 === 0 ? ochre : sand);
  }
  for (const d of [1, -1])
    for (const j of [0, 1, 2, 3]) {
      const w = [6, 15, 20, 13][j],
        b = [-13, -8, 0, 6][j];
      for (let a = 0; a <= w; a++) {
        const y = h + Math.floor((a * b) / w - Math.sin((a * Math.PI) / w) * 4),
          v = x + d * a;
        r(v, y, 1, 5 + (a % 3), pine);
        r(v, y, 1, 3, leaf);
        dot(v, y, green);
        if (a % 3 === 2) line(v, y, v + d, y + 2, lime);
      }
    }
  for (let a = 0; a < 4; a++) r(x + a * 2 - 4, h + 6 + (a % 2), 2, 3, ochre);
}
export function scene(
  g,
  {
    kind = 'DEB',
    phase = 0,
    second = false,
    speaker = -1,
    host = 0,
    visitor = 3,
    avatar = outfit(2),
    item = 'Book',
    put = () => {},
  } = {}
) {
  const t = tools(g),
    { r, box, line, dot, gem, oval, tile, shadow } = t,
    p = tones[kind];
  const late = kind === 'DEB',
    outside = kind === 'MED';
  r(0, 0, width, height, sand);
  for (let i = 0; i < 7; i++)
    for (let j = -1; j < 14; j++) {
      const x = j * 16 + 8 * (i % 2),
        y = 40 + i * 10;
      r(x, y, 15, 9, (i + j) % 3 ? linen : limestone);
      r(x, y, 15, 1, cream);
      if ((i + j) % 3 === 0) r(x + 6, y + 4, 3, 1, sand);
    }
  if (!outside) {
    r(0, 0, width, 46, oak);
    r(0, 1, width, 41, linen);
    tile(0, 1, width, 7, 2, p[0], p[2]);
    tile(0, 36, width, 7, 1, p[0], p[2]);
    r(0, 43, width, 1, edge);
    r(0, 46, width, 2, shade);
    for (const x of [32, 153]) {
      put('Garden arch', 'window', x, 3, 39, 41);
      arch(t, x, late, phase);
      if (!late) for (let y = 0; y < 48; y++) r(x + 4 + Math.floor(y / 2), 46 + y, 31, 1, ray);
    }
    for (const x of [77, 146]) {
      put('Suspended reading light', 'lamp', x - 3, 0, 7, 23);
      r(x, 0, 1, 14, ink);
      box(x - 3, 13, 7, 9, edge);
      r(x - 1, 15, 3, 5, phase === 2 ? cream : gold);
      dot(x, 22, gold);
      t.aureole(x, 17, 10, gold);
    }
    for (const x of [4, 195]) {
      cupboard(t, x, put, p[1]);
      bench(
        t,
        x - 1,
        46,
        28,
        [
          ['Teacup', 7],
          ['Teapot', 18],
        ],
        put
      );
    }
    carpet(t, p);
    put('Woven octagon', 'carpet', 52, 46, 121, 51);
    if (kind === 'TEA') {
      put('Lesson slate', 'board', 85, 8, 54, 27);
      slate(t, 85, 8, 54, second);
    } else {
      put('Canopy', 'frieze', 85, 5, 54, 31);
      for (let i = 0; i < 7; i++) {
        const x = 85 + 8 * i,
          h = kind === 'TAL' ? 11 - Math.abs(3 - i) * 2 : 19 - Math.abs(3 - i) * 4;
        r(x, 5, 6, h, ink);
        r(x, 5, 6, h - 1, p[0]);
        r(x + 1, h + 2, 4, 1, gold);
        gem(x + 3, h - 2, p[2]);
        r(x + 3, h + 5, 1, 3, ochre);
      }
    }
  } else {
    r(0, 0, width, 38, air);
    r(0, 12, width, 21, cream);
    for (let j = 0; j < 14; j++) {
      const x = j * 16,
        y = 14 + ((j * 7) % 11);
      r(x, y, 17, 24, ochre);
      r(x, y, 15, 22, sand);
      r(x, y, 17, 2, linen);
      r(x + 8, y + 6, 3, 4, oak);
    }
    r(0, 30, width, 11, leaf);
    r(0, 35, width, 5, pine);
    for (let j = 0; j < 32; j++) {
      const x = j * 7,
        y = 30 + ((j * 5) % 6);
      oval(x, y, 5, 3, green);
      r(x - 1, y - 3, 3, 1, lime);
      gem(x + 2, y, gold);
    }
    r(0, 40, width, 7, edge);
    r(0, 40, width, 4, limestone);
    r(0, 40, width, 1, cream);
    for (const x of [21, 199]) {
      put('Date palm', 'tree', x - 20, 0, 41, 48);
      datePalm(t, x, 16);
    }
    put('Stone canal', 'water', 95, 32, 34, 68);
    r(95, 32, 34, 68, oak);
    r(96, 32, 32, 68, limestone);
    r(99, 32, 26, 68, jade);
    r(101, 34, 22, 66, sea);
    for (let j = 0; j < 9; j++) {
      const y = 33 + j * 8 + ((phase * 2) % 8);
      r(102 + (j % 3) * 5, y, 6, 1, water);
      dot(104 + (j % 3) * 5, y + 1, cream);
    }
    put('Footbridge', 'bridge', 85, 58, 54, 31);
    shadow(85, 87, 54);
    box(85, 58, 54, 29, oak);
    for (let x = 87; x < 136; x += 5) {
      r(x, 59, 4, 25, ochre);
      r(x, 59, 1, 24, sand);
      dot(x + 2, 81, ink);
    }
    for (const y of [57, 84]) {
      box(84, y, 56, 4, edge);
      for (const x of [84, 135]) box(x, y - 4, 5, 9, oak);
    }
    for (const x of [10, 170])
      bench(
        t,
        x,
        49,
        42,
        [
          ['Scroll', 8],
          ['Ink pot', 20],
          ['Letter', 32],
        ],
        put
      );
    for (const x of [29, 173]) {
      r(x, 80, 24, 11, rust);
      tile(x + 1, 81, 22, 9, 2, red, gold);
      put('Note mat', 'rug', x, 80, 24, 11);
    }
  }
  function person(x, y, n, role, face = 'down', side = -2) {
    const active = side === speaker;
    put(role, 'person', x - 8, y - 23, 16, 24);
    oval(x, y, 8, 2, deepShade);
    const dress = n === null ? avatar : outfit(n);
    draw(
      g,
      { ...dress, gesture: active ? 15 : 0 },
      x - 8,
      y - 23,
      face,
      0,
      active ? 'emote' : 'idle',
      phase
    );
    if (active) {
      if (side === 2) {
        put('Your turn', 'marker', x - 18, y - 17, 5, 9);
        for (let i = 0; i < 5; i++) {
          r(x - 18 + i, y - 17 + i, 1, 9 - i * 2, ink);
          if (i === 1 || i === 2) r(x - 18 + i, y - 16 + i, 1, 7 - i * 2, gold);
        }
      } else {
        const a = x + (kind === 'TAL' ? 0 : x < 112 ? -5 : 5),
          b = y - 34 + (phase % 2);
        put('Speaking', 'marker', a - 6, b, 13, 9);
        r(a - 5, b, 11, 7, ink);
        r(a - 6, b + 1, 13, 5, ink);
        r(a - 5, b + 1, 11, 5, glint);
        for (let j = 0; j < 3; j++) r(a - 3 + j * 3, b + 3, 2, 1, phase === j ? rust : ink);
        r(a - 1, b + 6, 3, 2, ink);
        dot(a, b + 6, glint);
        dot(a, b + 8, ink);
      }
    }
  }
  function seat(x, y, col = p[1]) {
    put('Embroidered cushion', 'seat', x - 10, y - 5, 21, 11);
    cushion(t, x, y, col, cream);
  }
  const pair = second && kind === 'DEB' ? [visitor, host] : [host, visitor];
  if (outside) {
    person(70, 70, host, 'First neighbour', 'right', 0);
    person(154, 70, visitor, 'Second neighbour', 'left', 1);
    person(112, 76, null, 'Interpreter', 'down', 2);
  } else if (kind === 'DEB') {
    for (const [x, y] of [
      [78, 53],
      [112, 48],
      [146, 53],
      [62, 71],
      [162, 71],
      [81, 87],
      [143, 87],
      [112, 91],
    ])
      seat(x, y, x === 112 ? jade : rust);
    person(112, 46, 5, 'Ghaydaa');
    person(78, 51, 1, 'Listener');
    person(146, 51, 6, 'Scribe');
    person(62, 69, pair[0], 'First speaker', 'right', second ? 1 : 0);
    person(162, 69, pair[1], 'Second speaker', 'left', second ? 0 : 1);
    bench(t, 100, 56, 25, [], put);
    if (item === 'Clay nail') {
      put(item, 'evidence', 108, 56, 9, 7);
      line(109, 62, 115, 57, ink);
      line(110, 62, 115, 58, rust);
      line(113, 56, 117, 60, edge);
      line(113, 55, 117, 59, blush);
    } else {
      put(item, 'evidence', 108, 54, 9, 9);
      ornament(t, item, 112, 63, jade);
    }
    person(112, 92, null, 'Your cushion', 'up', 2);
  } else if (kind === 'TEA') {
    seat(112, 90);
    seat(65, 69);
    seat(159, 69);
    person(65, 66, host, 'Pupil', 'right', 0);
    person(159, 66, visitor, 'Partner', 'left', 1);
    bench(
      t,
      89,
      48,
      46,
      [
        ['Book', 10],
        ['Ink pot', 23],
        ['Letter', 36],
      ],
      put
    );
    person(112, 88, null, 'Teacher', 'up', 2);
  } else {
    seat(112, 86);
    seat(78, 83);
    seat(146, 83);
    person(78, 81, 4, 'Listener', 'up');
    person(146, 81, 5, 'Note taker', 'up');
    for (const [x, n, i] of [
      [88, host, 0],
      [136, visitor, 1],
    ]) {
      person(x, 46, n, i ? 'Second speaker' : 'First speaker', 'down', i);
      bench(
        t,
        x - 15,
        44,
        31,
        [
          [i ? 'Scroll' : 'Book', 9],
          [i ? 'Teacup' : 'Ink pot', 22],
        ],
        put
      );
      if (i === Number(second)) {
        r(x - 5, 54, 11, 7, jade);
        gem(x, 57, gold);
      }
    }
    person(112, 84, null, 'Visitor', 'up', 2);
  }
}
