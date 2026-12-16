// The actual obstacle rectangles are the only solid scenery inside the border.
// All recesses, fast strips, mud and shallows are on the playable floor.
import { paint as p, threads as t } from '../../art/craft/pixel.js';
import { flags, flysheet, ochre } from '../../art/craft/canvaswork.js';
import { braid, fronds, smallShip } from '../../art/craft/details.js';
import {
  banner,
  watch,
  water,
  sea,
  cloud,
  meadow,
  cliffs,
  coast,
  silks,
  pine,
  panel,
} from './harbour.js';
import { xy } from './coast.js';

function citrus(b, x, y, fruit) {
  const { r, d, oval, rand } = b;
  oval(x + 2, y - 2, 11, 4, p.ink, 0.3);
  r(x - 2, y - 10, 5, 10, p.ink);
  r(x - 1, y - 10, 3, 9, p.timber);
  r(x - 1, y - 8, 1, 7, p.oak);
  for (let i = -1; i <= 1; i++) {
    const j = x + i * 5,
      k = y - 13 + (i !== 0 ? 4 : 0);
    oval(j, k, 7, 7, meadow[0]);
    oval(j, k - 1, 6, 6, meadow[1]);
    oval(j - 1, k - 2, 5, 5, meadow[2]);
    oval(j - 1, k - 3, 4, 3, meadow[3]);
    r(j - 3, k - 5, 4, 2, meadow[4]);
    for (let a = 0; a < 5; a++) {
      const u = j + rand(10) - 5,
        v = k + rand(7) - 5;
      if (!a || rand(4) === 0) {
        r(u, v, 3, 3, fruit[1]);
        r(u, v, 2, 2, fruit[3]);
        d(u, v, fruit[4]);
      } else r(u, v, 2, 1, meadow[rand(4) + 1]);
    }
  }
}
function rail(b, x, y, w, T) {
  const { r, d } = b;
  r(x, y, w, 7, p.walnut);
  r(x, y + 1, w, 2, p.oak);
  r(x, y + 4, w, 1, p.cedar);
  r(x, y + 1, w, 1, p.gilt);
  for (let i = x + 2; i < x + w - 3; i += 13) {
    r(i, y - 3, 5, 13, p.ink);
    r(i + 1, y - 2, 3, 11, T[1]);
    r(i + 1, y - 2, 1, 10, T[2]);
    r(i, y - 2, 5, 2, T[3]);
    r(i, y - 2, 3, 1, p.ivory);
    d(i + 2, y + 5, p.straw);
  }
}
function quay(b, x, y, w, h) {
  const { r, d, rand } = b;
  r(x, y, w, h, p.ink);
  for (let i = y + 1; i < y + h - 1; i += 6) {
    const v = Math.min(5, y + h - i - 1);
    r(x + 1, i, w - 2, v, p.cedar);
    r(x + 1, i, w - 5, 1, p.oak);
    if (v > 2) {
      r(x + 3 + rand(4), i + 2, Math.floor(w / 3), 1, p.timber, 0.65);
      d(x + 2, i + 1, p.ink);
      d(x + w - 3, i + 1, p.ink);
    }
  }
}
function field(b, { d }) {
  const { r, d: dot, rand, oval } = b;
  r(0, 0, 400, 240, meadow[3]);
  r(0, 29, 400, 195, coast[3]);
  for (let i = 0; i < 650; i++) {
    const x = rand(400),
      y = 31 + rand(192);
    r(x, y, rand(8) + 2, rand(3) + 1, coast[rand(3) + 2], 0.44);
    if (i % 7 === 0) {
      r(x, y, 2, 1, coast[1], 0.55);
      dot(x + 2, y + 1, coast[5]);
    }
  }
  for (let i = 0; i < 45; i++) {
    const x = 8 + rand(380),
      y = 32 + rand(188);
    if (i % 3 !== 0 && x > 58 && x < 340) continue;
    oval(x, y, rand(9) + 5, rand(3) + 3, meadow[4], 0.57);
    r(x, y, 4, 1, meadow[2], 0.61);
    r(x + 1, y - 2, 1, 2, meadow[2], 0.61);
  }
  for (let i = 0; i < 400; i += 4) {
    const h = rand(4);
    r(i, 223 - h, 4, 23, meadow[2]);
    r(i, 223 - h, 4, 5, meadow[3]);
    r(i, 223 - h, 2, 1, meadow[4]);
  }
  for (let x of [0, 385]) {
    water(b, x, 0, 15, 224, 3);
    r(x + (x === 0 ? 13 : 0), 28, 2, 196, p.timber);
    for (let y = 42; y < 222; y += 29) fronds(b, x + 7, y, t.olive);
  }
  for (let x = 5; x < 400; x += 29) fronds(b, x, 238, t.olive);
  rail(b, 0, 229, 400, silks[d.column]);
}
function earthBank(b, bank, T) {
  const { r, rand, d, oval } = b,
    x = bank.x * 16,
    y = bank.y * 16,
    w = bank.w * 16,
    h = bank.h * 16;
  r(x + 4, y + 4, w, h, p.ink, 0.23);
  r(x, y, w, h, p.walnut);
  r(x + 1, y + 1, w - 2, h - 3, p.cedar);
  r(x + 2, y + 2, w - 4, h - 7, p.straw);
  r(x + 3, y + 3, w - 6, h - 9, p.oak);
  for (let i = x + 3; i < x + w - 5; i += 10 + rand(8)) r(i, y + h - 5, 2, 4, p.timber);
  if (bank.type === 0) {
    water(b, x + 4, y + 4, w - 8, h - 12, 3);
    r(x + 4, y + 4, w - 8, 2, sea[1], 0.8);
    for (let i = x + 10; i < x + w - 8; i += 13) fronds(b, i, y + h - 6, t.olive);
    for (let j = y + 12; j < y + h - 15; j += 17) {
      const i = x + 10 + rand(w - 19);
      oval(i, j, 4, 2, meadow[1]);
      oval(i - 1, j - 1, 3, 1, meadow[3]);
      d(i, j - 2, p.ivory);
    }
  } else if (bank.type === 1) {
    r(x + 4, y + 3, w - 8, h - 10, meadow[2]);
    for (let i = x + 5; i < x + w - 4; i += 5) r(i, y + 4, 1, h - 12, meadow[1]);
    const cols = Math.max(1, Math.floor(w / 23));
    for (let j = y + 20; j < y + h - 1; j += 22)
      for (let i = 0; i < cols; i++) citrus(b, x + Math.round(((i + 0.5) * w) / cols), j, T);
  } else {
    for (let j = y + 7; j < y + h - 8; j += 16)
      for (let i = x + 7; i < x + w - 10; i += 17) {
        r(i, j, 10, 10, p.walnut);
        r(i + 1, j + 1, 8, 7, p.oak);
        r(i + 1, j + 1, 8, 1, p.ivory);
        for (let k = 1; k <= 8; k++) {
          d(i + k, j + k, p.timber);
          d(i + k, j + 8 - k, p.straw);
        }
      }
    flysheet(
      b,
      x + 1,
      y + 1,
      w - 2,
      Math.min(20, h - 7),
      Math.floor(w * 0.48),
      T,
      ochre,
      bank.w % 3
    );
  }
}
function surf(b, { d }) {
  const { r, rand, d: dot } = b;
  water(b, 0, 0, 400, 240);
  for (let i = 0; i < 33; i++) {
    const y = rand(240),
      x = rand(400);
    for (let j = 0; j < 4; j++) {
      r(x + j * 7, y + (j % 2), 7, 1, sea[3], 0.8);
      dot(x + j * 7, y + (j % 2), j % 3 === 0 ? sea[5] : sea[4], 0.64);
    }
  }
  for (let i = 0; i < 400; i += 4) {
    const h = rand(5);
    r(i, 223 - h, 4, 23, sea[3]);
    r(i, 225 - h, 4, 23, sea[4]);
    r(i, 226 - h, 4, 23, sea[5]);
    r(i, 227 - h, 4, 23, coast[3]);
  }
  for (let x of [0, 385]) {
    quay(b, x, 0, 15, 240);
    for (let y = 32; y < 240; y += 23) {
      r(x + 4, y, 7, 9, p.ink);
      r(x + 5, y + 1, 5, 6, p.walnut);
      r(x + 5, y, 5, 4, p.oak);
      r(x + 5, y, 4, 1, p.gilt);
    }
  }
  for (const i of [20, 143, 264]) {
    quay(b, i, 224, 100, 20);
    rail(b, i, 230, 100, silks[d.column]);
  }
}
function reef(b, bank, T) {
  const { r, d, rand, oval, l } = b,
    x = bank.x * 16,
    y = bank.y * 16,
    w = bank.w * 16,
    h = bank.h * 16;
  r(x - 3, y - 2, w + 6, h + 4, sea[3]);
  r(x - 1, y - 1, w + 2, h + 2, sea[4]);
  r(x, y, w, h, sea[5]);
  for (let i = x - 2; i < x + w; i += 5) {
    r(i, y + h + rand(3), 4, 1, sea[5]);
    r(i, y - rand(4), 3, 1, sea[4]);
  }
  if (bank.type === 0) {
    quay(b, x + 2, y + 1, w - 4, h - 4);
    rail(b, x + 2, y + h - 10, w - 4, T);
    for (let i = x + 12; i < x + w - 6; i += 17)
      for (let j = y + 17; j < y + h - 9; j += 18) {
        oval(i, j, 6, 3, p.ink);
        r(i - 6, j - 10, 13, 10, p.ink);
        r(i - 5, j - 9, 11, 10, p.timber);
        r(i - 4, j - 9, 4, 10, p.cedar);
        for (const k of [-7, -2]) r(i - 5, j + k, 11, 1, T[0]);
        oval(i, j - 10, 6, 3, p.ink);
        oval(i, j - 10, 5, 2, p.straw);
        r(i - 3, j - 10, 7, 1, p.oak);
      }
    flags(b, x + 2, y + 1, w - 5, 1, T, t.brick);
  } else {
    r(x + 1, y + 1, w - 2, h - 2, cliffs[1]);
    r(x + 2, y + 2, w - 4, h - 4, cliffs[3]);
    r(x + 2, y + 2, w - 5, h - 7, coast[4]);
    r(x + 3, y + 2, w - 7, h - 9, bank.type === 2 ? meadow[3] : coast[5]);
    for (let i = x + 3; i < x + w - 3; i += 4 + rand(3)) r(i, y + h - 5, 2, 3, cliffs[2]);
    if (bank.type === 2) {
      for (let i = x + 7; i < x + w - 3; i += 14) fronds(b, i, y + h - 7, t.olive);
      for (let i = x + 16; i < x + w - 5; i += 25)
        for (let j = y + 23; j < y + h - 4; j += 26) {
          oval(i, j, 7, 2, meadow[0], 0.67);
          l(i - 3, j, i - 6, j - 15, p.ink);
          l(i - 2, j, i - 5, j - 15, p.timber);
          l(i - 1, j, i - 4, j - 15, p.oak);
          for (let k = -2; k <= 2; k++) {
            const v = i - 3 + 5 * k,
              u = j - 18 - 1 + Math.abs(k) * 2;
            for (let m = 0; m < 4; m++) {
              l(i - 5, j - 14, v, u - 3 + m, m === 0 ? meadow[4] : m > 2 ? meadow[0] : meadow[2]);
              l(
                v,
                u - 3 + m,
                v + k,
                u + 2 + m,
                m === 0 ? meadow[3] : m > 2 ? meadow[0] : meadow[1]
              );
            }
            r(v - 1, u, 3, 3, meadow[1]);
            d(v, u, meadow[3]);
            r(i - 7, j - 15, 3, 3, p.walnut);
            d(i - 5, j - 15, p.straw);
          }
        }
    } else {
      for (let v = 0; v < (w * h) / 22; v++)
        r(x + 4 + rand(w - 9), y + 4 + rand(h - 12), 2, 1, coast[3]);
      for (let base = x + 13; base < x + w - 5; base += 19)
        for (let j = y + 14; j < y + h - 4; j += 16) {
          const i = base + rand(7) - 2;
          if (rand(3) === 0) {
            fronds(b, i, j, t.pine);
            continue;
          }
          oval(i - 4, j + 1, 7, 3, coast[3]);
          const k = rand(3) + 4;
          oval(i, j, k + 2, 4, cliffs[0]);
          oval(i, j - 2, k + 1, 4, cliffs[2]);
          oval(i - 2, j - 4, k - 1, 3, cliffs[3]);
          r(i - k, j - 6, k, 2, cliffs[5]);
          oval(i + 4, j + 2, 3, 3, cliffs[1]);
          oval(i + 4, j + 1, 3, 2, cliffs[3]);
          d(i + 3, j, cliffs[5]);
        }
    }
  }
}
function sky(b) {
  const { r, oval, rand } = b;
  r(0, 0, 400, 240, cloud[2]);
  for (let y = 0; y < 162; y++) r(0, y, 400, 1, cloud[1], 1 - y / 162);
  oval(86, 45, 32, 32, cloud[4]);
  oval(86, 45, 30, 30, cloud[5]);
  for (let i = 0; i < 45; i++) {
    const x = rand(410),
      y = 35 + rand(210);
    oval(x, y, rand(24) + 5, rand(5) + 1, cloud[3], 0.42);
    r(x - 10, y, rand(46) + 7, 1, cloud[4], 0.37);
  }
  for (let j = 0; j < 2; j++)
    for (let a = -12; a < 430; a += 18 + rand(28)) {
      const y = 210 + j * 20,
        h = 40 + rand(70);
      for (let i = 0; i < h; i++) {
        const n = Math.floor(i * 0.72) + rand(2),
          v = y - h + i;
        r(a - n, v, n * 2 + 1, 1, cloud[1 - j], 0.21);
        r(a - n, v, n, 1, cloud[3 - j], 0.58);
        if (i < 15 + rand(7)) r(a - n, v, n, 1, cloud[4], 0.65);
      }
    }
  for (let x of [0, 388]) {
    r(x, 23, 12, 212, cliffs[0]);
    r(x + 1, 23, 9, 212, cliffs[2]);
    r(x + 1, 23, 2, 212, cliffs[4]);
    for (let y = 39; y < 240; y += 16) {
      r(x, y, 10, 2, cliffs[1]);
      if (y % 3 === 1) pine(b, x + 6, y, 17);
    }
  }
  for (let x = -5; x < 430; x += 10 + rand(13)) {
    const y = 229 + rand(6);
    oval(x, y, 22, 10, cloud[4]);
    oval(x - 3, y - 1, 15, 9, cloud[5]);
    oval(x + 5, y + 6, 21, 9, cloud[3]);
  }
}
function crag(b, bank, T) {
  const { r, d, rand, l } = b,
    x = bank.x * 16,
    y = bank.y * 16,
    w = bank.w * 16,
    h = bank.h * 16;
  const edge = Math.min(15, Math.floor(h / 2));
  r(x, y, w, h, cliffs[0]);
  r(x + 1, y + 1, w - 2, h - 2, cliffs[1]);
  r(x + 2, y + 1, w - 4, h - edge, cliffs[4]);
  r(x + 2, y + 1, w - 5, h - edge - 3, meadow[2]);
  r(x + 3, y + 2, w - 8, h - edge - 7, meadow[3]);
  for (let i = x + 1; i < x + w - 2; i += 3 + rand(6)) {
    const h0 = rand(edge - 3) + 3;
    r(i, y + h - edge - 2, 3, h0, cliffs[2]);
    r(i, y + h - edge - 2, 1, h0 - 2, cliffs[3]);
    d(i, y + h - edge - 3, cliffs[5]);
  }
  if (bank.type === 2) {
    for (let i = x + 7; i < x + w - 3; i += 14)
      for (let j = y + 15; j < y + h - edge + 4; j += 15) pine(b, i + rand(3), j, rand(8) + 13);
  } else if (bank.type === 1) {
    for (let i = x + 8; i < x + w - 5; i += 24) {
      if (i > x + 8) flags(b, i - 24, y + 1, 24, 3, T, t.brick);
      pine(b, i + 6, y + h - edge + 1, 12 + rand(5));
      l(i - 6, y + h - edge - 2, i, y, p.ink);
      l(i + 6, y + h - edge - 2, i, y, p.ink);
      r(i - 1, y, 3, h - edge - 1, p.walnut);
      r(i - 1, y, 1, h - edge - 1, p.straw);
      r(i, y, 8, 6, T[0]);
      r(i + 1, y + 1, 6, 4, T[2]);
      r(i + 1, y + 1, 3, 3, T[4]);
    }
  } else {
    for (let i = x + 16; i <= x + w - 13; i += 33)
      watch(b, i, y + Math.min(24, h - edge + 5), T, i === x + 16 ? 17 : 14);
    if (h >= 55) {
      for (let j = y + 26; j < y + h - edge; j += 3) r(x + 10 + rand(4), j, 9, 2, cliffs[5]);
      fronds(b, x + 22, y + 40, t.olive);
    }
    if (h > 40) for (let i = x + 7; i < x + w - 4; i += 11) pine(b, i, y + h - edge, 16);
  }
}

