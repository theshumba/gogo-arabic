import { spanSurface } from './crossings.js';
import { xy } from '../works.js';
import { mix } from '../../expedition/routes.js';
import { install } from './installation.js';
import { flags } from './ink.js';
function arch(k, x, y, w, h, c) {
  const { b, oval, box, shade, wall, trim, rim } = k;
  for (const [t, col] of [
    [0, 'ink'],
    [1, trim],
    [3, shade],
    [4, wall],
    [6, 'ink'],
    [7, c],
  ]) {
    const r = w - t;
    oval(x, y, r, r, col);
    b(x - r, y, r * 2 + 1, h, col);
  }
  for (const u of [x - w, x + w - 6]) {
    box(u - 2, y - 2, 11, 5, trim);
    b(u - 1, y - 1, 8, 1, rim);
    box(u - 2, y + h - 4, 11, 6, wall);
    b(u - 1, y + h - 3, 8, 1, trim);
  }
  box(x - 3, y - w - 1, 7, 8, trim);
  b(x - 2, y - w, 4, 1, rim);
}
function fall(k, x, width, start, end) {
  const { b, oval, frame } = k;
  b(x - 2, start, width + 4, end - start, 'abyss');
  b(x, start, width, end - start, 'wave');
  for (let i = 1; i < width - 1; i += 2) {
    b(x + i, start, 1, end - start, 'pool');
    b(x + i, start + ((frame * 3 + i * 7) % (end - start - 9)), 1, 8, 'ice');
  }
  for (let i = 0; i < width; i += 3) {
    oval(x + i, end - ((i + frame) % 3), 5, 2, 'pool');
    oval(x + i, end - 3 - ((i + frame) % 2), 3, 2, 'ice');
  }
}
function canopy(k, x, y, w, c) {
  const { b, rail, box } = k;
  for (const u of [x + 4, x + w - 10]) rail(u, y + 1, 5, 37);
  rail(x - 2, y, w + 4, 5);
  for (let j = 0; j < 8; j++) {
    const u = x + Math.floor((w * j) / 8),
      n = Math.ceil(w / 8),
      d = j % 2;
    box(u, y + 2, n + 1, 14, d ? c : 'cream', 'bark');
    b(u + 1, y + 12, n - 1, 3, d ? c : 'ivory');
    b(u + 2, y + 14, n - 3, 3, d ? c : 'cream');
    b(u + 2, y + 15, n - 3, 1, 'gold');
  }
}
function mill(k, x, y) {
  const { b, ray, oval, frame, box } = k;
  const a = frame * 0.04;
  oval(x, y, 27, 27, 'ink');
  oval(x, y, 25, 25, 'grain');
  oval(x, y, 22, 22, 'straw');
  oval(x, y, 20, 20, 'umber');
  for (let j = 0; j < 10; j++) {
    const u = x + 26 * Math.cos(a + j * 0.628),
      v = y + 26 * Math.sin(a + j * 0.628);
    ray(x - 2, y - 1, u - 2, v - 1, 'ink', 4);
    ray(x, y, u, v, 'oak', 2);
    box(u - 3, v - 3, 7, 7, 'straw');
  }
  oval(x, y, 7, 7, 'ink');
  oval(x, y, 5, 5, 'amber');
  b(x - 2, y - 2, 5, 5, 'grain');
}
function lookout(k, x, y, width, seed, night) {
  const { b, box, oval, wall, trim, shade, banner } = k;
  box(x, y, width, 82 - y, shade);
  b(x + 2, y + 2, width - 5, 80 - y, wall);
  b(x + 2, y + 1, width - 5, 1, trim);
  for (let i = 4; i < width - 3; i += 7)
    for (let j = 5; j < 73 - y; j += 11) {
      const c = night && (seed + i + j) % 3 ? 'gold' : shade;
      b(x + i, y + j, 3, 6, c);
      b(x + i + 1, y + j - 1, 1, 1, c);
    }
  if (seed % 3 === 0) {
    const r = Math.floor(width / 2) - 3;
    oval(x + r + 3, y, r, r, banner);
    b(x - 1, y, width + 2, 3, trim);
    b(x + r + 3, y - r - 6, 1, 7, 'straw');
  } else for (let i = 2; i < width - 2; i += 5) b(x + i, y - 3, 3, 4, trim);
}
function wing(k, s, x, y, n, side) {
  const { b, box, rail, frame, shade, wall, trim, rim, lamp, vine, oval, banner, ray } = k;
  // x is the middle of a 112-pixel wing. A different industry on
  // either side of the plant makes the service catwalks easy to recognise.
  switch (s) {
    case 0:
      for (const u of [x - 23, x + 23]) {
        arch(k, u, 38, 21, 31, 'abyss');
        fall(k, u - 7, 14, 39, 88);
        if (n % 2) vine(u - 13, 33, 21);
      }
      break;
    case 1:
      arch(k, x, 47, 38, 33, 'ink');
      for (let j = 0; j < 6; j++) {
        const u = x - 31 + j * 10;
        box(
          u,
          42 - Math.round(17 * Math.sin(j * 0.6)),
          10,
          36 + Math.round(17 * Math.sin(j * 0.6)),
          j % 2 ? 'grain' : 'oak'
        );
        b(u + 2, 43, 2, 38, 'straw');
      }
      rail(x - 33, 61, 64, 6);
      lamp(x, 28, 10);
      break;
    case 2:
      for (let j = 0; j < 5; j++) {
        const u = x - 52 + j * 21;
        for (let a = 0; a < 3; a++) {
          const h = (n + j * 37 + a * 19) % 19;
          box(u, 28 + a * 22 - h, 24, 84 - (28 + a * 22 - h), a === 2 ? trim : a ? wall : shade);
          ray(u + 3, 36 + a * 22 - h, u + 17, 29 + a * 22 - h, 'ironLight');
        }
      }
      rail(x - 46, 18, 8, 68);
      rail(x + 34, 18, 8, 68);
      rail(x - 51, 12, 99, 7);
      lamp(x + 12, 51, 32);
      break;
    case 3:
      for (let i = 0; i < 4; i++)
        lookout(k, x - 53 + 25 * i, 46 + ((n + i * 21) % 18), 26, n + i, false);
      rail(x - 14, 18, 5, 62);
      for (let i = 0; i < 43; i++)
        b(x - 10, 23 + i, 2 + Math.floor(i * 0.78), 1, i % 12 === 0 ? 'sand' : 'ivory');
      ray(x - 16, 27, x - 34, 68, 'ivory');
      ray(x - 34, 68, x + 24, 65, 'bark', 3);
      for (let i = 0; i < 12; i++)
        b(x - 40 + i, 68 + i, 78 - 2 * i, 1, i % 4 === 1 ? 'oak' : 'bark');
      break;
    case 4:
      for (let i = 0; i < 5; i++)
        lookout(k, x - 54 + i * 22, 29 + ((i * 11 + n) % 27), 22, n + i, true);
      arch(k, x, 72, 18, 12, 'dusk');
      lamp(x, 65, 8);
      break;
    case 5:
      rail(x - 47, 12, 94, 6);
      for (let j = 0; j < 5; j++) {
        const u = x - 42 + 18 * j,
          h = 35 + ((n + j * 17) % 17);
        const c = ['red', 'jade', 'iris', 'pool', 'grain'][(j + side) % 5];
        box(u, 15, 15, h, c);
        b(u + 2, 19, 11, 2, 'gold');
        b(u + 2, 9 + h, 11, 2, 'cream');
        for (let i = 0; i < 5; i++) b(u + 3 + i * 2, 15 + h, 1, 4, 'straw');
        for (let i = -4; i <= 4; i++)
          b(u + 7 - Math.abs(i), 31 + i, Math.abs(i) * 2 + 1, 1, 'ivory');
      }
      rail(x - 47, 75, 94, 6);
      break;
    case 6:
      for (let j = -1; j <= 1; j++) {
        const u = x + j * 33;
        arch(k, u, 32, 15, 42, 'sky');
        b(u - 1, 24, 3, 47, wall);
        b(u - 7, 46, 14, 2, wall);
        ray(u - 5, 29, u - 6, 73, 'white');
        ray(u + 6, 29, u + 3, 73, 'ivory');
        k.glow(u, 42, 24, 'ivory');
      }
      break;
    case 7:
      rail(x - 45, 12, 89, 6);
      rail(x + 30, 5, 7, 77);
      for (let j = 0; j < 3; j++) {
        const u = x - 41 + j * 24,
          z = 44 + ((n + j * 11 + frame) % 39 < 19 ? 1 : 0);
        ray(u + 8, 18, u + 8, z, 'ink', 2);
        ray(u + 9, 18, u + 9, z, 'straw');
        box(u, z, 19, 20, 'grain');
        ray(u + 1, z + 1, u + 16, z + 17, 'oak', 2);
        ray(u + 1, z + 16, u + 16, z + 1, 'oak', 2);
        b(u + 8, z + 2, 3, 17, 'bark');
      }
      break;
    case 8:
      for (let j = 0; j < 6; j++) {
        const u = x - 45 + j * 15;
        for (let i = 0; i < 12; i++) {
          const v = 56 + ((i + 2 * j) % 3) * 2;
          ray(u + 7, v, u + ((3 * i) % 15), v - 6 - ((7 * i + j) % 12), i % 2 ? 'mint' : 'kelp');
          if (i % 3 === 0)
            oval(u + ((3 * i) % 15), v - 6 - ((7 * i + j) % 12), 2, 2, j % 2 ? 'blush' : 'gold');
        }
      }
      canopy(k, x - 49, 19, 98, side ? 'blue' : 'red');
      rail(x - 48, 58, 96, 7);
      break;
    case 9:
      for (let j = -1; j <= 1; j++) {
        const u = x + 35 * j;
        arch(k, u, 45, 16, 32, 'deep');
        if (j === 0) lamp(u, 50, 17);
        for (let i = 0; i < 2; i++) {
          box(u - 8, 49 + i * 15, 17, 14, 'grain');
          ray(u - 6, 51 + i * 15, u + 4, 60 + i * 15, 'straw', 2);
        }
      }
      rail(x - 53, 22, 106, 7, 'ironMid');
      break;
  }
  if (s === 3 || s === 4) {
    rail(x - 54, 79, 108, 7);
    for (let i = -4; i <= 4; i++) b(x + i * 10, 87, 4, 1, 'wave');
  }
  if (y === 2 && s !== 0 && s !== 3 && s !== 4 && s !== 8) vine(x - 51, 6, 25);
  if (s !== 3 && s !== 4) {
    box(x - 54, 79, 108, 8, wall);
    b(x - 52, 80, 104, 1, rim);
    b(x - 50, 84, 100, 1, shade);
    for (let i = -4; i <= 4; i++) b(x + i * 11, 82, 3, 2, banner);
  }
}
export function gallery(k, p, r, m) {
  const { b, box, rail, frame, shade, wall, trim, rim, lamp, banner, oval } = k;
  const s = p.shape;
  const outside = s === 3 || s === 4;
  b(0, 0, 432, 92, outside ? (s === 3 ? 'sky' : 'night') : shade);
  if (outside) {
    if (s === 3) for (let j = 0; j < 12; j++) b(0, 13 + j * 6, 432, 3, 'ice');
    for (let i = 0; i < 77; i++)
      b((i * 73) % 432, (i * 47) % 53, 1 + (s === 3 ? 18 : 0), 1, 'ivory');
    oval(63, 20, 12, 12, 'cream');
    if (s === 4) oval(67, 17, 11, 11, 'night');
  } else {
    for (let j = 0; j < 10; j++)
      for (let x = j % 2 ? -9 : 0; x < 432; x += 18) {
        b(x, j * 9, 17, 8, wall);
        b(x, j * 9, 17, 1, trim);
        b(x + 4, j * 9 + 6, 3, 1, shade);
      }
    rail(0, 0, 432, 6, trim);
  }
  for (let i = 0; i < 2; i++) {
    const x = i ? 366 : 66;
    wing(k, s, x, r.phase, (m.seed % 81) + i, i);
  }
  box(125, 0, 182, 86, shade);
  for (let j = 0; j < 9; j++) b(128, 1 + 9 * j, 176, 8, j % 2 ? 'shadow' : 'deep');
  for (const x of [1, 113, 307, 419]) {
    box(x, 0, 12, 91, shade);
    b(x + 2, 2, 6, 85, trim);
    b(x + 3, 2, 1, 85, rim);
    for (let i = 0; i < 4; i++) {
      box(x - 1, 7 + i * 24, 14, 7, wall);
      b(x + 1, 8 + i * 24, 10, 1, rim);
    }
  }
  for (const x of [112, 319]) {
    rail(x - 8, 11, 17, 5);
    lamp(x, 35 + (s % 3) * 9, 20 + (s % 3) * 9);
  }
  install(k, p, r.dial);
  rail(122, 82, 188, 7, trim);
  for (let i = 0; i < 3; i++) {
    box(
      188 + i * 20,
      81,
      16,
      9,
      i < r.phase || r.cleared ? 'jade' : i === r.phase ? banner : 'iron'
    );
    b(191 + i * 20, 83, 10, 1, rim);
  }
  if (s === 0 || s === 1 || s === 9) {
    for (let i = 0; i < 4; i++) b(0, 90 + i, 432, 1, i % 2 ? 'inlet' : 'water');
  }
  // Slim sluice mouths leave room for the actuating dial and walkway.
  for (let i = 0; i <= r.phase; i++) {
    const x = 134 + 74 * i;
    box(x, 85, 15, 6, 'ink');
    fall(k, x + 3, 9, 88, 94);
  }
  if (s === 2) mill(k, 61, 45);
  if (frame % 8 === 0) b(200, 83, 1, 1, 'ivory');
}
export function basin(k, m, shape) {
  const { b, box, frame, foot, base, paver } = k;
  b(
    0,
    78,
    432,
    161,
    ['inlet', 'inlet', 'abyss', 'wave', 'night', 'water', 'water', 'inlet', 'indigo', 'inlet'][
      shape
    ]
  );
  for (let i = 0; i < 328; i++) {
    const n = mix(m.seed + i),
      x = ((n % 438) + (i % 2 ? 1 : -1) * Math.floor(frame / 3) + 43800) % 438;
    b(x, 83 + (n % 148), (n % 13) + 2, (n % 2) + 1, ['water', 'wave', 'abyss', 'water'][i % 4]);
    if (i % 4 === 0) b(x + 3, 84 + (n % 148), 3, 1, 'pool');
  }
  for (let i = 0; i < 25; i++) {
    const x = 12 + i * 17;
    for (let j = 0; j < 12; j++)
      b(x + ((frame + j) % 4) - 1, 89 + j * 4, 8 - j / 2, 2, (i + j) % 3 ? 'abyss' : 'water');
  }
  for (const p of m.open) {
    const [u, v] = xy(p),
      x = u * 16,
      y = v * 16;
    if (!m.open.has(p + 27) && v < 13) {
      b(x + 2, y + 19, 16, 9, 'abyss');
      if (u % 2) {
        k.rail(x + 4, y + 17, 6, 11, 'grain');
        b(x + 2, y + 28, 11, 1, 'wave');
      }
    }
    if (!m.open.has(p + 27)) {
      b(x, y + 16, 16, 7, 'ink');
      b(x, y + 17, 16, 3, foot);
      b(x + 2, y + 16, 8, 1, base);
      b(x + 4, y + 23, 10, 1, 'wave');
      b(x + 6, y + 23, 5, 1, 'pool');
    }
    b(x, y, 16, 16, 'ink');
  }
  for (const p of m.open) {
    const [u, v] = xy(p),
      x = u * 16,
      y = v * 16,
      seed = mix(m.seed + p);
    const plank = (m.planks.has(p) && !m.footing.has(p)) || m.extensions.includes(p);
    if (plank) {
      const side = m.open.has(p - 1) && m.open.has(p + 1);
      spanSurface(k, shape, x, y, side, m.extensions.includes(p), seed);
    } else {
      b(x, y, 16, 16, foot);
      for (let i = 0; i < 2; i++) {
        const c = (seed + i) % 11 === 0 ? base : paver;
        b(x, y + i * 8, 15, 7, c);
        b(x + 2, y + i * 8, 11, 1, 'cream');
        b(x + 3 + ((seed + i * 4) % 8), y + 3 + i * 8, 3, 1, base);
        if ((seed + i) % 4 < 2) b(x + 5, y + 5 + 8 * i, 3, 1, base);
      }
      if (!m.open.has(p - 1)) b(x, y, 2, 16, base);
      if (!m.open.has(p + 1)) b(x + 14, y, 2, 16, foot);
      if (!m.open.has(p - 27)) {
        b(x, y, 16, 1, 'ivory');
        if (u % 3 === 0 && v > 6) {
          box(x + 2, y - 4, 12, 7, 'bark');
          b(x + 4, y - 3, 8, 2, 'oak');
          b(x + 6, y - 2, 4, 2, 'cream');
        }
      }
      if (shape === 3 || shape === 5 || shape === 7) {
        for (let i = 0; i < 4; i++) {
          b(x, y + 4 * i, 16, 1, foot);
          b(x + 1, y + 4 * i + 1, 14, 1, base);
          b(x + (i % 2 ? 2 : 13), y + i * 4 + 2, 1, 1, 'ink');
        }
      }
      if ((shape === 4 || shape === 6 || shape === 8) && (u + v) % 2 === 0) {
        box(x + 1, y + 1, 14, 14, paver, base);
        box(x + 4, y + 4, 8, 8, base, paver);
        b(x + 6, y + 6, 4, 4, 'ivory');
      }
      if (v % 3 === 0 && u % 4 === 1 && !m.consoles.includes(p) && p !== m.desk) {
        box(x + 3, y + 3, 10, 10, base, foot);
        box(x + 5, y + 5, 6, 6, paver, 'cream');
      }
    }
  }
  for (let j = 6; j <= 12; j++)
    for (let i = 3; i <= 23; i++) {
      const p = j * 27 + i,
        n = mix(m.seed + p);
      if (m.open.has(p) || n % 7 || m.open.has(p + 27) || m.bridges.some((a) => a.includes(p)))
        continue;
      const x = i * 16 + 7,
        y = j * 16 + 7;
      k.oval(x, y + 1, 6, 3, 'kelp');
      k.oval(x - 1, y, 5, 2, 'jade');
      b(x - 4, y - 1, 4, 1, 'mint');
      if (n % 3 === 0) {
        b(x - 1, y - 4, 3, 4, 'blush');
        b(x - 2, y - 2, 6, 2, 'coral');
      }
    }
  for (const [x, p] of [
    [0, m.start],
    [401, m.exit],
  ]) {
    const h = xy(p)[1] * 16;
    box(x, 89, 31, 140, foot);
    for (let i = 0; i < 9; i++) {
      b(x + 2, 90 + i * 15, 27, 13, paver);
      b(x + 2, 90 + i * 15, 27, 1, 'cream');
      b(x + 4, 94 + i * 15, 6, 1, base);
      b(x + 16, 98 + i * 15, 8, 1, base);
    }
    if ([2, 7, 9].includes(shape)) {
      box(x + 3, h - 10, 25, 32, 'ink');
      k.rail(x + 1, h - 14, 29, 6, 'ironMid');
      for (let i = 0; i < 6; i++) b(x + 4 + i * 4, h - 8, 2, 10, i % 2 ? 'iron' : 'ironMid');
      b(x + 3, h + 2, 25, 2, 'straw');
    } else if ([3, 5, 8].includes(shape)) {
      b(x + 5, h - 4, 20, 24, 'bark');
      for (const u of [x + 2, x + 24]) k.rail(u, h - 9, 5, 29, 'grain');
      for (let i = 0; i < 6; i++)
        b(x + 1 + i * 5, h - 12, 5, 13 + (i % 2), i % 2 ? k.banner : 'cream');
    } else arch(k, x + 15, h + 2, 14, 18, 'ink');
    for (let y = 0; y < 4; y++) b(x + 8, h + 5 + 4 * y, 15, 3, y % 2 ? 'oak' : 'grain');
    for (let y = 0; y < 2; y++) {
      const v = y === 0 ? 129 : 192;
      if (Math.abs(h - v) > 32) {
        k.rail(x + 4, v - 14, 23, 6);
        k.lamp(x + 15, v, 9);
      }
    }
    k.vine(x + 3, 90, 19);
    if (h > 135) k.vine(x + 15, 90, 13);
  }
}
export function plate(k, x, y, i, ready) {
  const { box, b } = k,
    c = flags[i];
  box(x, y, 16, 16, 'bark');
  box(x + 1, y + 1, 14, 14, 'iron', c);
  for (let j = 0; j <= i; j++) b(x + 7 - i * 1.5 + j * 3, y + 5, 2, 6, c);
  if (ready) b(x + 3, y + 13, 10, 1, 'white');
}
