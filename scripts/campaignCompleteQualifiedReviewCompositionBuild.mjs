// Final-product-bound metadata composition. No media copy or old decision intake.
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {AUTHORITY, INPUT_LIMIT, actual, json, pin, digest, serialize, safe, createOutput, writer, claimItem, capacity, FACETS, VERDICTS} from './campaignCompleteQualifiedReviewCore.mjs';
import {compositionReviewHTML} from './campaignCompleteQualifiedReviewCompositionForm.mjs';

assert.equal(process.argv.length, 9, 'Supply NEW output, preparation path/SHA256, actual FINAL product path/SHA256 and current rights descriptor path/SHA256');
const output = process.argv[2], preparationRef = {path: process.argv[3], sha256: process.argv[4]}, productRef = {path: process.argv[5], sha256: process.argv[6]}, rightsRef = {path: process.argv[7], sha256: process.argv[8]};
assert(/^\.local\/campaignCompleteQualifiedReview\/[A-Za-z0-9_-]+\/composition-preparation\.json$/.test(preparationRef.path));
assert(/^\.local\/campaignCompletePlayableProduct\/builds\/[A-Za-z0-9_-]+\/final-product\.json$/.test(productRef.path));
assert(/^\.local\/campaignCompleteAssetRecords\/[A-Za-z0-9_-]+\/asset-records-descriptor\.json$/.test(rightsRef.path));
const startedAtUTC = new Date().toISOString(), producer = await actual('scripts/campaignCompleteQualifiedReviewCompositionBuild.mjs');
const preparation = await json(preparationRef), product = await json(productRef), rights = await json(rightsRef);
await pin(preparation.producer); await pin(preparation.actualCore);
assert.equal(product.actualProductCompiled, true); assert.equal(product.nativeArtifactsBuilt, true); assert.equal(product.published, false);
assert.equal(product.coreProduct.sha256, preparation.actualCore.sha256);
assert.equal(product.actualCompilerInputs.sha256, preparation.actualCompilerInputs.sha256);
const nativeArtifact = await json(product.nativeArtifacts); assert.equal(nativeArtifact.actualWorkerCompiled, true); assert.equal(nativeArtifact.actualArtifactConstruction, true);
assert.equal(nativeArtifact.actualCore.sha256, preparation.actualCore.sha256); assert.equal(nativeArtifact.sourceCohort, preparation.nativeProof.sourceCohort);
assert.equal(rights.product.sha256, productRef.sha256); assert.equal(rights.servedFiles.sha256, product.servedFiles.sha256);
const origin = nativeArtifact.origin.replace(/\/$/,'') + '/'; assert(/^http:\/\/127\.0\.0\.1:\d{4,5}\/$/.test(origin));
const v8Descriptor = await json(preparation.v8Descriptor), v8Packet = await json(preparation.v8Packet);
const sourceComposition = await json(preparation.sourceComposition);
const served = await json(product.servedFiles), servedByFile = new Map(served.files.map(row => [row.file, row]));
const currentRightsRows = (await pin(rights.ledger, true)).trim().split('\n').map(JSON.parse);
const currentPlaces = (await json(rights.placeLedger)).places;
assert.equal(currentRightsRows.length, rights.totals.mediaRecords); assert.equal(currentPlaces.length, 384);
const currentRightsByFile = new Map(currentRightsRows.map(row => [row.file,row]));
const inheritedRows = {}, oldMedia = [];
for (const [key,ref] of Object.entries(v8Packet.artifacts)) {
  const rows = (await pin(ref, true)).trim().split('\n').map(JSON.parse);
  if (key === 'media') oldMedia.push(...rows); else inheritedRows[key] = rows;
}
for (const old of oldMedia) {const current = currentRightsByFile.get(old.file); assert(current, 'Inherited media removed: ' + old.file); assert.equal(current.sha256, old.sha256, 'Inherited media bytes changed; new full review required: ' + old.file);}
assert.equal(inheritedRows.nativeWords.length, 851); assert.equal(inheritedRows.nativeModels.length, 2904); assert.equal(inheritedRows.pocketRecitations.length, 22); assert.equal(inheritedRows.storyEpisodes.length, 169);
for (const row of inheritedRows.places) {
  const current = currentPlaces.find(place => place.id === row.actualPlaceRecord.id); assert(current);
  assert.equal(digest(serialize(current)), digest(serialize(row.actualPlaceRecord)), 'Place definition changed; fresh place extraction required');
}
const audioPins = new Map();
for (const row of currentRightsRows) {
  const backing = servedByFile.get(row.file); assert(backing); assert.equal(backing.sha256,row.sha256); assert.equal(backing.bytes,row.bytes);
  if (/\.(wav|mp3|ogg|m4a)$/.test(row.file) && !audioPins.has(backing.path)) audioPins.set(backing.path, await pin(backing));
}
const currentMedia = currentRightsRows.map(row => claimItem({id:row.id, kind:'exact-media-rights-record', facets:['art-and-placement','commercial-rights-evidence', ...(/\.(wav|mp3|ogg|m4a)$/.test(row.file)?['voice-and-pronunciation']:[])], file:row.file, sha256:row.sha256, bytes:row.bytes, servedBacking:servedByFile.get(row.file), rightsRecord:rights.ledger, rightsRecordID:row.id,
  rightsStatus:row.rightsStatus, blockers:row.blockers, provenanceStatus:row.provenanceStatus, manualURL:origin+row.file, rightsCleared:false}));
