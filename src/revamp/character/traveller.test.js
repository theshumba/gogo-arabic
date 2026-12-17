import { it, expect, vi } from 'vitest';
import { readCharacter, defaultCharacter, writeCharacter } from './profile.js';
import { directions, aids, draw } from './tailor.js';
import { frameRect } from '../shell/looks.js';
import { drawPerson, traveller } from './traveller.js';
function saved() {
  const data = new Map();
  return { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) };
}
it('uses each original atlas frame at the same position, including for the people sitting opposite', () => {
  const image = {},
    g = { drawImage: vi.fn() };
  expect(traveller(214, saved())).toBe(214);
  for (const dir of directions)
    for (let step = 0; step < 4; step++) {
      const f = frameRect(43, dir, step);
      for (const d of [dir, directions.indexOf(dir)]) {
        drawPerson(g, image, 43, 8, 15, d, step);
        expect(g.drawImage).toHaveBeenLastCalledWith(image, f.x, f.y, 16, 24, 8, 15, 16, 24);
      }
    }
});
function pixels(paint) {
  const dots = [];
  paint({
    fillRect(x, y, w, h) {
      dots.push([x, y, w, h, this.fillStyle]);
    },
  });
  return dots;
}
it('retains clothing, equipped aids and support, with loose equipment stowed only on the saddle', () => {
  const s = saved();
  const p = defaultCharacter(5);
  p.enabled = true;
  p.fit.support = aids.indexOf('Wheelchair');
  p.kit[0] = 0;
  expect(writeCharacter(p, s)).toBe(true);
  const row = traveller(214, s);
  expect(row.fit.tools[0]).toBe(0);
  expect(row.fit.support).toBe(p.fit.support);
  for (const dir of directions) {
    const onFoot = pixels((g) => drawPerson(g, null, row, 2, 3, dir));
    expect(onFoot).toEqual(pixels((g) => draw(g, { ...p.fit, tools: p.kit }, 2, 3, dir)));
    const onHorse = pixels((g) => drawPerson(g, null, row, 2, 3, dir, 0, true));
    expect(onHorse).not.toEqual(onFoot);
    expect(pixels((g) => drawPerson(g, null, row, 2, 3, dir))).toEqual(onFoot);
  }
  expect(readCharacter(s).fit.support).toBe(row.fit.support);
});
it('reuses only the matching frame from a room and starts a new sheet on changing outfits', () => {
  const g = { canvas: document.createElement('canvas'), drawImage: vi.fn() };
  const actor = { fit: defaultCharacter(0).fit };
  const render = (w, step = 0) => {
    drawPerson(g, null, w, 12, 18, 'right', step);
    return g.drawImage.mock.calls.at(-1)[0];
  };
  const idle = render(actor);
  expect(idle.width).toBe(16);
  expect(idle.height).toBe(24);
  expect(render(actor, 1)).not.toBe(idle);
  expect(render(actor)).toBe(idle);
  expect(render({ ...actor })).not.toBe(idle);
});
