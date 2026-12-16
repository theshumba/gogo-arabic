import { it, expect, vi } from 'vitest';
import { notes, picks } from './clues.js';
import { drawFolio } from '../art/folio/views.js';
import { size } from '../art/folio/paper.js';
import { MANUSCRIPT_PAGES } from '../story/manuscript.js';
import { unfold } from './ink.js';
import { carriers } from '../road/coast.js';
vi.mock('howler', () => ({ Howl: class {}, Howler: { mute() {} } }));
const earned = Object.fromEntries(MANUSCRIPT_PAGES.map((p) => [p.fact, true]));

it('keeps later pages out of earlier saves and leaves the illustrated questions reachable', () => {
  for (const p of MANUSCRIPT_PAGES) {
    const id = p.id;
    expect(unfold(id)).toBeNull();
    expect(unfold(id, { ...earned, [p.fact]: false })).toBeNull();
    const page = unfold(id, { [p.fact]: true });
    expect(page.lines.length).toBeGreaterThanOrEqual(4);
    const clue = notes[id];
    for (let k = 0; k < 3; k++) {
      const choices = picks(clue, k);
      expect(choices.indexOf(clue.right)).toBe(k);
      expect(new Set(choices.map((c) => c[0])).size).toBe(3);
    }
    for (const [ar, en] of page.lines) {
      expect(en).toMatch(/[a-z]/);
      expect(ar).toMatch(/[َُِ]/);
    }
  }
  expect(unfold('unknown', earned)).toBeNull();
});

it('keeps Mum’s cup and the right courier and respects what Faris knew at the gate', () => {
  const words = (id, flags = {}) =>
    unfold(id, { ...earned, ...flags })
      .lines.map((row) => row[1])
      .join(' ');
  expect(words('oasis')).not.toMatch(/water/);
  expect(words('oasis', { cup: true })).toContain('water for Mum');
  expect(words('library', { camelSlip: true })).not.toMatch(/camel/);
  expect(words('library', { camelProved: true })).not.toMatch(/corrected/);
  expect(words('library', { camelProved: true, camelFiled: true })).toContain('corrected');
  for (const c of carriers) {
    expect(
      unfold('coast', { ...earned, jarStory: true, ['jarVia' + c.who]: true }).lines[0][0]
    ).toBe(c.memory);
  }
  const dated = {
    farisRecited: true,
    farisDated: true,
    then_jarStory: true,
    camelFiled: true,
    farisDoor: true,
  };
  const message = words('palace', dated);
  expect(message).toContain('half of the cloth');
  expect(message).not.toContain('the book was late');
  expect(unfold('palace', { ...earned, ...dated }).title[1]).toBe('The first door');
  expect(unfold('palace', { ...earned, ...dated, farisRecited: false }).title).toBeNull();
});

it('prints eight different plates, no missing colour, escaped pixel or transparent hole', () => {
  const [w, h] = size;
  const prints = new Set();
  for (const { id } of MANUSCRIPT_PAGES) {
    const image = new Uint32Array(w * h);
    let valid = true;
    const things = [];
    drawFolio(
      (x, y, a, b, c) => {
        if (
          x < 0 ||
          x + a > w ||
          y < 0 ||
          y + b > h ||
          ![x, y, a, b].every(Number.isInteger) ||
          !/^#[0-9a-f]{6}$/i.test(c)
        )
          valid = false;
        for (let j = y; j < y + b; j++)
          image.fill(parseInt(c.slice(1), 16), j * w + x, j * w + x + a);
      },
      id,
      (t) => things.push(t)
    );
    expect(valid, id).toBe(true);
    expect(image.includes(0), id).toBe(false);
    expect(things.length).toBeGreaterThan(1);
    const palette = new Set(image);
    expect(palette.size, id).toBeGreaterThan(15);
    prints.add(image.join());
  }
  expect(prints.size).toBe(8);
});
