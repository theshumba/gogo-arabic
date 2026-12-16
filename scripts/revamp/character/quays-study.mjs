// Native geometry is shared with touch and keyboard navigation.
import { surface, save, border } from './native.mjs';
import { drawYard } from '../../../src/revamp/character/yard.js';
import { start, stops, desk, xy, commission } from '../../../src/revamp/character/round.js';
import { defaultCharacter, origins } from '../../../src/revamp/character/profile.js';
import { familyFit } from '../../../src/revamp/character/finishes.js';
import {
  waypoints,
  view,
  harbour,
  point,
  span,
  depth,
  press,
  at,
} from '../../../src/revamp/character/quays.js';
import { paintHarbour } from '../../../src/revamp/character/quayArt.js';

const sceneNames = ['paper', 'fountain', 'orchard', 'looms', 'clock', 'port'];
function locations(cx, cy, w, h) {
  return harbour.objects
    .filter((o) => o.x + Math.ceil(o.w / 2) >= cx && o.left < cx + w && o.y >= cy && o.top < cy + h)
    .map((o) => ({
      name: o.kind === 'stall' ? origins[o.id].name : o.name,
      kind: o.kind,
      x: o.left,
      y: o.top,
      w: o.w,
      h: o.h,
      note: o.kind === 'stall' ? o.name : '',
    }));
}
function oldScene(profile, id) {
  const old = surface(240, 160),
    r = start(profile, id),
    m = commission(id);
  drawYard(old.ctx, r);
  const items = [
    ...stops.map((p, i) => [p, m.stations[i], 'service square']),
    ...m.rough.map((p) => [p, 'Rough paving', 'terrain']),
    [desk, 'Mat', 'station'],
    [r.pos, 'Player', 'walker'],
  ];
  return {
    old,
    items: items.map(([p, name, kind]) => ({
      name,
      kind,
      x: xy(p)[0],
      y: xy(p)[1],
      w: 1,
      h: 1,
      note: 'Original yard',
    })),
  };
}
for (const q of waypoints) {
  const name = sceneNames[q.i],
    id = q.people[q.i % 4],
    profile = defaultCharacter(q.i);
  const { old, items } = oldScene(profile, id);
  const pos = at(q.x - 1, q.y + 3),
    goal = press(id).position;
  const frame = {
    pos,
    fit: familyFit(profile.fit, id),
    frame: 22,
    goal,
    mode: [1, 0, 0, 1, 2, 0][q.i],
    dir: 'right',
  };
  for (const [kind, w, h, zoom] of [
    ['phone', 22, 13, 4],
    ['laptop', 30, 19, 2],
    ['large', 40, 24, 2],
  ]) {
    const cam = view(at(q.x, q.y + 2), w, h),
      paper = surface(w * 16, h * 16);
    paintHarbour(paper.ctx, cam, frame);
    const things = locations(cam.x, cam.y, w, h);
    const [x, y] = point(pos),
      [a, b] = point(goal);
    things.push(
      { name: 'Player', kind: 'walker', x, y: y - 0.5, w: 1, h: 1.5 },
      { name: 'Station mat', kind: 'destination', x: a, y: b, w: 1, h: 1 }
    );
    save(name + '-' + kind, paper, zoom, [cam.x * 16, cam.y * 16], things);
    if (kind !== 'phone') continue;
    const comparison = surface(244 + w * 16, h * 16);
    border(comparison);
    comparison.ctx.drawImage(old.png, 0, 24);
    comparison.ctx.drawImage(paper.png, 244, 0);
    const all = [
      ...items.map((o) => ({ ...o, y: o.y + 1.5 })),
      ...things.map((o) => ({ ...o, x: o.x - cam.x + 244 / 16, y: o.y - cam.y })),
    ];
    save(name + '-comparison', comparison, 2, [0, 0], all);
    save(name + '-comparison-4x', comparison, 4, [0, 0], all);
  }
}
const all = surface(span * 16, depth * 16);
paintHarbour(all.ctx, { x: 0, y: 0, w: span, h: depth }, { frame: 3 });
save('whole-harbour', all, 1, [0, 0], locations(0, 0, span, depth));
