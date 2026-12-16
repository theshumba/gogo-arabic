// Original cut-paper silhouettes in the same native 16 pixel grid as the field.
// All thresholds are level with y=96, including objects partly obscured by a roof.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { flysheet, flags, post, ochre, linen } from '../../art/craft/canvaswork.js';
import { fronds, braid, letter, rolls } from '../../art/craft/details.js';
import { cupola } from '../../art/craft/stone.js';

const cloth = [
  'olive',
  'lagoon',
  'brick',
  'indigo',
  'azure',
  'mulberry',
  'olive',
  'plum',
  'lagoon',
  'plum',
  'azure',
  'indigo',
];
const lining = [
  'brick',
  'olive',
  'lagoon',
  'pine',
  'brick',
  'indigo',
  'mulberry',
  'azure',
  'indigo',
  'brick',
  'mulberry',
  'plum',
];
export const colours = (land) => [threads[cloth[land.world.c]], threads[lining[land.world.c]]];
const [green, forest, blue] = [threads.olive, threads.pine, threads.lagoon];
function shaft(b, x, y, len, t) {
  const { r, d } = b;
  r(x - 5, y, 11, len, p.ink);
  for (const [i, c] of [t[1], t[2], t[3], t[4]].entries()) r(x - 4, y + 1, 9 - 2 * i, len - 2, c);
  for (const v of [y, y + len - 6]) {
    r(x - 7, v, 15, 6, p.ink);
    r(x - 6, v + 1, 13, 4, t[2]);
    r(x - 6, v + 1, 13, 1, t[4]);
    d(x - 4, v + 3, p.ivory);
    d(x + 3, v + 3, t[0]);
  }
}
function sill({ r, d }, x, y, w, t = ochre) {
  r(x - 1, y, w + 2, 7, p.ink);
  r(x, y + 1, w, 5, t[1]);
  r(x, y + 1, w, 3, t[2]);
  r(x, y + 1, w, 1, t[4]);
  for (let k = 2; k < w; k += 8) {
    d(x + k, y + 2, p.walnut);
    r(x + k + 2, y + 3, 3, 1, t[3]);
  }
}
function branch(b, x, y, to, v, t = ochre, k = 6) {
  for (let i = 0; i < k; i++)
    b.l(x + i, y, to + i, v, i === 0 || i === k - 1 ? t[0] : i === 1 ? t[3] : t[1]);
}
function leaves(b, x, y, w, h, t) {
  const { r, d, oval, rand } = b;
  oval(x, y, w, h, t[0]);
  oval(x, y - 1, w - 1, h - 1, t[1]);
  oval(x - 1, y - 2, w - 2, h - 2, t[2]);
  for (let i = 0; i < w * 1.6; i++) {
    const a = x + rand(2 * w - 5) - w + 2,
      v = y + rand(h + 1) - h * 0.68 - Math.cos((a - x) / w) * 3;
    const c = i % 4 === 0 ? t[1] : t[3];
    r(a, v, 3, 1, c);
    r(a + 1, v - 1, 2, 1, c);
    if (i % 6 === 0) d(a + 1, v - 1, t[4]);
  }
}
function cone(b, x, y, scale, snow) {
  const { r, d } = b;
  r(x - 2, y - scale, 6, scale, p.ink);
  r(x - 1, y - scale, 2, scale, p.oak);
  for (let k = 0; k < 4; k++)
    for (let v = 0; v < scale; v++) {
      const w = Math.floor((0.44 + 0.13 * k) * v);
      const h = y - 3 * scale + v + Math.floor(k * scale * 0.56);
      r(x - w, h, 2 * w + 1, 1, forest[0]);
      if (w < 1) continue;
      r(x - w + 1, h, 2 * w - 1, 1, v >= scale - 2 ? forest[1] : forest[2]);
      const frost = v < scale * 0.54;
      if (frost) r(x - w + 1, h, w, 1, snow ? p.frost : forest[3]);
      if (frost) r(x, h, w, 1, snow ? p.mist : forest[2]);
      if (v % 3 === 0) d(x - w, h, snow ? p.frost : green[4]);
    }
}
function jagged(b, x, y, w, h, t) {
  const { r, d, rand } = b;
  for (let j = -w; j <= w; j++) {
    const top = y - h + Math.round(Math.abs(j) * (j < 0 ? 0.45 : 0.66) + rand(3));
    r(x + j, top, 1, y - top + 1, t[0]);
    r(x + j, top + 1, 1, y - top - 2, t[j < -w * 0.5 ? 3 : j < w * 0.2 ? 2 : 1]);
    r(x + j, top + 1, 1, 4, t[j < 0 ? 4 : 3]);
    for (let k = 5; k < h - 5; k += 8) d(x + j, top + k + rand(4), t[0], 0.5);
    if (j % 9 === 0) r(x + j, top + 5, 1, rand(10) + 2, t[0], 0.5);
  }
}
function water(b, x, y, w, h) {
  const { oval, r, rand } = b;
  oval(x, y, w, h, p.ink);
  oval(x, y, w - 1, h - 1, blue[1]);
  oval(x, y + 1, w - 2, h - 3, blue[2]);
  oval(x - 1, y + 3, w - 5, h - 6, blue[3]);
  for (let k = 0; k < w; k++)
    r(x + rand(w * 1.44) - w * 0.72, y + rand(h) - h * 0.4, rand(4) + 2, 1, k % 3 ? p.sky : p.mist);
}
function wheel(b, x, y, w, t) {
  const { oval, l, r, d } = b;
  oval(x, y, w, w, t[0]);
  oval(x, y, w - 1, w - 1, t[3]);
  oval(x, y, w - 3, w - 3, t[1]);
  for (let k = 0; k < 12; k++) {
    const a = Math.cos((k * Math.PI) / 6),
      v = Math.sin((k * Math.PI) / 6);
    l(x, y, x + w * a, y + w * v, t[3]);
    r(x + w * a - 2, y + w * v - 2, 5, 5, t[0]);
    r(x + w * a - 1, y + w * v - 1, 3, 3, t[2]);
    d(x + w * a - 1, y + w * v - 1, p.ivory);
  }
  oval(x, y, 5, 5, t[0]);
  oval(x, y, 4, 4, t[2]);
  oval(x - 1, y - 1, 2, 2, p.ivory);
}
function oldGate(b, x, y, w, h, t, u) {
  const { oval, r, gem } = b;
  // Nested arches, with the dark aperture set in front of the rear wall.
  for (let j = 0; j < 5; j++) {
    const radius = w - 2 * j,
      c = [t[0], p.cedar, p.gilt, t[2], t[0]][j];
    oval(x, y - h + w, radius, radius, c);
    r(x - radius, y - h + w, radius * 2 + 1, h - w, c);
  }
  for (const dx of [-w + 3, w - 3]) shaft(b, x + dx, y - h + w, h - w, ochre);
  r(x - 4, y - h, 9, 12, t[0]);
  gem(x, y - h + 6, 6, u[2]);
  gem(x, y - h + 6, 3, u[4]);
  for (let k = -4; k <= 4; k++) {
    const a = Math.sin(k * 0.3),
      v = Math.cos(k * 0.3);
    b.l(
      x + (w - 4) * a,
      y - h + w - (w - 4) * v,
      x + (w - 1) * a,
      y - h + w - (w - 1) * v,
      p.walnut
    );
  }
}
function glasshouse(b, x, y, w, h, t, u) {
  const { r, l } = b;
  r(x, y, w, h, p.ink);
  r(x + 1, y + 1, w - 2, h - 2, t[1]);
  for (let j = 3; j < w - 4; j += 9) {
    r(x + j, y + 3, 7, h - 6, t[2]);
    r(x + j, y + 4, 6, h * 0.4, t[3]);
    l(x + j, y + 12, x + j + 5, y + 7, p.mist);
    l(x + j + 2, y + 12, x + j + 5, y + 9, p.mist);
  }
  for (let k = 0; k < h; k += 17) r(x, y + k, w, 2, t[0]);
  braid(b, x - 2, y - 2, w + 4, t, u);
  sill(b, x - 1, y + h - 5, w + 2);
}
function starPlant(b, x, y, t, h) {
  const { l, r, rand, d } = b;
  for (let i = -3; i <= 3; i++) {
    const v = y - h + Math.abs(i) * 2 + rand(6);
    l(x, y, x + i * 2, v, t[0]);
    l(x + 1, y, x + i * 2 + 1, v, t[2]);
    r(x + i * 2 - 1, v - 2, 4, 4, t[2]);
    r(x + i * 2 - 1, v - 2, 3, 2, t[3]);
    d(x + i * 2, v - 2, t[4]);
  }
}
function feature(b, land, t, u) {
  const { r, d, oval, l, gem, rand } = b;
  const kind = land.profile.art;
  const winter = land.world.c === 3;
  const variation = land.profile.id;
  const rock = winter ? threads.indigo : land.world.c === 2 ? ochre : threads.plum;
  switch (kind) {
    case 'oak':
    case 'roots': {
      const swamp = kind === 'roots',
        leaf = swamp ? forest : green;
      if (swamp) water(b, 48, 82, 40, 12);
      for (let k = -3; k <= 3; k++) {
        const a = 45 + k * 10;
        branch(b, 42, 65, a, 85 + rand(5), ochre, 5);
        branch(b, 44, 63, a, 32 + rand(9), ochre, 6);
      }
      r(37, 36, 22, 42, p.walnut);
      for (let k = 0; k < 10; k++)
        r(38 + rand(18), 43, 1 + rand(3), 24 + rand(12), k % 2 ? p.cedar : p.timber);
      for (const [x, y, w, h] of [
        [32, 36, 25, 18],
        [66, 33, 23, 19],
        [49, 23, 26, 17],
        [21, 47, 17, 13],
        [75, 47, 16, 12],
        [46, 42, 21, 15],
      ])
        leaves(b, x, y, w, h, leaf);
      if (swamp)
        for (const x of [14, 25, 67, 74, 78]) {
          l(x, 42, x, 73 - rand(12), forest[1]);
          d(x, 50, p.gilt);
        }
      if (land.world.c === 1 && !swamp) {
        sill(b, 15, 57, 65);
        post(b, 26, 41, 19, u);
        post(b, 62, 41, 19, u);
        flysheet(b, 20, 35, 52, 11, 24, u, linen, 1);
      } else {
        r(29, 58, 36, 3, p.walnut);
        r(29, 58, 36, 1, p.straw);
        gem(48, 60, 6, u[1]);
        gem(48, 60, 4, u[3]);
        gem(48, 60, 2, p.ivory);
      }
      break;
    }
    case 'pine':
      for (let i = 0; i < 3; i++) cone(b, [25, 69, 47][i], 84 + i * 3, [20, 19, 26][i], winter);
      break;
    case 'bamboo': {
      for (let j = 0; j < 9; j++) {
        const x = 12 + j * 9,
          h = rand(25) + 8;
        r(x, h, 5, 86 - h, green[0]);
        r(x + 1, h + 1, 3, 85 - h, j % 2 ? green[2] : green[3]);
        for (let k = h + 4; k < 83; k += 14) {
          r(x - 1, k, 7, 3, green[1]);
          r(x - 1, k, 6, 1, green[4]);
          l(x + 1, k, x + 9, k - 7, green[3]);
        }
      }
      post(b, 22, 45, 44);
      post(b, 73, 45, 44);
      flysheet(b, 13, 28, 70, 24, 34, green, ochre, 1);
      sill(b, 18, 75, 61);
      break;
    }
    case 'trunk': {
      for (const [x, y, h] of [
        [28, 68, 40],
        [62, 73, 52],
        [47, 89, 26],
      ]) {
        r(x - 17, y - h, 35, h, ochre[0]);
        oval(x, y, 17, 5, ochre[0]);
        for (let v = -15; v <= 15; v++) r(x + v, y - h, 1, h + rand(4), ochre[1 + rand(2)]);
        for (let k = 0; k < 7; k++) oval(x, y - h, 17 - k * 2, 8 - k, k % 2 ? p.cedar : p.gilt);
        l(x, y - h, x + 14, y - h + 4, p.walnut);
      }
      break;
    }
    case 'caps': {
      for (const [x, y, w] of [
        [19, 56, 11],
        [72, 43, 13],
        [42, 36, 18],
        [49, 63, 13],
        [26, 71, 9],
        [76, 72, 9],
      ]) {
        r(x - 3, y, 7, 84 - y, p.timber);
        r(x - 2, y, 4, 84 - y, p.ivory);
        oval(x, y, w, 6, u[0]);
        oval(x, y, w - 2, 4, p.straw);
        oval(x, y - 4, w, w * 0.48, t[1]);
        oval(x - 1, y - 5, w - 1, Math.floor(w * 0.45), t[2]);
        for (let k = 0; k < w / 2; k++) r(x - w * 0.5 + rand(w), y - 10 + rand(7), 3, 2, u[4]);
      }
      for (let j = 0; j < 5; j++) starPlant(b, 16 + j * 16, 90, green, 16);
      break;
    }
    case 'net':
    case 'sail': {
      for (const x of [18, 77]) post(b, x, 20, 70, t);
      for (let k = 0; k < 57; k++) {
        const x = 20 + k,
          y = 17 + Math.floor(7 * Math.sin(k / 18));
        r(x, y, 1, 3, p.walnut);
        d(x, y, p.straw);
        const h = kind === 'net' ? 37 : 47 - Math.floor(k * 0.59);
        if (kind === 'net') {
          r(x, y + 3, 1, h, blue[1], 0.68);
          for (let a = 3; a < h; a++)
            if ((k + a) % 6 === 0 || (k - a) % 6 === 0) d(x, y + a, p.mist);
        } else {
          const palette = [t, u, linen, t][Math.floor(k / 7) % 4];
          r(x, y + 3, 1, h, palette[k % 7 === 0 ? 1 : 2]);
          r(x, y + 4, 1, h * 0.5, palette[3]);
          d(x, y + h, palette[4]);
        }
      }
      if (kind === 'net') water(b, 48, 79, 25, 10);
      else sill(b, 22, 80, 50);
      break;
    }
    case 'well':
    case 'palms': {
      if (kind === 'palms') {
        for (let x of [20, 77]) {
          branch(b, x - 4, 86, x - 4, 28, ochre, 7);
          fronds(b, x, 24, green);
        }
      }
      for (let j = 0; j < 4; j++) {
        oval(48, 85 - j * 5, 24, 8, p.walnut);
        oval(48, 84 - j * 5, 23, 7, p.oak);
        for (let k = -16; k <= 16; k += 8) r(48 + k + (j % 2) * 3, 85 - j * 5, 1, 5, p.timber);
      }
      oval(48, 67, 22, 7, p.gilt);
      oval(48, 67, 17, 5, p.deep);
      oval(48, 69, 14, 3, p.sky);
      for (let x of [27, 68]) post(b, x, 32, 45, t);
      r(29, 37, 39, 3, p.walnut);
      r(48, 35, 1, 28, p.oak);
      r(43, 51, 10, 10, p.ink);
      r(44, 53, 8, 7, p.cedar);
      r(44, 55, 8, 2, p.straw);
      flysheet(b, 19, 19, 58, 13, 29, t, u, 1);
      break;
    }
    case 'canyon':
    case 'ice':
    case 'crystal':
    case 'cave': {
      const palette = kind === 'ice' ? threads.indigo : rock;
      for (let j = 0; j < 7; j++)
        jagged(
          b,
          17 + 10 * j,
          74 + rand(11),
          10,
          30 + rand(36),
          j % 3 === 2 && kind === 'crystal' ? blue : palette
        );
      if (kind === 'cave') {
        oval(48, 69, 20, 20, p.ink);
        r(28, 69, 41, 14, p.ink);
        for (let k = 0; k < 9; k++) {
          const h = rand(11);
          l(31 + k * 4, 49, 31 + k * 4, 56 + h, rock[3]);
          d(31 + k * 4, h + 56, p.mist);
        }
      }
      if (kind === 'ice' || kind === 'cave') {
        water(b, 47, 83, 38, 10);
        for (const x of [31, 58]) {
          for (let k = 0; k < 8; k++) r(x + k, 57 + rand(7), 1, 23, k % 2 ? p.sky : p.mist);
          oval(x + 3, 83, 9, 2, p.frost);
        }
      } else for (let j = 0; j < 5; j++) jagged(b, 18 + 14 * j, 90, 8, 17 + rand(15), palette);
      break;
    }
    case 'vent': {
      water(b, 47, 78, 39, 14);
      for (const [x, y, h] of [
        [23, 77, 32],
        [67, 76, 46],
        [46, 86, 27],
      ]) {
        jagged(b, x, y, 12, h, rock);
        oval(x, y - h, 10, 4, p.ink);
        oval(x, y - h, 8, 2, land.world.c === 5 ? p.blush : p.mist);
        for (let i = 0; i < 12; i++)
          oval(
            x + rand(10) - 4 - i * 0.5,
            y - h - 3 - i * 2,
            2 + rand(6),
            3 + rand(4),
            p.ivory,
            0.23
          );
      }
      break;
    }
    case 'reef':
    case 'kelp': {
      water(b, 48, 65, 41, 25);
      for (let i = 0; i < 11; i++)
        starPlant(b, 15 + rand(65), 69 + rand(15), i % 2 ? green : threads.brick, rand(22) + 12);
      if (kind === 'reef') glasshouse(b, 17, 29, 62, 51, blue, u);
      else {
        post(b, 17, 25, 60, t);
        post(b, 79, 25, 60, t);
        flags(b, 17, 27, 62, 6, t, u);
      }
      break;
    }
    case 'tower':
    case 'glass': {
      const high = kind === 'tower';
      for (let side of [-1, 1]) {
        const x = side < 0 ? 12 : 58,
          y = high ? 28 : 47;
        glasshouse(b, x, y, 26, 90 - y, t, u);
        if (!high) cupola(b, x + 13, y, 11, t, blue);
      }
      glasshouse(b, 30, high ? 12 : 31, 37, high ? 76 : 58, u, t);
      if (!high) cupola(b, 48, 30, 17, t, u);
      oldGate(b, 48, 86, 12, 29, t, u);
      break;
    }
    case 'mill': {
      glasshouse(b, 27, 46, 42, 42, ochre, t);
      flysheet(b, 19, 28, 57, 19, 28, t, u, 2);
      for (let i = 0; i < 4; i++)
        for (let k = 0; k < 29; k++) {
          const a = (i * Math.PI) / 2 + Math.PI * 0.17;
          const x = 48 + Math.round(Math.cos(a) * k),
            y = 44 + Math.round(Math.sin(a) * k);
          l(
            x,
            y,
            x - 8 * Math.sin(a),
            y + 8 * Math.cos(a),
            k < 8 ? p.ink : k % 5 ? p.ivory : p.oak
          );
          r(x, y, 2, 2, p.walnut);
        }
      wheel(b, 48, 44, 6, ochre);
      break;
    }
    case 'arch': {
      for (const x of [24, 72]) oldGate(b, x, 79, 14, 39, u, t);
      oldGate(b, 48, 89, 21, 56, t, u);
      cupola(b, 48, 34, 17, t, u);
      break;
    }
    case 'winch': {
      branch(b, 24, 88, 24, 25, t, 12);
      branch(b, 15, 31, 73, 31, ochre, 6);
      branch(b, 28, 61, 58, 31, t, 7);
      l(31, 15, 75, 30, p.walnut);
      l(31, 15, 19, 30, p.walnut);
      r(29, 12, 4, 21, t[1]);
      flags(b, 35, 17, 33, 4, t, u);
      r(72, 33, 2, 32, p.walnut);
      r(59, 61, 26, 20, t[0]);
      r(60, 63, 24, 16, t[2]);
      for (let v = 61; v < 84; v += 5) r(v, 64, 2, 14, t[3]);
      wheel(b, 31, 65, 18, ochre);
      sill(b, 11, 85, 76);
      break;
    }
    case 'scope': {
      glasshouse(b, 13, 61, 70, 26, t, u);
      cupola(b, 48, 61, 29, t, u);
      for (let k = 0; k < 34; k++) {
        const x = 49 + k,
          y = 45 - k * 0.77;
        l(x - 6, y - 8, x + 6, y + 8, t[0]);
        l(x - 5, y - 7, x + 5, y + 7, k % 10 ? t[3] : p.straw);
        d(x - 3, y - 6, p.mist);
      }
      oval(80, 20, 9, 10, t[0]);
      oval(80, 20, 8, 8, p.oak);
      oval(81, 20, 6, 6, p.deep);
      oval(79, 17, 3, 2, p.mist);
      break;
    }
  }
  // Family-coloured number flags on the viewing rail.
  for (let s of [-1, 1]) {
    const a = s < 0 ? 11 : 84;
    post(b, a, 68, 23, u);
    const ribbon = [t, u, ochre, linen][(variation + land.site.v) % 4];
    for (let i = 0; i < 9; i++) r(a - s * i, 68, 1, 8 - Math.floor(i * 0.6), ribbon[i % 6 ? 2 : 3]);
  }
}

