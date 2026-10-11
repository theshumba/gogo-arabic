// Source-only native legacy interface deltas, exact drift guards. No shared writes or automatic applicator.
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { transform } from 'esbuild';
import { worldStreamingReplace } from './worldStreamingCandidates.mjs';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex'),
  out = '.local/worldStreaming/candidate';
const files = [
  'src/game/scenes/WorldScene.js',
  'src/game/systems/ZoneTransition.js',
  'src/game/PhaserGame.jsx',
];
export async function worldStreamingLegacyCandidates() {
  const baseline = JSON.parse(
      await fs.readFile('.local/worldStreaming/worldStreaming-baseline.json')
    ),
    pinsFile = '.local/worldStreaming/worldStreaming-lifecycle-before.json';
  let pins = JSON.parse(await fs.readFile(pinsFile).catch(() => Buffer.from('{}')));
  for (const file of files) {
    const h = sha(await fs.readFile(file));
    assert.equal(h, baseline.files[file] || pins[file] || h, 'Shared source drift: ' + file);
    if (!pins[file]) pins[file] = h;
  }
  await fs.writeFile(pinsFile, JSON.stringify(pins, null, 2) + '\n');
  const world = await fs.readFile(files[0], 'utf8');
  let candidate = world;
  candidate = worldStreamingReplace(
    candidate,
    '  create() {',
    "  create() {\n    this.worldStreamingDisposed=false;this.worldStreamingBusy=false;\n    this.worldStreamingLegacy=this.registry.get('worldStreamingLegacyHost');\n    if(!this.worldStreamingLegacy)throw Error('Actual legacy streaming host is required');"
  );
  candidate = worldStreamingReplace(
    candidate,
    '  loadZone(zoneName, entryX, entryY) {',
    `  loadZone(zoneName, entryX, entryY) {
    return this.worldStreamingLegacy.transition(this,zoneName,entryX,entryY);
  }
  loadZonePrepared(zoneName, entryX, entryY) {`
  );
  candidate = worldStreamingReplace(
    candidate,
    '      store.dispatch(setPosition(safe));',
    '      if(this.worldStreamingBusy)this.worldStreamingDeferredEffects.push(()=>store.dispatch(setPosition(safe)));else store.dispatch(setPosition(safe));'
  );
  candidate = worldStreamingReplace(
    candidate,
    '    EventBus.emit(EVENTS.SCENE_READY, this);',
    '    this.worldStreamingLegacy.initialReady(this);\n    EventBus.emit(EVENTS.SCENE_READY, this);'
  );
  candidate = worldStreamingReplace(
    candidate,
    '  update(time, delta) {',
    '  update(time, delta) {\n    if(this.worldStreamingBusy||this.worldStreamingDisposed)return;'
  );
  candidate = worldStreamingReplace(
    candidate,
    '  shutdown() {',
    '  shutdown() {\n    this.worldStreamingDisposed=true;this.worldStreamingLegacy?.cancel();'
  );
  const transition = await fs.readFile(files[1], 'utf8');
  let travel = transition;
  travel = worldStreamingReplace(
    travel,
    '    if (this.transitioning) return;',
    '    if (this.transitioning || !this.scene.worldStreamingLegacy?.canEnter(zoneName,this.scene.worldStreamingLegacy.context())) return;\n    const wasFrozen=this.scene.frozen;'
  );
  const start = travel.indexOf('      // Load zone-specific assets'),
    end = travel.indexOf('      // Fade in', start);
  assert(start > 0 && end > start);
  travel =
    travel.slice(0, start) +
    `      EventBus.emit(EVENTS.ZONE_LOADING_START,{zone:zoneName});
      try { await this.scene.loadZone(zoneName,entryX,entryY); }
      finally { EventBus.emit(EVENTS.ZONE_LOADING_END,{zone:zoneName}); }
      // Host commits ZONE_CHANGE only after actual native textures/ground/cast/arrival validate.

` +
    travel.slice(end);
  travel = worldStreamingReplace(
    travel,
    '      EventBus.emit(EVENTS.PLAYER_UNFREEZE);',
    '      EventBus.emit(wasFrozen ? EVENTS.PLAYER_FREEZE : EVENTS.PLAYER_UNFREEZE);'
  );
  travel = travel.replace(
    "import { loadZoneAssets } from '../../data/zoneAssetManifests.js';\n",
    ''
  );
  const originalGame = await fs.readFile(files[2], 'utf8');
  let game = originalGame;
  game = worldStreamingReplace(
    game,
    '{ onSceneReady, onCanvasRectChange }',
    '{ onSceneReady, onCanvasRectChange, worldStreamingOptions }'
  );
  // Exact earlier telemetry, scale, native canvas and perf bodies stay in a guarded reviewable full candidate.
  game = worldStreamingReplace(
    game,
    '    const game = new Phaser.Game(config);',
    `    let disposed=false;
    const legacyHost=createWorldStreamingLegacyHost(worldStreamingOptions);
    const game = new Phaser.Game({...config,callbacks:{...config.callbacks,preBoot(instance){config.callbacks?.preBoot?.(instance);instance.registry.set('worldStreamingLegacyHost',legacyHost);}}});`
  );
  game = worldStreamingReplace(
    game,
    '    EventBus.once(EVENTS.SCENE_READY, async () => {',
    "    const actualSceneReady=async (actualScene) => {\n      if(disposed || actualScene!==game.scene.getScene('WorldScene'))return;"
  );
  game = worldStreamingReplace(
    game,
    '    });\n\n    return () => {',
    '    };\n    EventBus.on(EVENTS.SCENE_READY,actualSceneReady);\n\n    return () => {\n      disposed=true;EventBus.off(EVENTS.SCENE_READY,actualSceneReady);'
  );
  game = worldStreamingReplace(
    game,
    '        gameRef.current.destroy(true);',
    '        // Must compose the common WorldStreaming lifecycle barrier before application, so remount waits for actual DESTROY.\n        legacyHost.destroy().finally(()=>game.destroy(true,false));'
  );
  game =
    "import {createWorldStreamingLegacyHost} from '../services/worldStreamingLegacyHost.js';\n" +
    game;
  const rows = [];
  for (const [source, text, suffix] of [
    [files[0], candidate, 'WorldStreamingWorldScene.unapplied.js'],
    [files[1], travel, 'WorldStreamingZoneTransition.unapplied.js'],
    [files[2], game, 'WorldStreamingPhaserGame.partial.unapplied.jsx'],
  ]) {
    await transform(text, {
      loader: suffix.endsWith('jsx') ? 'jsx' : 'js',
      target: 'es2022',
      format: 'esm',
    });
    const file = out + '/' + suffix;
    await fs.writeFile(file, text);
    rows.push({
      sharedSource: source,
      beforeSHA256: sha(await fs.readFile(source)),
      privateCandidate: file,
      afterSHA256: sha(text),
      applied: false,
      syntaxTransform: true,
      partialApplicationBlocked: source === files[2],
    });
  }
  const result = {
    schema: 1,
    sourceOnly: true,
    sharedWrites: 0,
    actualBuild: false,
    actualPlayer: false,
    receipts: rows,
    exactLimits: [
      'PhaserGame partial proposal demonstrates host injection and stale SCENE_READY listener removal; root must compose shared lifecycle barrier/pagehide before applying.',
      'Interior/Battle/Equipment and active appearance changes need finite exact scene selections before legacy source is enabled.',
      'Root commit callback must execute deferred demo safe-position effects and exactly one existing ZONE_CHANGE after native validation.',
      'No real normal eight-page/played-ending evidence exists in source fixtures. Existing access rules remain mandatory host bindings.',
    ],
  };
  await fs.writeFile(
    '.local/worldStreaming/worldStreaming-legacy-candidates.json',
    JSON.stringify(result, null, 2) + '\n'
  );
  console.log(
    JSON.stringify({
      privateLegacyCandidates: rows.length,
      syntaxOnly: true,
      sharedWrites: 0,
      actualPlayer: false,
    })
  );
  return result;
}
if (process.argv[1] === new URL(import.meta.url).pathname) await worldStreamingLegacyCandidates();
