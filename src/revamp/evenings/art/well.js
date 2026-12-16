// One family on each side. Their painted jars, the legal papers and
// the third cup reappear in different combinations as Jaddah's tale unfolds.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { textile, fronds, braid, letter, rolls, thread } from '../../art/craft/details.js';
import { sitting } from './twilight.js';
const {
  sky,
  houses,
  roll,
  pottery,
  light,
  basket,
  stool,
  sunlight,
  twilight,
  glow,
  wall,
  windowBox,
} = sitting;
const { ink, walnut, cedar, timber, oak, gilt, ivory, straw, shade } = p;
const { indigo, brick, lagoon, olive, plum, pine, azure } = threads;
const far = brick,
  near = azure;
const day = { ...sunlight, ground: ['#4d2237', '#863e32', '#cf744a', '#df8d55', '#ffca71'] };
const dusk = {
  ...twilight,
  ground: ['#301431', '#573142', '#843e46', '#a85949', '#e29a61'],
  wall: ['#291232', '#5a2042', '#893f4b', '#be6751', '#ebae69'],
};

function pavers(b, t, w = 352, x0 = 0) {
  const { r, rand, d } = b,
    g = t.ground;
  r(x0, 69, w, 77, g[1]);
  for (let y = 69; y < 145; y += 10)
    for (let x = x0 - rand(14); x < x0 + w; x += 22) {
      const h = rand(4) ? 3 : 2;
      r(x, y + 1, 21, 9, g[h]);
      r(x + 1, y + 1, 19, 1, g[h + 1]);
      d(x + 2, y + 2, g[h + 1]);
      r(x, y + 8, 21, 2, g[1], 0.24);
      for (let j = 0; j < 8; j++)
        r(x + 2 + rand(17), y + rand(8), 1 + rand(3), 1, g[2 + rand(3)], 0.51);
    }
  r(x0, 69, w, 8, g[0], 0.29);
}
function palm(b, x, y, h, t, lean) {
  const { r, l, d, rand, oval } = b;
  const offset = (i) => lean * Math.floor((i * i) / 280);
  oval(x + 3, y, 17, 3, shade, 0.38);
  for (let i = 0; i < h; i++) {
    const a = x + offset(i),
      v = y - i;
    r(a - 3, v, 8, 1, ink);
    r(a - 2, v, 6, 1, i % 5 === 2 ? oak : timber);
    r(a - 2, v, 2, 1, cedar);
    d(a + 1, v, walnut);
  }
  x += offset(h);
  y -= h;
  for (const i of [-1, 1]) {
    for (let k = 0; k < 5; k++) {
      const len = 18 + rand(16);
      for (let j = 0; j < len; j++) {
        const a = x + i * Math.floor(j * (1 - 0.09 * k)),
          v = y - Math.floor(Math.sin((j * 2.9) / len) * 8) + Math.floor(j * (0.38 - k * 0.23));
        l(a, v, a + i, v + 4, t.palm[0]);
        r(a, v, 1, 3, t.palm[1 + (k % 2)]);
        d(a, v - 1, t.palm[3]);
        if (j % 3 === 1) r(a + i, v + 2, 1, rand(4) + 1, t.palm[2]);
      }
    }
    for (let j = 0; j < 12; j++) {
      const a = x + i * (3 + rand(6)),
        v = y + rand(9);
      oval(a, v, 1, 2, walnut);
      d(a, v - 1, j % 2 ? gilt : brick[3]);
    }
  }
}
function parapet(b, x, y, w, h, t, u) {
  const { r, rand, d } = b,
    m = t.wall;
  r(x, y, w, h, m[0]);
  for (let j = 0; j < h - 4; j += 7)
    for (let i = 1; i < w - 2; i += 13) {
      const a = x + i,
        v = y + j + 1;
      r(a, v, Math.min(w - i - 1, 12), 6, m[2 + rand(2)]);
      r(a, v, Math.min(w - i - 1, 12), 1, m[4], 0.75);
      d(a + 1, v + 2, m[4]);
    }
  braid(b, x - 2, y - 2, w + 4, u, brick);
  r(x - 2, y - 3, w + 4, 1, m[4]);
  r(x, y + h - 3, w, 3, ink, 0.5);
}
function canopy(b, x, y, w, t, v) {
  const { r, d, oval, l } = b;
  for (const a of [x + 3, x + w - 6]) {
    r(a, y, 4, 83 - y, walnut);
    r(a + 1, y, 2, 80 - y, oak);
    r(a - 2, 79, 8, 5, ink);
    r(a, 80, 5, 3, t.wall[2]);
  }
  l(x, y + 3, x + w, y + 3, ink);
  for (let j = 0; j < w; j++) {
    const a = x + j,
      z = Math.round(Math.sin((j * Math.PI) / w) * 6),
      f = y + z,
      q = Math.floor(j / 9);
    const u = q % 2 ? v : t.wall;
    r(a, f, 1, 12, ink);
    r(a, f + 1, 1, 9, u[3]);
    d(a, f + 1, u[4]);
    r(a, f + 8, 1, 2, u[2]);
    if (j % 9 === 4) oval(a, f + 11, 4, 3, u[1]);
    if (j % 9 === 5) d(a, f + 11, u[4]);
  }
}
function shadedGate(b, x, y, h, t, v) {
  const { r, d, oval, l } = b,
    m = t.wall;
  oval(x, y, 29, 26, m[0]);
  r(x - 29, y, 59, h, m[0]);
  oval(x, y, 26, 24, v[3]);
  r(x - 26, y, 53, h, v[3]);
  oval(x, y, 24, 21, m[4]);
  r(x - 24, y, 49, h, m[4]);
  oval(x, y, 22, 19, v[1]);
  r(x - 22, y, 45, h, v[1]);
  oval(x, y, 20, 17, ink);
  r(x - 20, y, 41, h, ink);
  for (const a of [x - 26, x + 23]) {
    r(a, y, 4, h, m[2]);
    r(a, y, 1, h, m[4]);
    r(a - 3, y - 1, 10, 4, walnut);
    r(a - 3, y - 1, 10, 1, oak);
    r(a - 3, y + h - 4, 10, 4, walnut);
  }
  for (let i = 1; i <= 11; i++) {
    const a = x + Math.floor(Math.cos((i * Math.PI) / 12) * 26),
      z = y - Math.floor(Math.sin((i * Math.PI) / 12) * 22);
    b.gem(a, z, 1, v[0]);
    d(a, z, gilt);
  }
  for (let i = -18; i <= 18; i += 4) {
    const z = y - Math.floor(14 * Math.sqrt(1 - (i / 19) ** 2));
    l(x + i, z, x + i, y + h - 1, walnut);
    r(x + i, z, 1, Math.floor(h / 2), timber);
  }
  r(x - 2, y - 12, 4, h + 11, ink);
  for (const a of [x - 5, x + 5]) oval(a, y + 9, 1, 2, gilt);
}
function well(b, x, y, t, open) {
  const { r, l, d, oval } = b,
    m = t.wall;
  oval(x + 5, y, 57, 8, shade, 0.53);
  for (let i = -39; i <= 39; i++) {
    const f = Math.round(Math.sqrt(1 - (i / 39) ** 2) * 10);
    r(x + i, y - 22 + f, 1, 15, m[1]);
    r(x + i, y - 22 + f, 1, 13, m[Math.abs(i) > 31 ? 2 : 3]);
    r(x + i, y - 15 + f, 1, 1, m[1]);
    d(x + i, y - 8 + f, m[2]);
    if (i % 13 === 1) r(x + i, y - 14 + f, 1, 6, m[1]);
    if (i % 13 === -6 || i % 13 === 6) r(x + i, y - 22 + f, 1, 7, m[1]);
  }
  oval(x, y - 15, 41, 11, ink);
  oval(x, y - 17, 42, 11, m[2]);
  oval(x, y - 20, 42, 10, m[4]);
  oval(x, y - 20, 34, 8, m[0]);
  oval(x, y - 18, 31, 5, t.pool[1]);
  oval(x, y - 18, 28, 3, t.pool[2]);
  for (let i = -22; i <= 22; i += 11) r(x + i, y - 18 + (i % 4), 6, 1, t.pool[4]);
  if (!open) {
    parapet(b, x - 7, y - 62, 14, 54, t, olive);
    r(x - 8, y - 61, 16, 4, m[4]);
    for (let i = 0; i < 3; i++) r(x - 2, y - 47 + i * 9, 5, 2, walnut);
  }
  for (const i of [-1, 1]) {
    const a = x + i * 36;
    r(a - 3, y - 59, 7, 46, ink);
    r(a - 2, y - 58, 5, 44, cedar);
    r(a - 1, y - 59, 1, 44, oak);
    for (let n = 0; n < 3; n++) r(a - 4, y - 50 + 2 * n, 9, 1, straw);
    for (let j = 0; j < 4; j++)
      l(a - 2 + j, y - 35, a - j - i * 16, y - 55, j === 1 ? oak : walnut);
  }
  r(x - 49, y - 62, 99, 7, ink);
  r(x - 48, y - 61, 97, 5, cedar);
  r(x - 47, y - 61, 95, 1, straw);
  for (const i of [-1, 1]) {
    const a = x + i * 19,
      z = y - (open ? 29 : i < 0 ? 36 : 25),
      v = i < 0 ? near : far;
    oval(a, y - 56, 6, 6, ink);
    oval(a, y - 56, 5, 5, oak);
    oval(a, y - 56, 3, 3, walnut);
    d(a, y - 56, ivory);
    r(a + 3, y - 56, 2, z - y + 56, ink);
    r(a + 3, y - 56, 1, z - y + 56, straw);
    for (let j = -7; j <= 7; j++) {
      const f = Math.floor(Math.abs(j) / 4);
      r(a + 3 + j, z, 1, 11 - f * 4, walnut);
      r(a + 3 + j, z, 1, 9 - f * 4, v[j % 3 ? 2 : 1]);
    }
    r(a - 4, z - 1, 15, 2, v[4]);
    r(a - 3, z + 4, 13, 1, gilt);
  }
}
function tower(b, x, t, v) {
  const { r, l } = b;
  wall(b, x, 6, 43, 69, t, v);
  r(x + 5, 17, 32, 31, v[0]);
  for (let i = 0; i < 4; i++) {
    const a = x + 7 + 8 * i;
    r(a, 17, 6, 29, v[1]);
    r(a + 1, 17, 1, 29, v[3]);
    l(a + 1, 18, a + 5, 30, t.wall[4]);
  }
  r(x - 3, 3, 49, 4, ink);
  r(x - 2, 3, 47, 2, oak);
  r(x - 3, 46, 49, 4, ink);
  r(x - 2, 46, 47, 2, gilt);
}
function neighbourhood(b, k, t) {
  const { r, l, oval, d, rand } = b;
  if (k === 0 || k === 5) {
    wall(b, -5, 20, 84, 55, t, near);
    shadedGate(b, 45, 45, 30, t, near);
    canopy(b, -5, 45, 89, t, near);
    wall(b, 273, 11, 83, 64, t, far);
    windowBox(b, 307, 39, t, far);
    parapet(b, 274, 60, 88, 15, t, far);
    palm(b, 13, 94, 61, t, 1);
    palm(b, 337, 89, 53, t, -1);
    parapet(b, 62, 65, 110, 14, t, near);
    parapet(b, 180, 65, 105, 14, t, far);
    well(b, 176, 90, t, k === 5);
    for (const a of [91, 266]) {
      pottery(b, a, 90, a === 91 ? near : far);
      fronds(b, a + 5, 73, t.palm);
    }
    if (k === 5) {
      for (let x = 103; x < 250; x++) {
        const y = 2 + Math.round(5 * Math.sin(((x - 103) * Math.PI) / 147));
        d(x, y, straw);
        if (x % 7 < 4) r(x, y + 1, 1, 4 + (x % 3), x % 2 ? near[3] : far[3]);
      }
      for (const x of [35, 285]) {
        r(x, 82, 35, 7, ink);
        r(x, 82, 35, 3, oak);
        r(x + 2, 89, 4, 6, walnut);
        r(x + 28, 89, 4, 6, walnut);
      }
      for (const x of [40, 57, 291, 308]) {
        r(x, 76, 9, 7, lagoon[1]);
        r(x, 76, 9, 2, lagoon[4]);
        d(x, 78, ivory);
      }
    }
  } else if (k === 1) {
    tower(b, 248, t, near);
    wall(b, -4, 3, 112, 73, t, near);
    shadedGate(b, 57, 43, 33, t, near);
    wall(b, 225, 39, 136, 40, t, pine);
    canopy(b, 235, 39, 110, t, near);
    for (let i = 0; i < 5; i++) pottery(b, 252 + 18 * i, 76 - (i % 2) * 4, near);
    for (let x = 112; x < 223; x++) {
      const y = 5 + Math.floor(Math.sin((x - 112) * 0.0282) * 7);
      d(x, y, ink);
      if ((x - 112) % 23 < 19) {
        const v = [lagoon, indigo, pine, plum, near][Math.floor((x - 112) / 23)];
        r(x, y + 1, 1, 23, v[2]);
        r(x, y + 19, 1, 3, v[3]);
        d(x, y + 3, v[4]);
        if (x % 3 === 0) r(x, y + 24, 1, 2, straw);
      }
    }
    for (let x = 69; x <= 277; x++) {
      r(x, 79, 1, 9, ink);
      r(x, 80, 1, 6, t.pool[2]);
      if (rand(6) < 2) d(x, 81 + rand(4), t.pool[4]);
    }
    palm(b, 333, 94, 53, t, -1);
    pottery(b, 30, 84, pine);
    pottery(b, 59, 90, near);
    rolls(b, 95, 87, near);
  } else if (k === 2) {
    wall(b, -1, 5, 182, 71, t, far);
    shadedGate(b, 138, 46, 31, t, far);
    oval(52, 49, 40, 32, ink);
    oval(52, 49, 38, 30, t.wall[3]);
    r(10, 47, 83, 28, t.wall[1]);
    oval(52, 56, 25, 22, walnut);
    oval(52, 56, 22, 20, ink);
    for (let i = 0; i < 28; i++) {
      const v = 35 + rand(35),
        h = rand(13);
      r(v, 65 - h, 2, h, far[2]);
      r(v, 70 - h, 1, h, gilt);
    }
    r(18, 67, 68, 9, walnut);
    r(18, 67, 68, 2, t.wall[4]);
    glow(b, 49, 57, 26);
    canopy(b, 230, 29, 120, t, far);
    for (let x = 241; x < 350; x += 33) basket(b, x, 81, olive);
    for (let a = 0; a < 3; a++) {
      r(193 + a * 3, 19, 1, 59, walnut);
      r(193 + a * 3, 20, 1, 3, gilt);
    }
    r(176, 37, 40, 3, oak);
    for (const x of [181, 211]) {
      l(x - 6, 55, x, 39, straw);
      l(x + 6, 55, x, 39, straw);
      oval(x, 56, 9, 3, walnut);
      oval(x, 54, 9, 2, gilt);
    }
    for (let j = 0; j < 5; j++) {
      oval(130 + 13 * j, 80, 9, 4, walnut);
      oval(130 + 13 * j, 78, 8, 4, straw);
    }
  } else if (k === 3) {
    wall(b, -2, -2, 357, 72, t, indigo);
    r(0, 67, 352, 23, ink);
    r(0, 69, 352, 18, t.pool[1]);
    for (let i = 0; i < 136; i++) {
      const a = rand(352),
        z = 68 + rand(19);
      r(a, z, 2 + rand(7), 1, t.pool[2 + rand(2)]);
    }
    for (const x of [48, 133, 218, 303]) {
      oval(x, 51, 34, 31, ink);
      r(x - 34, 51, 69, 18, ink);
      oval(x, 50, 31, 27, t.wall[1]);
      oval(x, 50, 26, 24, indigo[0]);
      r(x - 26, 52, 53, 16, indigo[0]);
      r(x - 26, 65, 53, 5, lagoon[1]);
      for (let i = -19; i < 21; i += 7) r(x + i, 65 + rand(4), 4, 1, t.pool[3]);
      for (let j = 0; j < 3; j++) {
        r(x - 8, 35 + j * 6, 16, 4, ink);
        r(x - 7, 36 + j * 6, 14, 2, t.sky[j + 3]);
      }
    }
    for (let x = 6; x < 352; x += 85) {
      r(x - 4, 18, 9, 57, walnut);
      r(x - 3, 18, 4, 56, t.wall[3]);
      r(x - 6, 65, 13, 9, ink);
      r(x - 5, 66, 11, 7, oak);
      r(x, 0, 1, 25, walnut);
      light(b, x, 28, lagoon);
    }
    for (let j = 0; j < 9; j++) r(120, 65 + j * 3, 116, 3, j % 2 ? timber : oak);
  } else {
    tower(b, 293, t, far);
    wall(b, 182, 24, 90, 51, t, olive);
    shadedGate(b, 229, 46, 33, t, olive);
    wall(b, 262, 46, 99, 31, t, near);
    parapet(b, -3, 60, 197, 15, t, pine);
    palm(b, 171, 83, 54, t, -1);
    canopy(b, 6, 23, 122, t, pine);
    r(13, 66, 106, 16, ink);
    r(14, 66, 104, 14, cedar);
    r(12, 66, 107, 2, straw);
    braid(b, 14, 71, 104, pine, olive);
    for (let i = 0; i < 5; i++) rolls(b, 18 + 18 * i, 65, pine);
    for (let x = 285; x < 350; x += 18) pottery(b, x, 84, olive);
  }
}
function foreground(b, k, t) {
  const { r, rand, d, l, oval } = b;
  function lowShelf(x, y, v) {
    oval(x + 24, y, 31, 5, shade, 0.5);
    for (const a of [x + 2, x + 42]) {
      r(a, y - 14, 6, 16, ink);
      r(a + 1, y - 14, 4, 13, cedar);
      r(a + 1, y - 13, 1, 12, oak);
    }
    r(x - 1, y - 18, 51, 12, ink);
    r(x, y - 17, 49, 7, oak);
    r(x + 1, y - 16, 47, 3, cedar);
    braid(b, x, y - 12, 49, v, lagoon);
  }
  function bundle(x, y, v) {
    oval(x, y, 22, 4, ink, 0.65);
    for (let j = 0; j < 4; j++) {
      r(x - 16, y - 8 - j * 6, 32, 7, ink);
      r(x - 15, y - 7 - j * 6, 29, 5, v[1 + (j % 2)]);
      r(x - 13, y - 7 - j * 6, 21, 1, v[3]);
      d(x - 12, y - 6 - j * 6, ivory);
      for (let i = 0; i < 4; i++) r(x + 14 + i, y - 7 - j * 6, 1, 6 + (i % 2), i % 2 ? v[4] : v[2]);
    }
    r(x + 4, y - 25, 2, 24, walnut);
    r(x + 4, y - 25, 1, 24, gilt);
  }
  if (k === 1) {
    lowShelf(5, 135, near);
    bundle(29, 117, lagoon);
    bundle(59, 141, near);
    lowShelf(294, 136, pine);
    for (let i = 0; i < 5; i++)
      thread(b, 299 + i * 9, 111 - (i % 2) * 4, [near, indigo, pine, lagoon, plum][i]);
    pottery(b, 281, 131, indigo);
  } else if (k === 2) {
    lowShelf(7, 137, far);
    basket(b, 18, 117, olive);
    basket(b, 43, 117, olive);
    pottery(b, 63, 137, far);
    lowShelf(292, 130, far);
    for (let i = 0; i < 3; i++) {
      oval(300 + i * 15, 108, 8, 5, walnut);
      oval(300 + i * 15, 107, 7, 4, straw);
      r(295 + i * 15, 107, 9, 1, oak);
    }
    basket(b, 329, 138, brick);
    basket(b, 287, 139, olive);
  } else if (k === 3) {
    for (const x of [23, 330]) {
      oval(x, 125, 19, 6, shade, 0.5);
      r(x - 10, 91, 21, 32, ink);
      r(x - 8, 91, 17, 30, t.wall[1]);
      for (let i = 0; i < 6; i++) r(x - 8, 92 + i * 5, 17, 1, oak);
      r(x - 12, 91, 25, 6, t.wall[3]);
      r(x - 12, 90, 25, 2, t.wall[4]);
      light(b, x, 84, lagoon);
      for (let i = 0; i < 5; i++) {
        const a = x + (x === 23 ? 16 : -16) + rand(10);
        oval(a, 126 + i, 14, 5, ink);
        oval(a, 125 + i, 12, 4, oak);
        oval(a, 125 + i, 10, 2, walnut);
      }
    }
  } else if (k === 4) {
    lowShelf(12, 137, pine);
    rolls(b, 20, 117, plum);
    rolls(b, 34, 117, pine);
    letter(b, 49, 112, pine);
    pottery(b, 8, 137, olive);
    r(310, 87, 6, 50, ink);
    r(311, 87, 2, 50, cedar);
    r(283, 96, 56, 7, walnut);
    r(285, 97, 52, 2, oak);
    for (let i = 0; i < 3; i++) {
      const x = 287 + i * 18;
      r(x, 95, 16, 21, ink);
      r(x + 1, 96, 14, 19, ivory);
      l(x + 4, 100, x + 11, 100, oak);
      r(x + 4, 103, 8, 1, oak);
      r(x + 5, 106, 6, 1, oak);
      b.gem(x + 8, 111, 2, brick[2]);
    }
    basket(b, 296, 138, olive);
  } else {
    for (const [x, u, sign] of [
      [28, near, 1],
      [325, far, -1],
    ]) {
      lowShelf(x - 23, 137, u);
      if (k === 0) for (let i = -1; i <= 1; i++) pottery(b, x + i * 16, 118 + i * 2, u);
      else {
        bundle(x, 117, u);
        light(b, x, 86, u);
      }
      for (let i = 0; i < 2; i++) {
        const a = x + sign * (26 + i * 18),
          y = 128 + i * 9;
        pottery(b, a, y, u);
        if (!i) fronds(b, a, y - 16, t.palm);
      }
    }
  }
}
const phases = [0, 0, 1, 2, 0, 4, 1, 2, 4, 3, 3, 0, 3, 4, 2, 1, 4, 0, 2, 1, 0, 4, 5, 5];
const items = [0, 1, 2, 3, 0, 1, 2, 3, 1, 0, 3, 1, 1, 0, 2, 3, 1, 0, 1, 2, 3, 1, 0, 3];
export function composition(book, morning, row = 0) {
  const k = phases[book - 1];
  return {
    book,
    morning,
    k,
    seats: [
      { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
      { role: 'Jaddah', x: 208, y: 119, row: 7, dir: 'left' },
    ],
  };
}
export function scene({ book, morning, k }) {
  const t = morning ? day : dusk,
    v = [indigo, near, far, lagoon, pine, plum][k];
  const w = workbench({ id: 'well-story' + k }, 'oasis');
  w.layer('The well with two owners', 0, 0, 352, 144, 0, (b) => {
    sky(b, k, morning, t);
    houses(b, k, morning, t);
    pavers(b, t);
    neighbourhood(b, k, t);
    foreground(b, k, t);
    textile(b, 96, 92, 160, 47, v, indigo);
    roll(b, 128, 113, near, 29);
    roll(b, 194, 113, far, 29);
    roll(b, 129, 107, near, 27);
    roll(b, 195, 107, far, 27);
    stool(b, 176, 121);
    switch (items[book - 1]) {
      case 0:
        light(b, 176, 96, v);
        break;
      case 1:
        rolls(b, 163, 106, v);
        letter(b, 178, 100, v);
        break;
      case 2:
        thread(b, 164, 99, near);
        thread(b, 181, 99, far);
        break;
      case 3:
        b.r(172, 96, 9, 9, v[2]);
        b.r(171, 96, 11, 2, straw);
        b.r(173, 98, 1, 5, ivory);
        break;
    }
    if (!morning) {
      b.r(0, 0, 352, 144, indigo[0], 0.13);
      glow(b, 174, 106, 26);
    }
  });
  return w.extras[0].canvas;
}
