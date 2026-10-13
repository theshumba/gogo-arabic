// Read-only source construction. No game runtime, listener, browser or audio is started.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {build} from 'esbuild';
import {parse, parseExpression} from '@babel/parser';
import {ROOT, PRODUCT, RIGHTS, AUTHORITY, INPUT_LIMIT, safe, actual, pin, json, digest, serialize, createOutput, writer, pointerToken, claimItem, capacity, FACETS, VERDICTS} from './campaignCompleteQualifiedReviewCore.mjs';
import {reviewHTML} from './campaignCompleteQualifiedReviewForm.mjs';

assert.equal(process.argv.length, 5, 'Supply NEW output directory and sealed Profession context descriptor path/SHA256');
const output = process.argv[2], contextRef = {path: process.argv[3], sha256: process.argv[4]};
assert(/^\.local\/campaignCompleteProfessionContext\/[A-Za-z0-9_-]+\/[^/]+\.json$/.test(contextRef.path));
const startedAtUTC = new Date().toISOString(), freeBytesBefore = await capacity();
const producer = await actual('scripts/campaignCompleteQualifiedReviewBuild.mjs');
const producerDependencies = await Promise.all(['scripts/campaignCompleteQualifiedReviewCore.mjs','scripts/campaignCompleteQualifiedReviewForm.mjs','scripts/campaignCompleteQualifiedReviewIntake.mjs','node_modules/esbuild/package.json','node_modules/esbuild/README.md','node_modules/@babel/parser/package.json','node_modules/@babel/parser/lib/index.js','node_modules/@babel/parser/README.md'].map(actual));
const product = await json(PRODUCT);
assert.equal(product.actualProductCompiled, true); assert.equal(product.published, false);
const compilerInputs = await json(product.actualCompilerInputs), sourceManifest = await json(product.sourceManifest), served = await json(product.servedFiles);
const rights = await json(RIGHTS); assert.equal(rights.product.sha256, PRODUCT.sha256);
assert.equal(rights.totals.mediaRecords, 7610); assert.equal(rights.totals.placeRecords, 384);
const rightsRows = (await pin(rights.ledger, true)).trim().split('\n').map(JSON.parse);
const places = (await json(rights.placeLedger)).places;
assert.equal(rightsRows.length, 7610); assert.equal(places.length, 384);
const mediaByFile = new Map(rightsRows.map(row => [row.file, row]));
assert.equal(mediaByFile.size, 7610);
const context = await json(contextRef);
assert.equal(context.product.sha256, PRODUCT.sha256, 'Context must bind the actual V8');

