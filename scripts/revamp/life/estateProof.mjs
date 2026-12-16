// Offline native scene support. No browser, source art or owner saves.
import { pixels, sheet } from './pixels.mjs';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const root = process.env.GOGO_ESTATE_PROOF || '/tmp/houseproof/joinery';
mkdirSync(root, { recursive: true });
const screens = {};
export function scene(w, h) {
  const g = pixels(w, h);
  g.canvas = { width: w, height: h };
  // Each indoor proof renders in its own bounded surface. The interior
  // floor's rectangular clip is already supplied by those surface edges.
  g.beginPath = () => {};
  g.rect = () => {};
  g.clip = () => {};
  return g;
}
export function save(name, images, columns, zoom, things, camera = [0, 0]) {
  const file = name + '.png';
  sheet(join(root, file), images, columns, zoom);
  screens[file] = { label: name, zoom, squarePx: 16, camera, things };
}
export const place = (name, kind, x, y, w, h, note = '') => ({
  name,
  kind,
  x: x / 16,
  y: y / 16,
  w: w / 16,
  h: h / 16,
  note,
});
export function finish() {
  writeFileSync(join(root, 'things.json'), JSON.stringify({ screens }, null, 2));
}
