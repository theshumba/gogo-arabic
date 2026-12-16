import { readFileSync } from 'node:fs';
import { expect, it, vi, afterEach } from 'vitest';
import { index } from '../../reading/bindings.js';
import { act, restoreLog, mainCount } from '../../reading/log.js';
import { index as library } from '../../reading/catalogue.js';
import { activeIn } from '../../PlaceScene.js';
import { alterations, dressedWithMemories, updateMemories } from './index.js';

afterEach(() => vi.unstubAllGlobals());
it('only shows what this traveller chose, attached to an existing surface in a reachable room', () => {
  const ctx = {
    save() {},
    restore() {},
    translate() {},
    beginPath() {},
    rect() {},
    clip() {},
    fillRect(x, y, w, h) {
      if (!this.fillStyle || ![x, y, w, h].every(Number.isInteger))
        throw Error('Unknown dye or broken pixel');
    },
  };
  vi.stubGlobal('document', { createElement: () => ({ getContext: () => ctx }) });
  let state = restoreLog();
  const facts = {
    errand: true,
    boundManuscript: true,
    roadOpen: true,
    delivered: true,
    bread: true,
    grovesPassed: true,
  };
  const db = { getItem: () => JSON.stringify(state) };
  for (const id of Object.keys(alterations)) {
    const book = index.get(id),
      b = library.get(id);
    const base = JSON.parse(
      readFileSync('public/revamp/places/' + book.place + '/place.json', 'utf8')
    );
    const view = dressedWithMemories(base);
    const layers = view.objects.filter((o) => o.caseId === id);
    const seen = () => layers.filter((o) => o.image.visible).map((o) => o.chosen);
    expect(layers.length, id).toBe(2);
    expect(view.solid).toBe(base.solid);
    expect(view.looks).toBe(base.looks);
    expect(view.doors).toBe(base.doors);
    for (const o of layers) {
      o.image = {
        setVisible(v) {
          this.visible = v;
        },
      };
      expect(o.solid).toBeUndefined();
      expect(
        o.x >= 0 &&
          o.y >= 0 &&
          o.x + o.frames[0][2] <= base.width * 16 &&
          o.y + o.frames[0][3] <= base.height * 16,
        id + ' ' + o.name
      ).toBe(true);
    }
    updateMemories(view, facts, activeIn, db);
    expect(seen()).toEqual([]);
    const fresh = state;
    for (let t = 0; t < mainCount(b); t++) {
      const l = b.letters[t];
      for (const i of l.lines.keys()) state = act(state, id, t, 'open', i);
      state = act(state, id, t, 'reply', 0);
      state = act(state, id, t, 'draft');
      state = act(state, id, t, 'send', { mode: 'type', answer: l.report.ar });
      state = act(state, id, t, 'next');
    }
    const decision = state;
    for (const choice of [0, 1]) {
      state = act(decision, id, mainCount(b), 'choose', choice);
      updateMemories(view, facts, activeIn, db);
      expect(seen(), id).toEqual([choice]);
      updateMemories(view, {}, activeIn, db);
      expect(seen()).toEqual([]);
      updateMemories(view, facts, activeIn, { getItem: () => '{' });
      expect(seen()).toEqual([]);
    }
    const again = dressedWithMemories(base).objects.find((o) => o.caseId === id);
    expect(again.image).toBeUndefined();
    expect(again.canvas).toBe(layers[0].canvas);
    state = fresh;
  }
});
