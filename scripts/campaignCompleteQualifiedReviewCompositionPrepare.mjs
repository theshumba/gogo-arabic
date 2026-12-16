// Parses newly compiler-selected source only. No game module is evaluated.
import assert from 'node:assert/strict';
import {parse, parseExpression} from '@babel/parser';
import {AUTHORITY, actual, json, pin, digest, serialize, safe, createOutput, writer, capacity, claimItem, pointerToken} from './campaignCompleteQualifiedReviewCore.mjs';

assert.equal(process.argv.length, 7, 'Supply NEW preparation output, exact actual core path/SHA256 and Native7 preparation path/SHA256');
const output = process.argv[2], coreRef = {path: process.argv[3], sha256: process.argv[4]}, nativeRef = {path: process.argv[5], sha256: process.argv[6]};
assert(/^\.local\/campaignCompletePlayableProduct\/builds\/[A-Za-z0-9_-]+\/core-product\.json$/.test(coreRef.path));
assert(/^\.local\/campaignCompleteNextNative\/preparations\/[A-Za-z0-9_-]+\/preparation\.json$/.test(nativeRef.path));
const startedAtUTC = new Date().toISOString(), producer = await actual('scripts/campaignCompleteQualifiedReviewCompositionPrepare.mjs');
const v8DescriptorRef = {path: '.local/campaignCompleteQualifiedReview/v8-review-v3/qualified-review-descriptor.json', sha256: '399f4dd79e8137042bc791f978618001b2f64cfedc4758949e17a6ce65c4c6c8'};
const v8Descriptor = await json(v8DescriptorRef), v8Packet = await json(v8Descriptor.packet), oldSources = await json(v8Packet.sourceSet), oldInputs = await json(v8Packet.actualCompilerInputs);
const core = await json(coreRef), native = await json(nativeRef), inputs = await json(core.actualCompilerInputs);
assert.equal(core.actualProductCompiled, true); assert.equal(core.published, false);
const oldMap = new Map(oldInputs.inputs.filter(row => row.file).map(row => [row.file, row]));
const currentMap = new Map(inputs.inputs.filter(row => row.file).map(row => [row.file, row]));
const inheritedSourceMatches = [];
for (const old of [...oldSources.parserSourceCorpus, ...oldSources.dataExtractionClosure, ...oldSources.compactSourcePins]) {
  const logical = old.file ?? old.path, current = currentMap.get(logical) ?? inputs.inputs.find(row => row.path === old.path);
  assert(current, 'Inherited review source removed from actual compilation: ' + logical);
  assert.equal(current.sha256, old.sha256, 'Inherited review source changed; full new extraction required: ' + logical);
  await pin(current);
  inheritedSourceMatches.push({logicalFile: logical, current, inherited: {path: old.path, sha256: old.sha256}, exactSameBytes: true});
}
for (const [key, logical] of [['catalog','src/services/campaignCompleteNativeEditionCatalog.js'],['binding','src/services/campaignCompleteNativeEditionIndex.js'],['extension','src/services/campaignCompleteNextNativeIndex.js'],['recipe','src/data/pocket/campaignCompleteNextNativeRecipe.json'],['sixthBinding','src/services/campaignCompleteNextNativeSixth.js']]) {
  const selected = currentMap.get(logical); assert(selected); assert.equal(selected.sha256, native[key].sha256, 'Native7 source must actually be compiler-selected: ' + logical); await pin(selected);
}
const currentNative = await json(native.index);
const oldContext = await json(v8Packet.professionContextDescriptor), oldNative = await json(oldContext.currentNativeIndex);
assert.equal(Object.keys(currentNative.models).length, 2904); assert.equal(currentNative.unresolvedMeanings.length, 439);
assert.equal(digest(serialize(currentNative.models)), digest(serialize(oldNative.models)), 'Only byte-identical model content can inherit V8 review constituents');
assert.deepEqual(currentNative.unresolvedMeanings, oldNative.unresolvedMeanings);
assert.equal(Object.keys(currentNative.maps).length, 384);
const extensionText = await pin(native.extension, true), extensionAST = parse(extensionText, {sourceType: 'module', plugins: ['importAttributes']});
const extensionFunction = extensionAST.program.body.find(node => node.type === 'ExportNamedDeclaration' && node.declaration?.id?.name === 'extendCampaignCompleteNextNative')?.declaration;
assert(extensionFunction); const returnNode = extensionFunction.body.body.find(node => node.type === 'ReturnStatement');
assert.equal(returnNode?.argument?.type, 'ObjectExpression');
const returnProperties = returnNode.argument.properties;
assert.equal(returnProperties[0].type, 'SpreadElement'); assert.equal(returnProperties[0].argument.name, 'parent');
assert.deepEqual(returnProperties.slice(1).map(p => p.key.name ?? p.key.value).sort(), ['courtyardCampaign','id','packs','sourceCohort','sourceHashes']);
const nativeProof = {nativePreparation: nativeRef, rawCurrentIndex: native.index, priorExactNativeIndex: oldContext.currentNativeIndex, currentCompilerInputs: core.actualCompilerInputs,
  compilerSelectedCatalog: currentMap.get('src/services/campaignCompleteNativeEditionCatalog.js'), compilerSelectedExtension: currentMap.get('src/services/campaignCompleteNextNativeIndex.js'), compilerSelectedRecipe: currentMap.get('src/data/pocket/campaignCompleteNextNativeRecipe.json'),
  modelJSONSHA256: digest(serialize(currentNative.models)), modelRows: 2904, exactModelContentSameAsV8: true, unresolvedMeanings: 439, exactUnresolvedIDsSameAsV8: true,
  extensionPreservesParentModels: true, extensionReturnKeys: returnProperties.slice(1).map(p => p.key.name ?? p.key.value), sourceCohort: native.sourceCohort, modelsReviewed: false};
