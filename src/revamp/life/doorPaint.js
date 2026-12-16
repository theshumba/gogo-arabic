import { doors } from './roomMotion.js';
import { inks, tools } from './pixels.js';
const { ink, edge, oak, sand, gold, cream, glint, ochre, shade, pine } = inks;
export function gateways(g, place) {
  const { box, line, r, gem, oval } = tools(g);
  for (const [i, { x }] of doors(place).entries()) {
    oval(x, 21, 11, 12, edge);
    oval(x, 21, 9, 10, sand);
    box(x - 11, 20, 23, 29, oak, edge);
    r(x - 8, 19, 17, 28, ink);
    for (let k = 0; k < 4; k++) {
      r(x - 8 + k * 4, 20, 3, 26, oak);
      r(x - 8 + k * 4, 21, 1, 24, ochre);
    }
    r(x - 8, 23, 17, 2, edge);
    r(x - 8, 41, 17, 2, edge);
    box(x - 6, 26, 13, 11, pine);
    if (i === 1) {
      line(x, 28, x, 34, cream);
      line(x, 34, x - 3, 31, cream);
      line(x, 34, x + 3, 31, cream);
    } else {
      const sign = i === 0 ? -1 : 1;
      r(x - 3, 31, 7, 1, cream);
      line(x, 28, x + 3 * sign, 31, cream);
      line(x + 3 * sign, 31, x, 34, cream);
    }
    gem(x + 6, 38, gold);
    gem(x, 14, glint);
    box(x - 13, 46, 27, 5, sand);
    r(x - 10, 51, 21, 2, shade);
  }
}
