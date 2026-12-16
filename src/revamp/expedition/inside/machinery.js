import { paint as p } from '../../art/craft/pixel.js';
import { textile, braid, smallShip } from '../../art/craft/details.js';
import { post, flysheet } from '../../art/craft/canvaswork.js';
import { box, brass, arch, lamp } from './materials.js';

function at(x, y, size, index, count) {
  const angle = (index * Math.PI * 2) / count;
  return [Math.round(x + size * Math.sin(angle)), Math.round(y - size * Math.cos(angle))];
}
export function gear(b, x, y, size, t, hub = brass, offset = 0) {
  const { oval, l, gem, r } = b;
  const n = size > 12 ? 12 : 8;
  for (let j = 0; j < n; j++) {
    const [a, c] = at(x, y, size + 1, j + offset, n);
    r(a - 2, c - 2, 5, 5, p.ink);
    r(a - 1, c - 1, 3, 3, hub[3]);
    r(a - 1, c - 1, 2, 1, hub[4]);
    l(x, y, a, c, t[1]);
    l(x + 1, y + 1, a + 1, c + 1, t[3]);
  }
  for (let j = 0; j < 2 * Math.ceil(Math.PI * size); j++)
    for (const q of [0, 1, 2, 3]) {
      const [a, c] = at(x, y, size - q, j, Math.ceil(Math.PI * size) * 2);
      b.d(a, c, [p.ink, hub[4], hub[2], hub[1]][q]);
    }
  oval(x, y, 4, 4, hub[0]);
  gem(x, y, 3, hub[3]);
  gem(x, y, 1, hub[5] || hub[4]);
}
function needle(b, x, y, angle, r, t) {
  const end = at(x, y, r, angle, 4),
    tail = at(x, y, -Math.floor(r / 2), angle, 4);
  for (let i = -1; i <= 1; i++) b.l(tail[0] + i, tail[1], end[0] + i, end[1], t[0]);
  b.l(...tail, ...end, p.ivory);
  b.gem(...end, 3, t[3]);
  b.gem(...end, 1, p.ivory);
  b.gem(x, y, 3, t[0]);
  b.gem(x, y, 2, p.gilt);
  b.d(x, y, p.frost);
}
export function compass(b, x, y, size, t, u, state, large = false, i = 0) {
  const { oval, d, l, gem } = b;
  for (let k = 0; k < 6; k++)
    oval(x, y, size - k, size - k, [p.ink, p.oak, p.straw, p.walnut, t[3], t[0]][k]);
  for (let j = 0; j < 32; j++) {
    if (!large && j % 4 !== 0) continue;
    const [a, c] = at(x, y, size - 5, j, 32);
    d(a, c, j % 4 === 0 ? p.gilt : t[3]);
  }
  if (large) {
    for (let j = 0; j < 8; j++) {
      const [a, c] = at(x, y, size - 7, j, 8);
      for (let k of [-2, 0, 2]) {
        const [v, w] = at(x, y, k, j + 2, 8);
        l(v, w, a, c, k ? t[2] : t[3]);
      }
      if (j % 2 === 0) gem(a, c, 1, p.gilt);
    }
    for (let j = 0; j < 3; j++) {
      const [a, c] = at(x, y + 1, size + 2, j - 1, 10);
      gem(a, c, 4, p.ink);
      gem(a, c, 3, state.angles?.[j] === state.target?.[j] ? p.mist : u[3]);
    }
  }
  needle(b, x, y, large ? (state.target?.[0] ?? 0) + 0.36 : (state.angles?.[i] ?? i), size - 6, u);
}
export function vault(b, x, y, s, t, u, state) {
  const { r, d, l, oval, gem } = b;
  const cy = y - 33;
  box(b, x - 46, y - 59, 93, 59, s);
  for (let a of [x - 39, x + 39]) {
    post(b, a, 15, y - 15, t);
    lamp(b, a, 44);
  }
  for (let k = 0; k < 6; k++) oval(x, cy, 33 - k, 33 - k, [p.ink, s[4], s[3], s[2], s[1], s[0]][k]);
  if (state.open) {
    for (let j = 0; j < 6; j++) {
      const w = 6 + 3 * j;
      r(x - w, cy - 8 + j * 5, w * 2, 4, s[2]);
      r(x - w, cy - 8 + j * 5, w * 2, 1, s[4]);
    }
    r(x - 6, cy - 19, 12, 11, t[2]);
    r(x - 5, cy - 18, 10, 9, p.gilt);
    for (let i = 0; i < 5; i++) oval(x, cy - 12, 5 + i * 3, 6 + i * 3, p.straw, 0.08);
    for (let j = 0; j < 3; j++) {
      const v = state.sealOrder?.[j] ?? j;
      gem(x - 15 + 15 * j, y - 8, 4, t[v + 1]);
      gem(x - 15 + 15 * j, y - 8, 1, p.ivory);
    }
  } else {
    for (let k = 0; k < 5; k++)
      oval(x, cy, 26 - k, 26 - k, [p.walnut, p.straw, p.oak, p.walnut, t[1]][k]);
    for (let j = 0; j < 16; j++) {
      const [a, c] = at(x, cy, 24, j, 16);
      gem(a, c, 1, p.ink);
      d(a, c - 1, p.ivory);
      const [v, w] = at(x, cy, 20, j, 16);
      l(x, cy, v, w, t[2]);
    }
    gear(b, x, cy, 13, t);
    for (let j = 0; j < 3; j++) {
      const [v, w] = at(x, cy, 19, j, 3);
      oval(v, w, 5, 5, p.ink);
      gem(v, w, 4, j < state.sequence ? p.gilt : u[2]);
      gem(v, w, 1, p.ivory);
    }
    r(x - 3, cy - 4, 7, 9, p.walnut);
    r(x - 2, cy - 3, 5, 7, p.gilt);
    r(x, cy - 1, 1, 3, p.red);
  }
  box(b, x - 40, y - 3, 81, 5, s);
}
export function ruin(b, x, y, s, t, u, state) {
  const { r, l, oval, rand, d, gem } = b;
  arch(b, x, y - 4, 29, 28, s, t, !state.moved);
  for (let dx of [-38, 38]) {
    for (let i = 0; i < 4; i++) box(b, x + dx - 5, y - 9 - i * 11, 11, 11, s);
    box(b, x + dx - 7, y - 47, 15, 7, s);
    box(b, x + dx - 7, y - 8, 15, 8, s);
  }
  for (let j = 0; j < 4; j++) {
    const w = 21 + 4 * j;
    r(x - w, y - 16 + j * 4, w * 2, 5, s[0]);
    r(x - w + 1, y - 16 + j * 4, w * 2 - 2, 2, s[3]);
  }
  if (state.moved) {
    lamp(b, x, y - 33, 1);
    r(x - 4, y - 28, 9, 12, t[4], 0.35);
  } else {
    for (let j of [-8, 0, 8]) {
      gem(x + j, y - 32, 3, t[0]);
      gem(x + j, y - 32, 2, p.straw);
    }
  }
  for (let i = -2; i <= 2; i++) {
    const dx = x + i * 9;
    const sy = y - 54 + Math.abs(i) * 4;
    const h = 8 + rand(14);
    l(dx, sy, dx, sy + h, t[1]);
    for (let j = 1; j < h; j += 5) oval(dx + (j % 2 ? 2 : -2), sy + j, 2, 1, t[3]);
    d(dx, sy + h + 1, p.lemon);
  }
}
function canopy(b, x, y, t, u, mode) {
  for (let i = 0; i < 2; i++) post(b, x - 25 + 50 * i, y - 54, 53, brass);
  flysheet(b, x - 29, y - 53, 59, 12, 26, t, u, mode);
}
function shelter(b, x, y, t, u, kind) {
  const { l, oval, r, d } = b;
  canopy(b, x, y, t, u, kind % 3);
  if (kind === 1) {
    for (let k = 0; k < 3; k++) {
      const a = x - 16 + k * 16;
      for (let j = 0; j < 12; j++) r(a - 6, y - j - 5, 13, 1, j % 2 ? p.oak : p.straw);
      oval(a, y - 16, 7, 3, p.walnut);
      oval(a, y - 16, 6, 2, p.cedar);
      l(a - 5, y - 17, a - 2, y - 23, p.gilt);
      l(a + 4, y - 17, a - 2, y - 23, p.gilt);
    }
  } else if (kind === 2) {
    box(b, x - 19, y - 25, 39, 21, brass);
    for (let i = 0; i < 32; i++) {
      const top = Math.round(3 * Math.sin(i / 4));
      r(x - 16 + i, y - 16 + top, 1, 8 - top, u[2]);
      d(x - 16 + i, y - 17 + top, p.ivory);
    }
    for (let i = 0; i < 6; i++) d(x - 13 + i * 5, y - 22, p.gilt);
  } else {
    for (let i = 0; i < 5; i++) {
      const a = x - 20 + i * 10;
      r(a - 3, y - 27, 7, 22, p.walnut);
      r(a - 2, y - 26, 5, 18, i % 2 ? t[2] : u[2]);
      lamp(b, a, y - 14, i % 2);
    }
  }
}
function windmill(b, x, y, t, u) {
  const { r, d, l } = b;
  post(b, x, y - 56, 55, brass);
  for (let j = 0; j < 4; j++) {
    const [a, c] = at(x, y - 30, 25, j + 0.33, 4);
    const [v, w] = at(x, y - 30, 7, j + 1.3, 4);
    l(x, y - 30, a, c, p.walnut);
    for (let k = 0; k < 7; k++) {
      const ox = Math.round(((v - x) * k) / 7),
        oy = Math.round(((w - y + 30) * k) / 7);
      l(x + ox, y - 30 + oy, a + ox, c + oy, k === 0 ? p.walnut : k === 6 ? p.cedar : p.ivory);
    }
  }
  gear(b, x, y - 30, 7, t, u);
  r(x - 4, y - 4, 9, 3, t[3]);
  d(x, y - 3, p.gilt);
}
function engine(b, x, y, t, u, c) {
  const { r, d, oval } = b;
  box(b, x - 25, y - 22, 51, 17, t);
  box(b, x - 19, y - 37, 21, 20, u);
  r(x - 17, y - 35, 17, 13, t[0]);
  r(x - 15, y - 33, 5, 10, p.sky);
  r(x - 8, y - 33, 5, 10, p.sky);
  box(b, x + 10, y - 45, 7, 24, t);
  box(b, x + 8, y - 47, 11, 5, t);
  r(x - 25, y - 39, 30, 4, p.ink);
  r(x - 24, y - 38, 26, 2, p.oak);
  for (let dx of [-16, 0, 16]) gear(b, x + dx, y - 9, 6, t);
  d(x + 15, y - 30, p.ivory);
  if (c === 10)
    for (let i = 0; i < 3; i++) oval(x + 13 + i * 4, y - 51 - i * 3, 3 + i, 2, p.mist, 0.65);
}
export function motif(b, x, y, t, u, s, c, weather, open) {
  const { r, l, d, oval, gem } = b;
  box(b, x - 30, y - 7, 61, 8, brass);
  switch (c) {
    case 0:
      for (let i of [-23, 23]) post(b, x + i, y - 50, 50, brass);
      box(b, x - 27, y - 52, 55, 9, brass);
      gear(b, x, y - 27, 19, t);
      for (let i of [-26, 26]) {
        box(b, x + i - 5, y - 16, 11, 13, t);
        for (let h of [-3, 0, 3]) {
          oval(x + i + h, y - 17, 2, 2, u[2]);
          d(x + i + h, y - 18, p.gilt);
        }
      }
      break;
    case 1:
    case 2:
    case 9:
      shelter(b, x, y, t, u, c);
      break;
    case 3:
      for (let i of [-19, 19]) post(b, x + i, y - 52, 52, brass);
      textile(b, x - 16, y - 47, 33, 38, t, u);
      for (let k of [0, 32]) box(b, x - 23, y - 50 + k, 47, 5, brass);
      for (let i = 0; i < 6; i++) r(x - 13 + i * 5, y - 10, 2, 5, i % 2 ? p.gilt : t[3]);
      break;
    case 4:
      for (let dx of [-23, 23]) post(b, x + dx, y - 45, 45, t);
      braid(b, x - 27, y - 48, 55, t, u);
      for (let dx of [-13, 12]) {
        l(x + dx, y - 42, x + dx, y - 28, p.straw);
        lamp(b, x + dx, y - 28);
      }
      smallShip(b, x, y - 10, t);
      break;
    case 5:
      arch(b, x, y - 5, 23, 20, s, u);
      oval(x, y - 13, 15, 8, p.red);
      oval(x, y - 12, 10, 6, p.blush);
      oval(x, y - 11, 6, 4, p.gilt);
      for (let dx of [-8, 0, 8]) {
        l(x + dx, y - 19, x + dx + 1, y - 11, p.straw);
        d(x + dx + 2, y - 22, p.ivory);
      }
      break;
    case 6:
      windmill(b, x, y, t, u);
      break;
    case 7:
      for (let dx of [-21, 0, 21]) {
        const h = dx === 0 ? 54 : 42;
        r(x + dx - 5, y - h, 11, h - 8, s[0]);
        r(x + dx - 4, y - h + 1, 9, h - 10, t[2]);
        r(x + dx - 2, y - h + 2, 2, h - 12, t[4]);
        lamp(b, x + dx, y - 14, 1);
      }
      break;
    case 8:
      for (let i = 0; i < 4; i++) {
        r(x - 3 + i, y - 55, 1, 51, i % 2 ? p.oak : p.walnut);
      }
      for (let j = 0; j < 33; j++)
        r(x + 2, y - 48 + j, Math.round(j * 0.7) + 1, 1, j % 10 === 1 ? t[3] : p.ivory);
      for (let j = 0; j < 27; j++)
        r(
          x - 2 - Math.round(j * 0.74),
          y - 43 + j,
          Math.round(j * 0.74) + 1,
          1,
          j % 9 === 1 ? p.gilt : t[3]
        );
      r(x - 3, y - 56, 14, 5, u[3]);
      break;
    case 10:
      engine(b, x, y, t, u, c);
      break;
    default:
      for (let i = 0; i < 4; i++) oval(x, y - 30, 25 - i, 25 - i, [s[0], s[4], s[1], t[0]][i]);
      for (let i = 0; i < 3; i++) {
        const sz = 9 + 5 * i;
        for (let j = 0; j < 96; j++) d(...at(x, y - 30, sz, j, 96), t[3]);
        oval(...at(x, y - 30, sz, c + i * 4, 17), 2, 2, i % 2 ? u[3] : p.gilt);
      }
      gem(x, y - 30, 4, p.gilt);
      gem(x, y - 30, 2, p.frost);
  }
  if (open) for (let sign of [-1, 1]) lamp(b, x + sign * 27, y - 6, 1);
}
