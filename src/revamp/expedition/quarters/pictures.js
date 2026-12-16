// Glazed wall pictures. These 24px designs are cut into nine 8px tesserae
// for the workbench. The same surface is mounted over the real door.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { colours } from '../ports/buildings.js';
const inlay = [p.ink, p.walnut, p.cedar, p.straw, p.ivory];
export function picture(b, world, left = 0, top = 0, worn = false) {
  const i = world.id % 25;
  const { r: fill } = b;
  const r = (x, y, w, h, c, a = 1) => fill(x + left, y + top, w, h, c, a),
    d = (x, y, c, a) => r(x, y, 1, 1, c, a);
  const oval = (x, y, w, h, c) => b.oval(left + x, top + y, w, h, c);
  const l = (x, y, u, v, c) => b.l(left + x, top + y, left + u, top + v, c);
  const [t, u] = colours(world.c);
  const [ink, dark, mid, light, white] = inlay;
  r(0, 0, 24, 24, ink);
  r(1, 1, 22, 22, p.oak);
  r(2, 2, 20, 20, t[1]);
  for (let y = 2; y < 22; y++)
    for (let x = 2; x < 22; x++) {
      if (Math.abs(x - 11) + Math.abs(y - 10) < 11) d(x, y, t[2]);
      if ((x + 2 * y + world.c) % 6 === 0) d(x, y, t[4], 0.19);
    }
  r(1, 1, 21, 1, light);
  r(1, 2, 1, 20, light);
  for (let j = 0; j < 3; j++) {
    for (let k = 0; k < 3; k++) {
      if (j === 1 && k === 1) continue;
      const x = 2 + j * 8,
        y = 2 + k * 8;
      r(x, y, 2, 2, u[3]);
      d(x, y, u[4]);
      d(x + 2, y + 2, light);
    }
  }
  const trim = (x, y, w, h, a = u) => {
    r(x, y, w, h, ink);
    r(x + 1, y + 1, w - 2, h - 2, a[1]);
    r(x + 1, y + 1, w - 3, h - 3, a[3]);
    r(x + 1, y + 1, w - 3, 1, a[4]);
  };
  const scale = (x, y, rx, ry, a) => {
    oval(x, y, rx, ry, ink);
    oval(x, y - 1, rx - 1, ry - 1, a[2]);
    oval(x - 1, y - 1, rx - 2, ry - 2, a[3]);
    d(x - 1, y - 2, white);
  };
  if (i === 0) {
    oval(11, 11, 6, 7, dark);
    oval(11, 11, 5, 6, light);
    oval(11, 11, 4, 5, t[1]);
    for (const x of [7, 11, 15]) {
      oval(x, 11, 3, 3, ink);
      oval(x, 11, 2, 2, x === 11 ? p.leaf : p.blush);
      d(x - 1, 10, white);
    }
    trim(5, 12, 14, 4, inlay);
    trim(6, 14, 12, 6, inlay);
    for (let j = 6; j < 17; j += 3) {
      r(j, 13, 1, 2, mid);
      r(j + 1, 16, 1, 2, mid);
    }
  } else if (i === 1) {
    r(10, 4, 4, 3, dark);
    r(11, 4, 2, 2, white);
    r(6, 8, 12, 10, ink);
    r(8, 9, 8, 8, light);
    r(10, 10, 3, 6, white);
    r(14, 10, 1, 6, p.blush);
    trim(5, 6, 14, 4);
    trim(5, 16, 14, 4);
    d(4, 12, white);
    d(19, 12, white);
  } else if (i === 2 || i === 6 || i === 16 || i === 23) {
    if (i === 2) {
      for (const [x, y] of [
        [9, 10],
        [14, 14],
      ]) {
        oval(x, y, 6, 6, ink);
        oval(x, y, 5, 5, light);
        oval(x, y, 3, 3, t[1]);
        for (let j = 0; j < 6; j++) {
          const z = (j * Math.PI) / 3;
          d(Math.round(x + 4 * Math.cos(z)), Math.round(y + 4 * Math.sin(z)), dark);
        }
      }
      l(5, 13, 11, 15, light);
      l(13, 9, 18, 5, light);
    } else {
      for (let j = 4; j <= 18; j++) {
        const w = i === 6 ? 1 : i === 23 && j > 13 ? 4 : 2;
        r(j - w, 23 - j, w * 2 + 1, 1, ink);
        r(j - w + 1, 23 - j, w * 2 - 1, 1, j < 7 || i === 6 ? white : j > 13 ? light : u[3]);
        d(j - w + 1, 23 - j, white);
      }
      if (i === 6) {
        r(16, 4, 4, 4, light);
        r(17, 5, 2, 2, ink);
        l(12, 5, 17, 5, p.blush);
        l(12, 5, 5, 10, p.blush);
        l(5, 10, 16, 17, p.blush);
      }
      if (i === 23) {
        l(11, 9, 16, 14, ink);
        l(11, 8, 16, 13, white);
      }
      if (i === 16) {
        l(13, 7, 16, 10, white);
        trim(11, 14, 9, 6, threads.indigo);
      }
    }
  } else if (i === 3) {
    trim(5, 6, 14, 13, inlay);
    r(5, 11, 14, 2, dark);
    for (let x of [7, 15]) {
      r(x, 7, 2, 11, mid);
      r(x, 7, 1, 11, white);
    }
    trim(10, 10, 4, 5);
    d(11, 12, ink);
  } else if (i === 4 || i === 11 || i === 14) {
    trim(4, 6, 16, 13, inlay);
    r(5, 7, 14, 10, white);
    if (i === 4) {
      l(5, 7, 12, 13, dark);
      l(18, 7, 12, 13, dark);
      l(5, 16, 9, 12, mid);
      l(18, 16, 14, 12, mid);
      oval(12, 13, 2, 2, p.red);
      r(11, 12, 2, 2, p.blush);
    } else if (i === 11) {
      r(9, 7, 1, 10, light);
      r(15, 7, 1, 10, light);
      l(5, 14, 13, 10, p.deep);
      l(13, 10, 18, 13, p.deep);
      oval(8, 10, 2, 1, p.grass);
      oval(13, 14, 2, 1, p.leaf);
      d(14, 10, p.red);
    } else {
      r(11, 6, 2, 12, mid);
      for (let j of [6, 14]) for (let y of [9, 11, 13]) r(j, y, 3, 1, dark);
      r(14, 13, 2, 6, p.red);
    }
  } else if (i === 5 || i === 13 || i === 21) {
    trim(5, 4, 14, 16, inlay);
    r(7, 6, 10, 12, i === 5 ? p.sky : dark);
    r(11, 5, 2, 14, light);
    if (i === 13) {
      for (let x = 8; x <= 16; x += 2) r(x, 6, 1, 12, white);
      for (let y = 9; y < 18; y++) r(7, y, 11, 1, y % 3 ? u[3] : light);
      r(8, 13, 8, 1, white);
    } else if (i === 5) {
      r(7, 11, 10, 2, light);
      l(7, 10, 10, 7, white);
      l(13, 16, 16, 13, white);
      r(3, 18, 18, 2, light);
    } else {
      for (const x of [7, 14]) {
        r(x, 6, 3, 12, u[3]);
        r(x, 7, 2, 9, u[2]);
        r(x, 10, 3, 1, white);
      }
      r(11, 10, 2, 9, dark);
    }
  } else if (i === 7 || i === 20) {
    scale(11, 12, 8, 8, inlay);
    oval(11, 11, 5, 5, white);
    if (i === 7) {
      oval(11, 11, 4, 4, u[1]);
      oval(11, 11, 3, 3, u[3]);
      oval(11, 11, 2, 2, light);
      for (let a of [-1, 1]) for (let k of [-1, 1]) d(11 + 4 * a, 11 + 4 * k, dark);
    } else {
      l(8, 15, 14, 7, p.deep);
      l(9, 15, 14, 7, p.deep);
      l(11, 12, 14, 7, p.red);
      l(12, 12, 14, 7, p.red);
      d(11, 12, dark);
    }
  } else if (i === 8) {
    for (let j = 5; j <= 16; j++) {
      r(j - 1, 24 - j, 4, 1, dark);
      r(j, 24 - j, 2, 1, light);
      d(j, 24 - j, white);
    }
    oval(15, 8, 5, 5, dark);
    oval(15, 8, 4, 4, light);
    oval(15, 8, 2, 2, t[1]);
    r(6, 16, 3, 4, light);
    r(9, 14, 3, 4, light);
  } else if (i === 9) {
    r(11, 4, 2, 13, dark);
    r(11, 4, 1, 13, light);
    for (let y = 6; y <= 14; y++) {
      r(11 - Math.round((y - 5) * 0.7), y, Math.round((y - 5) * 0.7), 1, white);
      r(13, y, Math.round((y - 5) * 0.55), 1, u[3]);
    }
    r(4, 16, 16, 2, dark);
    r(6, 17, 12, 2, p.oak);
    r(8, 19, 8, 1, light);
    r(4, 20, 13, 1, p.sky);
  } else if (i === 10) {
    oval(15, 12, 5, 4, dark);
    oval(15, 12, 4, 3, light);
    oval(15, 12, 3, 2, t[1]);
    scale(11, 14, 6, 6, inlay);
    trim(8, 4, 7, 6, inlay);
    r(8, 7, 7, 5, p.oak);
    r(9, 6, 2, 6, white);
    r(6, 13, 10, 2, u[2]);
    r(8, 15, 6, 1, white);
  } else if (i === 12 || i === 18) {
    r(5, 4, 2, 16, ink);
    r(5, 4, 1, 16, light);
    for (let j = 0; j < 13; j++) {
      const y = 5 + Math.round(Math.sin(j / 2));
      r(7 + j, y, 1, 9, dark);
      r(7 + j, y + 1, 1, 7, i === 12 && j % 3 === 0 ? light : u[3]);
      d(7 + j, y + 1, white);
      if (i === 12 && j >= 7) {
        r(7 + j, y + 5, 1, 8, j % 2 ? u[2] : u[4]);
        if (j % 2) d(7 + j, y + 13, white);
      }
    }
    if (i === 18) {
      b.gem(left + 12, top + 10, 2, white);
      d(12, 10, t[3]);
    }
  } else if (i === 15) {
    scale(11, 16, 5, 4, inlay);
    r(11, 6, 2, 9, p.grass);
    oval(8, 9, 4, 2, p.grass);
    oval(15, 7, 4, 2, p.leaf);
    l(6, 8, 11, 10, p.lemon);
    l(12, 8, 17, 6, white);
  } else if (i === 17) {
    for (let a of [0, 6]) {
      trim(4, 5 + a, 16, 6, inlay);
      r(7, 8 + a, 6, 1, mid);
      d(15, 7 + a, dark);
      r(9, 9 + a, 8, 1, p.oak);
    }
    r(4, 17, 16, 2, dark);
    r(6, 17, 12, 1, mid);
  } else if (i === 19) {
    scale(11, 12, 8, 6, inlay);
    for (let x of [7, 11, 15]) {
      l(x, 12, x + 1, 9, dark);
      l(x + 1, 12, x + 2, 9, white);
    }
  } else if (i === 22) {
    trim(6, 4, 11, 8);
    trim(6, 12, 14, 4, inlay);
    r(7, 16, 2, 4, dark);
    r(16, 16, 2, 4, dark);
    for (let k of [9, 12]) r(k, 6, 1, 5, light);
  } else {
    for (let x of [6, 16]) r(x, 7, 2, 12, mid);
    r(11, 7, 1, 9, light);
    trim(4, 4, 16, 5);
    trim(5, 14, 14, 6, inlay);
    r(4, 13, 16, 2, white);
    r(7, 16, 10, 1, mid);
    r(11, 15, 1, 4, dark);
  }
  if (worn) {
    for (let j = 0; j < 9; j++)
      if (j % 3 !== (j % 2) + 1) r((j % 3) * 8, Math.floor(j / 3) * 8, 8, 8, t[0], 0.85);
    for (let j = 0; j < 3; j++) {
      r(8 * j + 7, 0, 1, 24, t[0], 0.8);
      r(0, 8 * j + 7, 24, 1, t[0], 0.8);
    }
  }
}
export function panel(world) {
  const w = workbench({ id: world.name }, 'oasis');
  w.layer(world.name, 0, 0, 24, 24, 0, (b) => picture(b, world));
  return w.extras[0].canvas;
}