function skyline(b, { d }, T) {
  const { r, rand, oval } = b;
  if (d.region === 1) {
    quay(b, 0, 0, 400, 29);
    rail(b, 0, 21, 400, T);
    for (let x = 29; x < 390; x += 48) if (Math.abs(x - 200) > 35) smallShip(b, x, 21, T);
  } else if (d.region === 0) {
    r(0, 0, 400, 28, meadow[1]);
    for (let i = 0; i < 410; i += 17) citrus(b, i, 21 + rand(5), T);
    rail(b, 0, 23, 400, T);
  } else {
    for (let i = 0; i < 420; i += 12) {
      const y = 24 + rand(5);
      for (let j = 0; j < y; j++) r(i - j, j, 2 * j + 1, 1, j < 6 ? cloud[4] : cloud[0]);
      oval(i, y, 17, 3, cloud[3]);
    }
  }
  for (let x of [12, 276]) {
    if (d.region !== 2) {
      for (let k of [0, 91]) r(x + k + 10, 3, 4, 25, p.walnut);
      flysheet(b, x, 0, 112, 16, d.column % 2 ? 45 : 68, T, ochre, d.column % 3);
      braid(b, x, 15, 112, T, ochre);
    } else flags(b, x, 0, 112, 5, T, t.plum);
  }
  r(174, 0, 52, 28, p.walnut);
  r(175, 0, 50, 27, coast[2]);
  r(177, 0, 46, 25, coast[4]);
  for (let x of [174, 226]) flags(b, x === 174 ? 120 : x, 2, 54, 4, T, t.brick);
  watch(b, 200, 26, T, d.id);
}
function strips(b, { d, soft, fast }) {
  const { r, oval, rand, l } = b;
  for (const n of soft) {
    const [col, row] = xy(n),
      x = col * 16,
      y = row * 16;
    if (d.region === 0) {
      oval(x + 8, y + 8, 9, 8, p.timber, 0.46);
      for (let i = 0; i < 6; i++) r(x + rand(12), y + rand(15), 2 + rand(5), 1, coast[i % 3], 0.48);
    } else if (d.region === 1) {
      oval(x + 8, y + 8, 9, 8, sea[4], 0.44);
      for (let i = 0; i < 5; i++) r(x + rand(12), y + rand(15), 3 + rand(3), 1, sea[5], 0.59);
    } else {
      for (let i = 0; i < 4; i++) oval(x + 2 + rand(12), y + 4 + rand(9), 6, 4, cloud[4], 0.32);
    }
  }
  for (const n of fast) {
    const [col, row] = xy(n),
      x = col * 16,
      y = row * 16;
    if (d.region === 0) {
      r(x, y + 1, 16, 14, p.walnut);
      r(x, y + 2, 16, 12, p.cedar);
      for (let i = 1; i < 16; i += 4) {
        r(x + i, y + 2, 1, 12, p.oak);
        r(x + i + 2, y + 2, 1, 12, p.timber);
      }
    } else if (d.region === 1) {
      r(x, y + 1, 16, 13, sea[1], 0.56);
      r(x, y + 1, 16, 1, sea[4]);
      r(x, y + 13, 16, 1, sea[4]);
    } else {
      for (let i = 0; i < 3; i++) {
        l(x + 3, y + 5 + i * 3, x + 7, y + 3 + i * 3, cloud[1]);
        l(x + 7, y + 3 + i * 3, x + 12, y + 5 + i * 3, cloud[1]);
      }
    }
  }
}
const backgrounds = new Map();
export function backdrop(board) {
  if (backgrounds.has(board.d.id)) return backgrounds.get(board.d.id);
  const T = silks[board.d.column];
  const art = panel('Lanes ' + board.d.id, 400, 240, (b) => {
    [field, surf, sky][board.d.region](b, board);
    strips(b, board);
    for (const bank of board.banks) [earthBank, reef, crag][board.d.region](b, bank, T);
    skyline(b, board, T);
    const { gem, oval } = b;
    for (let side = 0; side < 2; side++) {
      const [x, y] = xy(board.home[side][0]),
        u = x * 16 + 8,
        v = y * 16 + 8;
      const c = side ? banner[3] : banner[0];
      oval(u, v, 14, 11, c[0]);
      oval(u, v, 13, 10, c[3]);
      oval(u, v, 11, 8, c[1]);
      gem(u, v, 6, c[3]);
      gem(u, v, 3, c[4]);
    }
  });
  if (backgrounds.size >= 4) backgrounds.delete(backgrounds.keys().next().value);
  backgrounds.set(board.d.id, art);
  return art;
}
