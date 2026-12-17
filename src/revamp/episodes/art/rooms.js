// Evening errands, ground and wall at native 16px. Objects and cast share this grid.
import { inks } from '../../life/pixels.js';
import { studio, mat, post, window, lamp } from '../../threeRoads/arcades.js';
const {
  ink,
  edge,
  dark,
  night,
  ochre,
  oak,
  sand,
  linen,
  stone,
  limestone,
  cream,
  gold,
  glint,
  shade,
  deepShade,
  ray,
  rust,
  plum,
  sea,
  jade,
  leaf,
  pine,
  green,
  lime,
  air,
} = inks;
export function start(g, people, frame, s) {
  const t = studio(g, people, frame, s.at);
  t.r(0, 0, 320, 192, night);
  t.hero = (x, y, dir = 'up') => t.person(x, y, 'Traveller', s.look ?? 0, dir, 0, s.fit);
  return t;
}
export function room(t, hue = plum, front = false) {
  const { r, box, dot, line, tile, place } = t;
  r(8, 44, 304, 140, ink);
  r(10, 47, 300, 135, oak);
  for (let i = 0; i < 13; i++) {
    const y = 50 + i * 10;
    for (let j = 0; j < 8; j++) {
      const x = 10 + j * 40 - (i % 2 ? 16 : 0),
        u = Math.max(x, 10),
        w = Math.min(310, x + 39) - u;
      if (w < 1) continue;
      const a = (i * 5 + j * 3) % 7;
      r(u, y, w, 9, a === 0 ? ochre : sand);
      r(u, y, w, 9, shade);
      r(u, y, w, 1, ray);
      if (w > 17) {
        r(u + 3, y + 3, 4 + a, 1, shade);
        dot(u + w - 3, y + 6, edge);
        r(u + 8, y + 6, 5, 1, ray);
      }
    }
  }
  place('Planed cedar boards', 'ground', 8, 46, 304, 138);
  r(8, 4, 304, 57, ink);
  box(11, 8, 298, 48, front ? stone : limestone);
  r(10, 53, 300, 6, dark);
  r(10, 53, 300, 2, oak);
  r(12, 57, 296, 1, ochre);
  tile(11, 10, 298, 7, 1, hue, cream);
  r(11, 17, 298, 2, ochre);
  r(11, 19, 298, 2, shade);
  for (let j = 0; j < 38; j++) r(10 + 8 * j, 5, 7, 4, oak);
  place('Painted wall and frieze', 'wall', 8, 4, 304, 57);
  for (const x of [52, 268]) {
    window(t, x, 53, 24, 26, jade, front ? gold : air);
    for (let i = 0; i < 32; i++) {
      const dx = x - 9 + Math.floor(i / 2);
      r(dx, 59 + i, 6, 1, ray);
      r(dx + 7, 59 + i, 5, 1, ray);
      r(dx + 13, 59 + i, 6, 1, ray);
    }
  }
  for (const x of [12, 308]) {
    r(x - 4, 56, 9, 122, dark);
    r(x - 2, 57, 2, 123, oak);
    post(t, x, 61, 56);
  }
  for (const x of [81, 239]) lamp(t, x, 30, 10, front ? gold : sand);
  box(8, 179, 304, 6, dark);
  for (const x of [17, 225]) {
    tile(x, 180, 78, 4, 6, hue, ochre);
  }
  mat(t, 139, 161, 42, 22, hue, cream, 2);
  for (let j = 0; j < 2; j++) {
    box(132 - j * 3, 180 + j * 5, 56 + j * 6, 6, oak);
    r(140, 181 + j * 5, 40, 3, sand);
    line(150, 181 + j * 5, 172, 181 + j * 5, cream);
  }
  place('Welcome mat and door', 'step', 129, 160, 62, 32);
}
export function yard(t, ground = linen, under = sand) {
  const { r, place, oval, dot } = t;
  r(0, 0, 320, 192, ground);
  for (let i = 0; i < 58; i++) {
    const x = 12 + ((i * 101) % 292),
      y = 5 + ((i * 59) % 182),
      w = i % 12,
      h = 1 + (i % 4);
    oval(x, y, w, h, i % 4 === 0 ? under : ray);
  }
  for (let i = 0; i < 200; i++) {
    const x = 4 + ((i * 97) % 309),
      y = 2 + ((i * 71) % 186);
    r(x, y, (i % 3) + 1, 1, i % 3 ? shade : cream);
    dot(x + 4, y + 1, ray);
  }
  place('Dust and sunlight', 'ground', 0, 0, 320, 192);
}
export function grove(t, x, y, w, h) {
  const { r, oval, dot, place } = t;
  oval(x + 1, y + 1, w, h, shade);
  oval(x, y, w, h, pine);
  oval(x - 1, y - 2, w - 2, h - 2, leaf);
  for (let i = -w + 3; i < w - 3; i += 6) {
    const deep = Math.round((h - 5) * Math.sqrt(1 - (i * i) / (w * w)));
    const v = (i + w) % 5;
    oval(x + i, y - deep, 4, 4, v % 2 ? green : leaf);
    r(x + i - 2, y - deep - 3, 3, 1, lime);
    dot(x + i + 1, y + 1, v % 3 ? gold : glint);
  }
  place('Flowering hedge', 'plant', x - w, y - h, w * 2, h * 2 + 2);
}
export function arch(t, x, y, w, h, c = rust) {
  const { box, r, place, oval } = t;
  const a = Math.floor(w / 2);
  oval(x, y - h + a, a + 2, a + 2, dark);
  r(x - a - 2, y - h + a, 2 * a + 5, h - a, dark);
  oval(x, y - h + a, a, a, c);
  r(x - a, y - h + a, 2 * a + 1, h - a, c);
  oval(x, y - h + a + 1, a - 3, a - 3, night);
  r(x - a + 3, y - h + a + 1, 2 * a - 5, h - a - 1, night);
  for (const d of [-1, 1]) {
    box(x + d * (a - 1) - 3, y - h + a - 2, 7, 4, ochre);
    r(x + d * (a - 1), y - h + a + 3, 1, h - a - 4, cream);
  }
  box(x - a - 4, y - 2, w + 9, 5, sand);
  r(x - a, y + 3, 2 * a, 2, deepShade);
  place('Brick arch', 'wall', x - a - 4, y - h - 2, w + 9, h + 7);
}
export function sky(t, mood) {
  const { r, oval, place, dot } = t;
  const [base, high, mid, low] =
    mood === 'sunset' ? [plum, rust, ochre, sand] : [jade, sea, air, cream];
  for (const [i, c] of [base, high, mid, low].entries()) r(0, i * 11, 320, 11, c);
  oval(68, 27, 10, 10, glint);
  for (let i = 0; i < 29; i++) r(4 + i * 10, ((i * 7) % 29) + 5, (i % 8) + 7, 1, ray);
  for (let i = 0; i < 6; i++) {
    const x = 10 + i * 59,
      y = 38 - (i % 3) * 5;
    for (let d = -30; d <= 30; d++) {
      if (x + d < 0 || x + d >= 320) continue;
      const u = Math.floor(y + Math.abs(d) * 0.42);
      if (u >= 54) continue;
      r(x + d, u, 1, 54 - u, d < 0 ? ochre : rust);
      if (d % 3 === 0) dot(x + d, u, sand);
    }
  }
  r(0, 52, 320, 3, shade);
  place('Distant ridge', 'sky', 0, 0, 320, 55);
}
