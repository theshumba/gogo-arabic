import { paint as p, threads } from '../../art/craft/pixel.js';
import { colourPairs } from './rooms.js';
export const brass = [p.walnut, p.timber, p.cedar, p.oak, p.gilt, p.ivory];
const stone = [
  ['292336', '443547', '73514a', '967260', 'ca9c77', 'f0cf8d'],
  ['1f1a35', '342441', '51405e', '66576d', '9c7480', 'd8b48f'],
  ['191c39', '282849', '494466', '666488', '9993ad', 'd7dacf'],
  ['101c31', '1a2b44', '334762', '476573', '729481', 'bfcd9b'],
  ['291935', '43254a', '5f3752', '89536b', 'bb8068', 'e5b275'],
  ['152042', '27365a', '394e73', '536e87', '84b5bc', 'd2fff1'],
].map((row) => row.map((v) => '#' + v));
export const interiorPalette = (board) => {
  const { c, n } = board;
  const [t, u] = colourPairs[c].map((key) => threads[key]);
  const s = stone[n === 0 ? [0, 3, 0, 2, 5, 0, 0, 1, 5, 4, 1, 2][c] : n];
  return { t, u, s };
};
export function box({ r }, x, y, w, h, t = brass) {
  r(x, y, w, h, t[0]);
  r(x + 1, y + 1, w - 2, h - 2, t[2]);
  r(x + 1, y + 1, w - 2, 2, t[3]);
  r(x + 1, y + 1, w - 4, 1, t[4]);
  r(x + 1, y + 2, 1, h - 3, t[3]);
  r(x + w - 2, y + 2, 1, h - 3, t[1]);
  r(x + 2, y + h - 2, w - 3, 1, t[1]);
}
export function lamp(b, x, y, k = 0) {
  const { r, d, oval } = b;
  const glow = k ? p.mist : p.straw;
  for (let j = 3; j > 0; j--) oval(x, y, 5 * j, 5 * j, glow, 0.09);
  r(x - 3, y - 5, 7, 11, p.ink);
  r(x - 4, y - 4, 9, 1, p.ink);
  r(x - 2, y - 3, 5, 7, glow);
  r(x - 1, y - 3, 2, 6, p.ivory);
  d(x, y - 4, glow);
  for (let h of [-5, 4]) r(x - 2, y + h, 5, 1, p.oak);
  r(x - 1, y + 6, 3, 2, p.walnut);
  d(x, y + 7, p.straw);
}
export function windowArch(b, x, base, w, h, t, climate, weather, braces = true) {
  const { r, d, l, rand } = b;
  const top = base - h;
  const storm = ['Blizzard', 'Fog', 'Rain', 'Ash fall', 'Dust storm', 'Spore cloud'].includes(
    weather
  );
  const night = [7, 9, 10, 11].includes(climate);
  const sky = storm ? threads.pine : night ? threads.indigo : threads.azure;
  const curve = (i) => Math.round(Math.sqrt(Math.max(0, 1 - (i / w) ** 2)) * Math.min(h / 2, w));
  for (let i = -w; i <= w; i++) {
    const y = top - curve(i);
    r(x + i, y, 1, base - y, t[0]);
    r(x + i, y, 1, 3, t[2]);
    r(x + i, y, 1, 1, t[3]);
    if (Math.abs(i) > w - 3) continue;
    r(x + i, y + 5, 1, base - y - 6, sky[night ? 0 : 2]);
    r(x + i, base - 10, 1, 9, sky[night ? 1 : 3]);
    r(x + i, base - 6 + Math.round(Math.sin((i + climate) * 0.36) * 2), 1, 5, t[2]);
    r(x + i, base - 4, 1, 4, t[1]);
    if ((i + w) % 4 === 1) d(x + i, base - 4 - rand(2), sky[4]);
    if (rand(5) === 0 && y < base - 16) d(x + i, y + 7 + rand(5), p.ivory);
    if (storm && i % 5 === 0) l(x + i, y + 8, x + i - 2, y + 12, sky[4], 0.65);
  }
  if (braces) {
    const topBar = base - Math.ceil(h / 2);
    r(x - w + 1, topBar, w * 2 - 1, 2, t[0]);
    for (let j = 0; j < w - 2; j += 9)
      for (const side of j ? [1, -1] : [1]) {
        const x0 = x + j * side,
          y = top - curve(j) + 3;
        r(x0, y, 2, base - y, t[0]);
        r(x0, y + 1, 1, base - y - 2, t[2]);
      }
  }
  box(b, x - w - 2, base - 1, w * 2 + 5, 5, t);
}
export function arch(b, x, y, w, h, s, t, open = true) {
  const { r, oval } = b;
  const cy = y - h;
  oval(x, cy, w, w, s[0]);
  r(x - w, cy, w * 2 + 1, h, s[0]);
  for (let i = 0; i <= 5; i++) {
    oval(x, cy, w - i, w - i, [s[4], s[3], s[2], s[2], t[2], t[1]][i]);
  }
  oval(x, cy, w - 7, w - 7, s[0]);
  for (let j = -5; j <= 5; j++) {
    const a = (j * Math.PI) / 11;
    b.l(
      x + (w - 7) * Math.sin(a),
      cy - (w - 7) * Math.cos(a),
      x + w * Math.sin(a),
      cy - w * Math.cos(a),
      s[0]
    );
  }
  for (let side of [-1, 1]) {
    for (let dy = cy; dy < y; dy += 9)
      box(b, x + side * (w - 3) - 4, dy, 9, Math.min(y - dy, 10), s);
  }
  if (!open)
    for (let i = -w + 9; i < w - 7; i += 5) {
      const y0 = cy - Math.round(Math.sqrt(Math.max(0, (w - 8) ** 2 - i * i)));
      r(x + i, y0, 4, y - y0, t[1]);
      r(x + i + 1, y0, 1, y - y0, t[2]);
    }
}
