// All people and objects are native pixels. This is the view when a
// traveller turns from the ordinary street to the work on the other side.
import { inks, tools, swatch, ornament } from '../life/pixels.js';
import { frameRect } from '../shell/looks.js';
import { draw } from '../character/tailor.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  stone,
  rust,
  plum,
  dark,
  gold,
  leaf,
  lime,
  green,
  pine,
  jade,
  night,
  shade,
  deepShade,
  ray,
} = inks;
export const size = [320, 224];
export function studio(g, people, frame, kit) {
  const t = tools(g),
    things = [];
  const place = (name, kind, x, y, w, h, note = '') =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
  const person = (x, y, name, row, dir = 'down', walk = 0, fit) => {
    t.oval(x + 1, y, 8, 2, shade);
    t.oval(x + 1, y, 5, 2, deepShade);
    if (fit) draw(g, fit, x - 8, y - 22, dir, walk);
    else if (people) {
      const c = frameRect(row, dir, walk);
      g.drawImage(people, c.x, c.y, 16, 24, x - 8, y - 22, 16, 24);
    }
    place(name, 'person', x - 8, y - 22, 16, 24);
  };
  function put(item, x, y, c) {
    ornament(t, item, x, y, c ?? jade);
    place(item, 'prop', x - 4, y - 8, 9, 9);
  }
  return { ...t, place, person, put, things, frame, kit };
}
export function sign(t, x, y) {
  const { r, place, frame } = t;
  const b = Math.floor(frame / 3) % 2;
  for (let n = 0; n < 6; n++) {
    r(x - 6 + n, y - 11 + n + b, 13 - n * 2, 2, ink);
    r(x - 5 + n, y - 11 + n + b, 11 - n * 2, 1, n ? gold : glint);
  }
  r(x, y - 5 + b, 1, 2, ink);
  place('Current speaker', 'marker', x - 6, y - 11 + b, 13, 9);
}
export function mat(t, x, y, w, h, base, thread, mode = 0) {
  const { r, tile, place, box, gem } = t;
  for (let u = x; u < x + w; u += 3) {
    r(u, y - 2, 1, h + 4, cream);
  }
  r(x, y + 2, w + 1, h, shade);
  box(x, y, w, h, base);
  tile(x + 2, y + 2, w - 4, h - 4, mode, thread, sand);
  r(x + 6, y + 5, w - 12, h - 10, base);
  for (let i = 8; i <= w - 10; i += 9) gem(x + i, y + (h >> 1), thread);
  place('Loom mat', 'rug', x, y, w, h);
}
export function paving(t, kind, base, second, top = 57) {
  const { r, box, dot, line, place } = t;
  r(0, 0, 320, 224, night);
  r(5, top, 310, 218 - top, ink);
  r(7, top, 306, 216 - top, base);
  for (let y = top; y < 212; y += kind === 'board' ? 10 : 16) {
    for (let x = 7; x < 312; x += kind === 'board' ? 38 : 16) {
      const j = (x * 7 + y * 11) % 13;
      const a = Math.min(kind === 'board' ? 37 : 15, 312 - x),
        b = Math.min(kind === 'board' ? 9 : 15, 216 - y);
      r(x, y, a, b, j % 4 === 0 || (kind === 'board' && j % 3) ? second : base);
      r(x + 1, y + 1, a - 1, 1, ray);
      if (kind === 'board') {
        r(x, y, 1, b, shade);
        r(x, y + b - 1, a, 1, shade);
        if (a > 12) {
          r(x + 6, y + 3, j + 3, 1, shade);
          dot(x + 2, y + 4, ink);
          dot(x + a - 3, y + 4, edge);
        }
      } else if (j % 5 === 0 && a > 9 && b > 7) {
        line(x + 2, y + 6, x + 5, y + 4, shade);
        r(x + 4, y + 7, 2, 1, ray);
        r(x + 7, y + 5, 3, 1, shade);
      }
    }
  }
  place('Floor', 'ground', 7, top, 306, 216 - top);
  box(4, 211, 312, 7, oak);
  r(4, 213, 312, 1, sand);
  for (let i = 0; i < 3; i++) {
    box(137 - 3 * i, 207 + 5 * i, 46 + 6 * i, 7, ochre);
    r(144, 207 + 5 * i, 32, 5, plum);
    r(147, 207 + 5 * i, 26, 4, rust);
    r(147, 208 + 5 * i, 26, 1, sand);
  }
  place('Entrance runner', 'step', 131, 207, 58, 17);
}
export function post(t, x, y, h, wood = oak) {
  const { box, r, place } = t;
  box(x - 4, y - h, 9, h, wood);
  r(x - 3, y - h + 2, 1, h - 3, cream);
  r(x + 2, y - h + 2, 2, h - 3, shade);
  for (const n of [y - 8, y - h + 6]) box(x - 6, n, 13, 5, wood);
  box(x - 6, y - 4, 13, 6, stone);
  place('Carved post', 'wall', x - 6, y - h, 13, h + 2);
}
export function lamp(t, x, y, base, c = gold) {
  const { r, line, box, place, aureole } = t;
  line(x, base, x, y - 3, edge);
  r(x - 2, y - 2, 5, 1, dark);
  box(x - 4, y - 1, 9, 10, c);
  r(x - 1, y + 1, 2, 6, glint);
  r(x - 5, y - 1, 11, 2, dark);
  r(x - 3, y + 9, 7, 2, ink);
  r(x - 1, y + 11, 3, 2, ochre);
  aureole(x, y + 4, 16, c);
  place('Lantern', 'prop', x - 5, y - 3, 11, 16);
}
export function shelf(t, x, y, w, goods) {
  const { r, box, put, shadow, place } = t;
  shadow(x, y, w, 5);
  box(x, y - 38, w, 39, edge);
  for (let i = 0; i < 3; i++) {
    const yy = y - 26 + i * 12;
    r(x + 3, yy - 9, w - 6, 9, dark);
    for (let j = 0; j < goods[i].length; j++) {
      put(goods[i][j], x + 9 + j * 11, yy - 1, swatch((j + i * 3 + x) % 18));
    }
    box(x - 1, yy, w + 2, 4, oak);
    r(x, yy + 1, w, 1, sand);
  }
  box(x - 2, y - 39, w + 4, 4, sand);
  place('Recessed shelves', 'fixture', x - 2, y - 39, w + 4, 43);
}
export function tree(t, x, y, h, palm = false) {
  const { r, line, shadow, oval, place } = t;
  shadow(x - 10, y - 2, 24, 5);
  const center = y - h;
  r(x - 3, center, 6, h, dark);
  for (let j = 0; j < h - 3; j += 4) {
    r(x - 2, center + j, 3, 4, oak);
    r(x - 1, center + j, 2, 2, ochre);
  }
  if (palm) {
    for (const d of [-1, 1]) {
      for (let branch = 0; branch < 4; branch++) {
        const cx = x + d * (22 - 3 * branch),
          cy = center + 15 - 9 * branch;
        const crown = center - branch * 5;
        for (let j = 0; j < Math.abs(cx - x); j++) {
          const p = j / Math.abs(cx - x);
          const u = x + j * d,
            v = Math.floor(crown + (cy - crown) * p * p);
          line(u, v, u - 2 * d, v + 5, pine);
          line(u, v, u - 1 * d, v + 3, j % 4 ? green : leaf);
          if (j % 3 === 0) r(u, v, 1, 1, lime);
        }
      }
    }
    for (const d of [-1, 1]) {
      oval(x + d * 5, center + 7, 3, 5, edge);
      r(x + d * 5 - 1, center + 4, 3, 6, rust);
      r(x + d * 5, center + 5, 1, 2, gold);
    }
  } else {
    for (const [ox, oy, spread] of [
      [0, 3, 16],
      [8, 0, 14],
      [-9, -3, 14],
      [1, -9, 15],
      [-5, -12, 10],
    ]) {
      const u = x + ox,
        v = center + oy;
      oval(u, v + 2, spread, 10, pine);
      oval(u, v, spread - 1, 9, leaf);
      oval(u - 2, v - 3, spread - 5, 6, green);
      r(u - 6, v - 7, 4, 2, lime);
      r(u + 1, v - 6, 4, 1, lime);
      r(u - 9, v + 1, 5, 2, pine);
      r(u - 7, v - 1, 3, 2, leaf);
      r(u + 4, v + 3, 3, 2, leaf);
      r(u + 6, v - 1, 2, 3, green);
      r(u - 5, v + 3, 1, 1, gold);
    }
  }
  place(palm ? 'Bearing palm' : 'Olive tree', 'plant', x - 23, center - 23, 46, h + 26);
}
export function deck(t, x, y, w, h, garnish, colours = [oak, ochre, sand]) {
  const { r, box, shadow, place } = t;
  const [leg, base, face] = colours;
  shadow(x - 2, y, w + 4, 5);
  r(x + 3, y - 9, w - 6, 9, shade);
  for (const u of [x + 3, x + w - 8]) box(u, y - 13, 6, 15, leg);
  box(x + 3, y - 12, w - 6, 8, leg);
  r(x + 6, y - 8, w - 12, 1, base);
  box(x - 1, y - h, w + 2, h - 9, base);
  for (let u = y - h + 2; u < y - 12; u += 4) {
    r(x + 1, u, w - 2, 1, face);
    if (w > 17) r(x + 5, u + 1, 7, 1, shade);
  }
  r(x, y - 13, w, 2, face);
  if (garnish) {
    r(x + w - 18, y - h + 1, 10, h - 7, garnish);
    r(x + w - 17, y - h + 2, 1, h - 9, cream);
    r(x + w - 10, y - h + 2, 1, h - 9, sand);
  }
  place('Worktop', 'fixture', x - 1, y - h, w + 2, h + 12);
}
export function basket(t, x, y, n = 4, fruit = gold) {
  const { r, oval, place, shadow, dot } = t;
  shadow(x - 10, y, 22, 3);
  oval(x, y - 5, 10, 6, edge);
  r(x - 7, y - 7, 15, 7, ochre);
  oval(x, y - 8, 11, 4, sand);
  oval(x, y - 8, 10, 3, dark);
  for (let i = 0; i < n; i++) {
    const u = x - 7 + (i % 4) * 5,
      v = y - 8 - Math.floor(i / 4) * 3;
    oval(u, v, 2, 2, i % 3 ? fruit : rust);
    dot(u, v - 1, cream);
  }
  for (let i = 0; i < 2; i++) r(x - 8, y - 5 + i * 3, 17, 1, sand);
  for (let i = -6; i <= 6; i += 4) r(x + i, y - 5, 1, 4, edge);
  place('Basket', 'supply', x - 11, y - 16, 23, 17);
}
export function trim(t, hue) {
  const { r, tile, box, place } = t;
  for (const x of [6, 305]) {
    box(x, 59, 9, 154, oak);
    r(x + 1, 60, 2, 152, sand);
  }
  for (const [x, y] of [
    [15, 183],
    [267, 183],
  ]) {
    tile(x, y, 37, 27, 1, hue, ray);
    box(x + 1, y + 14, 35, 11, ochre);
    for (const u of [x + 8, x + 18, x + 27]) t.sprig(u, y + 16, u % 2 ? 8 : 12);
    r(x + 2, y + 15, 33, 2, sand);
    place('Herb box', 'plant', x, y + 1, 37, 24);
  }
}
export function columns(t, hue, second) {
  const { r, tile, box, place } = t;
  box(8, 2, 304, 10, edge);
  r(9, 3, 302, 2, sand);
  r(9, 8, 302, 1, ochre);
  tile(15, 12, 290, 8, 1, hue, second);
  r(15, 20, 290, 2, cream);
  post(t, 10, 69, 67);
  post(t, 309, 69, 67);
  place('Carved parapet', 'wall', 8, 2, 304, 20);
}
export function window(t, x, y, w, h, colour, glow) {
  const { box, line, oval, r, place } = t;
  const u = x - w / 2,
    b = y - h;
  for (let k = 0; k < 3; k++) {
    const hue = [dark, colour, glow][k];
    oval(x, b + w / 2 - k, w / 2 - 2 * k, Math.floor(w * 0.43) - 2 * k, hue);
    r(u + 2 * k, b + w / 2 - 1, w + 1 - 4 * k, h - w / 2, hue);
  }
  for (const col of [-6, 6]) {
    line(x + col, b + 10, x + col, y - 1, oak);
    r(x + col + 1, b + 10, 1, h - 10, cream);
  }
  r(u + 3, y - 12, w - 5, 1, ochre);
  box(u - 2, y - 3, w + 5, 4, ochre);
  place('Arched light', 'window', u - 2, b, w + 5, h + 2);
}
