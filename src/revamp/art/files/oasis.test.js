import { test, expect } from 'vitest';
import { plates, drawEvidence } from './oasis.js';
import { drawFile } from '../../reading/drawing.js';

function picture(scene, turn, chosen, things) {
  const pixels = Array(192 * 64).fill('');
  function plot(x, y, w, h, color) {
    if (
      !/^#[a-f0-9]{6}$/iu.test(color) ||
      ![x, y, w, h].every(Number.isInteger) ||
      x < 0 ||
      y < 0 ||
      w < 1 ||
      h < 1 ||
      x + w > 192 ||
      y + h > 64
    )
      throw Error(scene + ' missing ink or clipped plate');
    for (let j = y; j < y + h; j++) pixels.fill(color, j * 192 + x, j * 192 + x + w);
  }
  if (things) drawEvidence(plot, scene, (detail) => things.push(detail), turn, chosen);
  else drawFile(plot, scene, turn, chosen);
  if (pixels.includes('')) throw Error('Missing paper under ' + scene);
  return pixels.join('');
}
test('every close-up leaves space for eight folds and a distinct seal on the chosen account', () => {
  const set = new Set();
  for (const scene of Object.keys(plates)) {
    const things = [];
    const open = picture(scene, 0, null, things);
    expect(things.filter((d) => d.label === 'Brass lantern')).toHaveLength(1);
    for (const d of things) {
      expect(
        d.x >= 0 &&
          d.y >= 0 &&
          d.width > 0 &&
          d.height > 0 &&
          d.x + d.width <= 192 &&
          d.y + d.height <= 64
      ).toBe(true);
    }
    expect(picture(scene, 0, null)).toBe(open);
    set.add(open);
    for (let i = 1; i < 8; i++) set.add(picture(scene, i, null));
    for (let v = 0; v <= 1; v++) for (const turn of [7, 8]) set.add(picture(scene, turn, v));
  }
  expect(set.size).toBe(12 * Object.keys(plates).length);
});
