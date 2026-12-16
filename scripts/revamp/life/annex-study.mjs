import { groupRoom, counters } from '../../../src/revamp/life/workgroups.js';
import { textile } from '../../../src/revamp/life/annexTiles.js';
import { drawPiece } from '../../../src/revamp/life/fittings.js';
import { tools } from '../../../src/revamp/life/pixels.js';
import { surface, art } from './blockArt.mjs';
import { save, place, finish } from './estateProof.mjs';
import { roomDoors } from '../../../src/revamp/life/annex.js';
import { roomPlans, furnish } from '../../../src/revamp/life/addresses.js';
import { newFarm } from '../../../src/revamp/life/farm.js';
import { drawInterior } from '../../../src/revamp/life/interior.js';
import { findPiece } from '../../../src/revamp/life/furnishings.js';
import { gateways } from '../../../src/revamp/life/doorPaint.js';
import { landing, doors } from '../../../src/revamp/life/roomMotion.js';
import { neighbours } from '../../../src/revamp/town/town.js';
if (!process.env.GOGO_ESTATE_PROOF) throw Error('Choose an output folder.');
function visit(r, n, clock = 'Noon', groups = true) {
  let detail;
  const f = newFarm(),
    scene = surface(384, 304),
    things = [];
  let room = 'Home';
  if (r) {
    const { pieces, style } = furnish(r);
    detail = groupRoom(r, pieces, groups);
    f.Loft = detail.pieces;
    f.styles.Loft = style;
    room = 'Loft';
  }
  const stack = [];
  drawInterior(scene, f, room, clock, {
    walking: true,
    layer: 'room',
    onPiece: (piece, x, y) => stack.push({ piece, x, y }),
  });
  if (r) textile(tools(scene), r.item, 64, 64);
  gateways(scene, room);
  if (r && groups) {
    counters(scene, detail.groups, r.style.wallpaper, false);
    for (const p of detail.groups)
      things.push(place(p.kind, 'work counter', p.x - 18, p.y + 5, 36, 38));
  }
  for (const { piece, x, y } of stack) {
    scene.save();
    scene.translate(x + (piece.shift || 0), y);
    drawPiece(scene, piece);
    scene.restore();
  }
  const exits = r ? roomDoors(n < 9 ? 'Village' : 'Town', r.item) : doors(room);
  for (const d of exits) things.push(place(d.title, 'door', d.x - 11, 8, 23, 42));
  for (const [index, c] of Object.entries(f[room])) {
    const { x, y } = landing(+index);
    things.push(
      place(findPiece(c.item).shape, 'furniture', x - 24 + (c.shift || 0), y - 50, 48, 48)
    );
  }
  const add = (row, x, y, dir, label) => {
    scene.drawImage(art.people, dir * 64, row * 24, 16, 24, x - 8, y - 24, 16, 24);
    things.push(place(label, 'person', x - 8, y - 24, 16, 24));
  };
  if (r) {
    const p = neighbours[n],
      stop = landing(r.work[0].at);
    add(p.row, stop.x + 16, stop.y, 1, p.name);
  }
  add(0, 192, 168, 3, 'Visitor');
  drawInterior(scene, f, room, clock, { walking: true, layer: 'light' });
  return { scene, things };
}
const original = visit(null);
const rooms = Object.values(roomPlans);
const views = rooms.map((room, i) => visit(room, i));
save(
  'rooms',
  [...views.map((v) => v.scene)],
  5,
  1,
  views.flatMap((v) => v.things)
);
for (const n of [0, 1, 6, 9, 11, 12, 15, 18]) {
  const id = rooms[n].item.toLowerCase().replaceAll(' ', '-');
  const current = views[n];
  const later = visit(rooms[n], n, 'Night');
  const apart = visit(rooms[n], n, 'Noon', false);
  save(id + '-groups', [apart.scene, current.scene], 2, 2, [...apart.things, ...current.things]);
  save(id + '-then-now', [original.scene, current.scene], 2, 2, [
    ...original.things,
    ...current.things,
  ]);
  save(id + '-lamplight', [later.scene], 1, 3, later.things);
  for (const [name, size] of [
    ['phone', [320, 208]],
    ['laptop', [384, 304]],
    ['desktop', [384, 304]],
  ]) {
    const [w, h] = size,
      x = (384 - w) / 2,
      y = (304 - h) / 2,
      out = surface(w, h);
    for (let row = 0; row < h; row++) {
      const begin = ((row + y) * 384 + x) * 4;
      out.sheet.set(current.scene.sheet.subarray(begin, begin + 4 * w), row * w * 4);
    }
    save(id + '-' + name, [out], 1, 1, current.things, [x / 16, y / 16]);
    save(id + '-' + name + '-4x', [out], 1, 4, current.things, [x / 16, y / 16]);
  }
}
finish();
