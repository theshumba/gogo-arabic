import { readCharacter } from './profile.js';
import { directions, draw } from './tailor.js';

// Player-only atlas. The shared cast and NPC frame numbers never change.
const name = 'wardrobe-walker';
const poseRows = ['walk', 'idle', 'emote'];
const cache = new WeakMap();
export function drawSheet(canvas, fit) {
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, canvas.width, canvas.height);
  poseRows.forEach((pose, j) =>
    directions.forEach((direction, i) => {
      for (let phase = 0; phase < 4; phase++) {
        const turn =
          pose === 'idle' && fit.idle === 3 && phase === 2
            ? { left: 'down', right: 'down', down: 'left', up: 'right' }[direction]
            : direction;
        draw(g, fit, (i * 4 + phase) * 16, j * 24, turn, phase, pose, phase);
      }
    })
  );
}
export function refreshWardrobe(scene, storage) {
  const p = readCharacter(storage);
  const before = cache.get(scene);
  if (!p.enabled) {
    if (before && scene.player?.texture?.key === name)
      scene.player.setTexture('cast', 16 * (scene.playerRow ?? 0), false, false);
    cache.set(scene, { wave: p.wave });
    return false;
  }
  const worn = { ...p.fit, tools: p.kit };
  const signature = JSON.stringify(worn);
  const textures = scene.textures;
  if (!textures || !scene.player) return false;
  let texture;
  if (!textures.exists(name)) {
    texture = textures.createCanvas(name, 256, 72);
    for (let i = 0; i < 48; i++) texture.add(i, 0, (i % 16) * 16, Math.floor(i / 16) * 24, 16, 24);
  } else texture = textures.get(name);
  if (before?.signature !== signature || before?.texture !== texture) {
    drawSheet(texture.getCanvas(), worn);
    texture.refresh();
  }
  if (scene.player.texture?.key !== name) scene.player.setTexture(name, 0, false, false);
  const time = scene.time?.now ?? 0;
  const shouldGreet = !!before && p.wave > 0 && before.wave !== p.wave;
  cache.set(scene, {
    signature,
    texture,
    fit: p.fit,
    wave: p.wave,
    until: shouldGreet ? time + 960 : (before?.until ?? 0),
  });
  return true;
}
export function wardrobeFrame(scene, walker, originalFrame) {
  const appearance = cache.get(scene);
  if (!appearance?.texture) return originalFrame;
  const frame = originalFrame % 16;
  if (walker.motion || walker.bumpMs > 0 || scene.frozen) return frame;
  const initial = frame - (frame % 4);
  if (scene.reducedMotion) return 16 + initial;
  const now = scene.time?.now ?? 0;
  if (now < appearance.until)
    return 32 + Math.max(0, Math.floor((960 + now - appearance.until) / 240));
  const phase = appearance.fit.idle === 0 ? 0 : Math.floor(now / 470) % 4;
  return 16 + initial + phase;
}
