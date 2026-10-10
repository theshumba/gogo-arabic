// Actual compiler, explicit post-story source fixtures, private output only.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {
  buildOpeningPlacements,
  OPENING_PLACEMENTS,
  openingBlocked,
} from '../src/data/opening/placements.js';
import { seaOfInkSourceCompilerInputs } from '../src/data/oasis/seaOfInkIntegration.js';
import {
  SEA_OF_INK_IDS,
  SEA_OF_INK_ART,
  SEA_OF_INK_SPACES,
} from '../src/data/oasis/seaOfInkPlaces.js';
import { SEA_OF_INK_PALETTE, SEA_OF_INK_CAST_STYLE } from '../src/data/oasis/seaOfInkArt.js';
import {
  PALACE_ENDING_PALETTE,
  PALACE_ENDING_CAST_STYLE,
} from '../src/data/oasis/palaceEndingArt.js';
import {
  seaOfInkDemoPreset,
  seaOfInkDemoPose,
  SEA_OF_INK_DEMO_CHAPTERS,
} from '../src/data/oasis/seaOfInkDemo.js';
import { seaOfInkPlayerDraw } from '../src/data/oasis/seaOfInkScene.js';
import { freshSeaOfInk } from '../src/data/oasis/seaOfInk.js';
const plan = JSON.parse(fs.readFileSync('docs/complete-game/route-plan.json'));
for (const s of Object.values(SEA_OF_INK_SPACES)) {
  const p = plan.maps.find((p) => p.id === s.plannedRouteId);
  assert(p, s.plannedRouteId);
  assert.equal(s.plannedPurpose, p.purpose);
}
export function seaOfInkCompile(s = freshSeaOfInk()) {
  const inputs = seaOfInkSourceCompilerInputs(s),
    full = buildOpeningPlacements(inputs);
  for (const [id, map] of Object.entries(OPENING_PLACEMENTS.maps))
    assert.deepEqual(full.maps[id], map, 'Registered map retained ' + id);
  return {
    ...full,
    maps: Object.fromEntries(Object.keys(SEA_OF_INK_IDS).map((id) => [id, full.maps[id]])),
    coastalPalette: { ...PALACE_ENDING_PALETTE, ...SEA_OF_INK_PALETTE },
    coastalCastStyle: { ...PALACE_ENDING_CAST_STYLE, ...SEA_OF_INK_CAST_STYLE },
    seaOfInkAssets: Object.keys(SEA_OF_INK_ART),
    explicitEndingRoomSourceFixture: true,
  };
}
export function seaOfInkConstruction() {
  const data = seaOfInkCompile(),
    states = Object.fromEntries(
      Object.entries(data.maps).map(([id, map]) => [
        id,
        { map, player: map.start, constructionOnly: true },
      ])
    );
  for (const variant of ['workshop-first', 'islet-first'])
    for (const chapter of SEA_OF_INK_DEMO_CHAPTERS) {
      const s = seaOfInkDemoPreset(chapter, variant),
        pose = seaOfInkDemoPose(chapter, variant),
        built = seaOfInkCompile(s),
        map = built.maps[pose.map];
      assert(!openingBlocked(map, pose.position.x, pose.position.y), variant + ':' + chapter);
      assert(!map.people.some((p) => p.x === pose.position.x && p.y === pose.position.y));
      const carry = seaOfInkPlayerDraw(s.work, { ...pose.position, frame: 0 }),
        wrap = (dir, frame) => {
          const d = seaOfInkPlayerDraw(s.work, { ...pose.position, dir, frame });
          return d
            ? {
                playerCarry: {
                  carryAsset: d.asset,
                  carryGrip: d.grip,
                  carryName: s.work.held.kind + ' pair / booklet',
                },
              }
            : {};
        };
      states[variant + '-' + chapter] = {
        map,
        player: pose.position,
        constructionOnly: true,
        ...wrap(pose.position.dir, 0),
      };
      if (carry)
        for (const dir of ['down', 'left', 'right', 'up'])
          for (let frame = 0; frame < 4; frame++)
            states[variant + '-' + chapter + '-' + dir + '-' + frame] = {
              map,
              player: { ...pose.position, dir },
              playerWalkFrame: frame,
              constructionOnly: true,
              ...wrap(dir, frame),
            };
    }
  for (const [id, map] of Object.entries(data.maps)) {
    assert(!openingBlocked(map, map.start.x, map.start.y), id);
    for (const i of map.interactions.filter(
      (i) => i.warp && !i.requiresIntegration && i.warp.to !== 'palaceEndingRoom'
    )) {
      const t = data.maps[i.warp.to];
      assert(t, i.id);
      assert(!openingBlocked(t, i.warp.x, i.warp.y), i.id);
      assert(!t.people.some((p) => p.x === i.warp.x && p.y === i.warp.y));
    }
  }
  return {
    data,
    states,
    registeredMaps: Object.keys(OPENING_PLACEMENTS.maps).length,
    registeredCast: OPENING_PLACEMENTS.peopleRows.length,
    sourceFixtureOnly: true,
    actualPlayerJourneys: 0,
  };
}
if (process.argv[1] === new URL(import.meta.url).pathname)
  console.log(JSON.stringify(seaOfInkConstruction()));
