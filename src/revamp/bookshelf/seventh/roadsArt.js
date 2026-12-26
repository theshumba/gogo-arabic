// Illumination for Basma's volume. Two 48 by 40 paintings inside the
// old sewn leaves. The line of little progress diamonds stays uncovered.
import { tools, inks } from '../../life/pixels.js';

const {
  ink,
  edge,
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
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  plum,
  shade,
  blush,
  deepShade,
  linen,
  air,
  light,
  stone,
  limestone,
  dark,
} = inks;
export const views = {
  Wax: ['An open road between two old gate stones', 'The Wax House beside the almond orchard'],
  Handle: ['Palm leaves drying above the box', 'An old woven fan with a split tip'],
  Ink: ['Four piles of trimmed paper', 'The ink with a sharp point of light'],
  Delivery: ['Water for the north gate', 'The journey back at sunset'],
};
function miniature(g, left, top) {
  const t = tools(g);
  // The edges of the gilded frame crop the skyline.
  function dot(x, y, c) {
    if (x >= 0 && y >= 0 && x < 48 && y < 40) t.dot(x + left, y + top, c);
  }
  function r(x, y, w, h, c) {
    const a = Math.max(0, x),
      b = Math.max(0, y);
    t.r(left + a, top + b, Math.min(48, x + w) - a, Math.min(40, y + h) - b, c);
  }
  function oval(x, y, w, h, tone) {
    for (let dy = -h; dy <= h; dy++) {
      const d = Math.round(w * Math.sqrt(1 - (dy * dy) / (h * h)));
      r(x - d, y + dy, 2 * d + 1, 1, tone);
    }
  }
  function l(x, y, a, b, c) {
    const d = Math.max(Math.abs(a - x), Math.abs(b - y), 1);
    for (let q = 0; q <= d; q++)
      dot(Math.round(x + ((a - x) * q) / d), Math.round(y + ((b - y) * q) / d), c);
  }
  function sky(lightest, horizon, near, base) {
    r(0, 0, 48, 40, lightest);
    r(0, 9, 48, 9, horizon);
    for (let x = 0; x < 48; x++) {
      const s = Math.floor(13 + 2 * Math.sin(x / 4) + Math.sin(x / 6));
      r(x, s, 1, 24 - s, near);
      const f = Math.floor(19 + 2 * Math.cos((x + 5) / 5));
      r(x, f, 1, 27, base);
    }
  }
  function dune(x, y, w, c) {
    for (let i = 0; i < w; i++)
      r(x + i, y - Math.floor((Math.sin((i / w) * Math.PI) * w) / 6), 1, 5, c);
  }
  function palm(x, y, height, tilt = 1) {
    const a = x + tilt * 3,
      b = y - height;
    oval(x, y, 5, 1, deepShade);
    for (let j = 0; j < height; j++) {
      const u = x + tilt * Math.round((3 * j * j) / (height * height));
      r(u - 1, y - j, 3, 1, edge);
      dot(u - 1, y - j, j % 3 ? sand : ochre);
      if (j % 3 === 0) r(u, y - j, 2, 1, oak);
    }
    for (const dir of [-1, 1])
      for (const [w, dy, z] of [
        [7, -4, green],
        [11, 0, leaf],
        [7, 6, jade],
      ]) {
        for (let i = 0; i <= w; i++) {
          const v = Math.round(b + (dy * i) / w - 3 * Math.sin((i / w) * Math.PI)),
            u = a + i * dir;
          r(u, v, 1, i === w ? 1 : 2 + (i % 2), pine);
          dot(u, v, z);
          if (i % 3 && i < w - 1) dot(u, v - 1, i < 5 ? lime : green);
        }
      }
    dot(a, b - 2, lime);
    r(a - 3, b + 2, 2, 3, rust);
    dot(a - 3, b + 2, gold);
    dot(a + 2, b + 1, red);
  }
  function southern() {
    sky(water, air, limestone, linen);
    oval(22, 6, 4, 4, light);
    r(1, 7, 10, 1, glint);
    r(9, 6, 5, 1, glint);
    dune(-4, 19, 21, sand);
    dune(29, 17, 24, sand);
    for (let v = 0; v < 23; v++) {
      const x = 23 - Math.floor(v / 2);
      r(x, 17 + v, 3 + v, 1, glint);
      if (v % 3 === 2) r(x + 2, 17 + v, 4, 1, cream);
    }
    for (const x of [12, 29]) {
      const y = x === 12 ? 22 : 24;
      r(x + 1, y + 5, 8, 2, deepShade);
      r(x, y, 6, 6, edge);
      r(x + 1, y + 1, 4, 4, ochre);
      r(x, y, 5, 1, glint);
      r(x + 1, y + 2, 2, 3, limestone);
      dot(x + 2, y + 1, cream);
      r(x - 1, y - 1, 8, 2, stone);
      r(x - 1, y - 1, 7, 1, cream);
    }
    palm(2, 31, 19);
    palm(46, 29, 16, -1);
    for (let j = 0; j < 9; j++) {
      const x = (j * 11) % 47,
        y = 30 + ((j * 17) % 10);
      if (x > 14 && x < 33) continue;
      r(x, y, 3, 1, ochre);
      dot(x, y - 1, limestone);
      l(x + 1, y - 1, x + 2, y - 3, pine);
      dot(x + 1, y - 2, green);
    }
    r(35, 32, 12, 7, red);
    r(36, 32, 2, 7, plum);
    r(44, 32, 1, 7, ochre);
    for (let j = 0; j < 6; j++) r(36 + j * 2, 39, 1, 1, rust);
    r(36, 35, 9, 2, gold);
    r(39, 34, 3, 4, oak);
    dot(40, 35, cream);
  }
  function almond(x, y) {
    r(x - 1, y - 7, 3, 8, dark);
    l(x, y - 1, x - 1, y - 7, ochre);
    for (const [a, b] of [
      [-4, -6],
      [3, -7],
      [0, -10],
    ]) {
      oval(x + a, y + b, 5, 4, pine);
      oval(x + a - 1, y + b - 1, 4, 3, leaf);
      r(x + a - 3, y + b - 4, 4, 2, green);
      dot(x + a, y + b - 4, lime);
      for (const [u, v] of [
        [1, -1],
        [3, 0],
        [-2, -2],
        [-2, 1],
      ]) {
        r(x + a + u, y + b + v, 2, 1, blush);
        dot(x + a + u, y + b + v - 1, glint);
      }
    }
  }
  function wax() {
    sky(air, cream, sand, linen);
    for (let x = -1; x < 50; x += 8) {
      r(x, 8 + (x % 3), 7, 14, sand);
      r(x - 1, 7 + (x % 3), 9, 1, glint);
      r(x + 3, 11 + (x % 3), 2, 5, oak);
    }
    almond(4, 18);
    almond(38, 15);
    almond(46, 17);
    r(0, 17, 48, 16, edge);
    r(0, 18, 48, 12, ochre);
    r(0, 18, 48, 10, sand);
    r(0, 18, 48, 3, shade);
    for (let row = 0; row < 2; row++)
      for (let a = 1; a < 48; a += 4) {
        r(a, 21 + row * 5, 2, 3, cream);
        r(a, 21 + row * 5, 2, 2, dark);
      }
    r(13, 8, 23, 25, edge);
    r(14, 9, 20, 23, linen);
    oval(24, 17, 8, 7, glint);
    r(16, 17, 17, 14, glint);
    oval(24, 18, 7, 7, jade);
    r(17, 18, 15, 14, jade);
    oval(24, 19, 6, 6, night);
    r(18, 19, 13, 14, night);
    r(10, 6, 28, 5, edge);
    r(11, 6, 25, 1, cream);
    r(11, 7, 25, 3, jade);
    for (let a = 12; a < 37; a += 4) {
      r(a, 8, 3, 1, water);
      r(a + 1, 7, 1, 3, gold);
    }
    r(20, 20, 9, 12, oak);
    r(21, 20, 6, 12, ochre);
    r(24, 20, 1, 12, edge);
    dot(25, 26, gold);
    for (let row = 0; row < 3; row++) {
      r(15 - row * 2, 31 + 2 * row, 20 + 4 * row, 2, stone);
      r(15 - row * 2, 31 + 2 * row, 19 + 4 * row, 1, cream);
    }
    r(1, 33, 9, 1, stone);
    r(35, 32, 11, 3, ochre);
    r(34, 31, 13, 2, sand);
    r(34, 31, 12, 1, glint);
    jar(40, 30);
    for (const x of [2, 6, 8, 44, 47]) {
      r(x, 36 + (x % 3), 4, 1, leaf);
      dot(x + 1, 35 + (x % 3), lime);
    }
  }
  function jar(x, y) {
    oval(x + 1, y + 1, 4, 1, deepShade);
    oval(x, y - 3, 3, 4, ink);
    oval(x, y - 3, 2, 3, sea);
    r(x - 2, y - 5, 3, 4, water);
    r(x - 2, y - 3, 5, 1, cream);
    dot(x - 1, y - 5, glint);
    r(x - 2, y - 7, 5, 2, jade);
    r(x - 3, y - 7, 6, 1, light);
  }
  return { l, r, dot, oval, southern, wax, jar, palm, sky, almond };
}

