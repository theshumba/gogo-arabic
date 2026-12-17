// Overhead view of the breakfast cloth. The squares are patches of stitched
// fabric on a table, never a second set of scenery at reduced pixel scale.
import { tools, inks } from '../life/pixels.js';

const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  glint,
  linen,
  gold,
  rust,
  red,
  plum,
  shade,
  deepShade,
  ray,
  green,
  leaf,
  lime,
  pine,
  jade,
  water,
  sea,
  night,
  air,
  blush,
} = inks;
export const clothWidth = 7,
  clothHeight = 5;
export const index = (u, v) => v * clothWidth + u;
export const spot = (id) => [40 + 40 * (id % clothWidth), 32 + 40 * Math.floor(id / clothWidth)];
// A fast drag may skip several checks between two pointer events. Only
// interpolate a straight run. Never invent a player's turn at a corner.
export function stitch(path, id, budget) {
  const here = path.at(-1);
  if (!Number.isInteger(id) || id < 0 || id >= clothWidth * clothHeight || id === here)
    return { path };
  const col = here % clothWidth === id % clothWidth;
  if (!col && Math.floor(here / clothWidth) !== Math.floor(id / clothWidth))
    return { path, note: 'Turn one corner at a time. Follow the gold knot.' };
  const stride = Math.sign(id - here) * (col ? clothWidth : 1);
  const updated = path.slice();
  for (let pos = here; pos !== id; ) {
    pos += stride;
    if (pos === updated.at(-2)) updated.pop();
    else if (updated.length >= budget + 1)
      return {
        path: updated,
        note: 'You have used all the thread. Check your route or take one stitch back.',
      };
    else if (updated.includes(pos))
      return {
        path: updated,
        note: 'The thread crosses itself. Go back one stitch or start from the knot.',
      };
    else updated.push(pos);
  }
  return { path: updated };
}
export function cell(x, y) {
  const u = Math.floor((x - 20) / 40),
    v = Math.floor((y - 12) / 40);
  return u >= 0 && u < clothWidth && v >= 0 && v < clothHeight ? index(u, v) : -1;
}
export const motifs = {
  1: 'Salt stall',
  5: 'Caravan inn',
  6: 'Kitchen',
  8: 'Spool',
  9: 'Oven',
  11: 'Scribe’s desk',
  14: 'Well',
  17: 'Fig tree',
  20: 'Second oven',
  24: 'Mum’s window',
  25: 'Sakina’s window',
  28: 'Marketplace',
  31: 'Two stitches',
  34: 'Sea',
};
const berry = 'berry',
  milk = 'milk';
