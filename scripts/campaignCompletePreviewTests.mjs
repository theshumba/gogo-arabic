import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {build, transform} from 'esbuild';
import {IDBFactory} from 'fake-indexeddb';
import {
  ROOT, ENV, OUT, pin, read, ref, writeNew, sourceClosure, sealedContext, sourcePlugin,
  BASE_PROPOSAL, PROTECTED_FILES, bootstrapSource, htmlSource, stable, sha,
} from './campaignCompletePreviewCore.mjs';
import {loadRequest} from './campaignCompletePreviewCompile.mjs';

export async function runTests(requestRef) {
  const startedAtUTC = new Date().toISOString();
  const {request, manifest} = await loadRequest(requestRef);
  const context = sealedContext(manifest), cases = [];
  async function test(name, run) {
    await run();
    cases.push({name, passed: true});
    console.log('PASS ' + name);
  }
  await test('Registered82 candidates are physically present and match the frozen proposal', async () => {
    const proposal = JSON.parse(await pin(BASE_PROPOSAL));
    assert.equal(proposal.files.length, 82);
    for (const row of proposal.files) assert.equal((await ref(row.candidate)).sha256, row.afterSHA256);
  });
  await test('Compiler parser resolves the complete actual ordinary relative import closure', async () => {
    const actual = await sourceClosure(context);
    assert.equal(sha(Buffer.from(stable(actual.rows))), manifest.sourceClosureDigest);
    assert.deepEqual(actual.packages, manifest.sourceClosure.packages);
    assert(actual.rows.some(row => row.file === 'src/data/vocabularyExpanded.js'));
    assert(actual.edges.some(row => row.specifier === 'phaser'));
  });
  await test('Only real ordinary scene/store/audio code is in the private entry closure', async () => {
    const world = (await pin(await context.resolve('src/components/Opening/OpeningWorld.jsx'))).toString();
    const scene = (await pin(await context.resolve('src/game/scenes/OpeningScene.js'))).toString();
    assert(world.includes('new Phaser.Game(') && world.includes('createOpeningAudio()'));
    assert(world.includes('scene.getScene(\'OpeningScene\')') && world.includes('coastalPlayerIntegrationPhysical(scene)'));
    assert(scene.includes('new NativeGridWalker('));
    assert(!manifest.sourceClosure.rows.some(row => /main\.jsx$|swRegistration|nativeOfflineIntegrationInstaller|kernel-normal/.test(row.file)));
    const entry = (await pin(manifest.entry)).toString();
    assert(entry.includes('<Provider store={store}>') && entry.includes('<PersistGate'));
    assert(entry.includes('<OpeningWorld/>') && entry.includes('initializeOwnerDemo(store)'));
  });
  await test('Normal curriculum, perfect trial, eight-page ending and travel gate bytes remain exact', async () => {
    for (const file of PROTECTED_FILES) assert.equal((await ref(manifest.protectedFiles[file].path)).sha256, manifest.protectedFiles[file].sha256);
    const learning = (await pin(await context.resolve('src/data/opening/learning.js'))).toString();
    assert(learning.includes('>= district.strong') && learning.includes('taught.length === district.words.length'));
    const openingSlice = (await pin(await context.resolve('src/store/slices/openingSlice.js'))).toString();
    assert(openingSlice.includes("trial.missed.length ? 'not-yet' : 'passed'"));
    const ending = (await pin(await context.resolve('src/data/oasis/palaceEndingCommands.js'))).toString();
    assert(ending.includes('p?.length===8') && ending.includes('s.pageReceipt?.demo===false') && ending.includes('palaceScholarPassed(root)'));
    const scholar = (await pin(await context.resolve('src/data/oasis/palaceScholarReadiness.js'))).toString();
    assert(scholar.includes('t.missed.length===0') && scholar.includes('independentRecall'));
    const store = (await pin(await context.resolve('src/store/store.js'))).toString();
    assert(store.includes('storage: scopedStorage(storage)') && store.includes('.concat(createDemoGuard()'));
    assert(store.includes("key: 'gogo-arabic'") && store.includes('IS_DEMO ? [storageQuotaMiddleware, worldStateMiddleware]'));
  });

  const dataLoaded = new Map();
  const dataResult = await build({
    absWorkingDir: ROOT, stdin: {contents: `export {OPENING_PLACEMENTS,openingBlocked} from '/src/data/opening/placements.js';\nexport {nativePeopleAtlasInfo} from '/src/data/oasis/nativePeopleAtlas.js';\nexport {NATIVE_TRIALS} from '/src/data/oasis/districtTrials.js';\nexport {palaceEndingPrerequisites} from '/src/data/oasis/palaceEndingCommands.js';\nexport {palaceScholarPrerequisites,palaceScholarPassed} from '/src/data/oasis/palaceScholarReadiness.js';\nexport {coastalPlayerIntegrationGate,coastalPlayerIntegrationDestinationAllowed} from '/src/data/oasis/coastalPlayerIntegrationScene.js';`, sourcefile: 'bounded-private-campaign-data-check.js', resolveDir: ROOT, loader: 'js'},
    bundle: true, write: false, platform: 'node', format: 'cjs', target: 'node22',
    define: {'import.meta.env': JSON.stringify(ENV)}, logLevel: 'warning',
    plugins: [sourcePlugin(context, dataLoaded)],
  });
  const dataModule = {exports: {}};
  vm.runInNewContext(dataResult.outputFiles[0].text, {module: dataModule, exports: dataModule.exports, console, URLSearchParams, Date, TextEncoder, TextDecoder, structuredClone}, {timeout: 30000});
  const data = dataModule.exports, placements = data.OPENING_PLACEMENTS;
  const media = new Map(manifest.media.map(row => [row.file, row]));
  const maps = Object.keys(placements.maps), people = data.nativePeopleAtlasInfo(placements.peopleRows);
  await test('All actual campaign trials retain97 percent strength and the real perfect-answer rule', async () => {
    const trials = Object.values(data.NATIVE_TRIALS);
    assert(trials.length >= 48);
    for (const trial of trials) assert.equal(trial.strong, 0.97);
  });
  await test('Every actual campaign ground and all wet-ground requests resolve to exact pinned media', async () => {
    assert.equal(manifest.overlays.length ? maps.length >= 300 : maps.length === 300, true);
    assert(placements.maps.palaceEndingRoom);
    for (const map of maps) await pin(media.get('assets/opening/ground-' + map + '.png') || assert.fail('Missing ground ' + map));
    for (const map of ['backlanes', 'grovechannel', 'datefarm', 'reedbanks']) await pin(media.get('assets/opening/ground-' + map + '-wet.png') || assert.fail('Missing wet ground ' + map));
  });
  await test('The real faceless cast atlas matches all ordinary placement rows and every original row', async () => {
    assert(people && people.rowCount === placements.peopleRows.length);
    assert.equal(manifest.overlays.length ? people.rowCount >= 286 : people.rowCount === 286, true);
    const row = media.get('assets/opening/' + people.filename);
    assert(row);
    const png = await pin(row);
    assert.equal(png.readUInt32BE(16), people.width);
    assert.equal(png.readUInt32BE(20), people.height);
    if (!manifest.overlays.length) assert.equal(row.sha256, '8016dc13dc2d84306458ac760bdf0627d9c495424a31d0cdc22caad2c73c4942');
  });
  await test('All authored scene sprite/alternate art names have real pinned image files', async () => {
    for (const id of Object.keys(placements.assets)) {
      const file = 'assets/opening/' + (id === 'people' ? people.filename : id + '.png');
      assert(media.has(file), 'Missing authored image ' + file);
    }
    for (const map of Object.values(placements.maps)) for (const sprite of map.sprites) assert(placements.assets[sprite.asset], 'Unregistered scene sprite ' + sprite.asset);
  });
  await test('Empty or demo-only progress cannot satisfy genuine normal scholar/ending/travel parents', async () => {
    const empty = {opening: {}, oasisJourney: {campaign: {pages: []}}, demo: {}};
    assert.equal(data.palaceScholarPrerequisites(empty), false);
    assert.equal(data.palaceScholarPassed(empty), null);
    assert.equal(data.palaceEndingPrerequisites(empty), false);
    assert.equal(data.palaceEndingPrerequisites(empty, true), true);
    assert.equal(data.coastalPlayerIntegrationGate(empty, {requiresPalaceEndingSequence: true}), false);
    assert.equal(data.coastalPlayerIntegrationGate(empty, {requiresPalaceEndingSequence: true}, true), true);
    assert.equal(data.coastalPlayerIntegrationDestinationAllowed(empty, 'palaceEndingRoom'), false);
    assert.equal(data.coastalPlayerIntegrationDestinationAllowed(empty, 'palaceEndingRoom', true), true);
    const demoPages = {opening: {}, oasisJourney: {campaign: {pages: ['oasis_village', 'ancient_library', 'desert_marketplace', 'farmland', 'bedouin_camp', 'mountain_village', 'coastal_port', 'royal_palace']}, palaceScholar: {demoTrialPassed: true, pageReceipt: {demo: true}}}, demo: {}};
    assert.equal(data.palaceEndingPrerequisites(demoPages), false);
  });

  const modeSource = (await pin(await context.resolve('src/services/playMode.js'))).toString();
  async function bootstrapCase({query = '?mode=normal', sessionThrows = false, historyThrows = false, controlled = false, origin = manifest.origins[0]} = {}) {
    const events = [], values = new Map();
    const root = {textContent: '', setAttribute() {}};
    const window = {location: new URL(origin + '/' + query), sessionStorage: {
      setItem(key, value) {events.push(['session', key, value]); if (sessionThrows) throw Error('Storage blocked'); values.set(key, value);},
      getItem(key) {if (sessionThrows) throw Error('Storage blocked'); return values.get(key);},
    }};
    window.history = {replaceState(_state, _title, next) {events.push(['history', next]); if (historyThrows) throw Error('History blocked'); window.location = new URL(next);}};
    const sandbox = vm.createContext({window, document: {getElementById() {return root;}}, navigator: {serviceWorker: {controller: controlled ? {} : null}}, URL, URLSearchParams, console});
    let loadedMode = null;
    const script = new vm.Script(bootstrapSource('/assets/actual-private-entry.js', manifest.origins), {
      importModuleDynamically: async specifier => {
        events.push(['import', specifier]);
        const module = new vm.SourceTextModule(modeSource, {context: sandbox, initializeImportMeta(meta) {meta.env = ENV;}});
        await module.link(() => assert.fail('Play mode has no imports'));
        await module.evaluate();
        loadedMode = module.namespace;
        events.push(['mode', loadedMode.PLAY_MODE]);
        return module;
      },
    });
    script.runInContext(sandbox);
    for (let i = 0; i < 12; i++) await new Promise(resolve => setImmediate(resolve));
    return {events, mode: loadedMode, root, sandbox};
  }
  await test('Classic bootstrap forces demo in the URL before actual playMode module evaluation', async () => {
    const result = await bootstrapCase();
    assert.equal(result.mode.PLAY_MODE, 'demo');
    assert.equal(result.mode.IS_DEMO, true);
    assert(result.events.findIndex(row => row[0] === 'history') < result.events.findIndex(row => row[0] === 'import'));
    assert.equal(result.events.at(-1)[1], 'demo');
  });
  await test('Blocked session storage still selects demo from the URL', async () => {
    assert.equal((await bootstrapCase({sessionThrows: true})).mode.PLAY_MODE, 'demo');
  });
  await test('Failed URL change stops before importing any game/store module', async () => {
    const result = await bootstrapCase({historyThrows: true});
    assert.equal(result.mode, null);
    assert(!result.events.some(row => row[0] === 'import'));
    assert(result.root.textContent.includes('History blocked'));
  });
  await test('Owner origin and previously controlled origins stop before game evaluation', async () => {
    for (const settings of [{origin: 'http://127.0.0.1:3001'}, {controlled: true}]) {
      const result = await bootstrapCase(settings);
      assert.equal(result.mode, null);
      assert(!result.events.some(row => row[0] === 'import'));
      assert(result.root.textContent.includes('private preview could not open'));
    }
  });
  await test('Actual scopedStorage keeps writes inside gogo-demo and leaves normal storage exact', async () => {
    const {mode} = await bootstrapCase();
    const values = new Map([['persist:gogo-arabic', 'OWNER_NORMAL_VALUE']]);
    const storage = {getItem: key => values.get(key), setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key)};
    const demo = mode.scopedStorage(storage);
    demo.setItem('persist:gogo-arabic', 'PRIVATE_DEMO_VALUE');
    assert.equal(values.get('persist:gogo-arabic'), 'OWNER_NORMAL_VALUE');
    assert.equal(values.get('gogo-demo:persist:gogo-arabic'), 'PRIVATE_DEMO_VALUE');
    demo.removeItem('persist:gogo-arabic');
    assert.equal(values.get('persist:gogo-arabic'), 'OWNER_NORMAL_VALUE');
  });
  await test('Actual IndexedDB adapter opens only gogo-arabic-demo-idb', async () => {
    const {mode, sandbox} = await bootstrapCase();
    const factory = new IDBFactory();
    sandbox.indexedDB = factory;
    sandbox.window.indexedDB = factory;
    const modeModule = new vm.SyntheticModule(['IS_DEMO'], function () {this.setExport('IS_DEMO', mode.IS_DEMO);}, {context: sandbox});
    const adapter = new vm.SourceTextModule((await pin(await context.resolve('src/services/storage/indexedDBAdapter.js'))).toString(), {context: sandbox, initializeImportMeta(meta) {meta.env = ENV;}});
    await adapter.link(specifier => {assert.equal(specifier, '../playMode.js'); return modeModule;});
    await adapter.evaluate();
    await adapter.namespace.default.setItem('persist:gogo-arabic-vocabulary', 'PRIVATE_DEMO_VALUE');
    assert.equal(await adapter.namespace.default.getItem('persist:gogo-arabic-vocabulary'), 'PRIVATE_DEMO_VALUE');
    assert.deepEqual((await factory.databases()).map(row => row.name), ['gogo-arabic-demo-idb']);
  });
  await test('Real createDemoGuard blocks learning evidence and keeps real demo story actions', async () => {
    const {mode, sandbox} = await bootstrapCase();
    const modeModule = new vm.SyntheticModule(['IS_DEMO'], function () {this.setExport('IS_DEMO', mode.IS_DEMO);}, {context: sandbox});
    const module = new vm.SourceTextModule((await pin(await context.resolve('src/store/demoGuard.js'))).toString(), {context: sandbox});
    await module.link(() => modeModule);
    await module.evaluate();
    const forwarded = [];
    const dispatch = module.namespace.createDemoGuard()({getState: () => ({}), dispatch() {assert.fail('No completion callback expected');}})(action => forwarded.push(action));
    for (const type of ['opening/recordAnswer', 'vocabulary/updateCard', 'cefrProgress/update', 'player/addXP', 'achievements/unlock', 'quests/recordQuizPassed']) dispatch({type, payload: {earned: true}});
    assert.equal(forwarded.length, 0);
    dispatch({type: 'demo/completeDemoCheck', payload: 'private-source-test'});
    assert.equal(forwarded.length, 1);
    assert.equal(forwarded[0].type, 'demo/completeDemoCheck');
  });
  await test('Private HTML has actual page styles and local fonts, with no reset helper or production entry', async () => {
    const html = htmlSource((await pin(manifest.originalHTML)).toString(), '/assets/actual-private-entry.css');
    assert(html.includes('PixelAE-Regular.ttf') && html.includes('image-rendering: pixelated'));
    assert(html.includes('<script src="/bootstrap.js"></script>'));
    assert(!html.includes('localStorage.clear') && !html.includes('deleteDatabase') && !html.includes('main.jsx') && !html.includes('fonts.googleapis.com'));
    assert(manifest.media.some(row => row.file === 'assets/fonts/PixelAE-Regular.ttf'));
  });
  await test('All physical media pins and six owner files remain unchanged after source exercises', async () => {
    for (const row of manifest.media.concat(manifest.ownerFiles)) await pin(row);
    assert.equal(manifest.media.reduce((sum, row) => sum + row.bytes, 0), manifest.declaredCopiedMediaBytes);
    assert.equal(manifest.ownerFiles.length, 6);
  });
  const receipt = {
    schemaVersion: 1, kind: 'ordinary-private-campaign-bounded-source-tests', request: requestRef,
    startedAtUTC, finishedAtUTC: new Date().toISOString(), actualChildPID: process.pid,
    cases, passingCases: cases.length, failingCases: 0,
    actualGroundMaps: maps.length, actualCastRows: people.rowCount,
    actualArtAssets: Object.keys(placements.assets).length,
    actualMediaFilesHashed: manifest.media.length,
    actualSourceModulesParsed: manifest.sourceClosure.parsedModules,
    boundedDataModulesActuallyLoaded: dataLoaded.size,
    boundedPureDataBundleOnly: true, actualProductCompiled: false,
    actualPlayedParents: false, actualSourceApplied: false, actualPlayerAcceptance: false,
    actualNativeInstallation: false, actualOfflineAcceptance: false,
    browserLaunches: 0, ownerBrowserActions: 0, published: false,
  };
  const receiptRef = await writeNew(manifest.directory + '/bounded-source-tests.json', receipt);
  return {sourceTests: receiptRef, passingCases: cases.length, actualGroundMaps: maps.length,
    actualCastRows: people.rowCount, actualSourceModulesParsed: manifest.sourceClosure.parsedModules,
    actualProductCompiled: false, actualPlayerAcceptance: false, published: false};
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  assert.equal(process.argv.length, 5);
  assert.equal(process.argv[2], '--request');
  console.log(JSON.stringify(await runTests({path: process.argv[3], sha256: process.argv[4]})));
}
