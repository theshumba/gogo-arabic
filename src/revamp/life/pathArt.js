// A route sits on the lower verge of each working plot. Keep the crop head readable.
import { tools, inks } from './pixels.js';
import { nextTo } from './fieldMarks.js';
import { recipient } from './fieldPaths.js';
const {
  ink,
  night,
  edge,
  oak,
  ochre,
  cream,
  sand,
  glint,
  gold,
  rust,
  green,
  pine,
  leaf,
  lime,
  water,
  air,
  sea,
  jade,
  deepShade,
  linen,
} = inks;
const at = (i) => [48 * (i % 5) + 39, 52 * Math.floor(i / 5) + 44];
const styles = {
  water: [ink, jade, sea, water, glint],
  bloom: [night, edge, ochre, gold, glint],
  patrol: [ink, pine, leaf, green, lime],
};
function marker(t, x, y, mode, main, shadow = true) {
  const { r, dot, oval, line } = t;
  if (shadow) oval(x + 1, y + 8, 9, 2, deepShade);
  r(x - 2, y, 5, 10, ink);
  r(x - 1, y, 2, 8, sand);
  oval(x, y - 1, 10, 9, ink);
  oval(x, y - 1, 9, 8, gold);
  oval(x, y - 1, 8, 7, main ? night : oak);
  if (mode === 'water') {
    for (let j = 0; j < 9; j++) {
      const d = Math.min(3, Math.round(j / 1.6), 10 - j);
      r(x - d, y - 6 + j, 2 * d + 1, 1, d === 3 ? sea : water);
    }
    r(x - 2, y - 2, 2, 4, air);
    r(x - 2, y - 2, 1, 2, glint);
    r(x - 1, y + 3, 4, 1, water);
  } else if (mode === 'bloom') {
    for (const [u, v] of [
      [0, -4],
      [4, -1],
      [-4, -1],
      [2, 3],
      [-2, 3],
    ])
      oval(x + u, y + v - 1, 2, 2, cream);
    oval(x, y - 1, 2, 2, rust);
    r(x - 1, y - 2, 2, 2, gold);
  } else {
    for (let i = 0; i < 8; i++) {
      const w = Math.min(4, i + 1, 8 - i);
      line(x + i - 4 - w, y + 3 - i - w, x + i - 4 + w, y + 3 - i + w, i % 2 ? leaf : green);
    }
    line(x - 5, y + 4, x + 4, y - 5, lime);
  }
  dot(x - 6, y - 7, glint);
}
function chevron(t, x, y, sx, sy, c) {
  for (let i = 0; i < 4; i++)
    for (const d of [-1, 1]) {
      const u = x - sx * i + d * sy * i,
        v = y - sy * i + d * sx * i;
      t.r(u - 1, v - 1, 3, 3, ink);
    }
  for (let i = 0; i < 4; i++)
    for (const d of [-1, 1]) t.dot(x - sx * i + d * sy * i, y - sy * i + d * sx * i, c);
}
function pathBand(t, kind, line, phase) {
  const { r, oval, line: stroke, dot, gem } = t;
  const pal = styles[kind];
  for (let n = 0; n < line.length; n++) {
    const [x, y] = at(line[n]);
    oval(x, y + 2, 8, 5, deepShade);
    if (n === 0) continue;
    const [a, b] = at(line[n - 1]);
    if (kind === 'water') {
      for (let k = 0; k < 4; k++) {
        const w = 4 - k;
        r(
          Math.min(x, a) - w,
          Math.min(y, b) - w,
          Math.abs(x - a) + 2 * w + 1,
          Math.abs(y - b) + 2 * w + 1,
          pal[k]
        );
      }
      if (y === b) {
        r(Math.min(x, a), y - 3, Math.abs(x - a), 1, sand);
        for (let j = 0; j < 4; j++) r(Math.min(x, a) + j * 12, y + 3, 3, 1, ochre);
      } else {
        r(x - 3, Math.min(y, b), 1, Math.abs(y - b), sand);
        for (let j = 0; j < 4; j++) r(x + 3, Math.min(y, b) + j * 13, 1, 3, ochre);
      }
    } else {
      stroke(x, y + 1, a, b + 1, deepShade);
      stroke(x + 1, y, a + 1, b, ink);
      stroke(x, y, a, b, pal[2]);
    }
    const sx = Math.sign(x - a),
      sy = Math.sign(y - b);
    const d = Math.abs(x - a) + Math.abs(y - b);
    for (let j = 0; j < d; j += 12) {
      const v = (phase + j) % d,
        u = a + sx * v,
        z = b + sy * v;
      if (kind === 'water') {
        r(u - 1, z, 3, 1, glint);
        dot(u + sx + 1, z + sy - 1, air);
      } else if (kind === 'bloom') {
        const k = Math.round(Math.sin((v / d) * Math.PI * 2) * 3);
        oval(u + sy * k, z + sx * k, 2, 2, edge);
        gem(u + sy * k, z + sx * k, cream);
        dot(u + sy * k, z + sx * k, gold);
      } else {
        for (const side of [-1, 1]) {
          const f = u + sy * side * 2 + sx * side * 2,
            h = z + sx * side * 2 + sy * side * 2;
          r(f - 1, h - 1, 3, 3, pine);
          r(f, h, 2, 2, lime);
        }
      }
    }
    chevron(t, a + sx * (d / 2 + 2), b + sy * (d / 2 + 2), sx, sy, glint);
  }
}
export function pathArt(g, farm, p, line, focus, phase = 0) {
  const t = tools(g),
    { r, dot, oval, box } = t;
  const { kind, place } = p,
    pal = styles[kind];
  const head = line.at(-1);
  if (!p.done) {
    for (const i of nextTo(head)) {
      if (line.includes(i) || head === p.end || line.length === p.limit) continue;
      const [x, y] = at(i);
      oval(x, y, 5, 4, ink);
      oval(x, y, 4, 3, cream);
      oval(x, y, 2, 2, night);
      dot(x, y, glint);
    }
  }
  pathBand(t, kind, line, phase);
  const start = p.via == null ? -1 : line.indexOf(p.via);
  for (const [n, i] of line.entries()) {
    const [x, y] = at(i);
    const reached =
      (p.via == null || start >= 0) &&
      n > start &&
      recipient(farm[place][i]) &&
      (kind !== 'patrol' || farm[place][i].crop);
    oval(x, y, 6, 5, ink);
    oval(x, y, 5, 4, reached ? gold : pal[2]);
    oval(x, y, 3, 3, reached ? pine : pal[1]);
    if (reached) {
      t.line(x - 2, y, x, y + 2, glint);
      t.line(x, y + 2, x + 3, y - 2, glint);
    } else t.gem(x, y, pal[4]);
  }
  const [x, y] = at(head);
  if (!p.done) {
    for (const sign of [-1, 1]) {
      r(x + sign * 8, y - 4, 1, 9, ink);
      r(x + sign * 7, y - 3, 1, 7, glint);
    }
  }
  const [first, ground] = at(line[0]);
  marker(t, first - 27, ground - 31, kind, true);
  if (focus != null && focus !== head) {
    const [east, south] = at(focus),
      a = east - 15,
      b = south - 1;
    for (const i of [-1, 1])
      for (const j of [-1, 1]) {
        const u = a + 21 * i,
          v = b - 17 + j * 23;
        r(u - 1, v - 1, 3, 3, ink);
        r(u - (i > 0 ? 9 : 0), v - 2, 10, 4, night);
        r(u - 2, v - (j > 0 ? 9 : 0), 4, 10, night);
        r(u - (i > 0 ? 8 : 0), v - 1, 9, 2, gold);
        r(u - 1, v - (j > 0 ? 8 : 0), 2, 9, gold);
      }
    box(a + 1, b - 39, 19, 14, night);
    chevron(t, a + 10, b - 29, 0, 1, gold);
    r(a + 10, b - 36, 1, 6, glint);
  }
}
// A single leaf against a dark inspection cloth. Three signs can be read with or without colour.
export function leafStudy(g, type) {
  const t = tools(g),
    { r, dot, oval, line } = t;
  r(0, 0, 76, 50, edge);
  t.box(1, 1, 74, 48, ochre);
  t.box(4, 4, 68, 42, night);
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 3; j++) {
      const x = 11 + i * 11,
        y = 10 + j * 12;
      dot(x, y, jade);
      r(x - 2, y + 2, 4, 1, pine);
    }
  for (let n = 0; n <= 45; n++) {
    const x = 14 + n,
      y = 38 - Math.round(n * 0.63),
      w = Math.floor(Math.sin((n / 45) * Math.PI) * 14);
    for (let j = -w; j <= w; j++) {
      r(x, y + j, 2, 2, j === w || j === -w ? ink : j < 0 ? leaf : pine);
      if (j === -w + 1 || j === -w + 2) dot(x, y + j, lime);
      else if (j < 0 && j % 4 === 0 && n % 7 === 0) dot(x, y + j, green);
    }
  }
  line(11, 40, 60, 8, edge);
  line(11, 39, 60, 7, lime);
  line(11, 38, 59, 7, green);
  for (let i = 0; i < 5; i++) {
    const x = 22 + 6 * i,
      y = 33 - i * 4,
      span = [6, 11, 13, 11, 6][i];
    line(x, y, x - 1, y - span, green);
    line(x, y + 1, x + 6, y + span - 4, leaf);
  }
  if (type === 0) {
    for (const [x, y, w] of [
      [29, 23, 3],
      [39, 27, 4],
      [42, 16, 2],
    ]) {
      oval(x, y + 1, w + 1, w, lime);
      oval(x, y, w, w, edge);
      oval(x, y - 1, w - 1, w - 1, night);
    }
  } else if (type === 1) {
    const way = [
      [23, 33],
      [27, 26],
      [34, 29],
      [36, 25],
      [31, 21],
      [37, 19],
      [43, 23],
      [48, 21],
      [48, 13],
      [53, 12],
    ];
    for (let i = 1; i < way.length; i++) {
      const [x, y] = way[i - 1],
        [u, v] = way[i];
      line(x, y + 1, u, v + 1, linen);
      line(x, y, u, v, glint);
    }
  } else {
    for (const [x, y] of [
      [24, 35],
      [28, 35],
      [33, 33],
      [36, 34],
      [39, 31],
      [42, 30],
      [45, 27],
      [49, 23],
    ]) {
      oval(x, y, 2, 2, rust);
      oval(x, y - 1, 1, 1, gold);
      dot(x, y - 2, cream);
    }
  }
  for (const x of [3, 72])
    for (const y of [3, 46]) {
      r(x - 1, y - 1, 3, 3, ink);
      t.gem(x, y, sand);
      dot(x, y, glint);
    }
}
