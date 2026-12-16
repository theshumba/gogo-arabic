// Eroded shelves, rills and wind-combed sand lie beneath the actor. No new
// wall edges on open ground. Widths in pixels, for the original 16px grid.
import { paint as p } from './pixel.js';

export function dune(w, x, y, width, height, rock = false) {
  w.layer(
    rock ? 'Eroded sandstone' : 'Sand on the lee side',
    x,
    y,
    width,
    height,
    -73000,
    ({ r, d, rand }) => {
      const peak = width * (0.24 + rand(52) * 0.01);
      const ripple = rand(8);
      let edge = 0;
      for (let j = 0; j < width; j++) {
        const delta = j - peak;
        const t = Math.abs(delta) / (delta < 0 ? peak : width - peak);
        if (rand(9) === 0) edge = rand(4) - 2;
        const heave = height * (1 - t * t) * (rock ? 0.51 : 0.38);
        const wave = heave * (Math.sin(ripple + j * 0.07) * 0.17 + Math.sin(j * 0.13) * 0.08);
        const crest = Math.floor(0.65 * height - heave + wave);
        const yy = rock ? Math.floor(crest / 3) * 3 + edge : crest;
        const thick = Math.max(1, Math.round(heave * 0.82 + wave));
        if (rock) {
          r(j, yy, 1, thick, p.cedar, 0.32);
          r(j, yy + Math.round(thick * 0.54), 1, Math.round(thick * 0.43), p.timber, 0.27);
          r(j, yy + 1, 1, Math.round(thick * 0.5), p.straw, 0.48);
          if (j % 10 < 9) r(j, yy + Math.round(thick * 0.5), 1, 1, p.walnut, 0.36);
          if (j % 18 < 2) r(j, yy + Math.round(thick * 0.49), 1, rand(5) + 1, p.timber, 0.35);
          if (j % 8 < 4) d(j, yy + thick, p.walnut, 0.26);
        } else {
          r(j, yy, 1, thick, p.oak, 0.35);
          r(j, yy, 1, Math.ceil(thick * 0.38), p.ivory, 0.27);
          if (rand(5)) d(j, yy + Math.ceil(thick * 0.76), p.cedar, 0.37);
        }
        if (rand(6)) r(j, yy, 1, 1 + rand(2), p.ivory, rock ? 0.48 : 0.72);
        if (rand(6) === 1) r(j, yy + rand(thick), rand(3) + 1, 1, p.walnut, 0.23);
        if (rand(13) === 1) r(j, yy + thick + rand(6), rand(7) + 1, 1, p.ivory, 0.47);
      }
    }
  );
}

export function shallows(w, x, y, width, height, direction = 1) {
  w.layer('Shoal, weed and reflected light', x, y, width, height, -99990, ({ r, rand }) => {
    for (let j = 0; j < height; j++) {
      const curve = 9 + Math.round(4 * Math.sin(j * 0.08) + 4 * Math.sin(j * 0.03)) + rand(3);
      const drift = rand(6);
      const line = (size, offset, t, alpha) =>
        r(direction > 0 ? offset : width - size - offset, j, size, 1, t, alpha);
      line(curve + 10 + drift, 0, p.mist, 0.14);
      line(curve + drift, 0, p.mist, 0.28);
      line(2 + rand(2), 0, p.deep, 0.31);
      if (drift < 3) line(2 + rand(3), curve, p.frost, 0.72);
      if (drift === 1) line(3, curve + 10, p.frost, 0.59);
    }
  });
}

export function wake(w, x, y, width, h) {
  w.layer('Water curling off the hull', x, y, width, h, -99950, ({ r, oval, rand }) => {
    oval(width / 2, h / 2 - 4, width / 2 - 2, h / 2 - 2, p.deep, 0.64);
    for (let i = 0; i < width; i += 3) {
      const dy = h - 4 - Math.round(9 * ((2 * i) / width - 1) ** 4);
      r(i, dy - rand(3), 3 + rand(5), 1, p.mist, 0.74);
      if (rand(2)) r(i, dy + 2, rand(8), 1, p.frost, 0.72);
    }
  });
}

export function striation(w, x, y, width, height) {
  w.layer('Wind combs the sand', x, y, width, height, -73010, ({ r, rand }) => {
    for (let dy = 4; dy < height - 6; dy += 4 + rand(5)) {
      const left = rand(width / 2),
        len = width - left - rand(width / 3);
      let y = dy;
      for (let i = 0; i < len; i++) {
        if (!(i % 10)) y += rand(3) - 1;
        if (rand(4)) r(left + i, y, 1, 1, p.ivory, 0.35);
        if (rand(3)) r(left + i + 2, y + 1, 1, 1, p.cedar, 0.32);
      }
    }
  });
}
