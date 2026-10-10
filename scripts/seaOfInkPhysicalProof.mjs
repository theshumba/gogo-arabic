// Compiler reachability and rendered-scene interface fixtures, not an actual Phaser/browser journey.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { runSeaOfInkSource } from './seaOfInkSourceExercise.mjs';
import { seaOfInkCompile } from './seaOfInkConstruction.mjs';
import { openingBlocked } from '../src/data/opening/placements.js';
import { projectSeaOfInkMap } from '../src/data/oasis/seaOfInkProjection.js';
import {
  seaOfInkSceneSnapshot,
  seaOfInkNear,
  seaOfInkTarget,
} from '../src/data/oasis/seaOfInkPhysical.js';
import { seaOfInkPlayerMoment } from '../src/data/oasis/seaOfInkPlayer.js';
import { SEA_OF_INK_WORK_STEPS } from '../src/data/oasis/seaOfInkWork.js';
const base = seaOfInkCompile(),
  seen = new Set(),
  workTargets = new Set();
let compilers = 0,
  comparisons = 0,
  routes = 0,
  reachable = 0,
  sceneModels = 0;
const reach = {};
for (const [id, map] of Object.entries(base.maps)) {
  const blocked = (x, y) =>
      openingBlocked(map, x, y) || map.people.some((p) => p.x === x && p.y === y),
    visited = new Set(),
    queue = [map.start];
  while (queue.length) {
    const p = queue.shift(),
      k = p.x + ':' + p.y;
    if (visited.has(k) || blocked(p.x, p.y)) continue;
    visited.add(k);
    for (const [x, y] of [
      [p.x - 1, p.y],
      [p.x + 1, p.y],
      [p.x, p.y - 1],
      [p.x, p.y + 1],
    ])
      if (x >= 0 && y >= 0 && x < map.width && y < map.height && !visited.has(x + ':' + y))
        queue.push({ x, y });
  }
  const targets = [
    ...map.interactions.filter((p) => p.activity?.startsWith('seaOfInk-')),
    ...map.people,
  ];
  for (const target of targets) {
    const support = target.on ? map.interactions.find((p) => p.id === target.on) : target;
    assert(support, target.id);
    let safe = 0;
    for (const k of visited) {
      const [x, y] = k.split(':').map(Number),
        dx =
          x < support.x
            ? support.x - x
            : x >= support.x + (support.w || 1)
              ? x - support.x - (support.w || 1) + 1
              : 0,
        dy =
          y < support.y
            ? support.y - y
            : y >= support.y + (support.h || 1)
              ? y - support.y - (support.h || 1) + 1
              : 0;
      if (dx + dy === 1) safe++;
    }
    assert(safe, 'Reachable physical face ' + target.id);
    reachable++;
  }
  reach[id] = { reachableWalkTiles: visited.size, purposefulTargets: targets.length };
}
for (const variant of ['workshop-first', 'islet-first']) {
  const r = runSeaOfInkSource('beginner', variant);
  for (const pose of r.poses) {
    const s = pose.leaf,
      key = JSON.stringify([s.variant, s.work.actions.length, s.proof, s.discovered]);
    if (seen.has(key)) continue;
    seen.add(key);
    const built = seaOfInkCompile(s);
    compilers++;
    for (const [id, map] of Object.entries(base.maps)) {
      assert.deepEqual(projectSeaOfInkMap(map, s), built.maps[id]);
      comparisons++;
      for (const interaction of [...built.maps[id].interactions, ...built.maps[id].people].filter(
        (p) => p.activity?.startsWith('seaOfInk-')
      )) {
        const root = { opening: { map: id }, oasisJourney: { seaOfInk: s } },
          moment = seaOfInkPlayerMoment(root, { ...interaction, map: id }, { demo: true });
        const demoRoot = { ...root, demo: { opening: { map: id } } };
        assert(seaOfInkPlayerMoment(demoRoot, { ...interaction, map: id }, { demo: true }));
        routes++;
      }
    }
  }
  for (const [row, index] of r.commands.map((v, i) => [v, i]))
    if (row.event.type === 'work-model') {
      const before = r.poses[index - 1].leaf,
        map = seaOfInkCompile(before).maps[row.physical.player.map],
        walker = {
          position: { ...row.physical.player },
          display: { ...row.physical.player, frame: 0 },
          motion: null,
          path: [],
        },
        scene = {
          frozen:true,
          map,
          walker,
          workers: { walkers: new Map() },
          peopleArts: new Map(
            map.people.map((p) => [
              p.id,
              {
                x: p.x * 16,
                y: p.y * 16 - 8,
                visible: true,
                texture: { key: 'opening:people' },
                frame: { name: p.frame },
              },
            ])
          ),
          objectArts: new Map(
            map.sprites.map((p) => [
              p.id,
              { x: p.x, y: p.y, visible: true, texture: { key: 'opening:' + p.asset } },
            ])
          ),
        },
        snapshot = seaOfInkSceneSnapshot(scene, before.revision);
      assert(snapshot);
      assert.equal(snapshot.halted,false);
      assert.equal(snapshot.momentFrozen,true);
      const root = {
          ...r.root,
          opening: { ...r.root.opening, map: map.id, position: walker.position },
          oasisJourney: { ...r.root.oasisJourney, seaOfInk: before },
        },
        target = seaOfInkTarget(before, row.event);
      assert(seaOfInkNear(root, target, snapshot));
      assert(snapshot.modelAssets[target.object]);
      workTargets.add(target.object);
      sceneModels++;
      const sprite = map.sprites.find((p) => p.objectId === target.object);
      scene.objectArts.get(sprite.id).texture.key = 'opening:wrong';
      assert.equal(
        seaOfInkSceneSnapshot(scene, before.revision).modelAssets[target.object],
        undefined
      );
      scene.walker.motion = { to: { x: 1, y: 1 } };
      assert(!seaOfInkNear(root, target, seaOfInkSceneSnapshot(scene, before.revision)));
      scene.walker.motion = null;
      scene.workers.walkers.set('reserved', {
        motion: { to: { x: walker.position.x, y: walker.position.y } },
      });
      assert(!seaOfInkNear(root, target, seaOfInkSceneSnapshot(scene, before.revision)));
      assert.equal(seaOfInkSceneSnapshot(scene, before.revision, true), null);
    }
}
assert.equal(workTargets.size, 5);
const result = {
  sourceFixtureOnly: true,
  reachability: reach,
  reachablePurposefulTargets: reachable,
  finiteDynamicStateCompilers: compilers,
  freshProjectedMapComparisons: comparisons,
  connectedRoutesAcrossDynamicStates: routes,
  renderedSceneWorkModelInterfaceFixtures: sceneModels,
  finiteWorkTypes: SEA_OF_INK_WORK_STEPS,
  uniquePhysicalWorkAnchors: [...workTargets],
  actualNativeBrowserJourneys: 0,
  nativeQualifiedOwnerReview: 'pending',
  releaseReady: false,
};
fs.writeFileSync(
  '.local/seaOfInk/proof/physical-source.json',
  JSON.stringify(result, null, 2) + '\n'
);
console.log(JSON.stringify({ ...result, reachability: 5 }));
