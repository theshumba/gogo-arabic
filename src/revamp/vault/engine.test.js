import { it, expect } from 'vitest';
import { marks, tick, initial, enter, warning, machines, trials } from './engine.js';
import { WORDS } from '../../data/opening/learning.js';
it('all rooms admit the marked path and the wheel can be stopped without a timer', () => {
  expect(trials).toHaveLength(100);
  expect(machines).toHaveLength(150);
  expect(marks.every((k) => WORDS[k]?.ar)).toBe(true);
  const layouts = new Set();
  for (let i = 0; i < 150; i++) {
    let s = enter({ ...initial(), course: i % 100, machine: i });
    layouts.add(s.run.stones.join());
    const safe = (a) => {
      if (warning(s).left === 1) s = tick(s, 'guard');
      s = tick(s, a);
    };
    for (let j = 0; j < 3; j++) {
      const r = s.run;
      expect(r.stage).toBe(j);
      const gate = r.signs.indexOf(r.word);
      for (let y = 0; y < 7; y++) safe('up');
      if (gate !== 1) for (let x = 0; x < 4; x++) safe(gate ? 'right' : 'left');
      safe('up');
      if (j === 2) {
        safe('down');
        if (gate !== 1) for (let x = 0; x < 4; x++) safe(gate ? 'left' : 'right');
      }
    }
    expect(s.run.unlocked).toBeTruthy();
    for (let j = 0; j < 60 && !s.run.ended; j++)
      safe(s.run.energy < 4 ? 'wait' : s.run.combo === 2 ? 'press' : 'tap');
    expect(s.run.ended).toBe('Restored');
    expect(tick(s, 'press')).toBe(s);
  }
  expect(layouts.size).toBe(100);
});
