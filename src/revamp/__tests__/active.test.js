import { describe, it, expect } from 'vitest';
import { firstAttempt, activeSeconds, samples, targetSeconds } from '../shell/active.js';

describe('active Arabic samples stay local to a single save', () => {
  function fixture() {
    let time = 0,
      value;
    const storage = {
      getItem: () => value,
      setItem: (k, v) => {
        value = v;
      },
    };
    return {
      attempt: (id) => firstAttempt(id, storage, () => time),
      advance: (n) => {
        time += n;
      },
      total: () => activeSeconds(storage),
      data: () => samples(storage),
    };
  }
  it('counts simultaneous reading and speech once and stops at a pause', () => {
    const f = fixture(),
      a = f.attempt('bread');
    f.advance(60000);
    a.preview('bread');
    f.advance(200);
    a.sound(true);
    f.advance(600);
    a.release();
    f.advance(400);
    a.pause();
    f.advance(90000);
    a.finish();
    expect(f.data().bread).toEqual({ read: 200, listen: 1000, ms: 1200, done: true });
    expect(f.total()).toBe(1.2);
  });
  it('ignores replays, retrying the question and reloading the save', () => {
    const f = fixture(),
      a = f.attempt('bread');
    a.preview('water');
    f.advance(400);
    a.release();
    expect(a.preview('water')).toBe(false);
    f.advance(5000);
    a.finish();
    expect(a.preview('bread')).toBe(false);
    const b = f.attempt('bread');
    b.preview('water');
    f.advance(2000);
    b.finish();
    expect(f.total()).toBe(0.4);
  });
  it('discards abandoned time, handles silence and never pads a quick answer', () => {
    const f = fixture(),
      a = f.attempt('asked');
    a.preview('word');
    f.advance(1000);
    a.pause();
    expect(f.total()).toBe(0);
    expect(f.attempt('asked').preview('word')).toBe(false);
    const b = f.attempt('guide');
    b.preview('word');
    f.advance(80);
    b.release();
    f.advance(600000);
    b.finish();
    expect(f.total()).toBe(0.08);
    expect(targetSeconds).toBe(7920000);
  });
});
