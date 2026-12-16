// The old trails and the new circuit, at the same pixel size. No browser.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { atlas } from '../../../src/revamp/nature/assets.js';
import { paintTrail } from '../../../src/revamp/nature/trailArt.js';
import { places, size, elements } from '../../../src/revamp/nature/circuit/places.js';
import { preview, renderCircuit } from '../../../src/revamp/nature/circuit/art.js';
import { glassSize, glassObjects, paintGlass } from '../../../src/revamp/nature/circuit/glass.js';
const out = process.env.GOGO_CIRCUIT_PROOF || '/tmp/gogo-field-dec/studies';
mkdirSync(out, { recursive: true });
const art = Object.fromEntries(
  Object.entries(atlas).map(([k, v]) => [k, PNG.sync.read(readFileSync('public/' + v))])
);
const screens = {};
function frame(width, height) {
  const png = new PNG({ width, height });
  const colours = new Map();
  const stack = [];
  let clip = null,
    ellipse,
    style,
    left = 0,
    top = 0,
    reflect = false;
  function pixel(x, y, data, i = 0) {
    x = left + (reflect ? -x - 1 : x);
    y += top;
    if (clip && !clip(x, y)) return;
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const a = (g.globalAlpha * data[i + 3]) / 255,
      index = (y * width + x) * 4;
    if (!a) return;
    for (let k = 0; k < 3; k++)
      png.data[index + k] = Math.round(png.data[index + k] * (1 - a) + a * data[i + k]);
    png.data[index + 3] = 255;
  }
  let path = [];
  const sample = (x, y) => (typeof style === 'function' ? style(x, y) : style);
  const g = {
    createLinearGradient(x, y, x2, y2) {
      const stops = [];
      const read = (u, v) => {
        const k = Math.min(1, Math.max(0, x2 === x ? (v - y) / (y2 - y) : (u - x) / (x2 - x)));
        const n = Math.max(
          1,
          stops.findIndex(([l]) => k <= l)
        );
        const [l, a] = stops[n - 1],
          [h, b] = stops[n];
        const out = a || b;
        return out
          ? [
              ...out.slice(0, 3),
              Math.round(((a?.[3] || 0) * (h - k) + (b?.[3] || 0) * (k - l)) / (h - l)),
            ]
          : [0, 0, 0, 0];
      };
      read.addColorStop = (k, v) =>
        stops.push([k, v === 'transparent' ? null : Buffer.from(v.slice(1), 'hex')]);
      return read;
    },
    ellipse(x, y, w, h) {
      ellipse = (u, v) => ((u - x) / w) ** 2 + ((v - y) / h) ** 2 <= 1;
    },
    clip() {
      clip = ellipse;
    },
    beginPath() {
      path = [];
    },
    moveTo(x, y) {
      path.push([x, y]);
    },
    lineTo(x, y) {
      path.push([x, y]);
    },
    closePath() {},
    fill() {
      const [a, b, c, d] = path;
      for (let y = a[1]; y < c[1]; y++) {
        const n = (y - a[1]) / (c[1] - a[1]);
        const low = Math.round(d[0] * n + a[0] * (1 - n)),
          high = Math.round(c[0] * n + b[0] * (1 - n));
        for (let x = low; x < high; x++) pixel(x, y, sample(x, y));
      }
    },
    globalAlpha: 1,
    save() {
      stack.push([style, this.globalAlpha, left, top, reflect, clip]);
    },
    restore() {
      [style, this.globalAlpha, left, top, reflect, clip] = stack.pop();
    },
    translate(x, y) {
      left += x;
      top += y;
    },
    rotate(angle) {
      if (angle) throw Error('Use an unrotated piece.');
    },
    scale(x, y) {
      if (x !== -1 || y !== 1) throw Error('Mixed pixel size');
      reflect = !reflect;
    },
    set fillStyle(c) {
      if (typeof c === 'function') {
        style = c;
        return;
      }
      if (!c || !/^#[a-f0-9]{6}([a-f0-9]{2})?$/i.test(c)) throw Error('Bad tone ' + c);
      if (!colours.has(c))
        colours.set(c, Buffer.from(c.slice(1, 9) + (c.length === 7 ? 'ff' : ''), 'hex'));
      style = colours.get(c);
    },
    fillRect(x, y, w, h) {
      for (let a = 0; a < h; a++)
        for (let b = 0; b < w; b++) pixel(x + b, y + a, sample(x + b, y + a));
    },
    drawImage(img, sx, sy, w, h, x, y, dw, dh) {
      if (w !== dw || h !== dh) throw Error('Mixed pixel size');
      for (let a = 0; a < h; a++)
        for (let b = 0; b < w; b++)
          pixel(x + b, y + a, img.data, ((sy + a) * img.width + sx + b) * 4);
    },
  };
  return { png, g };
}
function save(name, page, zoom, things = []) {
  const { width: w, height: h, data } = page.png;
  const png = new PNG({ width: w * zoom, height: h * zoom });
  for (let y = 0; y < png.height; y++)
    for (let x = 0; x < png.width; x++) {
      const i = (Math.floor(y / zoom) * w + Math.floor(x / zoom)) * 4;
      data.copy(png.data, (y * png.width + x) * 4, i, i + 4);
    }
  writeFileSync(join(out, name + '.png'), PNG.sync.write(png));
  screens[name + '.png'] = { label: name, squarePx: 16, zoom, camera: [0, 0], things };
}

for (const place of places) {
  const a = frame(320, 192);
  paintTrail({ getContext: () => a.g }, art, { site: place.home, position: 210 }, 6);
  save('trail-' + place.home, a, 4);
  const b = frame(...size);
  renderCircuit(b.g, art, preview(place.id), 6);
  const stuff = elements(place);
  save('course-' + place.id, b, 4, stuff);
  save('brief-' + place.id, b, 2, stuff);
}
for (const id of [0, 1, 2]) {
  const a = frame(...glassSize);
  const view = {
    id,
    active: id,
    items: [88, 43, 104, 118, 45, 79].map((best, i) => ({ best, seen: i < id })),
    unlocked: id + 3,
  };
  paintGlass(a.g, art, view, 9);
  save('glass-' + id, a, 4, glassObjects(id));
  save('hall-' + id, a, 2, glassObjects(id));
  const b = frame(...glassSize);
  paintGlass(
    b.g,
    art,
    {
      ...view,
      board: {
        closed: [1, 14, 16, 24, 25, 32, 29, 40],
        currents: { 2: [1, 0], 5: [0, -1], 18: [0, 1], 23: [0, 1], 37: [1, 0] },
        shots: [7, 42],
        position: 22,
      },
    },
    9
  );
  save('study-' + id, b, 2, glassObjects(id));
}
writeFileSync(join(out, 'things.json'), JSON.stringify({ screens }, null, 2));
