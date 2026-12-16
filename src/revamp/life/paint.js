import { spaces, sites, interior, wallHeight } from './catalog.js';
import { weather } from './gardens.js';
import { CAST_URL } from '../shell/looks.js';
import { tools, inks } from './pixels.js';
import { drawInterior, lightLevels } from './interior.js';
import { landscape, tint } from './landscape.js';

const root = import.meta.env.BASE_URL;
const sources = Object.fromEntries(
  [...new Set(Object.values(sites).map((q) => q[0]))].map((id) => [
    id,
    root + 'revamp/places/' + id + '/objects.png',
  ])
);
sources.people = CAST_URL;
sources.crops = root + 'assets/kenmi/base/crops/crops.png';
let loaded;
export function loadArt() {
  return (loaded ||= Promise.all(
    Object.entries(sources).map(
      ([id, src]) =>
        new Promise((resolve) => {
          const im = new Image();
          im.onload = () => resolve([id, im]);
          im.onerror = () => resolve([id, null]);
          im.src = src;
        })
    )
  ).then(Object.fromEntries));
}

export const headerHeight = (place) => (interior(place) ? wallHeight : 0);
export function paintBoard(
  canvas,
  f,
  place,
  selected,
  assets,
  photo = false,
  walking = false,
  lens = 'Plots'
) {
  const [cols, rows, w, h] = spaces[place],
    header = headerHeight(place);
  canvas.width = cols * w;
  canvas.height = rows * h + header;
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  const clock = Object.hasOwn(lightLevels, f.light) ? f.light : 'Noon';
  if (interior(place)) drawInterior(g, f, place, clock);
  else {
    const plot = landscape(g, f, place, assets, !photo, { lens });
    for (let i = 0; i < cols * rows; i++) {
      g.save();
      g.translate((i % cols) * w, Math.floor(i / cols) * h);
      g.beginPath();
      g.rect(0, 0, w, h);
      g.clip();
      plot(f[place][i], i, w, h);
      g.restore();
    }
    tint(g, clock);
  }
  if (!photo && selected != null) {
    const { r } = tools(g);
    const x = (selected % cols) * w,
      y = header + Math.floor(selected / cols) * h;
    for (const a of [0, 1])
      for (const b of [0, 1]) {
        const u = x + (a ? w - 3 : 0),
          v = y + (b ? h - 3 : 0);
        const length = walking ? 7 : 10;
        r(u, v + (b ? -length + 3 : 0), 3, length, inks.ink);
        r(u + (a ? -length + 3 : 0), v, length, 3, inks.ink);
        r(u + 1, v + (b ? -length + 4 : 1), 1, length - 1, inks.glint);
        r(u + (a ? -length + 4 : 1), v + 1, length - 1, 1, inks.glint);
      }
  }
}

const drizzle = '#dbf7fbc9',
  veil = '#f7e2d852',
  dust = '#fff5b7b8';
export function ambience(canvas, f, place, time, sky) {
  const g = canvas.getContext('2d');
  const [cols, , w, h] = spaces[place];
  const { r, dot, line } = tools(g);
  const t = Math.floor(time / 110);
  const forecast = sky || weather(f.day);
  if (interior(place)) {
    for (let j = 0; j < 18; j++) {
      const x = (j * 131 + Math.floor(t / 4)) % canvas.width;
      const y = 57 + ((j * 17 + Math.floor(t / 5)) % 54);
      if ((j + t) % 8 < 2) dot(x, y, dust);
    }
    return;
  }
  for (const [i, c] of Object.entries(f[place])) {
    const x = (i % cols) * w,
      y = Math.floor(i / cols) * h;
    if (c.item === 'Hive' && forecast !== 'Rain') {
      for (let k = 0; k < 3; k++) {
        const a = x + 24 + Math.cos(0.29 * t + k * 2.5) * 16,
          b = y + 15 + Math.sin(0.5 * t + k * 1.7) * 8;
        r(a, b, 3, 2, inks.ink);
        r(a + 1, b, 1, 2, inks.gold);
        dot(a + (k % 2), b - 1, inks.glint);
      }
    }
    if (c.item === 'Irrigation' || c.item === 'Water trough') {
      const a = x + 10 + ((3 * t + Number(i)) % 24);
      r(a, y + 27, 3, 1, inks.glint);
      dot(a - 2, y + 28, inks.air);
    }
    if (c.item === 'Fountain') {
      for (let k = 0; k < 4; k++) dot(x + 40 + k * 4, y + 48 + ((k * 7 + t) % 12), inks.air);
    }
  }
  const { width, height } = canvas;
  if (forecast === 'Rain') {
    for (let j = 0; j < 80; j++) {
      const x = (j * 113 + width - ((t * 2) % width)) % width,
        y = (j * 61 + t * 7) % height;
      line(x, y, x - 1, y + 4, drizzle);
    }
  } else if (forecast === 'Mist') {
    for (let k = 0; k < 16; k++)
      r(((k * 136 + t) % width) - 24, (k * 13) % height, 40 + k * 3, 3, veil);
  } else if (forecast === 'Breeze' || forecast === 'Heat') {
    for (let k = 0; k < 16; k++) {
      const x = (k * 43 + t * 3) % width,
        y = (k * 67 + Math.floor(Math.sin(t / 5) * 3)) % height;
      r(x, y, forecast === 'Heat' ? 1 : 3, 1, dust);
    }
  }
}
