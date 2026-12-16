import { passTrials } from './trial-fixture.mjs';
// Reproduce a busy lane on the way home from the Souk. Use the real village
// geometry, walker, wandering and collision rules, without waiting for the sun.
import { firefox } from './silent-firefox.mjs';
import assert from 'node:assert/strict';
const browser = await firefox.launch();
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
try {
  const p = await browser.newPage();
  await p.clock.install();
  await p.goto(root + '?skip-title');
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
  assert.deepEqual(await passTrials(p, ['village']), []);
  await p.evaluate(() => {
    const { scene } = window.__gogoRevamp;
    const sc = scene();
    sc.scene.restart({
      placeId: 'village-corner',
      position: { x: 26, y: 17, dir: 'up' },
      bus: sc.bus,
    });
  });
  await p.waitForFunction(
    () =>
      window.__gogoRevamp.scene().place?.id === 'village-corner' &&
      window.__gogoRevamp.scene().walker
  );
  const result = await p.evaluate(() => {
    const live = window.__gogoRevamp.scene();
    const NPC = live.people.find((s) => s.id === 'sami');
    const door = [...live.doors.values()].find((d) => d.to === 'downstairs');
    const Walker = live.walker.constructor;
    const random = Math.random;
    const misses = [];
    let midsteps = 0,
      total = 0;
    try {
      for (let i = 1; i <= 300; i++) {
        let seed = i;
        Math.random = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
        const sc = Object.create(Object.getPrototypeOf(live));
        for (const key of ['placeId', 'place', 'doors', 'solid', 'looks']) sc[key] = live[key];
        const sami = { ...NPC, pause: 0 };
        sc.people = live.people.map((a) => (a === NPC ? sami : a));
        sami.walker = new Walker({ x: NPC.x, y: NPC.y, dir: 'down' }, (x, y) =>
          sc.blocked(x, y, sami)
        );
        sc.walker = new Walker({ x: 26 + (i % 3), y: 17, dir: 'up' }, (x, y) =>
          sc.blocked(x, y, 'player')
        );
        for (let t = 0; t < i % 72; t++) sc.wander(sami, 40);
        if (i % 3 === 0) {
          sc.tap(26, 16);
          sc.walker.tick(40);
          if (sc.walker.motion) midsteps++;
        }
        sc.tap(door.x, door.y);
        for (let t = 0; t < 420; t++) {
          sc.walker.tick(40);
          if (sc.queuedTap && !sc.walker.motion) sc.tap(sc.queuedTap.x, sc.queuedTap.y);
          sc.wander(sami, 40);
          if (sc.walker.position.x === door.x && sc.walker.position.y === door.y) break;
        }
        if (sc.walker.position.x !== door.x || sc.walker.position.y !== door.y)
          misses.push([i, sc.walker.position]);
        total++;
      }
    } finally {
      Math.random = random;
    }
    return { total, midsteps, misses: misses.length, first: misses.slice(0, 3) };
  });
  console.log(JSON.stringify(result));
  assert.equal(result.misses, 0);
  assert.ok(result.midsteps > 50);
} finally {
  await browser.close();
}
