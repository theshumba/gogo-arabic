import { paint as p, threads } from '../../art/craft/pixel.js';
import { item } from './parcels.js';
export function landing(b, key, x = 0, y = 0) {
  const { r, d, l, gem } = b;
  const t = threads.lagoon;
  switch (key) {
    case 'box':
      return item(b, 'sunduq', x, y);
    case 'basket':
      return item(b, 'salla', x, y);
    case 'table':
      for (let i of [-8, 5]) {
        r(x + i, y - 2, 4, 11, p.ink);
        r(x + i + 1, y - 1, 2, 9, p.cedar);
        d(x + i + 1, y + 6, p.straw);
      }
      r(x - 11, y - 5, 23, 6, p.ink);
      r(x - 10, y - 5, 21, 4, p.cedar);
      r(x - 11, y - 4, 23, 1, p.straw);
      r(x - 3, y - 5, 7, 11, t[0]);
      r(x - 2, y - 5, 5, 10, t[2]);
      gem(x, y + 1, 2, p.straw);
      gem(x, y + 1, 1, t[0]);
      break;
    case 'shelf':
      r(x - 10, y - 8, 21, 17, p.ink);
      r(x - 9, y - 7, 19, 15, p.walnut);
      for (let z of [-7, 2]) {
        for (let j = -8; j < 7; j += 3) {
          const h = 3 + (Math.abs(j + z) % 3);
          r(x + j, y + z + 5 - h, 2, h, z + j > 0 ? p.blush : t[3]);
          r(x + j, y + z + 4, 2, 1, p.straw);
        }
      }
      for (let z of [-9, -2, 7]) {
        r(x - 11, y + z, 23, 3, p.ink);
        r(x - 10, y + z, 21, 2, p.cedar);
        r(x - 10, y + z, 21, 1, p.straw);
      }
      break;
    case 'door':
      b.oval(x, y - 3, 8, 7, p.ink);
      b.oval(x, y - 3, 7, 6, p.cedar);
      b.oval(x, y - 3, 5, 5, p.walnut);
      r(x - 8, y - 3, 17, 13, p.ink);
      r(x - 7, y - 3, 15, 12, p.cedar);
      r(x - 6, y - 3, 13, 12, p.walnut);
      for (let j = -5; j <= 4; j += 3) r(x + j, y - 4, 2, 13, p.timber);
      for (let j of [-3, 6]) r(x - 6, y + j, 12, 1, p.ink);
      gem(x + 3, y + 2, 2, p.ink);
      gem(x + 3, y + 2, 1, p.gilt);
      r(x - 10, y + 9, 21, 2, p.ink);
      break;
    case 'window':
      r(x - 9, y - 8, 19, 16, p.ink);
      r(x - 8, y - 7, 17, 14, p.oak);
      r(x - 7, y - 6, 15, 12, p.sky);
      for (const dx of [-5, 2]) {
        l(x + dx, y - 3, x + dx + 2, y - 5, p.mist);
        l(x + dx, y + 4, x + dx + 2, y + 2, p.mist);
      }
      r(x - 1, y - 7, 3, 14, p.walnut);
      r(x - 8, y - 1, 17, 2, p.timber);
      r(x - 11, y + 6, 23, 4, p.ink);
      r(x - 10, y + 7, 21, 1, p.oak);
      break;
    default:
      throw Error('Unknown delivery point');
  }
}
export function setPlaces(ids) {
  return (b) => ids.forEach((id, i) => landing(b, id, 48 + 72 * i, 97));
}