const deltaUnits = (await pin(preparation.sourceUnits,true)).trim().split('\n').filter(Boolean).map(JSON.parse);
const artifacts = {...v8Packet.artifacts, courtyardDeltaSourceUnits:preparation.sourceUnits};
if (preparation.totals.sourceContextObjects > 0) artifacts.courtyardDeltaSourceContexts = preparation.sourceContexts;
await createOutput(output); const write = writer(output);
artifacts.media = await write.write('current-media.jsonl',currentMedia,'jsonl');
const sourceSet = await write.write('current-product-source-set.json',{schemaVersion:1,product:productRef,actualCore:preparation.actualCore,actualCompilerInputs:product.actualCompilerInputs,inheritedV8Packet:preparation.v8Packet,inheritedV8SourceSet:v8Packet.sourceSet,sourceComposition:preparation.sourceComposition,
  inheritedSourceMatches:sourceComposition.inheritedV8Sources,newlySelectedSources:sourceComposition.newlySelectedSources,nativeModelComposition:preparation.nativeProof,oldReviewDecisionsCopied:false,...AUTHORITY});
const audioIndex = await write.write('current-product-audio-bindings.json',{schemaVersion:1,product:productRef,servedFiles:product.servedFiles,currentRightsDescriptor:rightsRef,currentRightsLedger:rights.ledger,currentMedia:artifacts.media,inheritedExactModelBindings:v8Packet.audioIndex,
  exactNative2904ModelContentSameAsV8:true,nativeCompositionProof:preparation.nativeProof,currentLocalAudioOrigin:origin,currentAudioBytesRead:[...audioPins.values()],manualPlaybackOnly:true,audioAuditionPerformed:false,oldVoiceVerdictsCopied:false,...AUTHORITY});
const rows = [...Object.entries(inheritedRows).filter(([key])=>key!=='sourceContexts').flatMap(([,rows])=>rows),...deltaUnits,...currentMedia];
assert.equal(new Set(rows.map(row=>row.id)).size,rows.length,'Duplicate composed review item');
const itemIndex = await write.write('current-review-item-index.json',{schemaVersion:1,items:rows.map(row=>({id:row.id,contentSHA256:row.contentSHA256,kind:row.kind,facets:row.facets}))});
const totals = {...v8Packet.totals,media:currentMedia.length,newlySelectedArabicSourceUnits:deltaUnits.length,languageSourceUnits:inheritedRows.languageSourceUnits.length+deltaUnits.length,currentReviewItems:rows.length};
const packet = await write.write('current-review-packet.json',{schemaVersion:1,kind:'actual-current-product-qualified-review-composition',product:productRef,actualCore:preparation.actualCore,sourceManifest:product.sourceManifest,actualCompilerInputs:product.actualCompilerInputs,servedFiles:product.servedFiles,nativeArtifacts:product.nativeArtifacts,nativeModelComposition:preparation.nativeProof,
  preparation:preparationRef,inheritedV8Packet:preparation.v8Packet,inheritedV8Descriptor:preparation.v8Descriptor,sourceSet,audioIndex,exactRightsDescriptor:rightsRef,exactRightsLedger:rights.ledger,exactPlaceLedger:rights.placeLedger,
  inheritedContextAsSourceOnly:v8Packet.professionContextDescriptor,unresolvedEnglishModels:v8Packet.unresolvedEnglishModels,artifacts,itemIndex,totals,oldReviewDecisionsCopied:false,inheritedConstituentsAreByteBoundContentOnly:true,copiedMediaBytes:0,scope:'Inherited byte-identical V8 source content plus exact newly selected courtyard-related source, bound to this actual core, Native7, final product and current rights records. No game or learner evaluation.',...AUTHORITY});
