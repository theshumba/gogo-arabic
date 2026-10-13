// Explicit finite-media successor, original producer remains pinned and unchanged.
import fs from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {build} from 'esbuild';

// Read-only evidence construction. This never writes a product, media or a verdict.
const ROOT = process.cwd();
const RESERVE = 1610612736, OUTPUT_LIMIT = 67108864, INPUT_LIMIT = 67108864;
const PRODUCT = {path: process.argv[3], sha256: process.argv[4]};
assert(/^\.local\/campaignCompletePlayableProduct\/builds\/[A-Za-z0-9_-]+\/final-product\.json$/.test(PRODUCT.path));
assert(/^[a-f0-9]{64}$/.test(PRODUCT.sha256));
const SOURCES = [
  ['scripts/asset-library/licences.json', '6febbc7fd94569929238c384fde4098ecae80baadd6f527dd58df1e32eff187c'],
  ['docs/scope/packs.json', '28967df9fa8384103611a0bc59da2e262f5b61bce7f4afe108cd5b0b4998b3cf'],
  ['docs/asset-catalogue/out/catalogue.json', '361053650a49f9e435c04a4f9abbbfcb9c7b467ec0e2a0964c224d50aeede133'],
  ['docs/asset-catalogue/out/file-inventory.json', '7005e32d68b959701449008004d148ff142e6cb91e1446d98d20e32622cea74b'],
  ['docs/asset-catalogue/out/original-manifest.json', 'ee6da32d3bc858c928df928709ba33d0851fa1ec645d9f17dfe2e0b9f031c7a9'],
  ['docs/asset-catalogue/README.md', '3ab20c8385bfd3d5418d70ebb98bc162ea5a919195719b0e51134fbe54d1eb5a'],
  ['docs/asset-catalogue/inventory.py', 'b78092c5b56bbdeb31dc0af01ca13d54efe9d94d0699cd7ce1694723a3392d4a'],
  ['docs/asset-catalogue/art.py', 'bd88257feab0a296cfc373474ebce7a51d18a89f01fd1b93a99374d3d16d8630'],
  ['docs/asset-catalogue/build_originals.py', 'c4144246833dd3eb83aa450a453f4d812f5b6009e732c6bfbca6110b90a3b13b'],
  ['public/assets/opening/CREDITS.txt', '32b4c555e7dd6dc4e16d04ff0c7fce37f242050497cf64c08c388468824b6d2f'],
  ['public/assets/living-world/CREDITS.txt', '7dc86cc2b47951463a448a43c2bc7e2008e6233dcd29caeb129858ab6a237121'],
  ['public/assets/vectoraith/SOURCE.txt', '761de2ffbaa34939be4bada7d9384ed04db3b299d8d8acce56d61c39ec9608e7'],
  ['scripts/asset-library/cut-vectoraith.py', 'e0b6212d91cf7e730395230d563c0bc47ff3003ed7dbf59d944aa62a58739fb4'],
  ['docs/COMPLETE-GAME-EXECUTION-PROMPT.md', '61c19b4249844f95f14b74ed5bb8fb5d1914ae56015c9ce6f92c3d8ae7db26fb'],
  ['node_modules/esbuild/package.json', '24655ca1d9c91fe7517a99ec27bf1125b46efae71b54a55125d2a930b6ad61f9'],
  ['node_modules/esbuild/README.md', '6d481cd60ec3c679e5e395f547ab4221147f35642894f6b95a8df38fd25c87bd'],
].map(([file, sha256]) => ({path: file, sha256}));
assert.equal(process.argv.length, 5, 'Supply a new private output directory and exact final product path/hash');
const output = process.argv[2];
assert(/^\.local\/campaignCompleteAssetRecords\/[A-Za-z0-9_-]+$/.test(output), 'Output must belong to this producer');
const startedAtUTC = new Date().toISOString();
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const safe = file => {
  assert(typeof file === 'string' && file.length && !file.startsWith('/') && !file.split('/').includes('..'));
  return path.join(ROOT, file);
};
const hashed = new Map(), evidence = new Map();
async function actual(file) {
  safe(file);
  if (hashed.has(file)) return hashed.get(file);
  const stat = await fs.stat(safe(file));
  assert(stat.isFile(), file);
  const hash = crypto.createHash('sha256');
  for await (const chunk of createReadStream(safe(file))) hash.update(chunk);
  const row = {path: file, sha256: hash.digest('hex'), bytes: stat.size};
  hashed.set(file, row);
  return row;
}
async function pin(row, metadata = false) {
  const got = await actual(row.path);
  assert.equal(got.sha256, row.sha256, 'Changed evidence bytes: ' + row.path);
  if (row.bytes !== undefined) assert.equal(got.bytes, row.bytes, 'Changed evidence length: ' + row.path);
  if (!metadata) return got;
  assert(got.bytes <= INPUT_LIMIT, 'Metadata input budget: ' + row.path);
  evidence.set(got.path, got);
  return fs.readFile(safe(got.path), 'utf8');
}
async function json(row) {return JSON.parse(await pin(row, true));}
async function capacity(bytes = OUTPUT_LIMIT) {
  const stat = await fs.statfs(ROOT);
  const free = Number(stat.bavail) * Number(stat.bsize);
  assert(free - bytes >= RESERVE, 'Preserve the 1.5 GiB disk reserve');
  return free;
}
const freeBytesBefore = await capacity();
const producer = await actual('scripts/campaignCompleteAssetRecordsCurrentBuild.mjs');
const preservedProducer = await pin({path:'scripts/campaignCompleteAssetRecordsBuild.mjs',sha256:'74e4d30443417efa2fa9940ac527b1347fc38ea74360bf11972bdce77ed535e0'});
const product = await json(PRODUCT);
assert.equal(product.actualProductCompiled, true);
assert.equal(product.published, false);
const served = await json(product.servedFiles);
const source = await json(product.sourceManifest);
const actualCompilerInputs = await json(product.actualCompilerInputs);
const authoredBuilders = [];
for (const row of source.registeredSources.filter(row => row.file.endsWith('.py'))) {
  await pin(row, true);
  authoredBuilders.push(row);
}
const immutableMediaProduct = await json(product.immutableMediaProduct);
assert.equal(immutableMediaProduct.sourceManifest.sha256, product.sourceManifest.sha256);
assert.equal(immutableMediaProduct.copiedMediaFiles, source.media.length);
const rightsSources = new Map();
for (const row of SOURCES) rightsSources.set(row.path, await pin(row, true));
const licences = JSON.parse(rightsSources.get(SOURCES[0].path));
const packs = JSON.parse(rightsSources.get(SOURCES[1].path));
const catalogue = JSON.parse(rightsSources.get(SOURCES[2].path));
const originalInventory = JSON.parse(rightsSources.get(SOURCES[3].path));
const originalDesigns = JSON.parse(rightsSources.get(SOURCES[4].path));
assert.equal(source.ordinaryMedia.actualGroundMaps, 384);
assert.equal(source.media.length, 7582);