const changed = inputs.inputs.filter(row => row.file && (!oldMap.has(row.file) || oldMap.get(row.file).sha256 !== row.sha256));
assert(changed.length <= 128, 'Selected source delta count bound');
const units = [], contexts = new Map(), selectedSources = [];
let parsedBytes = 0;
const arabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
for (const row of changed) {
  await pin(row); selectedSources.push(row);
  if (!/\.(jsx?|json)$/.test(row.file)) continue;
  const text = await pin(row, true); parsedBytes += Buffer.byteLength(text); assert(parsedBytes <= 33554432, 'Source delta byte bound');
  const offsets = new Uint32Array(text.length + 1); let byte = 0;
  for (let i = 0; i < text.length;) {const c = text.codePointAt(i), n = c > 65535 ? 2 : 1; offsets[i] = byte; if (n === 2) offsets[i + 1] = byte; byte += c <= 127 ? 1 : c <= 2047 ? 2 : c <= 65535 ? 3 : 4; i += n; offsets[i] = byte;}
  const ast = row.file.endsWith('.json') ? parseExpression(text, {sourceType: 'module'}) : parse(text, {sourceType: 'module', plugins: ['jsx','importAttributes']});
  const pointer = node => ({sourceID: row.file, startByte: offsets[node.start], endByte: offsets[node.end], line: node.loc.start.line, column: node.loc.start.column, fragmentSHA256: digest(text.slice(node.start, node.end))});
  function walk(node, route = '', object = null) {
    if (!node || typeof node !== 'object' || typeof node.type !== 'string') return;
    if (node.type === 'ObjectExpression') object = node;
    let value = node.type === 'StringLiteral' ? node.value : node.type === 'JSXText' ? node.value : node.type === 'TemplateLiteral' ? node.quasis.map(q => q.value.cooked ?? q.value.raw).join('[expression]') : null;
    if (typeof value === 'string' && arabic.test(value)) {
      assert(units.length < 60000, 'Arabic source delta unit bound');
      const p = pointer(node), cp = object ? pointer(object) : null;
      const contextID = object ? 'source-context:' + row.file + ':' + cp.startByte + ':' + cp.endByte : null;
      if (contextID && !contexts.has(contextID)) contexts.set(contextID, {id: contextID, sourcePointer: cp, exactContainingObjectSource: object.end - object.start <= 4096 ? text.slice(object.start, object.end) : null, containingObjectOmittedForSize: object.end - object.start > 4096});
      units.push(claimItem({id: 'source:' + row.file + ':' + p.startByte + ':' + p.endByte, kind: 'actual-new-compiler-selected-arabic-source', facets: ['arabic-text','literal-english-meaning','teaching-and-acceptable-answers'], arabicText: value, sourcePointer: p, structuralPointer: route || null, containingObjectID: contextID,
        sourceSyntaxKind: node.type, isInterpolatedTemplate: node.type === 'TemplateLiteral' && node.expressions.length > 0, computedArabicValueEvaluated: false, existingEnglishContext: null, literalEnglishMeaning: null, englishContextIsVerifiedTranslation: false,
        inclusionMeaning: 'Present in newly compiler-selected source, including the bounded courtyard save codec. This does not establish that a string is taught or played.'}));
    }
    if (node.type === 'ObjectExpression') {for (const p of node.properties) if (p.type === 'ObjectProperty') walk(p.value, route + '/' + pointerToken(p.key.name ?? p.key.value), object); else walk(p, route, object); return;}
    if (node.type === 'ArrayExpression') {node.elements.forEach((child,i) => walk(child, route + '/' + i, object)); return;}
    if (node.type === 'VariableDeclarator') {walk(node.init, route + '/' + pointerToken(node.id.name ?? ''), object); return;}
    for (const [key,child] of Object.entries(node)) {if (['loc','start','end','extra','comments','leadingComments','trailingComments','innerComments','tokens','errors'].includes(key)) continue; if (Array.isArray(child)) child.forEach(v => walk(v,route,object)); else if (child && typeof child === 'object') walk(child,route,object);}
  }
  walk(ast);
}
await createOutput(output); const write = writer(output);
const sourceUnits = await write.write('courtyard-selected-source-units.jsonl', units, 'jsonl'), sourceContexts = await write.write('courtyard-selected-source-contexts.jsonl', [...contexts.values()], 'jsonl');
const sources = await write.write('current-selected-source-composition.json', {schemaVersion: 1, actualCore: coreRef, actualCompilerInputs: core.actualCompilerInputs, inheritedV8Sources: inheritedSourceMatches, newlySelectedSources: selectedSources, nativeProof, parsedBytes, qualifiedVerified: false});
const preparation = await write.write('composition-preparation.json', {schemaVersion: 1, kind: 'actual-current-core-qualified-review-source-composition-preparation', producer, actualCore: coreRef, actualCompilerInputs: core.actualCompilerInputs, v8Descriptor: v8DescriptorRef, v8Packet: v8Descriptor.packet, nativePreparation: nativeRef, nativeProof, sourceUnits, sourceContexts, sourceComposition: sources,
  totals: {changedOrAddedCompilerSources: changed.length, newlySelectedArabicSourceUnits: units.length, sourceContextObjects: contexts.size, parsedBytes}, currentFinalProductBound: false, currentRightsBound: false, sourceOnlyReviewerAuthority: false, oldDecisionsCopied: false, ...AUTHORITY});
const receipt = await write.write('composition-source-receipt.json', {schemaVersion: 1, kind: 'actual-qualified-review-source-composition-receipt', producer, preparation, sourceUnits, sourceContexts, sources, actualPID: process.pid, startedAtUTC, finishedAtUTC: new Date().toISOString(), actualArgv: process.argv.slice(1), sourceOnlyReviewerAuthority: false, testsRun: false, browserLaunches: 0, playThroughs: 0, audioPlayed: false, listenersStarted: 0, networkActions: 0, downloads: 0, ownerVerdictsChanged: false, published: false, ...AUTHORITY});
console.log(JSON.stringify({preparation, receipt, sourceUnits, sourceContexts, sources, totals: (await json(preparation)).totals, sourceOnlyReviewerAuthority: false}));