const binding={packet,product:productRef,actualCompilerInputs:product.actualCompilerInputs,sourceSet,audioIndex,itemIndex};
const template=await write.write('current-decision-template.json',{schemaVersion:1,kind:'local-review-claim-submission',binding,reviewer:{name:'',identityClaim:'',qualificationClaim:'',qualificationEvidence:[]},reviewScope:{facets:[],register:'',exclusions:'',method:''},decisions:[],attestation:'These are attributed claims, not verified qualifications or release approval.'});
const tsv=['itemID\tcontentSHA256\tkind\tallowedFacets\treviewedFacets\tverdict\tcorrectedArabic\tliteralEnglishMeaning\tacceptableAnswersJSON\tnotes',...rows.map(row=>[row.id,row.contentSHA256,row.kind,row.facets.join('|'),'','','','','',''].join('\t'))].join('\n')+'\n';
const reviewSheet=await write.write('current-review-sheet.tsv',tsv,'raw');
const sourceRefs=[...sourceComposition.inheritedV8Sources.map(row=>({...row.current,file:row.logicalFile})),...sourceComposition.newlySelectedSources];
const form=await write.write('current-review-form.html',compositionReviewHTML(binding,rows,FACETS,VERDICTS,artifacts,sourceRefs,origin,currentMedia),'raw');
const intakeSourceRef=await actual('scripts/campaignCompleteQualifiedReviewIntake.mjs');assert.equal(intakeSourceRef.sha256,v8Descriptor.intakeScript.sha256);
let intakeSource=await pin(intakeSourceRef,true);const intakePath=output+'/campaignCompleteQualifiedReviewIntake.mjs';
function replace(source,before,after){assert.equal(source.split(before).length,2,'Frozen intake anchor changed');return source.replace(before,after);}
intakeSource=replace(intakeSource,'PRODUCT, AUTHORITY','AUTHORITY');
intakeSource=replace(intakeSource,"from './campaignCompleteQualifiedReviewCore.mjs';",'from '+JSON.stringify(pathToFileURL(safe('scripts/campaignCompleteQualifiedReviewCore.mjs')).href)+';\nconst PRODUCT='+JSON.stringify(productRef)+';');
intakeSource=replace(intakeSource,"await actual('scripts/campaignCompleteQualifiedReviewIntake.mjs')",'await actual('+JSON.stringify(intakePath)+')');
await fs.writeFile(safe(intakePath),intakeSource,{flag:'wx'});const intakeScript=await actual(intakePath);
const producerDependencies=await Promise.all(['scripts/campaignCompleteQualifiedReviewCompositionPrepare.mjs','scripts/campaignCompleteQualifiedReviewCompositionForm.mjs','scripts/campaignCompleteQualifiedReviewCore.mjs','scripts/campaignCompleteQualifiedReviewForm.mjs','scripts/campaignCompleteQualifiedReviewIntake.mjs'].map(actual));
producerDependencies.push(intakeScript);
const descriptor=await write.write('qualified-review-descriptor.json',{schemaVersion:1,kind:'sealed-current-exact-product-qualified-review-composition',product:productRef,producer,producerDependencies,preparation:preparationRef,packet,binding,decisionTemplate:template,reviewSheet,reviewForm:form,intakeScript,appendOnlyDecisionDirectory:output+'/decisions',totals,sourceOnlyReviewerAuthority:false,frozenPacket:true,oldReviewDecisionsCopied:false,overwrittenExistingFiles:false,copiedMediaBytes:0,portsChanged:false,savesChanged:false,ownerVerdictsChanged:false,...AUTHORITY});
const receipt=await write.write('current-construction-receipt.json',{schemaVersion:1,kind:'actual-current-qualified-review-composition-construction-receipt',producer,producerDependencies,preparation:preparationRef,descriptor,packet,sourceSet,audioIndex,itemIndex,intakeScript,reviewForm:form,decisionTemplate:template,reviewSheet,totals,actualPID:process.pid,actualArgv:process.argv.slice(1),startedAtUTC,finishedAtUTC:new Date().toISOString(),sourceOnlyReviewerAuthority:false,copiedMediaBytes:0,oldReviewDecisionsCopied:false,existingV8PacketChanged:false,existingV8DecisionsChanged:false,testsRun:false,fixturesRun:false,browserLaunches:0,playThroughs:0,audioPlayed:false,listenersStarted:0,networkActions:0,published:false,...AUTHORITY});
console.log(JSON.stringify({descriptor,packet,receipt,sourceSet,audioIndex,itemIndex,intakeScript,totals,sourceOnlyReviewerAuthority:false}));
