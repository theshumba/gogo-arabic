import { it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { activeIn } from '../PlaceScene.js';
import { BUILT_PLACES } from '../places.js';

const key = (x, y) => x + ',' + y;
const cell = (p) => key(p.x, p.y);
const near = (x, y) => [
  [x + 1, y],
  [x - 1, y],
  [x, y + 1],
  [x, y - 1],
];
const read = (id) =>
  JSON.parse(
    fs.readFileSync(
      path.resolve(__dirname, '../../../public/revamp/places', id, 'place.json'),
      'utf8'
    )
  );

// Each room has only a handful of story switches. Try both sides of each
// switch. An open door counts as an exit, never as a route within the room.
it('leaves an aisle to each person, door and discovery in each local story state', () => {
  const failures = [];
  for (const id of BUILT_PLACES) {
    const p = read(id);
    const objects = p.objects.filter((o) => o.solid);
    const changes = [...p.looks, ...p.people, ...p.doors, ...objects];
    const flags = [
      ...new Set(changes.flatMap((t) => t.when?.split('&') || []).map((s) => s.replace(/^!/, ''))),
    ];
    const found = new Set();
    for (let mask = 0; mask < 2 ** flags.length; mask++) {
      const facts = Object.fromEntries(flags.map((f, i) => [f, Boolean(mask & (2 ** i))]));
      const active = (o) => activeIn(o, facts);
      const looks = p.looks.filter(active),
        doors = p.doors.filter(active);
      const residents = p.people.filter((q) => active(q) && !q.wander);
      const exit = new Set(doors.map(cell));
      const closed = new Set([
        ...exit,
        ...residents.map(cell),
        ...[...p.solid, ...objects.filter(active).flatMap((o) => o.solid)].map(([x, y]) =>
          key(x, y)
        ),
      ]);
      const queue = [[p.start.x, p.start.y]],
        open = new Set([cell(p.start)]);
      for (const [x, y] of queue)
        for (const [u, v] of near(x, y)) {
          const k = key(u, v);
          if (u < 0 || v < 0 || u >= p.width || v >= p.height || closed.has(k) || open.has(k))
            continue;
          open.add(k);
          queue.push([u, v]);
        }
      const free = ([x, y]) => open.has(key(x, y));
      const beside = ([x, y]) => near(x, y).some(free);
      for (const q of [...residents, ...doors])
        if (!beside([q.x, q.y])) failures.push([id, mask, q.id || q.to]);
      for (const target of looks) {
        if (target.squares.every(([x, y]) => exit.has(key(x, y)))) {
          found.add(target);
          continue;
        }
        const own = target.squares.filter(
          ([x, y]) => looks.find((a) => a.squares.some(([u, v]) => u === x && v === y)) === target
        );
        // A thing lying on something else (e.g. the ring on the table) gets first turn.
        if (!own.length) continue;
        if (own.some(target.walkable ? free : beside)) found.add(target);
        else failures.push([id, mask, target.name]);
      }
    }
    for (const look of p.looks)
      if (!found.has(look)) failures.push([id, 'never visible', look.name]);
  }
  expect(failures).toEqual([]);
});
