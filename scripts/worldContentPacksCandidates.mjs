// Guarded PRIVATE copies. No applicator, root must explicitly integrate and rebuild a new cohort.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex'),
  out = '.local/worldContentPacks/candidate';
await fs.mkdir(out, { recursive: true });
const receipts = [];
const original = await fs.readFile('src/game/scenes/OpeningScene.js', 'utf8'),
  start = original.indexOf('  preload() {'),
  end = original.indexOf('  create() {', start);
assert(start > 0 && end > start);
const coreStart = original.indexOf('  enter(id, position) {'),
  coreEnd = original.indexOf('  createPeople(map) {', coreStart),
  core = original.slice(coreStart, coreEnd);
assert(coreStart > 0 && coreEnd > coreStart);
let scene =
  original.slice(0, start) +
  `  init(data) {
    if (!data?.worldContentPacksGate) throw new Error('Prepare the selected content before starting OpeningScene');
    this.worldContentPacksGate = data.worldContentPacksGate;
  }
  preload() { this.loadFailed = false; }
  enter(id, position) {
    return this.worldContentPacksGate.enter(this, id, position).catch(error => {
      EventBus.emit(EVENTS.OPENING_LOAD_FAILED, {message: error.message + '. Your previous saved place is unchanged.'});
      return false;
    });
  }
` +
  original.slice(end);
scene = scene.replace(
  '  enter(id, position) {\n    if (',
  '  enterPrepared(id, position) {\n    if ('
);
assert(
  scene.includes(core.replace('  enter(id, position)', '  enterPrepared(id, position)')),
  'Exact original enter body retained'
);
scene = scene.replace(
  /from (['\"])(\.\.?\/[^'\"]+)\1/g,
  (_all, q, spec) =>
    'from ' +
    q +
    new URL(spec, new URL('src/game/scenes/OpeningScene.js', 'file://' + process.cwd() + '/'))
      .pathname +
    q
);
const target = out + '/OpeningScene.js';
await fs.writeFile(target, scene);
receipts.push({
  original: 'src/game/scenes/OpeningScene.js',
  originalSHA256: sha(original),
  candidate: target,
  candidateSHA256: sha(scene),
  unchangedEnterBodySHA256: sha(core.slice(core.indexOf('{'))),
  scope:
    'Replace eager all-place preload with required-content gate; exact original geometry, projection, frame addressing, safe arrival, scene draw and save body retained.',
});
const sw = await fs.readFile('public/sw.js', 'utf8'),
  tailStart = sw.indexOf('const SYNC_DB_NAME ='),
  tail = sw.slice(tailStart);
assert(tailStart > 0);
const worker =
  `// PRIVATE future module-worker candidate. Bundler must resolve this import into emitted worker code.\nimport {registerWorldContentPacksWorker} from '${process.cwd()}/src/services/worldContentPacksWorker.js';\nregisterWorldContentPacksWorker(self,self.__WORLD_CONTENT_PACKS__);\n` +
  tail;
await fs.writeFile(out + '/sw.js', worker);
assert(worker.endsWith(tail));
receipts.push({
  original: 'public/sw.js',
  originalSHA256: sha(sw),
  candidate: out + '/sw.js',
  candidateSHA256: sha(worker),
  unchangedSyncTailSHA256: sha(tail),
  scope:
    'Managed selective-content worker and bounded shell, no bulk BUILD.files install or destructive global activation cleanup; exact queue/message handlers retained. Waiting update remains explicit.',
});
const registration = await fs.readFile('src/services/swRegistration.js', 'utf8');
const candidate = registration
  .replace(
    '`${import.meta.env.BASE_URL}sw.js`',
    "`${import.meta.env.BASE_URL}sw.js`, {type: 'module'}"
  )
  .replace(
    'if (window.caches) {\n      caches.keys().then((keys) => keys.forEach((k) => caches.delete(k))).catch(() => {});\n    }',
    '// Do not erase durable offline packs during development. Legacy Vite caches need separately scoped recovery.'
  );
assert(candidate !== registration);
await fs.writeFile(out + '/swRegistration.js', candidate);
receipts.push({
  original: 'src/services/swRegistration.js',
  originalSHA256: sha(registration),
  candidate: out + '/swRegistration.js',
  candidateSHA256: sha(candidate),
  scope:
    'Module worker registration; retain offline packs in development; future legacy-cache recovery must target only old Vite caches, not saves or all caches.',
});
const proposal = {
  sourceOnly: true,
  automaticallyApplied: false,
  sharedWrites: 0,
  builds: 0,
  actualBrowser: false,
  receipts,
  requiredHostBindings: [
    'Prepare selected district before Phaser scene.start; pass worldContentPacksGate explicitly as scene data, never async preload.',
    'Select exact manifest by actual mapId, gate genuine normal access with current registered guards, fixed demo mode separate.',
    'Supply actual projected/dynamic/held/teaching picture keys to requiredSelection. Keep current textures pinned until safe original enter body commits.',
    'Render WorldContentPacksDownload with controller progress state and actual public backup/import callbacks.',
    'Bundle worker as module with pinned shell manifest and sourceCohort; replace old bulk precache stamping explicitly. Never coinstall old eager install handler.',
    'Carry forward exact prior shell manifests and retain old app cohorts for failed or changed-source updates. Apply waiting update only after complete verification, then reload new shell.',
    'Cloud endpoint, sync queue and configuration remain unchanged; no actual cloud service claim.',
  ],
};
await fs.writeFile(
  '.local/worldContentPacks/candidates.json',
  JSON.stringify(proposal, null, 2) + '\n'
);
console.log(
  JSON.stringify({ privateCandidates: receipts.length, sharedWrites: 0, actualBuild: false })
);
