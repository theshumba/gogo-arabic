import { describe, it, expect } from 'vitest';
import { skyColour, darkness, lightFor, currentHour } from '../daylight.js';
import { outdoorAmbience, falloff } from '../sound/SoundScape.js';

describe('daylight', () => {
  it('is clear at noon, dark blue at night and warm in between', () => {
    expect(skyColour(12)).toBe(0xffffff);
    expect(darkness(12)).toBe(0);
    expect(darkness(23)).toBe(1);
    expect(darkness(18.5)).toBeGreaterThan(0);
    expect(lightFor(23, false).colour).not.toBe(skyColour(23));
  });
  it('can be pinned with ?hour= for stills', () => {
    expect(currentHour(new Date(2026, 9, 16, 9, 30), '?hour=21')).toBe(21);
    expect(currentHour(new Date(2026, 9, 16, 9, 30), '')).toBe(9.5);
  });
});

describe('sound', () => {
  it('chooses birds by day and insects by night', () => {
    expect(outdoorAmbience(10)).toBe('birds-day');
    expect(outdoorAmbience(18)).toBe('birds-dusk');
    expect(outdoorAmbience(2)).toBe('night');
  });
  it('fades a source to nothing at its radius', () => {
    const fire = { x: 0, y: 0, radius: 6 };
    expect(falloff({ x: 0, y: 0 }, fire)).toBe(1);
    expect(falloff({ x: 6, y: 0 }, fire)).toBe(0);
    expect(falloff({ x: 2, y: 0 }, fire)).toBeGreaterThan(falloff({ x: 4, y: 0 }, fire));
  });
});