function fanStand({ l, r, dot, oval, sky, palm }, step) {
  sky(air, cream, linen, sand);
  palm(47, 29, 19, -1);
  r(1, 8, 3, 24, dark);
  r(2, 8, 1, 21, ochre);
  r(38, 9, 2, 18, edge);
  for (let i = 0; i < 37; i++) dot(i + 3, 10 + Math.round(Math.sin((i * Math.PI) / 36) * 3), ink);
  for (let a = 0; a < 5; a++) {
    const x = 6 + a * 7,
      y = 12 + Math.floor(Math.sin((a / 4) * Math.PI) * 3) + ((a + step) % 4 === 0 ? 1 : 0);
    l(x, y - 3, x - 1, y + 7, edge);
    oval(x - 1, y + 5, 3, 4, oak);
    oval(x - 1, y + 4, 2, 3, a % 2 ? gold : rust);
    l(x, y + 3, x - 1, y + 6, cream);
    r(x - 1, y + 1, 2, 1, jade);
  }
  r(8, 26, 29, 11, dark);
  r(10, 26, 25, 9, oak);
  for (let a = 0; a < 3; a++) {
    r(9, 26 + a * 3, 26, 1, ochre);
    r(11, 27 + a * 3, 11 + a * 2, 1, shade);
  }
  r(7, 24, 31, 5, ink);
  r(8, 24, 28, 3, sand);
  r(8, 25, 27, 2, edge);
  for (const a of [11, 29]) {
    r(a, 24, 3, 12, jade);
    r(a, 24, 1, 10, sea);
    dot(a + 1, 30, gold);
  }
  r(20, 27, 5, 5, dark);
  r(21, 27, 3, 4, gold);
  dot(22, 29, edge);
  r(3, 37, 40, 1, shade);
  r(6, 37, 33, 1, deepShade);
}
function fan({ l, r, dot, oval }) {
  r(0, 0, 48, 40, night);
  r(0, 27, 48, 13, dark);
  oval(24, 36, 20, 2, deepShade);
  for (const i of [0, 1]) {
    const tone = i ? gold : ochre;
    for (let y = 0; y < 22; y++) {
      const w = Math.round(Math.sin((Math.PI * (y + 1)) / 25) * 16);
      r(23 - w + i, y + 3 - i, w * 2 + 1, 2, tone);
    }
  }
  for (let i = -7; i <= 7; i++) {
    const x = 24 + Math.round(Math.sin(i / 4) * 15),
      y = 3 + Math.round((1 - Math.cos(i / 4)) * 13);
    l(23, 25, x, y, i % 2 ? cream : oak);
  }
  for (let x = -15; x < 16; x++) {
    const d = Math.round((x * x) / 34);
    r(24 + x, 8 + d, 1, 2, x % 2 ? red : rust);
    dot(24 + x, 10 + d, cream);
    r(24 + x, 12 + d, 1, 2, x % 2 ? jade : sea);
    if (Math.abs(x) < 11) dot(24 + x, 16 + d, red);
  }
  r(33, 4, 8, 3, night);
  r(34, 7, 5, 1, night);
  r(35, 8, 3, 2, night);
  r(35, 10, 1, 2, night);
  r(22, 22, 5, 15, edge);
  r(23, 23, 3, 13, sand);
  r(23, 25, 1, 10, cream);
  for (const y of [22, 24, 33]) r(21, y, 7, 2, jade);
  r(21, 22, 7, 1, water);
  dot(24, 28, ink);
  dot(24, 30, ink);
}
function returnRoad({ sky, palm, r, dot, oval, l }, step) {
  sky(violet, blush, rust, plum);
  oval(28, 10, 5, 5, gold);
  oval(27, 9, 4, 4, light);
  for (const y of [8, 11, 14]) r(24 + ((y * 15) % 8), y, 10, 1, y < 10 ? cream : blush);
  for (const x of [2, 7, 13, 35, 40, 44]) {
    const y = 10 + (x % 10);
    r(x, y, 6, 11, plum);
    r(x, y, 6, 1, blush);
    dot(x + 1, y + 3, gold);
  }
  for (let j = 0; j < 24; j++) {
    const a = 28 - Math.round(7 * Math.sin(j / 5)) - Math.floor(j / 3);
    r(a, 16 + j, 2 + Math.floor(j / 2), 1, j < 6 ? sand : rust);
    r(a, 16 + j, 2, 1, blush);
  }
  palm(2, 39, 25);
  palm(47, 35, 23, -1);
  l(0, 29, 11, 23, night);
  r(0, 30, 5, 10, night);
  for (let j = 0; j < 8; j++) dot((step + 7 * j) % 47, 1 + (j % 4), glint);
}
function fountain({ r, dot, oval, almond, jar }, step) {
  r(0, 0, 48, 40, air);
  r(0, 9, 48, 23, sand);
  r(0, 29, 48, 11, linen);
  r(0, 29, 48, 2, ochre);
  for (let x = 0; x < 48; x += 8) r(x, 30, 6, 1, sand);
  for (let i = 0; i < 8; i++) r(i * 7, 10, 3, 18, shade);
  almond(4, 21);
  almond(44, 20);
  oval(24, 33, 17, 4, deepShade);
  for (const [y, w, h, c] of [
    [31, 16, 5, edge],
    [30, 15, 5, ochre],
    [28, 16, 5, light],
    [28, 14, 4, jade],
    [28, 12, 3, sea],
    [27, 10, 2, water],
  ])
    oval(24, y, w, h, c);
  r(22, 17, 4, 12, jade);
  r(22, 17, 2, 11, glint);
  r(24, 17, 1, 9, water);
  for (const d of [-1, 1])
    for (let i = 0; i <= 7; i++) {
      const x = 24 + i * d,
        y = Math.round(17 + 0.4 * i * i - 1.4 * i);
      r(x, y, 1, 3, sea);
      r(x, y, 1, 2, water);
      if ((i + step) % 3 === 0) dot(x, y, glint);
    }
  r(15 + (step % 3), 28, 4, 1, glint);
  r(29 - (step % 3), 29, 4, 1, glint);
  r(34, 34, 12, 4, oak);
  r(34, 34, 12, 1, glint);
  jar(40, 33);
}
function pageStack({ r, dot, l }, step) {
  r(0, 0, 48, 40, oak);
  for (let i = 0; i < 6; i++) r(0, i * 7, 48, 1, edge);
  for (let i = 0; i < 4; i++) {
    let x = 3 + (i % 2) * 22,
      y = 2 + Math.floor(i / 2) * 19;
    r(x + 1, y + 3, 19, 15, deepShade);
    r(x, y + 1, 18, 15, dark);
    for (let j = 0; j < 3; j++) r(x, y + 2 + 2 * j, 17, 13, j % 2 ? ochre : linen);
    r(x, y, 17, 13, cream);
    r(x + 1, y, 15, 12, glint);
    r(x + 2, y + 2, 13, 2, [red, sea, plum, pine][i]);
    for (let a = 0; a < 3; a++) r(x + 3 + (a % 2) * 3, y + 5 + 2 * a, 11 - (a % 2) * 3, 1, stone);
    r(x + 5, y + 1, 2, 16, i === step % 4 ? gold : rust);
    r(x + 4, y + 6, 4, 3, edge);
    dot(x + 5, y + 6, blush);
    l(x + 7, y + 7, x + 9, y + 10, gold);
  }
}
function inkwell({ r, dot, oval, l }, step) {
  r(0, 0, 48, 40, jade);
  r(0, 26, 48, 14, night);
  for (let i = 0; i < 6; i++) r(i * 8, 0, 3, 26, shade);
  r(5, 5, 15, 26, ink);
  r(6, 6, 13, 25, cream);
  r(7, 8, 12, 22, glint);
  for (let j = 0; j < 6; j++) r(8 + (j % 3), 11 + j * 3, 9 - (j % 3), 1, j ? ochre : red);
  oval(25, 35, 18, 3, ink);
  oval(26, 28, 11, 8, ink);
  oval(26, 28, 10, 7, sea);
  r(17, 25, 18, 6, jade);
  r(18, 25, 2, 5, water);
  r(21, 27, 10, 4, shade);
  r(16, 30, 21, 1, gold);
  for (const [y, c] of [
    [22, oak],
    [20, gold],
    [19, cream],
  ])
    oval(26, y, 8, 3, c);
  oval(26, 19, 6, 2, night);
  l(26, 19, 39, 2, ink);
  l(27, 19, 40, 2, linen);
  l(28, 19, 41, 2, ochre);
  for (let i = 0; i < 4; i++) r(32 + i, 12 - i, 2, 1, red);
  dot(19, 25 + (step % 3), glint);
  dot(22, 19, water);
}
export function illustrate(ctx, { key, step = 0, put = () => {} }) {
  const labels = views[key];
  if (!labels) return;
  const pair = {
    Wax: [(m) => m.southern(), (m) => m.wax()],
    Handle: [fanStand, fan],
    Ink: [pageStack, inkwell],
    Delivery: [fountain, returnRoad],
  }[key];
  paintPair(ctx, { step, put }, labels, pair);
}

