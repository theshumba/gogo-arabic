import { box, brass, arch, windowArch, lamp, interiorPalette } from './materials.js';
import { districtFloor, districtWall } from './pavilions.js';
// Cutaway walls at three native tile rows. The room map owns every occupied
// square; these routines only dress those squares and the stage behind them.
import { paint as p } from '../../art/craft/pixel.js';
import { textile, braid } from '../../art/craft/details.js';
import { post } from '../../art/craft/canvaswork.js';
function floor(b, board, t, u, s) {
  const { r, d, l, rand } = b;
  const { n, c, seed } = board;
  const wood = n === 0 || n === 5,
    granite = n === 2 || n === 4;
  const material = wood ? brass : s;
  r(0, 0, 352, 208, p.surround);
  r(13, 52, 326, 140, material[1]);
  const h = wood ? 8 : granite ? 16 : 12,
    w = wood ? 48 : granite ? 16 : 24;
  for (let y = 56; y < 192; y += h) {
    const off = granite ? 0 : (((y - 56) / h) % 2) * Math.floor(w / 2);
    for (let x = 0 - off; x < 340; x += w) {
      const k = rand(5);
      r(x + 1, y + 1, w - 1, h - 1, material[3]);
      r(x + 1, y + 1, w - 1, h - 1, material[k === 0 ? 4 : 2], wood ? 0.5 : 0.33);
      r(x + 1, y + 1, w - 2, 1, material[4], 0.44);
      r(x + 1, y + 2, 1, h - 4, material[4], 0.36);
      if (wood) {
        r(x + 3 + rand(w / 2), y + 3 + rand(3), rand(12) + 2, 1, material[4], 0.3);
        d(x + w - 4, y + h - 2, p.walnut, 0.6);
      } else if (granite) {
        r(x, y, 2, 2, s[1]);
        d(x + 1, y + 1, s[5]);
        if (k === 2) d(x + 5 + rand(7), y + 5 + rand(5), s[4]);
      } else {
        if (!k) {
          l(x + 4, y, x + 9, y + 6, s[1], 0.58);
          l(x + 8, y + 6, x + 6, y + 9, s[1], 0.58);
        }
        for (let i = 0; i < 9; i++)
          d(x + 2 + rand(w - 2), y + 2 + rand(h - 2), s[rand(2) ? 2 : 4], 0.5);
      }
    }
  }
  r(0, 192, 352, 16, p.surround);
  if (n === 0) districtFloor(b, c, t, u, s);
  else if (wood) {
    const wide = n === 5 || c % 3 === 0;
    const carpet = n === 5 ? u : t;
    textile(b, wide ? 84 : 144, 75, wide ? 184 : 64, wide ? 90 : 74, carpet, wide ? t : u);
    if (!wide) {
      for (let j of [32, 242]) textile(b, j, 81, 78, 34, u, t);
    }
  } else if (n === 4) {
    for (const x of [88, 168, 248]) {
      const shift = x < 160 ? 1 : x > 224 ? -1 : 0;
      const node = x + 8;
      for (const dx of [-2, 2]) {
        r(node + dx, 117, 1, 37, brass[3]);
        l(node + dx, 117, node + dx + shift * 40, 90, brass[3]);
        r(node + dx + shift * 40, 90, Math.max(1, 176 - node - shift * 40), 1, brass[3]);
      }
    }
    textile(b, 145, 70, 62, 72, t, u);
  } else if (n === 2) {
    for (let line = 0; line < 2; line++) {
      for (let j = 0; j < 320; j++) {
        const theta = (Math.PI * 2 * j) / 320;
        d(
          176 + (75 - line * 4) * Math.sin(theta),
          116 + (44 - line * 3) * Math.cos(theta),
          p.straw,
          0.75
        );
      }
    }
    for (let i = 0; i < 12; i++) {
      const x = 176 + 73 * Math.sin((i * Math.PI) / 6),
        y = 116 + 42 * Math.cos((i * Math.PI) / 6);
      b.gem(Math.round(x), Math.round(y), 3, t[0]);
      b.gem(Math.round(x), Math.round(y), 2, t[3]);
    }
    for (let i = -1; i <= 1; i++) l(176 + i * 9, 76, 176 + i * 50, 148, p.straw, 0.48);
  } else if (n === 1) {
    for (let x = 62; x < 292; x += 13) {
      for (let y = 86; y <= 157; y += 16) r(x + rand(5), y, 3, 2, p.straw, 0.32);
    }
    for (let j = 0; j < 90; j++) {
      const x = rand(298) + 28,
        y = 72 + rand(115);
      if ((x + seed) % 2) r(x, y, rand(4) + 1, 1, s[4], 0.66);
    }
  }
  r(15, 60, 322, 16, p.shade, 0.18);
  r(15, 60, 322, 9, p.shade, 0.23);
  r(15, 61, 8, 128, p.shade, 0.2);
  r(329, 61, 8, 128, p.shade, 0.22);
}
function cliff(b, n, t, s) {
  const { r, d, l, rand, oval } = b;
  r(4, 6, 344, 58, s[0]);
  for (let y = 0; y < 56; y += 14) {
    for (let x = 6; x < 346; x += 16) {
      const h = 13 + rand(4),
        k = 10 + rand(4),
        j = x - rand(2);
      for (let i = 0; i < h; i++) {
        const bias = i < 4 ? 4 - i : i > h - 5 ? i - (h - 5) : 0;
        const a = j + bias,
          w = 16 - 2 * bias,
          top = y + i + 6;
        r(a, top, w, 1, s[i > h - 4 ? 1 : i > 5 ? 2 : 3]);
        r(a, top, 2, 1, s[i > 3 ? 3 : 4]);
        r(a + w - 3, top, 2, 1, s[1]);
        if (i === 2) r(a + 3, top, w - 5, 1, s[4]);
        if (i === 6) d(a + rand(k), top, s[4]);
      }
    }
  }
  for (let x = 10; x < 339; x += 17 + rand(12)) {
    const length = rand(13) + 7;
    for (let h = 0; h < length; h++)
      r(
        x - Math.floor((length - h) / 4),
        5 + h,
        Math.floor((length - h) / 2) + 1,
        1,
        s[h < length / 2 ? 1 : 2]
      );
    if (n === 3 || rand(2) === 0) {
      const mid = rand(28) + 10;
      for (let h = 0; h < mid; h++) {
        const j = x + Math.round(Math.sin(h * 0.25) * 2);
        d(j, 4 + h, t[1]);
        if (h % 5 === 2) oval(j + (h % 2 ? 2 : -2), 4 + h, 2, 1, t[3]);
      }
    }
  }
  for (let x of [48, 302]) {
    l(x, 16, x, 40, p.ink);
    lamp(b, x, 43, n === 3 ? 1 : 0);
  }
}
export function base(b, board, weather) {
  const { r, d, l, rand } = b;
  const { t, u, s } = interiorPalette(board);
  const { c, n } = board;
  floor(b, board, t, u, s);
  if (n === 1 || n === 3) cliff(b, n, t, s);
  else {
    r(6, 7, 340, 59, s[1]);
    for (let x = 8; x < 344; x += 8) {
      r(x, 9, 7, 54, s[2]);
      r(x + 1, 9, 1, 54, s[3]);
      if (x % 16 === 0)
        for (let y = 12; y <= 44; y += 8) {
          b.gem(x + 3, y, 3, s[3]);
          d(x + 3, y, s[4]);
        }
    }
    r(6, 49, 340, 16, s[0]);
    for (let x = 8; x < 344; x += 12) box(b, x, 49, 12, 13, t);
    box(b, 8, 59, 336, 6, s);
    braid(b, 8, 5, 336, t, u);
    if (n === 2) {
      for (let x of [72, 280]) windowArch(b, x, 53, 46, 24, t, c, weather);
    } else if (n === 4) {
      for (let x of [92, 260]) arch(b, x, 55, 17, 22, s, t, false);
    } else if (n === 0) districtWall(b, c, t, u, s, weather);
    else {
      for (let x of [83, 269]) windowArch(b, x, 46, 27, 18, t, c, weather);
      for (let x of [12, 121, 231, 339]) post(b, x, 9, 56, brass);
    }
    for (let x of [132, 220]) {
      l(x, 7, x, 29, p.ink);
      lamp(b, x, 32, c === 3 ? 1 : 0);
    }
  }
  for (let side of [0, 1]) {
    const x = side ? 336 : 1;
    r(x, 60, 15, 132, s[0]);
    for (let y = 60; y < 190; y += 12) {
      box(b, x + 1, y, 13, 12, s);
      if (rand(4) === 1) {
        d(x + 7, y + 3, s[1]);
        d(x + 6, y + 4, s[1]);
      }
    }
    r(x + (side ? 1 : 12), 63, 2, 128, s[5], 0.5);
  }
  for (let x of [0, 192]) {
    box(b, x, 191, 160, 10, s);
    for (let i = x + 4; i < x + 160; i += 16) {
      if (n === 1 || n === 3) r(i, 191, 8, 2, s[4]);
      else b.gem(i + 2, 195, 2, t[3]);
    }
  }
}
