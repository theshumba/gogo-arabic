import { describe, it, expect } from 'vitest';
import { zoomFor, viewCentre } from '../camera.js';

const visible = (w, h) => { const z = zoomFor(w, h); return [w / 16 / z, h / 16 / z]; };

describe('revamp camera', () => {
  it('shows about 30 squares across on a laptop and 40 on a big monitor', () => {
    expect(visible(1440, 900)[0]).toBe(30);
    expect(visible(2560, 1440)[0]).toBe(40);
  });
  it('never shows less than 20 by 12 squares, turned round on an upright phone', () => {
    for (const [w, h] of [[1280, 720], [844, 390], [1920, 1080]]) {
      const [cols, rows] = visible(w, h);
      expect(cols).toBeGreaterThanOrEqual(20); expect(rows).toBeGreaterThanOrEqual(12);
    }
    const [cols, rows] = visible(390, 844);
    expect(cols).toBeGreaterThanOrEqual(12); expect(rows).toBeGreaterThanOrEqual(20);
  });
  it('centres a small room and stops at the edges of a big place', () => {
    expect(viewCentre({ x: 10, y: 10 }, { width: 160, height: 128 }, { width: 480, height: 300 }, 3)).toEqual({ x: 80, y: 64 });
    expect(viewCentre({ x: 10, y: 10 }, { width: 1600, height: 960 }, { width: 480, height: 300 }, 3)).toEqual({ x: 240, y: 150 });
    expect(viewCentre({ x: 1590, y: 950 }, { width: 1600, height: 960 }, { width: 480, height: 300 }, 3)).toEqual({ x: 1360, y: 810 });
  });
});