// Actual compiler input selection takes precedence over every nominal source path.
const sourceRows = new Map();
for (const row of compilerInputs.inputs) {
  if (!row.rawCompilerInput?.startsWith('campaign-preview-source:')) continue;
  let logical = row.rawCompilerInput.slice('campaign-preview-source:'.length);
  const suffix = " with { type: 'json' }"; if (logical.endsWith(suffix)) logical = logical.slice(0, -suffix.length);
  safe(logical); assert(!sourceRows.has(logical), 'Duplicate compiler selection: ' + logical);
  sourceRows.set(logical, {...row, file: logical});
}
const fsrsInput = compilerInputs.inputs.find(row => row.path === 'node_modules/ts-fsrs/dist/index.mjs');
assert(fsrsInput); sourceRows.set(fsrsInput.path, {...fsrsInput, file: fsrsInput.path});
const pureSource = file => file.startsWith('src/data/') || file === 'src/services/playMode.js' || file === 'src/game/living/simulation.js' || file === fsrsInput.path || ['experiments/five/shared/data.js','experiments/five/shared/learning.js','experiments/five/v1-pixel/assets/atlas.json'].includes(file);
const loaded = new Map(), textByLogical = new Map(), astByLogical = new Map(), pinnedSources = new Map();
async function sourceText(logical) {
  if (textByLogical.has(logical)) return textByLogical.get(logical);
  const row = sourceRows.get(logical); assert(row, 'No actual compiler source: ' + logical);
  const text = await pin(row, true); textByLogical.set(logical, text); pinnedSources.set(logical, row); return text;
}
function resolveRelative(importer, value) {
  assert(value.startsWith('.'), 'Only local relative data imports');
  const file = path.posix.normalize(path.posix.join(path.posix.dirname(importer), value));
  const found = [file, file + '.js', file + '.json', file + '/index.js'].find(candidate => sourceRows.has(candidate));
  assert(found, 'Import absent from actual compiler selection: ' + file); return found;
}
const extraction = await build({absWorkingDir: ROOT, write: false, bundle: true, platform: 'node', format: 'cjs', target: 'node22', logLevel: 'silent',
  define: {'import.meta.env': JSON.stringify({DEV: false, PROD: true, MODE: 'private-campaign-preview', BASE_URL: '/', VITE_POSTHOG_KEY: '', VITE_API_URL: ''})},
  stdin: {contents: "import{NATIVE_WORDS,NATIVE_LETTERS}from'/src/data/oasis/roadCurriculum.js';export const data={NATIVE_WORDS,NATIVE_LETTERS};", resolveDir: ROOT, sourcefile: 'qualified-review-selected-curriculum.js'},
  plugins: [{name: 'byte-pinned-data-only', setup(builder) {
    builder.onResolve({filter: /^\/src\//}, args => ({path: args.path.slice(1), namespace: 'qualified-review-data'}));
    builder.onResolve({filter: /.*/, namespace: 'qualified-review-data'}, args => {
      const found = args.path === 'ts-fsrs' ? fsrsInput.path : resolveRelative(args.importer, args.path);
      assert(pureSource(found), 'Outside pinned pure-data closure: ' + found); return {path: found, namespace: 'qualified-review-data'};
    });
    builder.onLoad({filter: /.*/, namespace: 'qualified-review-data'}, async args => {
      assert(pureSource(args.path)); loaded.set(args.path, sourceRows.get(args.path));
      return {contents: await sourceText(args.path), loader: args.path.endsWith('.json') ? 'json' : 'js'};
    });
  }}]});
assert(extraction.outputFiles[0].contents.length <= 16777216, 'Data extraction bound');
const module = {exports: {}};
vm.runInNewContext(extraction.outputFiles[0].text, {module, exports: module.exports, URLSearchParams, TextEncoder, TextDecoder, structuredClone}, {timeout: 30000, contextCodeGeneration: {strings: false, wasm: false}});
const nativeData = JSON.parse(JSON.stringify(module.exports.data));
assert(Object.keys(nativeData.NATIVE_WORDS).length >= 800 && Object.keys(nativeData.NATIVE_WORDS).length <= 3000);
assert(nativeData.NATIVE_LETTERS.length <= 32);

const sourceUnits = [], sourceContexts = new Map(), arabicPointers = new Map(), pointerObjects = new Map();
const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
function bytePointer(logical, node) {
  const text = textByLogical.get(logical), row = sourceRows.get(logical);
  return {path: row.path, sha256: row.sha256, logicalFile: logical, startByte: Buffer.byteLength(text.slice(0, node.start)), endByte: Buffer.byteLength(text.slice(0, node.end)), line: node.loc.start.line, column: node.loc.start.column, fragmentSHA256: digest(text.slice(node.start, node.end))};
}
function nodeKey(node) {return node?.name ?? node?.value ?? null;}
function compactPointer(pointer) {const {path,sha256,logicalFile,...location} = pointer; return {sourceID: logicalFile, ...location};}
function literal(node) {
  if (['StringLiteral','NumericLiteral','BooleanLiteral'].includes(node?.type)) return node.value;
  if (node?.type === 'NullLiteral') return null;
  return undefined;
}
function visitSource(logical, ast) {
  const text = textByLogical.get(logical);
  function walk(node, route = '', object = null) {
    if (!node || typeof node !== 'object' || typeof node.type !== 'string') return;
    if (node.type === 'ObjectExpression') {object = node; pointerObjects.set(logical + '#' + route, bytePointer(logical, node));}
    const value = node.type === 'StringLiteral' ? node.value : node.type === 'TemplateLiteral' && node.expressions.length === 0 ? node.quasis[0].value.cooked : null;
    if (typeof value === 'string' && ARABIC.test(value)) {
      assert(sourceUnits.length < 60000, 'Arabic source unit bound');
      const pointer = bytePointer(logical, node), parentPointer = object ? bytePointer(logical, object) : null;
      const contextSource = object && object.end - object.start <= 4096 ? text.slice(object.start, object.end) : null;
      const contextID = object ? 'source-context:' + logical + ':' + parentPointer.startByte + ':' + parentPointer.endByte : null;
      if (contextID && !sourceContexts.has(contextID)) sourceContexts.set(contextID, {id: contextID, sourcePointer: compactPointer(parentPointer), exactContainingObjectSource: contextSource, containingObjectOmittedForSize: !contextSource});
      const en = object?.properties?.find(p => p.type === 'ObjectProperty' && nodeKey(p.key) === 'en');
      const row = claimItem({id: 'source:' + logical + ':' + pointer.startByte + ':' + pointer.endByte, kind: 'actual-selected-arabic-source', facets: ['arabic-text','literal-english-meaning','teaching-and-acceptable-answers'], arabicText: value,
        sourcePointer: compactPointer(pointer), structuralPointer: route || null, containingObjectID: contextID,
        existingEnglishContext: literal(en?.value) ?? null, literalEnglishMeaning: null, englishContextIsVerifiedTranslation: false,
        acceptableAnswerCoverage: 'Exact containing object and source pointers; computed selected-word definitions are supplied separately. Source is not evaluated as a game.'});
      sourceUnits.push(row);
      if (!arabicPointers.has(value)) arabicPointers.set(value, []);
      if (arabicPointers.get(value).length < 32) arabicPointers.get(value).push(row.id);
    }
    if (node.type === 'ObjectExpression') {
      for (const p of node.properties) {if (p.type === 'ObjectProperty') walk(p.value, route + '/' + pointerToken(nodeKey(p.key)), object); else walk(p, route, object);} return;
    }
    if (node.type === 'ArrayExpression') {node.elements.forEach((child, i) => walk(child, route + '/' + i, object)); return;}
    if (node.type === 'VariableDeclarator') {walk(node.init, route + '/' + pointerToken(nodeKey(node.id)), object); return;}
    for (const [key, child] of Object.entries(node)) {
      if (['loc','start','end','extra','comments','leadingComments','trailingComments','innerComments','tokens','errors'].includes(key)) continue;
      if (Array.isArray(child)) child.forEach(value => walk(value, route, object)); else if (child && typeof child === 'object') walk(child, route, object);
    }
  }
  walk(ast);
}
const corpus = [...sourceRows.keys()].filter(file => (file.startsWith('src/data/') || file.startsWith('experiments/five/shared/')) && /\.(js|json)$/.test(file));
assert(corpus.length <= 1200, 'Source parser module bound');
let corpusBytes = 0;
for (const logical of corpus) {
  const text = await sourceText(logical); corpusBytes += Buffer.byteLength(text); assert(corpusBytes <= INPUT_LIMIT, 'Aggregate source parse bound');
  const ast = logical.endsWith('.json') ? parseExpression(text, {sourceType: 'module'}) : parse(text, {sourceType: 'module', plugins: ['importAttributes']});
  if (logical === 'src/data/oasis/coastalBoatyardAudio.js') astByLogical.set(logical, ast);
  visitSource(logical, ast);
}
const road = sourceRows.get('src/data/oasis/roadCurriculum.js');
const words = Object.entries(nativeData.NATIVE_WORDS).map(([id, definition]) => claimItem({id: 'word:' + id, kind: 'actual-selected-native-word', facets: ['arabic-text','literal-english-meaning','teaching-and-acceptable-answers'], wordID: id, definition,
  arabicText: definition.ar ?? null, existingEnglishContext: definition.en ?? null, literalEnglishMeaning: null, englishContextIsVerifiedTranslation: false,
  selectionSource: road, exactArabicSourcePointers: arabicPointers.get(definition.ar) ?? [], extractionClosure: 'Selected roadCurriculum NATIVE_WORDS through byte-pinned data-only compilation'}));
const letters = nativeData.NATIVE_LETTERS.map((definition, i) => claimItem({id: 'letter:' + i + ':' + definition.letter, kind: 'actual-selected-native-letter', facets: ['arabic-text','teaching-and-acceptable-answers','voice-and-pronunciation'], definition, selectionSource: road, exactArabicSourcePointers: arabicPointers.get(definition.letter) ?? []}));

// Statically reproduce the exact openingAudio merge; never instantiate its Audio.
const openingLogical = 'src/services/openingAudio.js', openingText = await sourceText(openingLogical);
const openingAST = parse(openingText, {sourceType: 'module', plugins: ['importAttributes']});
const imports = new Map();
for (const node of openingAST.program.body) if (node.type === 'ImportDeclaration') for (const specifier of node.specifiers) imports.set(specifier.local.name, resolveRelative(openingLogical, node.source.value));
const manifestDeclaration = openingAST.program.body.flatMap(n => n.type === 'VariableDeclaration' ? n.declarations : []).find(n => n.id.name === 'manifest');
assert(manifestDeclaration?.init?.type === 'ObjectExpression');
const mergeOrder = [], base = new Map(), overridden = [];
for (const spread of manifestDeclaration.init.properties) {
  assert.equal(spread.type, 'SpreadElement'); assert.equal(spread.argument.type, 'Identifier');
  const logical = imports.get(spread.argument.name); assert(logical?.endsWith('.json'));
  const value = JSON.parse(await sourceText(logical)); mergeOrder.push({localName: spread.argument.name, source: sourceRows.get(logical)});
  for (const [id, row] of Object.entries(value)) {if (base.has(id)) overridden.push({id, prior: base.get(id).source, winner: sourceRows.get(logical)}); base.set(id, {row, logical, source: sourceRows.get(logical), pointer: '/' + pointerToken(id)});}
}
const postLogical = imports.get('postStoryAudio'); assert(postLogical);
const postAudio = JSON.parse(await sourceText(postLogical));
const aliasLogical = imports.get('COASTAL_BOATYARD_AUDIO_REUSES'); assert(aliasLogical);
const aliasAST = astByLogical.get(aliasLogical);
const aliasDecl = aliasAST.program.body.flatMap(n => n.type === 'ExportNamedDeclaration' && n.declaration?.type === 'VariableDeclaration' ? n.declaration.declarations : []).find(n => n.id.name === 'COASTAL_BOATYARD_AUDIO_REUSES');
assert.equal(aliasDecl?.init?.type, 'ObjectExpression');
const aliases = {caUnderstood: 'mhUnderstood'};
for (const p of aliasDecl.init.properties) {assert.equal(p.type, 'ObjectProperty'); assert.equal(p.value.type, 'StringLiteral'); aliases[nodeKey(p.key)] = p.value.value;}
const servedByFile = new Map(served.files.map(row => [row.file, row]));
const audioPins = new Map();
async function audioBinding(row) {
  assert(row && typeof row.file === 'string');
  const file = 'assets/opening/' + (row.destination ? row.file : 'audio/' + row.file);
  safe(file); const media = mediaByFile.get(file), backing = servedByFile.get(file); assert(media && backing, 'Actual audio missing: ' + file);
  assert.equal(media.sha256, backing.sha256); if (row.sha256) assert.equal(row.sha256, backing.sha256, 'Declared audio SHA differs');
  if (!audioPins.has(backing.path)) audioPins.set(backing.path, await pin(backing));
  return {mediaID: media.id, file, sha256: backing.sha256, bytes: backing.bytes, servedBacking: backing, manualURL: 'http://127.0.0.1:3250/' + file, rightsStatus: media.rightsStatus, rightsCleared: false, qualifiedVerified: false};
}
const openingModels = [];
for (const [id, source] of base) openingModels.push(claimItem({id: 'opening-model:' + id, kind: 'exact-opening-merge-model', facets: ['arabic-text','literal-english-meaning','voice-and-pronunciation','commercial-rights-evidence'], modelID: id, destination: null, actualModel: source.row, source: source.source, sourcePointer: pointerObjects.get(source.logical + '#' + source.pointer) ?? null, existingEnglishContext: source.row.en ?? null, literalEnglishMeaning: null, audio: await audioBinding(source.row)}));
const destinationBindings = [];
for (const [destination, bindings] of Object.entries(postAudio.bindings)) for (const [requestedID, binding] of Object.entries(bindings)) {
  // play() applies its aliases before selecting the destination binding.
  const canonicalID = aliases[requestedID] ?? requestedID;
  const actualBinding = postAudio.bindings[destination]?.[canonicalID];
  const selected = actualBinding ? actualBinding.existing ? base.get(actualBinding.existing) : {row: postAudio.rows[actualBinding.row], logical: postLogical, source: sourceRows.get(postLogical), pointer: '/rows/' + pointerToken(actualBinding.row)} : base.get(canonicalID);
  assert(selected?.row, 'Unresolved actual destination playback: ' + destination + ':' + requestedID);
  destinationBindings.push(claimItem({id: 'destination-model:' + destination + ':' + requestedID, kind: 'exact-opening-destination-playback', facets: ['arabic-text','literal-english-meaning','voice-and-pronunciation','commercial-rights-evidence'], destination, requestedID, canonicalID, declaredDestinationBinding: binding, actualBinding: actualBinding ?? null,
    actualModel: selected.row, source: selected.source, sourcePointer: pointerObjects.get(selected.logical + '#' + selected.pointer) ?? null, destinationBindingPointer: pointerObjects.get(postLogical + '#/bindings/' + pointerToken(destination) + '/' + pointerToken(requestedID)) ?? null,
    existingEnglishContext: selected.row.en ?? null, literalEnglishMeaning: null, audio: await audioBinding(selected.row)}));
}
const aliasBindings = [];
for (const [requestedID, canonicalID] of Object.entries(aliases)) {
  const selected = base.get(canonicalID); assert(selected);
  aliasBindings.push(claimItem({id: 'alias-model:' + requestedID, kind: 'exact-opening-alias-playback', facets: ['arabic-text','voice-and-pronunciation'], requestedID, canonicalID, source: sourceRows.get(aliasLogical), openingAudioSource: sourceRows.get(openingLogical), actualModel: selected.row, audio: await audioBinding(selected.row)}));
}
const professionLogical = 'src/data/opening/professionDepthCompletePreviewAudioModels.json';
const professionManifest = JSON.parse(await sourceText(professionLogical));
const professionModels = [];
for (const [id, row] of Object.entries(professionManifest)) professionModels.push(claimItem({id: 'profession-playback:' + id, kind: 'exact-profession-model-file', facets: ['arabic-text','literal-english-meaning','voice-and-pronunciation','commercial-rights-evidence'], modelID: id, actualModel: row, source: sourceRows.get(professionLogical), sourcePointer: pointerObjects.get(professionLogical + '#/' + pointerToken(id)) ?? null, existingEnglishContext: null, literalEnglishMeaning: null, audio: await audioBinding(row)}));

const storyLogical = 'src/data/oasis/campaignCompleteStoryConnectionCatalog.json';
const story = JSON.parse(await sourceText(storyLogical)); assert.equal(Object.keys(story.episodes).length, 169);
const storyRows = Object.entries(story.episodes).map(([id, episode]) => claimItem({id: 'story:' + id, kind: 'actual-selected-story-episode', facets: ['arabic-text','teaching-and-acceptable-answers'], episode, source: sourceRows.get(storyLogical), sourcePointer: pointerObjects.get(storyLogical + '#/episodes/' + pointerToken(id)) ?? null, modelReferences: episode.models ?? [], unscriptedConversationAssessed: false}));
const recitationLogical = 'src/data/pocket/campaignCompletePocketRecitations.json';
const recitations = JSON.parse(await sourceText(recitationLogical)); assert.equal(recitations.rows.length, 22);
const recitationRows = [];
for (const [i, row] of recitations.rows.entries()) {
  const textRef = row.sourceevidence.authoritativeText; const sourceTextBytes = await pin(textRef, true);
  const line = sourceTextBytes.split(/\r?\n/).filter(value => !value.startsWith('#') && value.trim())[textRef.line - 1];
  assert(line, 'Authoritative Quran line absent');
  const fields = line.split('|'); assert.equal(fields.length, 3); assert.equal(fields[0] + ':' + fields[1], row.verseKey); assert.equal(fields[2], row.text); assert.equal(digest(row.text), textRef.textSHA256);
  const media = mediaByFile.get(row.playback.path), backing = servedByFile.get(row.playback.path); assert(media && backing); assert.equal(backing.sha256, row.playback.sha256); await pin(backing);
  recitationRows.push(claimItem({id: 'recitation:' + row.id, kind: 'exact-pocket-ayah', facets: ['quran-text-and-reference','voice-and-pronunciation','commercial-rights-evidence'], actualRecitation: row, source: sourceRows.get(recitationLogical), sourcePointer: pointerObjects.get(recitationLogical + '#/rows/' + i) ?? null,
    exactLocalTextAndReferenceMatch: true, authoritativeText: textRef, voiceAuditionPerformed: false, qualifiedVoiceAssessment: false, audioRightsVerified: false,
    audio: {mediaID: media.id, file: row.playback.path, sha256: backing.sha256, bytes: backing.bytes, servedBacking: backing, manualURL: 'http://127.0.0.1:3250/' + row.playback.path, rightsCleared: false, qualifiedVerified: false}}));
}

// This other bounded producer statically decodes the exact compiler-selected compact index.
assert(context.allModelRegistry, 'Context descriptor must expose full exact decoded model registry');
const modelIndex = await json(context.allModelRegistry);
assert.equal(modelIndex.exactCurrentV8ModelEquality, true);
assert.equal(modelIndex.product.sha256, PRODUCT.sha256);
assert.equal(modelIndex.rows.length, 2904);
const unresolvedContext = await json(context.allUnresolvedTargets), structuralJoins = await json(context.professionStructuralJoins);
assert.equal(unresolvedContext.rows.length, 439); assert.equal(structuralJoins.rows.length, 144);
const unresolvedByID = new Map(unresolvedContext.rows.map(row => [row.modelId, row]));
await pin(context.currentNativeIndex); await pin(context.sourceGraph);
const nativeModelRows = [], compactSourcePins = new Map();
for (const decoded of modelIndex.rows) {
  const id = decoded.registryKey, row = decoded.model, unresolved = unresolvedByID.get(id);
  assert.equal(digest(serialize(row)), decoded.modelSHA256, 'Decoded model bytes differ');
  for (const source of Object.values(decoded.source)) if (source && typeof source === 'object' && source.path && source.sha256 && !compactSourcePins.has(source.path)) compactSourcePins.set(source.path, await pin(source));
  const modelPath = row.path ?? row.file;
  const media = mediaByFile.get(modelPath), backing = servedByFile.get(modelPath); assert(media && backing, 'Native registry audio missing: ' + id);
  assert.equal(backing.sha256, row.sha256); if (!audioPins.has(backing.path)) audioPins.set(backing.path, await pin(backing));
  nativeModelRows.push(claimItem({id: 'native-model:' + id, kind: 'actual-compiler-selected-native-model', facets: ['arabic-text','literal-english-meaning','voice-and-pronunciation','commercial-rights-evidence'], modelID: id, actualNativeModel: row,
    decodedRegistry: context.allModelRegistry, decodedRegistryPointer: '/rows/' + modelIndex.rows.indexOf(decoded), exactCompactSource: decoded.source,
    existingEnglishContext: unresolved?.existingEnglishContext ?? null, sourceEnglishMeaningClaim: row.en ?? null, literalEnglishMeaning: null, englishContextIsVerifiedTranslation: false,
    unresolvedMeaningRecord: unresolved ?? null, contextCandidateIsTranslation: false,
    audio: {mediaID: media.id, file: modelPath, sha256: backing.sha256, bytes: backing.bytes, servedBacking: backing, manualURL: 'http://127.0.0.1:3250/' + modelPath, rightsCleared: false, qualifiedVerified: false}}));
}
const mediaRows = rightsRows.map(row => claimItem({id: row.id, kind: 'exact-media-rights-record', facets: ['art-and-placement','commercial-rights-evidence', ...(/\.(wav|mp3|ogg|m4a)$/.test(row.file) ? ['voice-and-pronunciation'] : [])], file: row.file, sha256: row.sha256, bytes: row.bytes, servedBacking: row.servedBacking, rightsRecord: rights.ledger,
  rightsRecordID: row.id, rightsStatus: row.rightsStatus, blockers: row.blockers, provenanceStatus: row.provenanceStatus, exactOriginBindings: row.exactOriginBindings, exactCatalogueEvidence: row.exactCatalogueEvidence, manualURL: 'http://127.0.0.1:3250/' + row.file, rightsCleared: false}));
const placeRows = places.map(row => claimItem({id: 'place:' + row.id, kind: 'exact-place-asset-record', facets: ['art-and-placement','commercial-rights-evidence'], actualPlaceRecord: row, rightsRecord: rights.placeLedger, rightsCleared: false}));

await createOutput(output); const write = writer(output);
const artifacts = {};
for (const [key, rows] of Object.entries({nativeWords: words, nativeLetters: letters, languageSourceUnits: sourceUnits, sourceContexts: [...sourceContexts.values()], openingMergedModels: openingModels, destinationModels: destinationBindings, aliasModels: aliasBindings, professionPlaybackModels: professionModels, nativeModels: nativeModelRows, storyEpisodes: storyRows, pocketRecitations: recitationRows, media: mediaRows, places: placeRows})) artifacts[key] = await write.write(key.replace(/[A-Z]/g, v => '-' + v.toLowerCase()) + '.jsonl', rows, 'jsonl');
const sourceSet = await write.write('actual-source-set.json', {schemaVersion: 1, product: PRODUCT, actualCompilerInputs: product.actualCompilerInputs, selectionPolicy: 'Only actual compiler selections; nominal src files never override them', dataExtractionClosure: [...loaded.values()], parserSourceCorpus: [...pinnedSources.values()], compactSourcePins: [...compactSourcePins.values()], sourceIDRule: 'Each compact sourcePointer.sourceID is the exact logical file field in parserSourceCorpus, which supplies physical path and SHA256', audioBytesRead: [...audioPins.values()], parserCorpusBytes: corpusBytes, sourceOnlyReviewerAuthority: false});
const audioIndex = await write.write('exact-audio-bindings.json', {schemaVersion: 1, product: PRODUCT, openingAudioSource: sourceRows.get(openingLogical), openingManifestDeclaration: bytePointer(openingLogical, manifestDeclaration), mergeOrder, overriddenKeys: overridden, aliases, aliasSource: sourceRows.get(aliasLogical), postStorySource: sourceRows.get(postLogical), actualOpeningMergeModels: artifacts.openingMergedModels, destinationBindings: artifacts.destinationModels, aliasBindings: artifacts.aliasModels, professionPlayback: artifacts.professionPlaybackModels, exactNative2904Registry: artifacts.nativeModels, independentlyAuditioned: false, automaticPlayback: false, existingManualAudioOrigin: 'http://127.0.0.1:3250/', rightsCleared: false});
const items = [...words, ...letters, ...sourceUnits, ...openingModels, ...destinationBindings, ...aliasBindings, ...professionModels, ...nativeModelRows, ...storyRows, ...recitationRows, ...mediaRows, ...placeRows];
const itemIndex = await write.write('review-item-index.json', {schemaVersion: 1, items: items.map(row => ({id: row.id, contentSHA256: row.contentSHA256, kind: row.kind, facets: row.facets}))});
assert.equal(new Set(items.map(row => row.id)).size, items.length);
const totals = Object.fromEntries(Object.entries({nativeWords: words, nativeLetters: letters, languageSourceUnits: sourceUnits, openingMergedModels: openingModels, destinationModels: destinationBindings, aliasModels: aliasBindings, professionPlaybackModels: professionModels, nativeModels: nativeModelRows, storyEpisodes: storyRows, pocketRecitations: recitationRows, media: mediaRows, places: placeRows}).map(([key, rows]) => [key, rows.length]));
const packet = await write.write('review-packet.json', {schemaVersion: 1, kind: 'actual-v8-local-qualified-review-packet', product: PRODUCT, sourceManifest: product.sourceManifest, actualCompilerInputs: product.actualCompilerInputs, servedFiles: product.servedFiles, sourceSet, audioIndex, exactRightsDescriptor: RIGHTS, exactRightsLedger: rights.ledger, exactPlaceLedger: rights.placeLedger, professionContextDescriptor: contextRef, unresolvedEnglishModels: {total: 439, garden: 97, focus: 198, profession: 144, resolvedByContextCandidates: 0}, artifacts, itemIndex, totals, scope: 'Exact source text, selected learning definitions, answers, story, audio byte bindings, Quran references, media and place records. No game evaluation or unscripted learner assessment.', ...AUTHORITY});
const binding = {packet, product: PRODUCT, actualCompilerInputs: product.actualCompilerInputs, sourceSet, audioIndex, itemIndex};
const template = await write.write('decision-template.json', {schemaVersion: 1, kind: 'local-review-claim-submission', binding, reviewer: {name: '', identityClaim: '', qualificationClaim: '', qualificationEvidence: []}, reviewScope: {facets: [], register: 'fusha / Classical Arabic / Quran, choose the exact reviewed register', exclusions: '', method: ''}, decisions: [], attestation: 'These are attributed claims, not verified qualifications or release approval.'});
const tsv = ['itemID\tcontentSHA256\tkind\tallowedFacets\treviewedFacets\tverdict\tcorrectedArabic\tliteralEnglishMeaning\tacceptableAnswersJSON\tnotes', ...items.map(row => [row.id,row.contentSHA256,row.kind,row.facets.join('|'),'','','','','',''].join('\t'))].join('\n') + '\n';
const reviewSheet = await write.write('review-sheet.tsv', tsv, 'raw');
const form = await write.write('review-form.html', reviewHTML(binding, items, FACETS, VERDICTS, artifacts, [...pinnedSources.values()]), 'raw');
const descriptor = await write.write('qualified-review-descriptor.json', {schemaVersion: 1, kind: 'sealed-local-qualified-review-handoff', product: PRODUCT, producer, producerDependencies, packet, binding, decisionTemplate: template, reviewSheet, reviewForm: form, totals, appendOnlyDecisionDirectory: output + '/decisions', intakeScript: producerDependencies.find(row => row.path.endsWith('Intake.mjs')), sourceOnlyReviewerAuthority: false, frozenPacket: true, overwrittenExistingFiles: false, copiedMediaBytes: 0, portsChanged: false, savesChanged: false, ownerVerdictsChanged: false, ...AUTHORITY});
const receipt = await write.write('construction-receipt.json', {schemaVersion: 1, kind: 'actual-qualified-review-construction-receipt', producer, producerDependencies, descriptor, packet, sourceSet, audioIndex, artifacts, itemIndex, decisionTemplate: template, reviewSheet, reviewForm: form, totals, actualPID: process.pid, actualArgv: process.argv.slice(1), actualExecArgv: process.execArgv, startedAtUTC, finishedAtUTC: new Date().toISOString(), freeBytesBefore, freeBytesAfter: await capacity(0), writtenMetadataBytesBeforeReceipt: write.writtenBytes, sourceOnlyReviewerAuthority: false, copiedMediaBytes: 0, testsRun: false, fixturesRun: false, browserLaunches: 0, playThroughs: 0, audioPlayed: false, listenersStarted: 0, contacts: 0, downloads: 0, published: false, ...AUTHORITY});
console.log(JSON.stringify({descriptor, packet, receipt, sourceSet, audioIndex, totals, sourceOnlyReviewerAuthority: false}));
