import { expect, it } from 'vitest';
import { neighbour, pathTo, doorstep, walkFrame, visit } from './walk.js';
import { newFarm, step, loadFarm, saveFarm } from './farm.js';
import { headerHeight } from './paint.js';
import { spaces, arabic } from './catalog.js';
import { WORDS } from '../../data/opening/learning.js';

it('walks every board without wrapping rows or clipping the character', () => {
  for (const [place, [cols, rows, w, h]] of Object.entries(spaces)) {
    const count = cols * rows;
    expect(neighbour(place, 0, 'left')).toBe(0);
    expect(neighbour(place, 0, 'up')).toBe(0);
    expect(neighbour(place, count - 1, 'right')).toBe(count - 1);
    expect(neighbour(place, count - 1, 'down')).toBe(count - 1);
    expect(neighbour(place, cols, 'up')).toBe(0);
    expect(neighbour(place, cols, 'right')).toBe(cols + 1);
    for (let from = 0; from < count; from++) {
      for (let to = 0; to < count; to++) {
        const legs = pathTo(place, from, to);
        let { x, y } = doorstep(place, from);
        for (const leg of legs) {
          if (leg.x !== x || leg.y !== y || leg.duration <= 0 || leg.dx * leg.dy !== 0)
            throw Error('Broken path');
          x += leg.dx;
          y += leg.dy;
          if (
            x < 8 ||
            x > cols * w - 8 ||
            y < headerHeight(place) + 24 ||
            y > rows * h + headerHeight(place) - 2
          )
            throw Error('Off board');
        }
        expect({ x, y }).toEqual(doorstep(place, to));
        expect(walkFrame(legs, Infinity)).toBeNull();
      }
    }
  }
  expect(walkFrame(pathTo('Home', 0, 1), 100)).toMatchObject({ dir: 'right', step: 1 });
});
it('uses the same harvest, fruit, shops and dress actions after walking as in the editor', () => {
  let f = newFarm();
  expect(visit(f, 'Village', 0).tab).toBe('Home');
  expect(visit(f, 'Village', 1).tab).toBe('Kitchen');
  expect(visit(f, 'Town', 0).tab).toBe('Market');
  expect(visit(f, 'Town', 2).dress).toBe(true);
  expect(visit(f, 'Home', 0).read).toBe(true);
  for (const id of Object.values(arabic)) expect(WORDS[id]?.ar).toBeTruthy();
  const harvest = visit(f, 'Garden', 1);
  [f] = step(f, { i: 1, ...harvest.action });
  expect(f.crops.Carrot).toBe(5);
  expect(visit(f, 'Garden', 1).edit).toBe(true);
  const pick = { place: 'Town', i: 9, ...visit(f, 'Town', 9).action };
  [f] = step(f, pick);
  expect(f.crops.Date).toBe(3);
  expect(step(f, pick)[0]).toBe(f);
  [f] = step(f, { type: 'day' });
  [f] = step(f, pick);
  expect(f.crops.Date).toBe(4);
  [f] = step(f, { type: 'outfit', i: 0, name: 'kufi' });
  saveFarm(f);
  expect(loadFarm().outfit).toBe('kufi');
});