// Every referenced media byte is read and hashed from its actual backing file.
const servedByFile = new Map();
for (const row of served.files) {
  assert(!servedByFile.has(row.file), 'Duplicate served path');
  servedByFile.set(row.file, row);
}
const mediaByFile = new Map();
for (const row of source.media) {
  const backing = servedByFile.get(row.file);
  assert(backing, 'Missing served media: ' + row.file);
  assert.equal(backing.sha256, row.sha256);
  assert.equal(backing.bytes, row.bytes);
  await pin(row); await pin(backing);
  mediaByFile.set(row.file, {original: row, backing});
}
const additional = served.files.filter(row => !mediaByFile.has(row.file) && /\.(?:png|svg|jpg|webp|woff2?|ttf|otf|wav|mp3|ogg|m4a)$/i.test(row.file));
for (const row of additional) {
  await pin(row);
  assert(!mediaByFile.has(row.file));
  mediaByFile.set(row.file, {original: null, backing: row});
}

const bindingIndex = new Map(), manifests = [];
const putBinding = (file, sha256, entry) => {
  if (!mediaByFile.has(file) || mediaByFile.get(file).backing.sha256 !== sha256) return;
  const key = file + '@' + sha256;
  if (!bindingIndex.has(key)) bindingIndex.set(key, []);
  const list = bindingIndex.get(key);
  if (list.length < 16) list.push(entry);
};
const normalFile = file => typeof file === 'string' ? file.replace(/^public\//, '').replace(/^\//, '') : null;
function walkBindings(value, ref, pointer = '') {
  if (!value || typeof value !== 'object') return;
  if (typeof value.sha256 === 'string') {
    const destination = normalFile(value.destination ?? value.file);
    if (destination) putBinding(destination, value.sha256, {manifest: ref, pointer,
      kind: 'exact-destination-and-sha256', candidate: value.candidate ?? value.source ?? value.path ?? null,
      ownerReview: value.ownerReview ?? null});
  }
  for (const [key, child] of Object.entries(value)) if (child && typeof child === 'object') walkBindings(child, ref, pointer + '/' + key.replaceAll('~', '~0').replaceAll('/', '~1'));
}
for (const row of [source.mediaDeclaration, ...source.receipts, ...source.overlays, ...(product.layers||[])]) {
  const value = await json(row), ref = await actual(row.path);
  manifests.push({ref, purpose: 'original-media-declaration'});
  walkBindings(value, ref);
}

// Adjacent audio manifests are byte-bound by a declared hash or the same exact physical path.
const audioDirs = new Set([...mediaByFile.values()].map(row => row.original?.path).filter(file => file && /\.(wav|mp3|ogg|m4a)$/i.test(file)).map(file => path.posix.dirname(file)));
let audioManifestCount = 0;
for (const directory of [...audioDirs].sort()) {
  const names = await fs.readdir(safe(directory));
  for (const name of names.filter(name => /manifest.*\.json$|.*manifest\.json$/.test(name)).sort()) {
    assert(++audioManifestCount <= 512, 'Audio manifest input count limit');
    const file = directory + '/' + name, ref = await actual(file);
    const value = await json(ref);
    manifests.push({ref, purpose: 'adjacent-audio-manifest'});
    const entries = value.clips ?? value.entries ?? value;
    for (const [id, clip] of Object.entries(entries)) {
      if (!clip || typeof clip !== 'object' || typeof clip.file !== 'string') continue;
      const clipPath = path.posix.normalize(directory + '/' + clip.file);
      for (const [servedFile, media] of mediaByFile) {
        if (media.original?.path !== clipPath || (clip.sha256 && clip.sha256 !== media.backing.sha256)) continue;
        putBinding(servedFile, media.backing.sha256, {manifest: ref, pointer: '/' + (value.clips ? 'clips/' : value.entries ? 'entries/' : '') + id,
          kind: clip.sha256 ? 'exact-physical-path-and-sha256' : 'exact-physical-path-byte-pinned-separately',
          sourceAssertion: clip.source ?? null, voice: clip.voice ?? value.voice ?? null,
          nativeHumanRecording: clip.nativeHumanRecording ?? value.nativeHumanRecording ?? null,
          review: clip.review ?? value.review ?? (value.nativeReviewed === false ? 'not-reviewed' : null),
          rightsEvidence: false});
      }
    }
  }
}

const catalogueBySHA = new Map(), inventoryBySHA = new Map();
for (const entry of catalogue.entries) if (entry.sha256) {
  if (!catalogueBySHA.has(entry.sha256)) catalogueBySHA.set(entry.sha256, []);
  catalogueBySHA.get(entry.sha256).push(entry);
}
for (const row of originalInventory) {
  if (!inventoryBySHA.has(row.sha256)) inventoryBySHA.set(row.sha256, []);
  inventoryBySHA.get(row.sha256).push(row);
}
const sourceRows = new Map(source.sourceClosure.rows.map(row => [row.file, row]));
for(const row of actualCompilerInputs.inputs){
  if(!row.rawCompilerInput?.startsWith('campaign-preview-source:'))continue;
  let logical=row.rawCompilerInput.slice('campaign-preview-source:'.length);
  const suffix=" with { type: 'json' }";
  if(logical.endsWith(suffix))logical=logical.slice(0,-suffix.length);
  safe(logical);assert(logical.startsWith('src/')||['experiments/five/shared/data.js','experiments/five/shared/learning.js','experiments/five/v1-pixel/assets/atlas.json'].includes(logical));
  sourceRows.set(logical,{...row,file:logical});
}
const fsrsInput = actualCompilerInputs.inputs.find(row => row.path === 'node_modules/ts-fsrs/dist/index.mjs');
assert(fsrsInput);
sourceRows.set(fsrsInput.path, {...fsrsInput, file: fsrsInput.path});
const loaded = new Map();
const pureSource = file => file.startsWith('src/data/') || file === 'src/services/playMode.js' ||
  file === 'src/game/living/simulation.js' || file === fsrsInput.path ||
  ['experiments/five/shared/data.js', 'experiments/five/shared/learning.js', 'experiments/five/v1-pixel/assets/atlas.json'].includes(file);
// Use only the pinned pure-data closure. No game runtime is mounted or played.
const extraction = await build({absWorkingDir: ROOT, write: false, bundle: true, platform: 'node', format: 'cjs', target: 'node22', logLevel: 'silent',
  define: {'import.meta.env': JSON.stringify({DEV: false, PROD: true, MODE: 'private-campaign-preview', BASE_URL: '/', VITE_POSTHOG_KEY: '', VITE_API_URL: ''})},
  stdin: {contents: "import{OPENING_PLACEMENTS as p}from'/src/data/opening/placements.js';export const data={maps:p.maps,assets:p.assets,peopleRows:p.peopleRows};", resolveDir: ROOT, sourcefile: 'asset-record-data-extraction.js'},
  plugins: [{name: 'byte-pinned-data-only', setup(builder) {
    builder.onResolve({filter: /^\/src\//}, args => ({path: args.path.slice(1), namespace: 'asset-record-data'}));
    builder.onResolve({filter: /.*/, namespace: 'asset-record-data'}, args => {
      if (args.path === 'ts-fsrs') return {path: fsrsInput.path, namespace: 'asset-record-data'};
      assert(args.path.startsWith('.'), 'Only relative pure-data imports are admitted: ' + args.path);
      const file = path.posix.normalize(path.posix.join(path.posix.dirname(args.importer), args.path));
      const candidates = [file, file + '.js', file + '.json', file + '/index.js'];
      const found = candidates.find(candidate => sourceRows.has(candidate));
      assert(found && pureSource(found), 'Not in the pinned data closure: ' + file);
      return {path: found, namespace: 'asset-record-data'};
    });
    builder.onLoad({filter: /.*/, namespace: 'asset-record-data'}, async args => {
      assert(pureSource(args.path));
      const row = sourceRows.get(args.path); assert(row);
      loaded.set(row.file, row);
      return {contents: await pin(row, true), loader: row.file.endsWith('.json') ? 'json' : 'js'};
    });
  }}]});
assert(extraction.outputFiles[0].contents.length <= 16777216, 'Pure-data extraction budget');
const module = {exports: {}};
vm.runInNewContext(extraction.outputFiles[0].text, {module, exports: module.exports, URLSearchParams, TextEncoder, TextDecoder, structuredClone}, {timeout: 30000, contextCodeGeneration: {strings: false, wasm: false}});
const placementData = module.exports.data;
assert.equal(Object.keys(placementData.maps).length, 384);
const currentRequest=await json(product.request);
const storyDescriptor=currentRequest.storyDescriptor?await json(currentRequest.storyDescriptor):null;
if(storyDescriptor){assert.equal(storyDescriptor.existingMaps,384);assert.equal(storyDescriptor.nativeRows,source.ordinaryMedia.actualCastRows+34);assert.equal(storyDescriptor.sourceConstructed,true);}
assert.equal(placementData.peopleRows.length, storyDescriptor?.nativeRows??source.ordinaryMedia.actualCastRows);

const records = [];
for (const [file, media] of [...mediaByFile].sort(([a], [b]) => a.localeCompare(b))) {
  const {original, backing} = media;
  const candidates = catalogueBySHA.get(backing.sha256) ?? [];
  const exactCatalogue = [];
  for (const entry of candidates) {
    const paths = [{path: entry.path, ...entry}, ...(entry.aliases ?? [])];
    for (const item of paths) {
      let bytes;
      try {bytes = await actual(item.path);} catch (error) {if (error.code === 'ENOENT') continue; throw error;}
      if (bytes.sha256 !== backing.sha256) continue;
      const exactPackKey = Object.hasOwn(licences.packs, item.source) ? item.source : entry.source === 'VectoRaith' ? 'art/desert/vectoraith--vectoraiths-medieval-arabian-buildings-tileset-pack' : null;
      const pack = exactPackKey ? licences.packs[exactPackKey] : null;
      exactCatalogue.push({catalogue: await actual(SOURCES[2].path), id: entry.id, byteBinding: bytes,
        sourceAssertion: item.source ?? entry.source, licenceAssertion: item.licence ?? entry.licence,
        licenceStatusAssertion: item.licenceStatus ?? entry.licenceStatus, useAssertion: item.use ?? entry.use,
        licenceEvidencePath: item.licenceEvidence ?? entry.licenceEvidence ?? null,
        exactPackKey, exactPackAssertion: pack, matchingScopePackRecords: exactPackKey ? packs.filter(row => exactPackKey === 'art/' + row.category + '/' + row.pack) : [],
        clearanceGranted: false});
    }
  }
  const exactInventory = [];
  for (const row of (inventoryBySHA.get(backing.sha256) ?? []).slice(0, 24)) {
    try {const bytes = await actual(row.path); if (bytes.sha256 === backing.sha256) exactInventory.push(bytes);}
    catch (error) {if (error.code !== 'ENOENT') throw error;}
  }
  const bindings = bindingIndex.get(file + '@' + backing.sha256) ?? [];
  const policyExcluded = exactCatalogue.some(row => row.useAssertion === 'do not ship' || row.exactPackAssertion?.use === 'do not ship');
  const nonCommercial = exactCatalogue.some(row => /non-commercial/i.test(row.useAssertion ?? '') || /non-commercial|CC.?BY.?NC/i.test(row.licenceAssertion ?? ''));
  const id = 'media:' + file + '@' + backing.sha256;
  const rightsStatus = nonCommercial ? 'ineligible-noncommercial' : exactCatalogue.length ? 'unresolved-exact-record-needs-rights-review' : 'unresolved-no-exact-rights-evidence';
  const blockers = nonCommercial ? ['Existing exact-byte record excludes commercial release'] : exactCatalogue.length ?
    ['Exact-byte catalogue assertions do not supply verified rights terms and fulfilment for this release'] : ['No existing exact-byte rights record was found in the pinned evidence sources'];
  if (bindings.some(row => /Majed|development placeholder/i.test(row.voice ?? ''))) blockers.push('Development voice generation is recorded; release rights and native review are not established');
  records.push({id, file, sha256: backing.sha256, bytes: backing.bytes, servedBacking: backing, originalSource: original,
    provenanceStatus: original ? 'verified-original-and-served-byte-match' : 'verified-finite-additive-served-byte-match',
    originalMediaManifest: product.sourceManifest, exactOriginBindings: bindings,
    exactCatalogueEvidence: exactCatalogue, exactExistingInventoryEvidence: exactInventory,
    authoredBuilderContext: authoredBuilders.map(row => ({file: row.file, path: row.path, sha256: row.sha256,
      exactOutputRightsBindingEstablished: false})),
    rightsStatus, rightsReviewed: false, verifiedEligible: false, releaseCleared: false,
    policyStatus: policyExcluded ? 'excluded-by-exact-existing-record' : 'no-exact-policy-exclusion-match-found',
    policyCoverage: 'Pinned catalogue and exact pack records only; unmatched derivations remain unresolved',
    reviewStatus: bindings.some(row => row.review) ? 'existing-review-pending-or-unverified' : 'not-reviewed',
    blockers, generatedMediaAloneIsRightsEvidence: false, globalOwnerPermissionUsed: false});
}
const rowsByFile = new Map(records.map(row => [row.file, row]));
const fontIDs = records.filter(row => /\.(otf|ttf|woff2?)$/i.test(row.file)).map(row => row.id);
const castIDs = records.filter(row => /assets\/opening\/people(?:-|\.)/.test(row.file)).map(row => row.id);
const places = [];
for (const [id, map] of Object.entries(placementData.maps).sort(([a], [b]) => a.localeCompare(b))) {
  const groundFile = 'assets/opening/ground-' + id + '.png';
  assert(rowsByFile.has(groundFile), 'Ground missing: ' + id);
  const files = new Set([groundFile]), missing = [];
  for (const sprite of map.sprites ?? []) {
    if (typeof sprite.asset !== 'string') continue;
    const file = 'assets/opening/' + sprite.asset + '.png';
    if (rowsByFile.has(file)) files.add(file); else missing.push({assetID: sprite.asset, expectedFile: file});
  }
  const wet = 'assets/opening/ground-' + id + '-wet.png';
  if (rowsByFile.has(wet)) files.add(wet);
  const assetIDs = [...files].map(file => rowsByFile.get(file).id);
  if ((map.people ?? []).length) assetIDs.push(...castIDs);
  assetIDs.push(...fontIDs);
  places.push({id, mapId: map.mapId ?? null, name: map.name ?? null, districtId: map.districtId ?? null,
    source: sourceRows.get('src/data/opening/placements.js'), groundAssetID: rowsByFile.get(groundFile).id,
    staticPlacementAssetIDs: [...new Set(assetIDs)].sort(), missingStaticAssetReferences: missing,
    recordStatus: 'unresolved', releaseCleared: false,
    dynamicArtAndSoundAssociation: 'not-comprehensively-associated',
    limitation: 'Static actual placements and shared cast/fonts are bound; projected story variants and sound dependencies still require exact per-place association'});
}

const count = values => values.reduce((out, value) => (out[value] = (out[value] ?? 0) + 1, out), {});
const totals = {servedFiles: served.files.length, originalMediaRows: source.media.length, nativeMediaRows: additional.filter(row=>row.nativeArtifact).length, finiteAdditionalMediaRows:additional.length,
  mediaRecords: records.length, distinctMediaSHA256: new Set(records.map(row => row.sha256)).size,
  verifiedProvenance: records.length, exactCatalogueMatchedMedia: records.filter(row => row.exactCatalogueEvidence.length).length,
  exactOriginManifestMatchedMedia: records.filter(row => row.exactOriginBindings.length).length,
  verifiedEligible: records.filter(row => row.verifiedEligible).length, releaseCleared: records.filter(row => row.releaseCleared).length,
  unresolvedMedia: records.filter(row => !row.releaseCleared).length, rightsStatuses: count(records.map(row => row.rightsStatus)),
  policyExcluded: records.filter(row => row.policyStatus === 'excluded-by-exact-existing-record').length,
  nonCommercial: records.filter(row => row.rightsStatus === 'ineligible-noncommercial').length,
  placeRecords: places.length, clearedPlaces: 0, unresolvedPlaces: places.length,
  placesWithMissingStaticReferences: places.filter(row => row.missingStaticAssetReferences.length).length,
  adjacentAudioManifests: audioManifestCount, pinnedPureDataModules: loaded.size};
await fs.mkdir(safe('.local/campaignCompleteAssetRecords'), {recursive: true});
await fs.mkdir(safe(output), {recursive: false});
let writtenBytes = 0;
async function write(name, value, jsonLines = false) {
  const bytes = Buffer.from(jsonLines ? value.map(row => JSON.stringify(row)).join('\n') + '\n' : JSON.stringify(value, null, 2) + '\n');
  assert(writtenBytes + bytes.length <= OUTPUT_LIMIT, 'Private metadata output budget');
  await capacity(bytes.length);
  await fs.writeFile(safe(output + '/' + name), bytes, {flag: 'wx'});
  writtenBytes += bytes.length;
  return {path: output + '/' + name, sha256: digest(bytes), bytes: bytes.length};
}
const ledger = await write('media-rights-records.jsonl', records, true);
const placeLedger = await write('place-asset-records.json', {schemaVersion: 1, product: PRODUCT, places});
const evidenceInventory = await write('evidence-inventory.json', {schemaVersion: 1, product: PRODUCT, servedFiles: product.servedFiles,
  originalSourceManifest: product.sourceManifest, immutableMediaProduct: product.immutableMediaProduct,
  originalMediaManifests: manifests, pinnedEvidenceFiles: [...evidence.values()].sort((a, b) => a.path.localeCompare(b.path)),
  authoredBuilderRecords: authoredBuilders,
  originalDesignManifest: await actual(SOURCES[4].path), originalDesignRecordCount: originalDesigns.length,
  generatedArtIsClearance: false, exactCommercialRightsRecordCreatedByProducer: false});
const descriptor = await write('asset-records-descriptor.json', {schemaVersion: 1, kind: 'current-full384-exact-asset-records',
  product: PRODUCT, producer, originalSourceManifest: product.sourceManifest, servedFiles: product.servedFiles,
  ledger, placeLedger, evidenceInventory, totals,
  eligibilityRule: 'Verified eligible requires exact-byte existing rights terms and recorded fulfilment. No file met that rule in the evidence read by this constructor.',
  rightsAcceptance: false, ownerAcceptance: false, releaseReady: false,
  actualLedgerConstruction: true, actualProductChanged: false, copiedMediaBytes: 0,
  testsRun: false, suitesRun: false, browserLaunches: 0, playThroughs: 0, downloads: 0, published: false});
const receipt = await write('construction-receipt.json', {schemaVersion: 1, kind: 'actual-asset-records-construction-receipt',
  producer, descriptor, ledger, placeLedger, evidenceInventory, totals,
  actualPID: process.pid, actualExecArgv: process.execArgv, actualArgv: process.argv.slice(1), startedAtUTC,
  finishedAtUTC: new Date().toISOString(), freeBytesBefore, freeBytesAfter: await capacity(0),
  reserveBytes: RESERVE, maxOutputBytes: OUTPUT_LIMIT, writtenMetadataBytesBeforeReceipt: writtenBytes,
  copiedMediaBytes: 0, actualProductChanged: false, actualExistingEvidenceChanged: false,
  testsRun: false, suitesRun: false, browserLaunches: 0, playThroughs: 0, downloads: 0, published: false});
console.log(JSON.stringify({descriptor, ledger, placeLedger, evidenceInventory, receipt, totals, copiedMediaBytes: 0, productChanged: false, testsRun: false, published: false}));
