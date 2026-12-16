import { surface, border, save, finish } from './native.mjs';
import { harbour, view, station, point, press } from '../../../src/revamp/character/quays.js';
import { wornEdges } from '../../../src/revamp/character/paving.js';
import { paintHarbour } from '../../../src/revamp/character/quayArt.js';
import { defaultCharacter, origins } from '../../../src/revamp/character/profile.js';
import { familyFit } from '../../../src/revamp/character/finishes.js';

const changes = harbour.edges || wornEdges(harbour.stops, harbour.open, harbour.land);
for (const [name, w, h] of [
  ['phone', 19, 13],
  ['laptop', 30, 19],
  ['large', 40, 24],
]) {
  const sample = surface(w * 32 + 4, h * 16 * 3 + 8),
    things = [];
  border(sample);
  for (const [row, id] of [12, 2, 14].entries()) {
    const pos = station(id).position,
      goal = press(id).position;
    const fit = familyFit(defaultCharacter().fit, id);
    const y = row * (h * 16 + 4),
      camera = view(pos, w, h);
    for (const on of [0, 1]) {
      const frame = surface(w * 16, h * 16),
        x = on * (w * 16 + 4);
      for (const { square, original } of changes) harbour.land[square] = on ? 'rough' : original;
      paintHarbour(frame.ctx, camera, { pos, fit, goal, dir: 'down', frame: 23 });
      sample.ctx.drawImage(frame.png, x, y);
      const add = (name, kind, a, b, w = 1, h = 1) =>
        things.push({ name, kind, x: x / 16 + a - camera.x, y: y / 16 + b - camera.y, w, h });
      const inside = (a, b) =>
        a >= camera.x && a < camera.x + w && b >= camera.y && b < camera.y + h;
      for (const o of harbour.objects)
        if (inside(o.x, o.y))
          add(o.kind === 'stall' ? origins[o.id].name : o.name, o.kind, o.left, o.top, o.w, o.h);
      for (const { square } of changes) {
        const [a, b] = point(square);
        if (on && inside(a, b)) add('Worn turn', 'rough', a, b);
      }
      const [px, py] = point(pos);
      add('Player', 'person', px, py - 0.5, 1, 1.5);
    }
  }
  save('paving-' + name, sample, name === 'phone' ? 2 : 1, [0, 0], things);
}
finish();