// The two painted areas measure 48 by 40. Neither can bleed onto the ribbon.
export function paintPair(ctx, { step = 0, put = () => {} }, labels, pair) {
  const { r, tile, gem } = tools(ctx);
  r(94, 14, 56, 58, glint);
  r(103, 67, 39, 1, linen);
  for (const end of [103, 141]) gem(end, 67, jade);
  gem(122, 67, red);
  for (const [i, x] of [27, 98].entries()) {
    if (!i) r(24, 14, 54, 51, glint);
    r(x - 2, 15, 52, 50, red);
    r(x - 1, 16, 50, 48, gold);
    tile(x, 17, 48, 4, 0, jade, cream);
    tile(x, 61, 48, 2, 5, jade, cream);
    pair[i](miniature(ctx, x, 21), step);
    put(labels[i], 'woodcut', x, 21, 48, 40);
  }
}

// A close view on the binding table. The facing leaf is an open window.
// Set the words in live Naskh in the reader below the illustration.
export function inspectLeaf(ctx, { step = 0, put = () => {} } = {}) {
  const { r, line: l, oval: egg, dot: d, box, gem } = tools(ctx);
  const lamp = step === 0,
    tilt = step === 2;
  r(0, 0, 156, 62, lamp ? ink : oak);
  for (let i = 0; i < 10; i++) {
    const y = i * 7;
    r(0, y + 1, 156, 6, i % 2 ? (lamp ? edge : ochre) : lamp ? dark : edge);
    for (let j = 0; j < 9; j++) r((i * 31 + j * 17) % 149, y + (j % 5) + 1, 3 + (j % 4), 1, shade);
  }
  r(0, 0, 156, 4, deepShade);
  if (!lamp) {
    for (let i = 0; i < 55; i++) {
      const x = 5 + Math.floor(i * 0.65);
      r(x, i, 31, 1, inks.ray);
      r(x + 14, i, 2, 1, shade);
      if (i === 6 || i === 37) r(x, i, 31, 2, shade);
    }
  }
  put('Binding board', 'board', 47, 6, 92, 49);
  r(50, 10, 93, 49, deepShade);
  box(47, 6, 92, 49, jade);
  for (const x of [48, 135]) for (const y of [7, 51]) r(x, y, 3, 3, gold);
  for (let side of [-1, 1]) {
    for (let u = 0; u < 42; u++) {
      const x = 92 + side * u;
      const y =
        6 + Math.floor(Math.abs(17 - u) / 5) + (side === 1 && tilt ? Math.floor(-u / 6) : 0);
      r(x, y + 3, 1, 40, edge);
      r(x, y + 2, 1, 39, linen);
      r(x, y, 1, 39, side === -1 ? (lamp ? stone : limestone) : lamp ? sand : glint);
      if (u < 3) r(x, y, 1, 39, u ? ochre : edge);
    }
  }
  for (let i = 0; i < 9; i++) {
    if (i < 2 || i > 6) r(56, 13 + i * 4, 20 + ((i * 7) % 12), 1, lamp ? edge : stone);
    const y = 13 + i * 4;
    if (i >= 3 && i <= 5) continue;
    for (let x = 98; x < 131; x++)
      if ((x * 3 + i) % 13 > 1 && x > 97 + ((i * 5) % 6))
        d(x, y - (tilt ? Math.floor((x - 92) / 6) : 0), lamp ? oak : ochre);
  }
  for (let i = 0; i < 12; i++) {
    gem(91, 11 + i * 3, i % 2 ? green : pine);
    d(90, 11 + i * 3, leaf);
  }
  put('Gate in the margin', 'miniature', 58, 19, 25, 18);
  r(58, 20, 25, 17, lamp ? edge : ochre);
  r(59, 21, 23, 15, lamp ? sand : cream);
  r(60, 21, 21, 2, lamp ? pine : jade);
  for (let x = 61; x < 82; x += 4) d(x, 22, lamp ? sand : gold);
  egg(70, 29, 6, 5, lamp ? edge : oak);
  r(64, 29, 13, 6, lamp ? edge : oak);
  egg(70, 30, 4, 4, ink);
  r(66, 30, 9, 6, ink);
  r(69, 30, 1, 6, oak);
  d(71, 32, gold);
  for (const x of [61, 79]) for (const y of [27, 31]) r(x, y, 1, 2, oak);
  put('Golden fleck above the letter', 'fleck', 105, 20, 17, 12);
  const down = tilt ? -3 : 0;
  l(101, 32 + down, 120, 32 + down, dark);
  l(107, 29 + down, 116, 29 + down, dark);
  l(115, 32 + down, 120, 29 + down, ink);
  l(107, 29 + down, 107, 28 + down, ink);
  l(118, 32 + down, 122, 31 + down, edge);
  if (lamp) {
    r(111, 25, 2, 2, edge);
    d(111, 25, cream);
  }
  if (tilt) {
    l(93, 27, 112, 22, ochre);
    l(95, 26, 112, 21, gold);
    r(110, 20, 4, 4, ochre);
    gem(111, 21, gold);
    d(111, 20, glint);
    for (const [x, y] of [
      [109, 18],
      [114, 19],
      [115, 22],
      [108, 23],
    ])
      d(x, y, sand);
  }
  // Brass table lamp, low and saucer-shaped on the left.
  put('Low oil lamp', 'lamp', 5, 9, 37, 40);
  egg(24, 45, 18, 4, deepShade);
  egg(23, 43, 15, 4, dark);
  egg(23, 42, 14, 3, ochre);
  egg(23, 41, 10, 2, gold);
  r(19, 34, 8, 7, edge);
  r(21, 35, 3, 6, sand);
  egg(17, 31, 8, 7, ink);
  egg(17, 31, 7, 6, ochre);
  egg(17, 30, 5, 4, edge);
  egg(25, 32, 11, 6, dark);
  egg(25, 31, 10, 5, ochre);
  r(16, 31, 18, 2, edge);
  r(18, 34, 14, 1, gold);
  egg(24, 27, 9, 3, edge);
  egg(24, 27, 8, 2, sand);
  egg(24, 27, 6, 1, dark);
  for (let i = 0; i < 10; i++) {
    r(32 + i, 29 - Math.floor(i / 2), 1, 5 - Math.floor(i / 3), oak);
    d(32 + i, 29 - Math.floor(i / 2), gold);
  }
  r(39, 22, 2, 4, ink);
  if (lamp) {
    egg(40, 17, 13, 14, inks.ray);
    egg(40, 17, 9, 10, inks.ray);
    egg(40, 17, 3, 6, rust);
    egg(39, 17, 2, 5, gold);
    r(38, 10, 1, 5, gold);
    egg(39, 18, 1, 3, glint);
    r(21, 30, 5, 1, light);
    d(38, 26, glint);
  }
  put('Sewing needle', 'tool', 136, 21, 18, 23);
  l(136, 46, 151, 24, deepShade);
  l(136, 45, 150, 22, limestone);
  r(149, 20, 2, 3, glint);
  l(150, 21, 146, 13, green);
  l(146, 13, 140, 12, lime);
}
