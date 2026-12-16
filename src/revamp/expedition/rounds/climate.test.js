import { it, expect } from 'vitest';
import { sites, worlds, weatherAt } from '../routes.js';
import { air } from './climate.js';
it('uses local temperature limits through every shift and reacts to the weather', () => {
  for (const site of sites) {
    const world = worlds[site.world];
    for (let turn = 0; turn < 24; turn++) {
      const weather = weatherAt(world, site, turn).weather;
      const reading = air(site, turn, weather);
      if (
        !(
          reading.temperature >= site.low &&
          reading.temperature <= site.high &&
          reading.humidity <= 100 &&
          reading.humidity > 0
        )
      )
        throw Error(site.id);
    }
  }
  const s = sites[0];
  expect(air(s, 4, 'Heat wave').temperature).toBeGreaterThan(air(s, 4, 'Clear').temperature);
  expect(air(s, 4, 'Blizzard').temperature).toBeLessThan(air(s, 4, 'Clear').temperature);
  expect(air(s, 4, 'Heat wave').humidity).toBeLessThan(air(s, 4, 'Rain').humidity);
});
