// PRIVATE composed source candidates only. Reject source/pack/access drift, no shared applicator.
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { transform } from 'esbuild';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex'),
  out = '.local/worldStreaming/candidate';
export function worldStreamingReplace(text, anchor, replacement) {
  assert.equal(text.split(anchor).length - 1, 1, 'Guarded anchor must occur exactly once');
  return text.replace(anchor, replacement);
}
export async function worldStreamingCandidates() {
  const baseline = JSON.parse(
    await fs.readFile('.local/worldStreaming/worldStreaming-baseline.json')
  );
  const source = 'src/game/scenes/OpeningScene.js',
    original = await fs.readFile(source, 'utf8'),
    access = JSON.parse(await fs.readFile('.local/worldAccess/candidate/receipt.json'));
  assert.equal(sha(original), baseline.files[source]);
  assert.equal(access.sourceSHA256, sha(original));
  const accessFile = '.local/worldAccess/candidate/OpeningScene.shared-relative.unapplied.js';
  let scene = await fs.readFile(accessFile, 'utf8');
  const rawEntry = original.slice(
    original.indexOf('  enter(id, position) {'),
    original.indexOf('  createPeople(map) {')
  );
  assert(
    scene.includes(rawEntry),
    'Exact original geometry/projection/arrival body survived WorldAccess composition'
  );
  const start = scene.indexOf('  preload() {'),
    end = scene.indexOf('  create() {', start);
  assert(start >= 0 && end > start);
  scene =
    scene.slice(0, start) +
    `  init() {
    const host = this.registry.get('worldStreamingOpeningHost');
    this.worldStreamingDisposed = false;
    this.worldStreaming = createWorldStreamingOpening(this, {
      ...host,
      describe: (_scene, id) => ({ pictures: worldStreamingProjectedPictures(getOpeningMap(id, this.openingSave.facts || {}, store.getState().oasisLife, store.getState().villageLife, store.getState().oasisJourney)) }),
      commit: (s, outcome) => worldStreamingOpeningCommit(s, outcome, value => EventBus.emit(EVENTS.OPENING_READY, value)),
      rollback: worldStreamingOpeningRollback,
    });
  }
  preload() { this.loadFailed = false; }
  enter(id, position) {
    return this.worldStreaming.gate.enter(this, id, position).catch(error => {
      if (!this.worldStreamingDisposed) EventBus.emit(EVENTS.OPENING_LOAD_FAILED, {message: error.message + '. Your last usable place is retained.'});
      return false;
    });
  }
` +
    scene.slice(end);
  scene = worldStreamingReplace(
    scene,
    '  enter(id, position) {\n    if (',
    '  enterPrepared(id, position) {\n    this.worldStreamingDeferredEffects = [];\n    if ('
  );
  // Defer the three existing root effects until actual native validation, preserving exact original draw/collision body.
  scene = worldStreamingReplace(
    scene,
    'store.dispatch(startOasisLife(store.getState().time.totalGameMinutes));',
    'this.worldStreamingDeferredEffects.push(() => store.dispatch(startOasisLife(store.getState().time.totalGameMinutes)));'
  );
  scene = worldStreamingReplace(
    scene,
    '    this.savePosition(id, point);\n    EventBus.emit(EVENTS.OPENING_READY, { map: id, name: map.name });',
    '    return { map: id, position: point, name: map.name };'
  );
  scene = worldStreamingReplace(
    scene,
    '    this.commandHandler = ({ command, map, position }) => {',
    `    this.commandHandler = ({ command, map, position }) => {
      if (this.worldStreamingDisposed) return;
      if (this.worldStreamingBusy && (command === 'close' || command === 'freeze')) { this.worldStreamingResumeFrozen = command === 'freeze'; return; }
      if (this.worldStreamingBusy && command !== 'travel') return;`
  );
  scene = worldStreamingReplace(
    scene,
    "if (command === 'freeze') { this.frozen = true; this.walker.path = []; }",
    "if (command === 'freeze') { this.frozen = true; if (this.walker) this.walker.path = []; }"
  );
  scene = worldStreamingReplace(
    scene,
    '  update(_time, delta) {',
    '  update(_time, delta) {\n    if (this.worldStreamingBusy || this.worldStreamingDisposed) return;'
  );
  scene = worldStreamingReplace(
    scene,
    '  shutdown() {',
    '  shutdown() {\n    if (!this.worldStreamingDisposed) { this.worldStreamingDisposed = true; this.worldStreaming?.destroy().catch(() => {}); }'
  );
  const imports = `import {createWorldStreamingOpening,worldStreamingOpeningCommit,worldStreamingOpeningRollback} from '../../services/worldStreamingOpening.js';\nimport {worldStreamingProjectedPictures} from '../../services/worldStreamingManifest.js';\n`;
  scene = imports + scene;
  const sceneTarget = out + '/WorldStreamingOpeningScene.unapplied.js';
  await fs.mkdir(out, { recursive: true });
  await fs.writeFile(sceneTarget, scene);
  const bootPath = 'src/game/scenes/BootScene.js',
    boot = await fs.readFile(bootPath, 'utf8');
  assert.equal(sha(boot), baseline.files[bootPath]);
  const panel = boot.slice(boot.indexOf('  _generatePanelTextures() {'));
  const bootCandidate =
    `import Phaser from 'phaser';\nimport {assetURL} from '../../services/assetURL.js';\nimport {worldStreamingLegacyBoot} from '../../services/worldStreamingLegacy.js';\nexport class BootScene extends Phaser.Scene {\n  constructor() {super('BootScene');}\n  preload() {\n    this.loadFailed = false;\n    const regular=new FontFace('PixelAE', "url('"+assetURL('/assets/fonts/PixelAE-Regular.ttf')+"')"),bold=new FontFace('PixelAE', "url('"+assetURL('/assets/fonts/PixelAE-Bold.ttf')+"')",{weight:'bold'});\n    this.worldStreamingFonts=Promise.all([regular.load(),bold.load()]).then(fonts=>{for(const font of fonts){if(font.status!=='loaded')throw Error('Arabic font did not load');document.fonts.add(font);}return true;});\n    this.worldStreamingFonts.catch(()=>{});\n  }\n  create() {\n    const host=this.registry.get('worldStreamingLegacyHost');\n    return worldStreamingLegacyBoot(this,host,{fonts:this.worldStreamingFonts}).catch(error=>{this.loadFailed=true;host?.onFailure?.(error);});\n  }\n` +
    panel;
  assert(bootCandidate.endsWith(panel));
  await fs.writeFile(out + '/WorldStreamingBootScene.unapplied.js', bootCandidate);
  const hostPath = 'src/components/Opening/OpeningWorld.jsx',
    host = await fs.readFile(hostPath, 'utf8');
  assert.equal(sha(host), baseline.files[hostPath]);
  let hostCandidate = worldStreamingReplace(
    host,
    'export default function OpeningWorld() {',
    'export default function OpeningWorld({worldStreamingOptions}) {'
  );
  const gameStart = host.indexOf('    const instance = new Phaser.Game('),
    gameEnd = host.indexOf('\n  }, []);', gameStart);
  assert(gameStart > 0 && gameEnd > gameStart);
  const oldGame = host.slice(gameStart, gameEnd),
    configStart = oldGame.indexOf('({'),
    configEnd = oldGame.indexOf(');', configStart);
  const gameConfig = oldGame.slice(configStart + 1, configEnd);
  assert(gameConfig.endsWith(' }'));
  const hostPrefix = hostCandidate.slice(
    0,
    hostCandidate.indexOf('    const instance = new Phaser.Game(')
  );
  hostCandidate =
    hostPrefix +
    `    // Root must bind the exact compiled manifest selector/cohort and unchanged real normal/demo access rule.
    const streamingHost=createWorldStreamingHostBindings({store,IS_DEMO,options:worldStreamingOptions,onStatus:status=>{if(status.phase==='loading'){setReady(false);setError(null);}if(status.phase==='failed')setError(status.message);}});
    const life=createWorldStreamingLifecycle({
      createGame:()=>new Phaser.Game(worldStreamingGameConfig(${gameConfig},streamingHost)),
      disposeGame:worldStreamingDisposeOpeningGame,
      stopMedia:()=>{stopSpeech();audio.current.stop();},
      onGame:instance=>{game.current=instance;if(!instance)setReady(false);if(import.meta.env.DEV){if(instance)window.__OPENING_GAME__=instance;else delete window.__OPENING_GAME__;}}
    });
    return ()=>{
      EventBus.off(EVENTS.OPENING_INTERACT,interacted);EventBus.off(EVENTS.OPENING_READY,loaded);EventBus.off(EVENTS.OPENING_LOAD_FAILED,failed);
      life.dispose();game.current=null;
    };
` +
    host.slice(gameEnd);
  // Deliberately unresolved composition binding, never invent an access result or apply private manifests to production.
  hostCandidate =
    `import {createWorldStreamingLifecycle,worldStreamingDisposeOpeningGame,worldStreamingGameConfig} from '../../services/worldStreamingLifecycle.js';\nimport {createWorldStreamingHostBindings} from '../../services/worldStreamingHost.js';\n` +
    hostCandidate;
  await fs.writeFile(out + '/WorldStreamingOpeningWorld.unapplied.jsx', hostCandidate);
  const receipts = [];
  for (const [file, target, text] of [
    [source, sceneTarget, scene],
    [bootPath, out + '/WorldStreamingBootScene.unapplied.js', bootCandidate],
    [hostPath, out + '/WorldStreamingOpeningWorld.unapplied.jsx', hostCandidate],
  ]) {
    await transform(text, {
      loader: target.endsWith('jsx') ? 'jsx' : 'js',
      format: 'esm',
      target: 'es2022',
    });
    receipts.push({
      sharedSource: file,
      beforeSHA256: sha(await fs.readFile(file)),
      privateCandidate: target,
      afterSHA256: sha(text),
      syntaxTransform: true,
      applied: false,
    });
  }
  const proposal = {
    schema: 1,
    sourceOnly: true,
    automaticallyApplied: false,
    sharedWrites: 0,
    productionWrites: 0,
    actualBuild: false,
    actualBrowser: false,
    receipts,
    composedWorldAccessReceiptSHA256: sha(
      await fs.readFile('.local/worldAccess/candidate/receipt.json')
    ),
    reusedWorldContentPacksFiles: [
      'src/services/worldContentPacksManifest.js',
      'src/services/worldContentPacksLoader.js',
      'scripts/worldContentPacksManifest.mjs',
    ],
    unchangedEntryDrawBodySHA256: sha(rawEntry),
    unchangedPanelBodySHA256: sha(panel),
    missingApplicationBindings: [
      'Register a trusted generated manifest selector/source cohort and active WorldContentPacks storage; do not bundle private manifests automatically.',
      'createWorldStreamingHostBindings must use actual normal/demo source gates and stable profile/projection revision, no default unlocked gate.',
      'Provide exact native Tiled prepare/cache validation, finite legacy transition/Interior/Battle closure handover before legacy application.',
      'Keep only one relevant Phaser renderer live, and await actual destroy before fresh entry; public restore/export must stop the old instance before mounting its replacement.',
      'Public worker/shell/Fonts remain the frozen Packs integration scope. No competing worker or global cache deletion.',
    ],
    minimalApplicationOrder: [
      'Review exact pins and compose WorldAccess input host with WorldContentPacks selector/store.',
      'Root supplies authoritative host bindings and selected immutable manifests, then apply composed OpeningScene/OpeningWorld semantic deltas together.',
      'Validate actual dynamic state/native models, disposal and failed load rollback locally before considering the separate legacy Boot/transition proposal.',
      'Integrate legacy transition/Tiled/interior/battle closures as one guarded step, preserving current normal gates and original buildZone/collision bodies.',
      'Only after explicit integration run a fresh build and actual silent Firefox restore/export/offline/failure/performance/native checks. Source receipts are not acceptance.',
    ],
  };
  await fs.writeFile(
    '.local/worldStreaming/worldStreaming-candidates.json',
    JSON.stringify(proposal, null, 2) + '\n'
  );
  return proposal;
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const p = await worldStreamingCandidates();
  console.log(
    JSON.stringify({
      privateCandidates: p.receipts.length,
      actualBuild: false,
      sharedWrites: 0,
      actualBrowser: false,
    })
  );
}
