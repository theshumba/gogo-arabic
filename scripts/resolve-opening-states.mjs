import fs from 'node:fs/promises';
import { getOpeningMap, OPENING_PLACEMENTS } from '../src/data/opening/placements.js';
import { NativeWorkers } from '../src/game/systems/NativeWorkers.js';
import { oasisWorkerGoals } from '../src/data/oasis/life.js';
const states = { ...Object.fromEntries(Object.values(OPENING_PLACEMENTS.maps).map((map) => [map.id, { map: map.id, player: map.start }])), ...JSON.parse(await fs.readFile(new URL('../docs/stills-complete-opening/states.json', import.meta.url), 'utf8')) };
for (const state of Object.values(states)) {
  const id = state.map, life = state.life && structuredClone(state.life);
  let map = getOpeningMap(id, state.facts, life, state.villageLife, state.journey);
  if (state.settledWorkers && map.workplaces) {
    const workers = new NativeWorkers(map, map.people, () => ({ position: state.player }), (person, position) => { life.workers ??= {}; life.workers[person] = position; });
    for (let tick = 0; tick < 600; tick++) workers.tick(50, oasisWorkerGoals(life.town, map.workplaces));
    map = getOpeningMap(id, state.facts, life, state.villageLife, state.journey);
  }
  state.map = map;
}
process.stdout.write(JSON.stringify(states));
