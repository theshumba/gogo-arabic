import { inks, tools, swatch } from '../life/pixels.js';

const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  linen,
  gold,
  rust,
  plum,
  blush,
  glint,
  shade,
  deepShade,
  ray,
  jade,
  sea,
  water,
  night,
} = inks;
// A close view of Haniya's loom by the open side of the tent.
// The first thread of the day is on the right hand spindle.
export const yarns = [
  [swatch(0), plum, blush],
  [swatch(12), swatch(13), water],
  [linen, ochre, cream],
  [jade, swatch(13), sea],
];
export const spools = [
  [276, 45],
  [276, 91],
  [276, 137],
  [276, 183],
];
export function dayAt(x, y) {
  return x < 59 || x >= 210 || y < 60 || y >= 180 ? -1 : 5 - Math.floor((y - 60) / 20);
}
export function spoolAt(x, y) {
  return spools.findIndex(([a, b]) => Math.abs(x - a) < 33 && Math.abs(y - b) < 22);
}
function boards(t) {
  const { r, box, dot, line, place } = t;
  r(0, 0, 320, 224, dark);
  for (let n = 0; n < 7; n++) {
    const y = n * 32;
    r(0, y, 320, 30, edge);
    r(0, y + 1, 320, 1, ochre);
    r(0, y + 28, 320, 2, shade);
    for (let j = 0; j < 9; j++) {
      const x = (j * 37 + n * 11) % 289;
      r(x, y + 3 + ((3 * j + n) % 23), 12 + ((n + 3 * j) % 18), 1, j % 2 ? oak : shade);
    }
  }
  for (let n = 0; n < 3; n++) {
    r(0, 198 + n * 8, 320, 7, oak);
    r(0, 197 + n * 8, 320, 2, deepShade);
    for (let j = 0; j < 30; j++) r((j * 21 + n * 21) % 300, 201 + n * 8, (j % 13) + 5, 1, edge);
  }
  place('Boards along the open side', 'frame', 0, 0, 320, 224);
  for (const [x, y, w, h] of [
    [43, 2, 13, 212],
    [213, 3, 13, 212],
    [36, 15, 197, 17],
    [36, 181, 197, 17],
  ]) {
    box(x + 4, y + 4, w, h, deepShade, dark);
    box(x, y, w, h, ochre);
    if (w > h) {
      r(x + 1, y + 3, w - 2, 4, sand);
      for (let j = x + 5; j < x + w - 21; j += 27) r(j, y + 9, 14, 1, oak);
      r(x + 1, y + h - 5, w - 2, 4, edge);
    } else {
      r(x + 2, y + 2, 4, h - 4, sand);
      r(x + w - 5, y + 2, 4, h - 4, edge);
      for (let j = y + 11; j < y + h - 21; j += 18) r(x + 5, j, 1, 7, oak);
    }
  }
  for (const x of [49, 219])
    for (const y of [22, 189]) {
      for (let i = -6; i < 6; i += 3) {
        line(x + i - 4, y - 7, x + i + 4, y + 7, cream);
        line(x + i + 4, y - 7, x + i - 4, y + 7, linen);
      }
      box(x - 3, y - 3, 7, 7, oak);
      dot(x + 1, y + 1, ink);
    }
  place('Loom lashed with linen cord', 'loom', 36, 2, 197, 212);
}
function tent(t) {
  const { r, line, oval, tile, place } = t;
  const dusk = [swatch(13), swatch(14), plum, swatch(0), rust, blush, sand, gold];
  for (let i = 0; i < 8; i++) r(0, i * 9 + 18, 38, 10, dusk[i]);
  oval(15, 73, 11, 11, gold);
  oval(15, 73, 9, 9, cream);
  for (let x = 0; x < 38; x++) {
    const top = 80 + Math.round(4 * Math.sin(x / 6));
    r(x, top, 1, 40, ochre);
    r(x, top, 1, 2, sand);
    const near = 94 + Math.round(5 * Math.sin(x / 13));
    r(x, near, 1, 41, edge);
    r(x, near, 1, 3, rust);
    r(x, 116, 1, 16, oak);
  }
  for (const [x, y, w, h] of [
    [2, 98, 27, 15],
    [23, 106, 14, 9],
  ]) {
    for (let i = 0; i < w; i++) {
      const k = Math.round(((1 - Math.abs((i * 2) / w - 1)) * h) / 2);
      r(x + i, y - k, 1, k + 7, ink);
      r(x + i, y - k, 1, 1, sand);
      if (i % 7 < 2) r(x + i, y - k + 2, 1, k + 4, dark);
    }
    r(x + 6, y + 1, 4, 6, gold);
    r(x + 7, y + 2, 1, 5, cream);
    line(x + 1, y, x - 1, y + 13, linen);
  }
  tile(0, 126, 36, 75, 3, dark, edge);
  r(0, 124, 36, 2, sand);
  r(0, 139, 36, 2, ochre);
  tile(0, 143, 36, 20, 1, plum, ochre);
  r(0, 165, 36, 2, linen);
  for (let i = 0; i < 5; i++) {
    const x = i * 8;
    const y = 38 - i * 5;
    r(x, 0, 8, y, night);
    r(x, y - 8, 8, 2, swatch(0));
    r(x, y - 5, 8, 1, linen);
    r(x + 2, y, 2, 6, linen);
    r(x + 5, y, 2, 9, oak);
  }
  place('Two tents and the sunset', 'dusk', 0, 0, 38, 124);
}
function spindle(t, index, active) {
  const { r, oval, line, gem, place } = t;
  const [x, y] = spools[index],
    [colour, base, light] = yarns[index];
  oval(x + 3, y + 6, 31, 15, deepShade);
  if (active) oval(x, y, 35, 22, ray);
  r(x - 36, y - 6, 71, 13, ink);
  r(x - 35, y - 5, 69, 10, oak);
  r(x - 35, y - 4, 69, 2, sand);
  for (const side of [-1, 1]) {
    const a = x + 23 * side;
    oval(a, y, 5, 18, ink);
    oval(a, y - 1, 4, 16, active ? gold : ochre);
    r(a - 2, y - 10, 3, 7, cream);
    r(a - 2, y + 8, 3, 6, edge);
  }
  for (let i = -20; i < 21; i++) {
    const span = (i > 15 || i < -16 ? 11 : 13) + (i % 3 ? 1 : 0);
    r(x + i, y - span, 1, span * 2, base);
    r(x + i, y - span + 1, 1, span + 3, colour);
    if (i % 3) r(x + i, y - span + 3, 1, span - 8, light);
    if (i % 5 === 0) r(x + i, y - span + 2, 1, span + 15, shade);
  }
  for (let i = 0; i < 2; i++) {
    line(x - 18 + i * 13, y + 11, x + 3 + i * 13, y - 11, base);
    line(x - 17 + i * 13, y + 11, x + 4 + i * 13, y - 11, light);
  }
  if (active) {
    gem(x - 32, y, gold);
    gem(x + 32, y, gold);
    r(x - 21, y - 18, 42, 2, glint);
  }
  place(
    ['Pomegranate', 'Blue', 'Natural', 'Green'][index] + ' wool',
    'spindle',
    x - 36,
    y - 18,
    71,
    36,
    active ? 'On the shuttle' : 'Ready'
  );
}
function warp(t) {
  const { r, line, place, box } = t;
  r(58, 32, 154, 149, dark);
  for (let i = 0; i < 50; i++) {
    const x = 60 + i * 3;
    r(x, 21, 2, 173, edge);
    r(x, 22, 1, 171, i % 2 ? cream : linen);
    r(x, 34, 2, 4, deepShade);
    for (let j = 0; j < 6; j++) r(x, 36 + j * 23 + (i % 2) * 2, 1, 10, shade);
    if (i % 5 === 0) {
      line(x, 21, x + 1, 17, cream);
      line(x, 193, x + 4, 211, linen);
      line(x + 2, 193, x + 8, 209, cream);
      r(x + 3, 201, 5, 3, oak);
      r(x + 3, 201, 5, 1, linen);
    }
  }
  box(59, 46, 151, 7, oak);
  r(60, 48, 147, 2, sand);
  for (let i = 0; i < 25; i++) r(60 + i * 6, 44, 1, 12, linen);
  place('Warp threads standing proud of the boards', 'thread', 58, 21, 154, 184);
}
// Full stripes count upwards. The lower band records the first day.
// motif 0 plain, 1 stairs, 2 diamonds, 3 a single knot.
function stripe(t, i, [key, motif]) {
  const { r, gem, line, place } = t;
  const [colour, base, light] = yarns[key];
  const x = 59,
    y = 160 - i * 20;
  r(x, y, 151, 20, base);
  r(x, y + 1, 151, 17, colour);
  for (let j = 0; j < 50; j++) {
    const a = x + 1 + j * 3;
    r(a, y + 1, 1, 17, shade);
    r(a + 1, y + 1, 1, 17, light);
    r(a + 1, y + 1, 1, 17, deepShade);
    r(a, y + 3, 3, 1, base);
    r(a, y + 15, 3, 1, base);
    for (let k = 0; k < 5; k++) {
      if ((k + j) % 2 === 0) r(a, y + 5 + k * 2, 1, 2, deepShade);
      else r(a + 1, y + 5 + k * 2, 2, 1, colour);
    }
    r(a + 1, y + 1, 2, 1, glint);
    if (j < 2 || j >= 48) r(a, y + 1, 2, 17, light);
  }
  for (let j = 0; j < 7; j++) {
    const u = x + 12 + 20 * j,
      v = y + 9;
    if (motif === 1)
      for (let k = 0; k < 5; k++) {
        const a = u - 4 + k * 3,
          b = v - 4 + Math.abs(2 - k) * 4;
        r(a - 1, b, 4, 3, key === 2 ? swatch(0) : cream);
        r(a - 1, b + 3, 4, 1, base);
      }
    if (motif === 2) {
      for (let k = -6; k <= 6; k++) {
        const radius = 6 - Math.abs(k);
        r(u + 4 - radius, v + k, radius * 2 + 1, 1, key === 2 ? jade : cream);
        if (radius > 2) r(u + 6 - radius, v + k, 2 * radius - 3, 1, base);
      }
      gem(u + 4, v, gold);
    }
  }
  if (motif === 3) {
    for (let b = -6; b <= 6; b++) {
      line(126, y + 9 + b, 142, y + 9 - b, Math.abs(b) === 6 ? ink : b < 0 ? linen : cream);
    }
    r(130, y + 3, 9, 13, ink);
    r(131, y + 4, 7, 11, gold);
    r(133, y + 4, 3, 10, glint);
    line(132, y + 13, 125, y + 17, linen);
    line(135, y + 13, 141, y + 19, glint);
  }
  place(
    'Day ' + (i + 1),
    'stripe',
    x,
    y,
    151,
    20,
    ['Plain', 'Steps', 'Diamonds', 'Private knot'][motif]
  );
}
function shuttle(t, state) {
  const { r, line, box, gem, place } = t;
  const [colour, base, light] = yarns[state.yarn];
  const x = state.rows.length % 2 === 0 ? 95 : 166,
    y = 167 - state.rows.length * 20;
  const [u, v] = spools[state.yarn];
  for (let k = 0; k < 168; k++) {
    const a = Math.round(((u - 23 - x) * k) / 167 + x),
      b = Math.round(y + ((v - y) * k) / 167 + Math.sin((k * Math.PI) / 167) * 8);
    r(a, b + 2, 2, 3, shade);
    r(a, b, 2, 3, base);
    r(a, b, 2, 1, light);
    r(a, b + 1, 2, 1, colour);
  }
  for (let k = -32; k <= 32; k++) {
    const z = Math.min(9, Math.round((32 - Math.abs(k)) / 2));
    r(x + k, y - z + 3, 1, 2 * z + 1, deepShade);
    r(x + k, y - z, 1, 2 * z + 1, ink);
    r(x + k, y - z + 1, 1, z * 2 - 1, ochre);
    if (z > 2) r(x + k, y - z + 1, 1, 1, sand);
  }
  box(x - 13, y - 7, 27, 15, edge);
  r(x - 12, y - 4, 25, 8, base);
  r(x - 12, y - 3, 25, 5, colour);
  for (let i = 0; i < 8; i++) {
    line(x - 12 + i * 3, y + 1, x - 10 + i * 3, y - 2, light);
  }
  gem(x - 21, y, gold);
  gem(x + 21, y, gold);
  place('Olivewood shuttle', 'weft', x - 32, y - 9, 65, 19);
}
export function loom(g, state) {
  const t = tools(g),
    things = [];
  t.place = (name, kind, x, y, w, h, note = '') =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
  boards(t);
  tent(t);
  warp(t);
  state.rows.forEach((row, i) => stripe(t, i, row));
  if (state.rows.length < 6) shuttle(t, state);
  for (let i = 0; i < 4; i++) spindle(t, i, i === state.yarn);
  return things;
}
