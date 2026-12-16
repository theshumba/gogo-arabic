import { doors, roomWidth, roomHeight, landing, tile, cols } from './roomMotion.js';
import { inks, tools } from './pixels.js';
import { drawPiece } from './fittings.js';
import { drawInterior } from './interior.js';
import { drawWalker, restPose, doorstep } from './walk.js';
import { wallHeight } from './furnishings.js';

const { ink, edge, oak, sand, gold, cream, glint, ochre, shade, pine } = inks;
const surface = (w = roomWidth, h = roomHeight) => {
  const dst = document.createElement('canvas');
  dst.width = w;
  dst.height = h;
  return dst;
};
function gateways(g, place) {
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
export function roomLayers(farm, place) {
  const mode = farm.light || 'Noon';
  const base = surface(),
    light = surface(),
    props = [];
  function onPiece(cell, x, y, index) {
    const sprite = surface(48, 48);
    drawPiece(sprite.getContext('2d'), cell);
    props.push({ x, y, index, sprite, depth: y + 43 });
  }
  const g = base.getContext('2d');
  drawInterior(g, farm, place, mode, { walking: true, layer: 'room', onPiece });
  gateways(g, place);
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
    g.translate(dest.x - old.x, dest.y - old.y + 4);
    drawn = restPose(room, art, row, place, index, resting, fit);
    g.restore();
  }
  if (!drawn) drawWalker(room, art, row, pose, fit);
  g.drawImage(layers.light, 0, 0);
  if (!photo) focusCorners(tools(g), destination ?? index);
}
