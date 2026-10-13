import { SEA_OF_INK_IDS, SEA_OF_INK_ART } from './seaOfInkPlaces.js';
import { validateSeaOfInkWork } from './seaOfInkWork.js';
export const SEA_OF_INK_PRELOAD = [
  ...Object.keys(SEA_OF_INK_ART),
  ...Object.keys(SEA_OF_INK_IDS).map((id) => 'ground-' + id),
];
export const SEA_OF_INK_HELD_GRIPS = {
  left: { x: -6, y: 3, layer: 'front' },
  right: { x: 2, y: 3, layer: 'front' },
  up: { x: -2, y: -2, layer: 'behind' },
  down: { x: -2, y: 5, layer: 'front' },
};
export function seaOfInkPlayerDraw(work, display) {
  const held = validateSeaOfInkWork(work).held;
  if (!held) return null;
  const grip = SEA_OF_INK_HELD_GRIPS[display?.dir];
  if (
    !grip ||
    !Number.isFinite(display.x) ||
    !Number.isFinite(display.y) ||
    !Number.isInteger(display.frame)
  )
    throw Error('Sea of Ink carry needs the actual native walker display');
  return {
    asset: 'seaOfInk-held-' + held.kind + '-' + display.dir,
    x: Math.round(display.x * 16) + grip.x,
    y: Math.round(display.y * 16) - 8 - (display.lift || 0) + grip.y,
    depth: Math.round((display.y + 1) * 16) + (grip.layer === 'behind' ? -1 : 1),
    scale: 1,
    grip,
    frame: display.frame,
  };
}
export function seaOfInkDrawCarry(scene, sprite, work) {
  if (!sprite) return false;
  if (!SEA_OF_INK_IDS[scene?.map?.id] || !scene.walker) {
    sprite.setVisible(false);
    return false;
  }
  const d = seaOfInkPlayerDraw(work, { ...scene.presentationDisplay(scene.walker.display), dir: scene.walker.position.dir });
  if (!d) {
    sprite.setVisible(false);
    return false;
  }
  if (!scene.textures.exists('opening:' + d.asset))
    throw Error('Preload the distinct original Sea of Ink held sheet/booklet texture');
  sprite
    .setTexture('opening:' + d.asset)
    .setPosition(d.x, d.y)
    .setDepth(d.depth)
    .setScale(1)
    .setVisible(true);
  return true;
}
