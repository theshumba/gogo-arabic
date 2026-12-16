// Each desk has a standing place. The shelf, door, tags and parcel-sized
// worktables share the same clearance map as the player and the steward.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { textile } from '../../art/craft/details.js';
import { post, flags, flysheet } from '../../art/craft/canvaswork.js';
import { box, windowArch, arch, brass, lamp } from './materials.js';

export function districtFloor(b, c, t, u, s) {
  const { r, d, l, gem, oval, rand } = b;
  if ([2, 5, 7, 10, 11].includes(c)) {
    const palette = c === 2 ? brass : s;
    for (let y = 64; y <= 176; y += 16)
      for (let x = 16; x < 336; x += 16) {
        r(x, y, 16, 16, palette[2]);
        r(x + 1, y + 1, 15, 15, palette[3]);
        if (c === 5 && (x + y) % 32 === 0) r(x + 1, y + 1, 15, 15, palette[4], 0.36);
        r(x + 1, y + 1, 12, 1, palette[4], 0.4);
        r(x + 1, y + 2, 1, 10, palette[4], 0.4);
        if (rand(4) === 0) d(x + 4 + rand(8), y + 4 + rand(8), palette[4]);
        if (c === 2 || c === 11 || c === 5) gem(x, y, 2, t[1]);
        if (c === 7)
          for (let j = 0; j < 4; j++)
            r(x + rand(11), y + rand(14), rand(4) + 2, 1, palette[4], 0.27);
      }
  }
  if ([4, 10].includes(c)) {
    for (let y of [77, 160]) {
      const k = c === 4 ? p.walnut : p.ink;
      for (let dx = 16; dx < 336; dx += 8) r(dx, y - 2, 5, 17, k, 0.57);
      for (let dy of [0, 10]) {
        r(16, y + dy, 320, 3, k);
        r(16, y + dy, 320, 1, c === 4 ? p.gilt : s[4]);
        for (let j = 24; j < 330; j += 16) d(j, y + dy + 1, p.ivory);
      }
    }
  }
  if (c === 1) {
    for (let x = 16; x < 335; x += 7) {
      r(x, 64, 7, 128, p.timber);
      r(x, 64, 5, 128, p.cedar);
      r(x + 1, 64, 1, 128, p.oak);
      for (let y = 64 + rand(27); y < 188; y += 24 + rand(11)) {
        r(x, y, 6, 2, p.timber);
        r(x + 1, y, 4, 1, p.straw);
      }
    }
  }
  if (c === 6) {
    for (let j = 0; j < 400; j++) {
      const x = rand(316) + 16,
        y = 65 + rand(123);
      l(x, y, x + rand(4) + 1, y + rand(4) - 2, j % 2 ? p.gilt : p.cedar, 0.74);
    }
  }
  if ([5, 8, 11].includes(c)) {
    const cx = c === 5 ? 176 : 168,
      cy = c === 8 ? 123 : 128;
    for (let i = 0; i < 4; i++) oval(cx, cy, 63 - 4 * i, 49 - 3 * i, [t[0], t[3], u[1], t[2]][i]);
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      gem(
        Math.round(cx + 55 * Math.sin(a)),
        Math.round(cy + 43 * Math.cos(a)),
        i % 3 === 0 ? 3 : 1,
        p.gilt
      );
      if (i % 3 === 0) {
        const x = Math.round(cx + 43 * Math.sin(a)),
          y = Math.round(cy + 32 * Math.cos(a));
        if (c !== 11) for (let j = -2; j <= 2; j++) l(x, y, cx + j * 2, cy + j, t[j === 0 ? 4 : 1]);
        else {
          oval(x, y, 6, 6, u[1]);
          oval(x - 2, y - 2, 2, 2, u[3]);
        }
      }
    }
    gem(cx, cy, 10, t[1]);
    gem(cx, cy, 7, u[3]);
    gem(cx, cy, 4, p.gilt);
  }
  if (c === 2 || c === 7) {
    for (const x of [143, 207]) {
      r(x, 64, 4, 128, t[1]);
      r(x + 1, 64, 2, 128, t[3]);
      for (let y = 74; y < 190; y += 16) gem(x + 2, y, 3, t[4]);
    }
  }
  if (c === 9) {
    for (let y = 68; y < 190; y += 8) {
      r(16, y, 320, 2, p.walnut);
      for (let x = 16; x < 336; x += 8) r(x, y + 2, 7, 5, t[((x + y) % 3) + 1]);
    }
  }
  const carpets = [
    [[63, 76, 224, 94]],
    [
      [33, 71, 87, 84],
      [202, 76, 110, 77],
    ],
    [
      [45, 89, 102, 40],
      [211, 90, 86, 41],
    ],
    [
      [39, 68, 273, 107],
      [67, 82, 216, 77],
    ],
    [[77, 99, 117, 40]],
    [],
    [
      [46, 89, 92, 79],
      [193, 78, 102, 92],
    ],
    [
      [33, 66, 85, 34],
      [212, 107, 100, 50],
    ],
    [],
    [
      [56, 65, 80, 119],
      [217, 65, 80, 119],
      [143, 70, 66, 96],
    ],
    [[32, 97, 92, 40]],
    [],
  ][c];
  for (let i = 0; i < carpets.length; i++) {
    const [x, y, w, h] = carpets[i],
      k = i % 2 ? t : u;
    textile(b, x, y, w, h, i % 2 ? u : t, k);
    if (w > 160)
      for (let dx of [38, 61, w - 38, w - 61]) {
        for (let dy of [h / 2 - 13, h / 2 + 13]) {
          gem(x + dx, Math.floor(y + dy), 7, k[1]);
          gem(x + dx, Math.floor(y + dy), 4, k[3]);
          gem(x + dx, Math.floor(y + dy), 2, p.gilt);
        }
      }
  }
}
function roundWindow(b, x, y, sz, t, c) {
  const { oval, r, d } = b;
  for (let i = 0; i < 5; i++)
    oval(x, y, sz - i, sz - i, [t[0], p.oak, p.straw, p.walnut, c === 11 ? t[0] : p.sky][i]);
  if (c === 11) {
    oval(x + 3, y + 3, 5, 5, threads.azure[3]);
    oval(x + 1, y + 2, 2, 1, p.mist);
    for (let j = 0; j < 6; j++) d(x + b.rand(12) - 8, y + b.rand(9) - 8, p.frost);
  } else {
    r(x - sz + 5, y + 1, 2 * sz - 10, 4, t[2]);
    r(x - sz + 5, y + 1, 2 * sz - 10, 1, p.mist);
    for (let j = 0; j < 4; j++) r(x - 5 + b.rand(9), y + 4 + b.rand(4), 3, 1, t[4]);
  }
}
export function districtWall(b, c, t, u, s, weather) {
  const { r, d, l, oval, rand } = b;
  if (c === 1 || c === 8) {
    // An open wall with a view between the uprights.
    r(17, 13, 318, 42, c === 8 ? p.sky : t[1]);
    for (let i = 0; i < 28; i++) {
      const x = 25 + rand(300),
        y = 22 + rand(23),
        v = c === 1 ? t : threads.azure;
      oval(x, y, 8, 5, c === 1 ? v[2] : p.mist);
      oval(x, y - 2, 7, 4, c === 1 ? v[3] : p.frost);
      d(x, y - 3, v[4]);
    }
    for (let x = 18; x < 331; x += 16) r(x, 39, 3, 22, t[0]);
    box(b, 18, 37, 318, 5, brass);
    for (let x of [17, 95, 123, 229, 257, 335]) post(b, x, 6, 60, brass);
    if (c === 1) flysheet(b, 21, 4, 309, 9, 14, t, u, 1);
    else for (let x of [23, 265]) flags(b, x, 10, 66, 8, u, t);
  } else if (c === 4 || c === 11) {
    for (let x of [45, 92, 260, 307]) roundWindow(b, x, 30, c === 11 ? 17 : 14, t, c);
    if (c === 4)
      for (const x of [27, 252])
        for (let i = 0; i <= 14; i++) {
          const y = 38 + Math.round(Math.sin((i * Math.PI) / 14) * 11);
          l(x + i * 5, y, x + i * 5 + 3, y + 6, p.straw, 0.8);
          l(x + i * 5, y, x + i * 5 - 3, y + 6, p.gilt, 0.85);
        }
    else
      for (let x of [16, 116, 236, 336]) {
        r(x - 4, 11, 9, 48, t[0]);
        r(x - 1, 11, 3, 48, t[2]);
        r(x, 15, 1, 32, p.mist);
      }
  } else if (c === 2 || c === 5) {
    for (let x of [54, 100, 252, 298]) {
      arch(b, x, 56, 14, 26, s, t, c === 2);
      if (c === 2) {
        r(x - 4, 31, 8, 18, p.straw);
        r(x - 3, 31, 3, 18, p.gilt);
      } else
        for (let j = 0; j < 3; j++) {
          oval(x, 47 - j * 8, 6, 3, j % 2 ? u[3] : p.oak);
          oval(x, 46 - j * 8, 5, 1, t[0]);
        }
    }
    if (c === 2) for (let j of [19, 228]) flysheet(b, j, 8, 106, 7, 14, t, u, 0);
  } else if (c === 9) {
    for (let x of [19, 240]) {
      flysheet(b, x, 9, 93, 13, 25, t, u, 1);
      for (let j = 0; j < 4; j++) {
        l(x + 13 + 23 * j, 19, x + 13 + 23 * j, 45, p.ink);
        lamp(b, x + 13 + 23 * j, 45, j % 2);
      }
    }
  } else if (c === 10) {
    for (let x of [72, 280]) {
      windowArch(b, x, 54, 43, 25, t, c, weather);
      for (let k of [-47, 47]) {
        post(b, x + k, 6, 60, s);
        l(x + k, 10, x + k / 3, 38, s[1]);
      }
    }
    for (let j = 12; j < 338; j += 6) r(j, 9, 3, 3, p.gilt);
  } else if (c === 3) {
    for (let x of [84, 268]) {
      windowArch(b, x, 49, 26, 18, t, c, 'Blizzard');
      for (let k of [-30, 30]) {
        textile(b, x + k - 8, 13, 16, 39, u, t);
        r(x + k - 7, 18, 14, 3, p.gilt);
      }
    }
  } else if (c === 6) {
    for (let x of [46, 83, 269, 306]) {
      windowArch(b, x, 47, 13, 20, t, c, weather);
      for (let j = 0; j < 8; j++) {
        const y = 30 + j * 3;
        l(x - 12, y, x + 9, y + 3, t[1], 0.45);
      }
    }
    flags(b, 14, 8, 320, 5, t, u);
  } else if (c === 7) {
    for (let x of [44, 93, 259, 308]) {
      arch(b, x, 54, 16, 21, s, t);
      lamp(b, x, 34, 1);
    }
  } else {
    for (let x of [83, 269]) {
      windowArch(b, x, 46, 27, 18, t, c, weather);
      for (let y = 0; y < 32; y++) r(x - 27 - y / 2, 65 + y, 54, 1, p.gilt, (32 - y) / 175);
    }
    for (let x of [12, 121, 231, 339]) post(b, x, 9, 56, brass);
    flags(b, 22, 9, 306, 7, t, u);
  }
}