const palette = {
  berry: [red, rust, blush, plum],
  milk: [linen, cream, glint, sand],
};
function ground(t) {
  const { r, dot, place, line } = t;
  r(0, 0, 320, 224, dark);
  for (let j = 0; j < 14; j++) {
    const y = 16 * j;
    r(0, y, 320, 15, j % 3 ? oak : edge);
    r(0, y, 320, 1, ochre);
    for (let u = 0; u < 10; u++)
      r(
        (5 + u * 29 + j * 7) % 301,
        y + 4 + ((u * 7 + j * 3) % 9),
        6 + u,
        1,
        (u + j) % 3 ? shade : ray
      );
  }
  place('Kitchen table', 'table', 0, 0, 320, 224);
  r(9, 5, 305, 219, deepShade);
  r(9, 3, 302, 218, edge);
  r(9, 3, 302, 215, red);
  for (let y = 7; y < 218; y += 3)
    for (const x of [3, 310]) {
      const c = y % 4 === 0 ? linen : y % 2 === 1 ? red : cream;
      const dy = y % 3 === 0 ? 0 : y % 2;
      line(x, y, x + 6, y - dy, c);
      dot(x + 3, y + 1, shade);
    }
  for (let y = 5; y <= 215; y += 5) for (const x of [11, 307]) r(x, y, 1, 3, cream);
  for (let x = 13; x <= 306; x += 5) for (const y of [5, 215]) r(x, y, 3, 1, cream);
  r(14, 7, 291, 207, cream);
  place('Scalloped hem and tassels', 'cloth', 3, 3, 314, 217);
  for (let v = 0; v < 5; v++)
    for (let u = 0; u < 7; u++) {
      const x = 20 + 40 * u,
        y = 12 + 40 * v,
        k = u * 7 + v * 19;
      const [shadow, base, light, thread] = palette[(u + v) % 2 === 1 ? berry : milk];
      r(x, y, 40, 40, base);
      r(x, y + 37, 40, 3, shadow);
      r(x + 37, y, 3, 40, shadow);
      r(x, y, 40, 1, light);
      r(x, y, 1, 40, light);
      for (let n = 0; n < 10; n++) {
        const j = 2 + 4 * n;
        r(x + j, y + 2, 1, 35, shade);
        r(x + 1, y + j, 35, 1, ray);
        r(x + j, y + 36, 2, 1, light);
        r(x + 36, y + j, 1, 2, light);
        dot(x + j, y + 38, thread);
        dot(x + 38, y + j, thread);
      }
      for (let n = 0; n < 14; n++) {
        const a = 3 + ((11 * n + k) % 32),
          b = 3 + ((n * 7 + 3 * k) % 32);
        r(x + a, y + b, 2, 1, (k + n) % 2 ? shadow : light);
      }
    }
  place('Red and white checks', 'cloth', 20, 12, 280, 200);
}
// Appliqué icons. All motifs keep a clear three-pixel hem on every side.
function badge(t, id) {
  const [x, y] = spot(id),
    { r, dot, box, line, oval, gem } = t;
  const shadow = (w) => oval(x + 1, y + 11, w, 3, deepShade);
  if (id === 24 || id === 25) {
    const cloth = id === 24 ? sea : gold;
    shadow(14);
    box(x - 11, y - 12, 22, 22, edge);
    r(x - 9, y - 9, 18, 17, night);
    for (const a of [-8, 1]) {
      r(x + a, y - 8, 7, 15, cloth);
      r(x + a, y - 8, 7, 7, ray);
      r(x + a + 1, y - 7, 2, 6, glint);
    }
    for (const a of [-15, 10]) {
      box(x + a, y - 10, 5, 18, oak);
      for (let b = -6; b <= 4; b += 5) r(x + a + 1, y + b, 3, 1, sand);
    }
    box(x - 13, y + 7, 26, 4, ochre);
    if (id === 25) {
      for (let i = -14; i <= 13; i++) {
        const j = y - 1 - Math.floor((i * i) / 48);
        dot(x + i, j, glint);
        dot(x + i, j + 1, ink);
      }
      for (const [k, c] of [
        [-9, cream],
        [1, water],
      ]) {
        box(x + k, y - 2, 7, 8, c);
        r(x + k + 1, y + 3, 5, 1, red);
        dot(x + k + 3, y - 3, ink);
      }
    } else {
      box(x - 6, y + 3, 13, 6, red);
      for (const k of [-4, 0, 4]) {
        r(x + k, y, 2, 4, pine);
        gem(x + k, y - 1, k === 0 ? cream : gold);
      }
    }
  } else if (id === 17) {
    shadow(15);
    box(x - 3, y - 5, 7, 17, oak);
    r(x - 1, y + 4, 1, 6, ochre);
    for (const [a, b, c] of [
      [-7, -3, leaf],
      [7, -3, pine],
      [0, -9, green],
      [0, -2, leaf],
    ]) {
      oval(x + a, y + b, 8, 7, ink);
      oval(x + a, y + b, 7, 6, c);
      oval(x + a - 1, y + b - 2, 5, 3, green);
      gem(x + a - 3, y + b - 3, lime);
    }
    for (const [a, b] of [
      [-8, -1],
      [-2, -7],
      [4, 1],
      [9, -6],
    ]) {
      oval(x + a, y + b, 2, 3, ink);
      oval(x + a, y + b, 1, 2, plum);
      dot(x + a, y + b - 1, blush);
    }
    for (let h = -9; h < 11; h += 3) line(x + h, y + 12, x + h - 1, y + 10, green);
  } else if (id === 14) {
    shadow(14);
    for (const k of [-10, 9]) box(x + k - 1, y - 8, 4, 18, ochre);
    box(x - 13, y - 11, 26, 5, oak);
    r(x - 1, y - 6, 1, 12, ink);
    oval(x, y + 7, 14, 7, edge);
    oval(x, y + 6, 13, 6, oak);
    for (let k = -10; k < 13; k += 6) r(x + k, y + 7, 1, 4, cream);
    oval(x, y + 3, 14, 6, ink);
    oval(x, y + 2, 13, 5, linen);
    oval(x, y + 2, 9, 4, jade);
    oval(x, y + 3, 8, 3, sea);
    r(x - 6, y + 2, 5, 1, air);
    box(x - 3, y - 6, 6, 6, ochre);
  } else if (id === 9 || id === 20) {
    shadow(15);
    box(x + 4, y - 14, 7, 13, edge);
    box(x + 2, y - 15, 11, 4, ochre);
    oval(x, y, 14, 12, ink);
    oval(x, y, 13, 11, id === 9 ? ochre : jade);
    r(x - 14, y, 28, 10, ink);
    r(x - 13, y, 26, 9, id === 9 ? ochre : jade);
    for (let b = -8; b <= 0; b += 4)
      for (let a = -10; a < 8; a += 6) r(x + a + ((b / 4) % 2 ? 3 : 0), y + b, 5, 1, shade);
    oval(x, y + 3, 8, 8, cream);
    oval(x, y + 4, 7, 7, ink);
    r(x - 7, y + 4, 14, 5, ink);
    for (const k of [-4, -2, 0, 2, 4])
      r(x + k, y + (k % 4 ? 1 : 3), 2, k % 4 ? 6 : 4, k === 0 ? gold : rust);
    oval(x, y + 6, 6, 3, gold);
    r(x - 3, y + 4, 4, 1, cream);
    box(x - 15, y + 8, 30, 5, oak);
  } else if (id === 11) {
    shadow(14);
    box(x - 12, y + 4, 4, 9, edge);
    box(x + 8, y + 4, 4, 9, edge);
    box(x - 15, y - 6, 30, 14, ochre);
    box(x - 12, y - 11, 14, 15, glint);
    for (let b = 0; b < 4; b++) r(x - 9, y - 8 + b * 3, b === 3 ? 5 : 9, 1, jade);
    box(x + 5, y - 5, 7, 9, night);
    r(x + 6, y - 3, 2, 4, water);
    line(x + 8, y - 6, x + 11, y - 14, ink);
    line(x + 7, y - 6, x + 10, y - 14, cream);
  } else if (id === 1 || id === 28) {
    shadow(15);
    box(x - 13, y - 8, 26, 20, edge);
    r(x - 10, y - 4, 20, 9, night);
    for (let i = -14; i < 14; i += 5) {
      const c = i % 2 ? cream : id === 1 ? sea : green;
      box(x + i, y - 12, 6, 9, c);
      r(x + i + 1, y - 3, 4, 2, c);
    }
    box(x - 14, y + 5, 29, 5, ochre);
    for (const a of [-8, -1, 6]) {
      oval(x + a, y + 3, 4, 3, id === 1 ? cream : gold);
      dot(x + a, y + 1, glint);
    }
  } else if (id === 5) {
    shadow(14);
    box(x - 13, y - 10, 26, 22, linen);
    box(x - 15, y - 12, 30, 5, jade);
    oval(x, y + 3, 7, 7, night);
    r(x - 7, y + 4, 14, 7, night);
    box(x - 4, y + 2, 9, 10, oak);
    dot(x - 2, y + 7, gold);
    for (const a of [-11, 7]) box(x + a, y - 5, 5, 8, sea);
  } else if (id === 6) {
    shadow(13);
    oval(x, y + 3, 12, 10, ink);
    oval(x, y + 2, 11, 9, jade);
    r(x - 9, y, 2, 5, water);
    box(x - 14, y - 7, 28, 5, ochre);
    box(x - 4, y - 10, 8, 4, edge);
    for (const a of [-10, 9]) line(x + a, y - 9, x + a + 1, y - 12, cream);
  } else if (id === 8) {
    shadow(9);
    box(x - 7, y - 10, 14, 20, plum);
    for (let i = -7; i < 9; i += 3) line(x - 6, y + i, x + 5, y + i - 1, blush);
    for (const a of [-12, 8]) box(x - 10, y + a, 20, 5, oak);
  } else if (id === 31) {
    shadow(13);
    oval(x, y, 14, 11, ink);
    oval(x, y - 1, 13, 10, cream);
    oval(x, y - 1, 11, 8, sea);
    oval(x, y - 1, 10, 7, glint);
    for (const a of [-5, 2])
      for (let i = -1; i <= 1; i++)
        line(x + a + i, y + 3, x + a + 3 + i, y - 5, i === 1 ? red : rust);
  } else if (id === 34) {
    for (let k = 0; k < 3; k++) {
      for (let i = -13; i <= 13; i++) {
        const h = (i + 14) % 9;
        const b = y - 9 + k * 7 + (h < 5 ? h : 8 - h);
        r(x + i, b, 1, 6, jade);
        r(x + i, b, 1, 4, sea);
        r(x + i, b, 1, 2, water);
        dot(x + i, b, glint);
      }
    }
  }
  t.place(motifs[id], 'embroidery', x - 16, y - 16, 32, 32);
}
// The loose end is a braided cord running down the outside of each motif.
function string(t, path) {
  const { r, line, place, oval } = t;
  for (let k = 1; k < path.length; k++) {
    const [x, y] = spot(path[k - 1]),
      [u, v] = spot(path[k]);
    const a = x === u ? x - 17 : x,
      b = y === v ? y + 16 : y;
    const c = x === u ? u - 17 : u,
      d = y === v ? v + 16 : v;
    for (let j = -2; j <= 2; j++)
      line(
        a + (a === c ? j : 0),
        b + (b === d ? j : 0),
        c + (a === c ? j : 0),
        d + (b === d ? j : 0),
        [ink, jade, water, sea, ink][j + 2]
      );
    for (let i = 0; i <= 40; i += 5) {
      const s = a + ((c - a) * i) / 40,
        w = b + ((d - b) * i) / 40;
      t.dot(s, w, glint);
      t.dot(s + 1, w + 1, air);
    }
    place(
      'Thread between checks',
      'route',
      Math.min(a, c) - 2,
      Math.min(b, d) - 2,
      Math.abs(a - c) + 5,
      Math.abs(b - d) + 5
    );
  }
  for (let k = 0; k < path.length; k++) {
    const [x, y] = spot(path[k]),
      ids = [path[k - 1], path[k + 1]];
    const vert = ids.some((n) => Math.abs(path[k] - n) === 7);
    const hor = ids.some((n) => Math.abs(path[k] - n) === 1);
    if (vert && hor) {
      for (const c of [ink, water]) {
        const w = c === ink ? 5 : 2;
        r(x - 17 - Math.floor(w / 2), y, w, 17, c);
        r(x - 17, y + 16 - Math.floor(w / 2), 18, w, c);
      }
      oval(x - 17, y + 16, 3, 3, ink);
      oval(x - 17, y + 16, 2, 2, water);
      place('Turning stitch', 'route', x - 20, y - 2, 23, 21);
    }
  }
  const [x, y] = spot(path.at(-1));
  for (const c of [ink, glint]) {
    const w = c === ink ? 4 : 2;
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        const u = x + 17 * a,
          v = y + 17 * b;
        r(u - (a === 1 ? 9 : 0) - w / 2, v - w / 2, 9 + w, w, c);
        r(u - w / 2, v - (b === 1 ? 9 : 0) - w / 2, w, 9 + w, c);
      }
  }
  oval(x + 13, y - 14, 5, 5, night);
  oval(x + 13, y - 14, 4, 4, gold);
  oval(x + 13, y - 14, 2, 2, jade);
  place('Gold knot', 'cursor', x - 19, y - 19, 38, 38);
}
export function breakfast(g, path) {
  const t = tools(g),
    things = [];
  t.place = (name, kind, x, y, w, h, note = '') =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
  ground(t);
  for (const id of Object.keys(motifs)) badge(t, Number(id));
  string(t, path);
  return things;
}
