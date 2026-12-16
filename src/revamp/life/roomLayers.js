import { counters } from './workgroups.js';
import { gateways } from './doorPaint.js';
import { roomWidth, roomHeight, landing, tile, cols } from './roomMotion.js';
import { inks, tools } from './pixels.js';
import { drawPiece } from './fittings.js';
import { drawInterior } from './interior.js';
import { drawWalker, restPose, doorstep } from './walk.js';
import { wallHeight } from './furnishings.js';

const { edge, gold, ink, cream, glint } = inks;
const surface = (w = roomWidth, h = roomHeight) => {
  const dst = document.createElement('canvas');
  dst.width = w;
  dst.height = h;
  return dst;
};
export function roomLayers(farm, place) {
  const mode = farm.light || 'Noon';
  const base = surface(),
    light = surface(),
    props = [];
  function onPiece(cell, x, y, index) {
    const sprite = surface(48, 48);
    drawPiece(sprite.getContext('2d'), cell);
    props.push({ x: x + (cell.shift || 0), y, index, sprite, depth: y + 43 });
  }
  const g = base.getContext('2d');
  drawInterior(g, farm, place, mode, { walking: true, layer: 'room', onPiece });
  gateways(g, place);
  if (farm.counters) counters(g, farm.counters, farm.styles[place].wallpaper, farm.finished);
  drawInterior(light.getContext('2d'), farm, place, mode, { walking: true, layer: 'light' });
  return { base, light, props };
}

function focusCorners(t, i) {
  const x = (i % cols) * tile + 3,
    y = wallHeight + Math.floor(i / cols) * tile + 3,
    w = tile - 6;
  for (const dx of [0, 1])
    for (const dy of [0, 1]) {
      const u = x + dx * (w - 3),
        v = y + dy * (w - 3);
      t.r(u - dx * 5, v, 8, 3, ink);
      t.r(u, v - dy * 5, 3, 8, ink);
      t.r(u - dx * 5 + 1, v + 1, 6, 1, cream);
      t.r(u + 1, v - dy * 5 + 1, 1, 6, gold);
    }
}
export const cameraFor = (pose, zoom = 1) => {
  const width = roomWidth / zoom,
    height = roomHeight / zoom;
  const x = Math.max(0, Math.min(roomWidth - width, Math.round(pose.x - width / 2)));
  const y = Math.max(0, Math.min(roomHeight - height, Math.round(pose.y - height / 2 - 10)));
  return { x, y, width, height };
};
export function drawOnFoot(
  room,
  layers,
  pose,
  art,
  { farm, row, place, index, destination, photo, peace, fit },
  guest
) {
  const g = room.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(layers.base, 0, 0);
  if (!photo && pose.trail?.length) {
    // A short trail around the furniture also marks the route when zoomed in.
    const t = tools(g);
    for (let k = pose.trail.length - 1; k >= 0; k -= 2) {
      const { x, y } = pose.trail[k];
      t.r(x - 1, y, 3, 2, edge);
      t.r(x - 1, y - 1, 3, 2, gold);
      t.dot(x, y - 1, glint);
    }
  }
  let drawn = false,
    guestDrawn = false;
  const resting = peace && farm[place][index];
  for (const prop of layers.props) {
    if (guest && !guestDrawn && prop.depth > guest.y) {
      drawWalker(room, art, guest.row, guest);
      guestDrawn = true;
    }
    if (!drawn && !resting && prop.depth > pose.y) {
      drawWalker(room, art, row, pose, fit);
      drawn = true;
    }
    // When the player is behind a tall object its upper half no longer
    // conceals them completely. Occlusion changes when their feet pass it.
    const overlap = drawn && Math.abs(pose.x - (prop.x + 24)) < 31 && pose.y > prop.y;
    if (overlap) g.globalAlpha = 0.62;
    g.drawImage(prop.sprite, prop.x, prop.y);
    if (overlap) g.globalAlpha = 1;
  }
  if (guest && !guestDrawn) drawWalker(room, art, guest.row, guest);
  if (resting) {
    const dest = landing(index),
      old = doorstep(place, index);
    g.save();
    g.translate(dest.x - old.x + (resting.shift || 0), dest.y - old.y + 4);
    drawn = restPose(room, art, row, place, index, resting, fit);
    g.restore();
  }
  if (!drawn) drawWalker(room, art, row, pose, fit);
  g.drawImage(layers.light, 0, 0);
  if (!photo) focusCorners(tools(g), destination ?? index);
}
