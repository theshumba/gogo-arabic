import { surface, save, finish, marker, border } from './native.mjs';
import {
  atelier,
  studioW,
  studioH,
  fittings,
  model,
} from '../../../src/revamp/character/atelier.js';
import { familyFit } from '../../../src/revamp/character/finishes.js';
import { outfit, directions, dyes, draw } from '../../../src/revamp/character/tailor.js';
import { drawDevice } from '../../../src/revamp/character/deviceArt.js';
import { origins, slots } from '../../../src/revamp/character/profile.js';
import { portrait } from '../../../src/revamp/character/portrait.js';
const studioThings = (x = 0, y = 0) =>
  fittings.map(([label, kind, u, v, w, h]) => marker(label, kind, x + u, y + v, w, h));
const variations = [6, 2, 17, 11, 20, 1, 13, 22];
for (let k = 0; k < 3; k++) {
  const pair = surface(3 + 56 + studioW, studioH * 3 + 6),
    things = [];
  border(pair);
  for (let i = 0; i < 3; i++) {
    const id = [21, 1, 17, 2, 13, 0, 10, 18, 8][k * 3 + i];
    const old = surface(56, 46),
      current = surface(studioW, studioH);
    const w = {
      ...outfit(variations[(k * 3 + i) % 8] % 8),
      support: [0, 0, 6, 7, 11, 8, 10, 9, 0][k * 3 + i],
    };
    const custom = familyFit(w, id);
    const dir = ['down', 'left', 'down'][i],
      pose = k === 0 ? 'emote' : 'idle';
    portrait(old.ctx, { ...w, support: 0 }, dir, pose, 2);
    atelier(current.ctx, custom, dir, pose, 2);
    const y = i * (studioH + 3);
    pair.ctx.drawImage(old.png, 0, y + 9);
    pair.ctx.drawImage(current.png, 59, y);
    things.push(
      marker('Former fitting room', 'previous', 0, y + 9, 56, 46),
      ...studioThings(59, y)
    );
  }
  save('atelier-' + (k + 1), pair, 4, [0, 0], things);
}
const samples = surface(8 * 24 + 3, 8 * 30);
const figures = [];
border(samples);
for (let y = 0; y < 8; y++)
  for (let x = 0; x < 8; x++) {
    const i = (y * 3) % 24;
    const w = outfit(y);
    const a = 4 + x * 24 + (x >= 4 ? 3 : 0),
      b = y * 30 + 3;
    samples.ctx.fillStyle = dyes[x < 4 ? 3 : 13][1];
    samples.ctx.fillRect(a - 4, b - 3, 24, 30);
    const custom = familyFit({ ...w, support: [6, 11, 3, 7, 10, 8, 4, 0][y] }, i);
    (x < 4 ? draw : model)(samples.ctx, x < 4 ? w : custom, a, b, directions[x % 4], 1, 'idle', 0);
    figures.push(
      marker(x < 4 ? 'Previous cut' : origins[i].name, 'player', a, b, 16, 24, directions[x % 4])
    );
  }
save('silhouettes', samples, 4, [0, 0], figures);
await import('./quays-study.mjs');
const tools = surface(10 * 25, 7 * 22),
  cases = [];
border(tools);
for (let slot = 0; slot < 7; slot++)
  for (let index = 0; index < 10; index++) {
    const x = 25 * index,
      y = 22 * slot;
    tools.ctx.fillStyle = dyes[13][2];
    tools.ctx.fillRect(x, y, 24, 21);
    tools.ctx.fillStyle = dyes[3][1];
    tools.ctx.fillRect(x + 1, y + 1, 22, 19);
    drawDevice(tools.ctx, slot, index, x + 2, y + 1);
    cases.push(
      marker(slots[slot].items[index].label, 'wearable', x + 2, y + 1, 20, 18, slots[slot].wear)
    );
  }
save('tool-cabinet', tools, 4, [0, 0], cases);
finish();
