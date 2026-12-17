// Capture a single outfit when a room opens. NPCs and ordinary starter looks
// keep their row in people.png. A custom sprite only lives in the drawing pass.
import { directions, draw, aids } from './tailor.js';
import { readCharacter } from './profile.js';
const poses = new WeakMap();
const stowed = new Set(
  ['Walking stick', 'Arm crutch', 'Wheelchair'].map((name) => aids.indexOf(name))
);
export function traveller(row, storage) {
  const p = readCharacter(storage);
  return p.enabled ? { fit: { ...p.fit, tools: p.kit } } : row;
}
export function drawPerson(ctx, image, actor, x, y, direction = 'down', step = 0, riding = false) {
  const side = typeof direction === 'number' ? direction : directions.indexOf(direction);
  const frame = side * 4 + step;
  if (!actor?.fit) {
    ctx.drawImage(image, frame * 16, actor * 24, 16, 24, x, y, 16, 24);
    return;
  }
  // Stow loose equipment in the saddlebag on horseback. Keep fitted aids on.
  const stow = riding && stowed.has(actor.fit.support);
  const id = frame + (stow ? 16 : 0);
  const render = (canvas, u, v) =>
    draw(
      canvas,
      stow ? { ...actor.fit, support: 0 } : actor.fit,
      u,
      v,
      directions[side],
      step,
      step ? 'walk' : 'idle',
      step
    );
  const doc = ctx.canvas?.ownerDocument;
  if (!doc) {
    render(ctx, x, y);
    return;
  }
  let sheet = poses.get(actor);
  if (!sheet) {
    sheet = [];
    poses.set(actor, sheet);
  }
  if (!sheet[id]) {
    const sprite = doc.createElement('canvas');
    sprite.width = 16;
    sprite.height = 24;
    render(sprite.getContext('2d'), 0, 0);
    sheet[id] = sprite;
  }
  ctx.drawImage(sheet[id], x, y);
}