function structure(b, land, o, restored) {
  const { r, d, oval, gem, l, rand } = b;
  const [t, u] = colours(land),
    shade = land.profile.id % 3;
  const { kind } = o;
  oval(48, 87, kind === 'pillar' || kind === 'screen' ? 8 : 37, 6, p.shade, 0.44);
  switch (kind) {
    case 'feature':
      feature(b, land, t, u);
      break;
    case 'tent': {
      for (let x of [15, 48, 80]) post(b, x, 37, 52, t);
      textilePanel(b, 24, 56, 47, 26, u, t);
      flysheet(b, 6, 25, 84, 26, 41, t, u, shade);
      flags(b, 15, 49, 66, 4, linen, u);
      sill(b, 15, 80, 65);
      rolls(b, 21, 79, u);
      letter(b, 50, 72, u);
      r(67, 68, 6, 11, p.walnut);
      gem(70, 66, 5, p.straw);
      gem(70, 66, 3, p.ivory);
      break;
    }
    case 'ruin':
      for (let x of [21, 72]) {
        const h = 26 + rand(25);
        shaft(b, x, 89 - h, h, ochre);
        for (let j = 0; j < 6; j++) r(x - 6 + rand(9), 89 - h - rand(5), 4, 5, p.cedar);
      }
      oldGate(b, 47, 88, 19, 51, t, u);
      for (let j = 0; j < 6; j++) r(39 + rand(19), 42 + rand(28), 5, 1, t[1]);
      for (let i of [15, 65]) starPlant(b, i, 88, forest, 19);
      break;
    case 'archive':
      if (restored) {
        for (let x of [19, 76]) shaft(b, x, 35, 54, t);
        oldGate(b, 48, 88, 24, 57, u, t);
        cupola(b, 48, 31, 17, t, u);
        braid(b, 10, 31, 76, t, u);
        textilePanel(b, 36, 63, 24, 23, t, u);
      } else {
        for (let i = 0; i < 6; i++) jagged(b, 19 + i * 11, 83 + rand(6), 10, 21 + rand(23), t);
        for (let i of [23, 67]) starPlant(b, i, 86, u, 16);
        r(40, 80, 16, 5, p.walnut);
        r(41, 81, 14, 1, p.gilt);
      }
      break;
    case 'bench':
      for (let x of [17, 78]) post(b, x, 61, 30, t);
      flags(b, 17, 61, 61, 2, t, u);
      sill(b, 12, 82, 72);
      for (let x of [31, 48, 65]) {
        r(x - 5, 69, 10, 14, p.walnut);
        r(x - 4, 70, 8, 11, t[2]);
        gem(x, 75, 3, p.gilt);
        gem(x, 75, 1, p.ink);
      }
      break;
    case 'gantry':
      for (let x of [14, 81]) post(b, x, 49, 42, t);
      r(13, 47, 70, 4, p.walnut);
      r(14, 47, 68, 1, p.oak);
      for (let k = 0; k < 7; k++) {
        r(25 + k * 7, 52, 1, 20, p.walnut);
        d(25 + k * 7, 71, p.straw);
      }
      l(24, 72, 68, 72, p.ink);
      sill(b, 20, 75, 54);
      wheel(b, 69, 58, 10, ochre);
      break;
    case 'screen':
      post(b, 48, 52, 40, t);
      r(40, 57, 16, 21, p.walnut);
      r(41, 58, 14, 19, u[2]);
      gem(48, 67, 6, u[4]);
      gem(48, 67, 4, u[1]);
      break;
    case 'pillar':
      shaft(b, 48, 52, 39, ochre);
      gem(48, 50, 6, t[1]);
      gem(48, 50, 4, p.gilt);
      break;
  }
}
function textilePanel({ r, d, gem }, x, y, w, h, t, u) {
  r(x, y, w, h, p.walnut);
  r(x + 1, y + 1, w - 2, h - 2, t[2]);
  for (let i = 0; i < w; i += 4) {
    r(x + i, y, 1, h, t[1]);
    d(x + i, y + 2, p.ivory);
  }
  for (let i = x + 5; i <= x + w - 5; i += 9) {
    gem(i, y + h / 2, 4, t[3]);
    gem(i, y + h / 2, 2, u[3]);
  }
}
function crown(b, land, small, k) {
  const { r, d, oval, rand, l } = b;
  const { c } = land.world;
  const [t, u] = colours(land);
  const kind = land.profile.art;
  const x = 24,
    y = 46;
  oval(x, y, small ? 7 : 10, 2, p.ink, 0.34);
  if (small) {
    if ([0, 1, 4, 6].includes(c)) starPlant(b, x, y - 1, k % 3 ? green : u, k % 2 ? 9 : 5);
    else jagged(b, x, y - 1, 6, 9 + rand(4), c === 2 ? ochre : t);
    return;
  }
  if (['caps', 'kelp', 'reef'].includes(kind)) {
    for (let i = -1; i <= 1; i++) starPlant(b, x + i * 6, y, u, 16 + rand(9));
    if (kind === 'caps') {
      r(x - 2, 23, 5, 18, p.straw);
      oval(x, 24, 13, 6, t[0]);
      oval(x, 22, 12, 7, t[2]);
      r(x - 6, 18, 4, 2, p.gilt);
      r(x + 2, 21, 3, 2, p.gilt);
    }
  } else if (kind === 'pine' || c === 3) cone(b, x, y, 13, true);
  else if (kind === 'bamboo') {
    for (let j = 0; j < 4; j++) {
      const a = x - 8 + j * 5,
        h = y - rand(13) - 22;
      r(a, h, 4, y - h, green[1]);
      r(a + 1, h, 2, y - h, green[3]);
      for (let v = h + 5; v < y; v += 8) {
        r(a - 1, v, 6, 2, green[1]);
        l(a + 1, v, a + 7, v - 7, green[3]);
      }
    }
  } else if (kind === 'palms') {
    r(x - 2, 17, 6, 26, p.walnut);
    r(x - 1, 17, 2, 25, p.oak);
    fronds(b, x, 16, green);
  } else if ([0, 1, 6].includes(c)) {
    r(x - 2, 25, 6, 19, p.walnut);
    r(x - 1, 25, 2, 18, p.cedar);
    leaves(b, x, y - 21, 13, 12, k % 2 ? green : forest);
    leaves(b, x - 6, y - 16, 8, 6, k % 2 ? green : forest);
    if (k % 2) for (let i = 0; i < 4; i++) d(x + rand(14) - 8, 20 + rand(9), p.ivory);
  } else if (c === 9 || c === 10) {
    const h = 19 + rand(17);
    glasshouse(b, x - 9, y - h, 19, h, t, u);
    r(x - 10, y - h + 1, 21, 3, t[3]);
  } else jagged(b, x, y - 1, 10, 19 + rand(17), c === 2 ? ochre : t);
}
export function sprites(land, restored) {
  const w = workbench({ id: 'range-' + land.site.id }, 'oasis'),
    images = {};
  const add = (name, width, draw) => {
    w.layer(name, 0, 0, width, width, 0, draw);
    images[name] = w.extras.at(-1).canvas;
  };
  for (const o of land.props)
    if (!images[o.kind]) add(o.kind, 96, (b) => structure(b, land, o, restored));
  for (const s of ['crown', 'trim'])
    for (let k = 0; k < 6; k++) add(s + k, 48, (b) => crown(b, land, s === 'trim', k));
  return images;
}
