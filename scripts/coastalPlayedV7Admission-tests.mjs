// Unearned source contracts and authentic historical negative terminals only.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import * as v7 from './coastalPlayedV7Admission-core.mjs';
import * as pins from './coastalPlayedV7Admission-policy.mjs';
import * as entry from './coastalPlayedV7Admission-entry.mjs';
const json=async file=>JSON.parse(await fs.readFile(file));
const policy=await json('.local/coastalPlayedHostGates/coastalPlayedHostGates-policy.json'),sourcePolicy=await v7.v7Policy(),p=await v7.extendCoastalPlayedV7Policy(policy),m7=sourcePolicy.roleDeclarations.normal.declaration,m6=sourcePolicy.roleDeclarations.public.declaration;
const sourceCheck=process.env.COASTAL_V7_SOURCE_CHECK_DIR||'.local/coastalPlayedV7Admission/source-checks/green-first';assert(path.resolve(sourceCheck).startsWith(path.join(v7.V7_ROOT,'.local/coastalPlayedV7Admission/source-checks')+path.sep));await assert.rejects(fs.access(sourceCheck));await fs.mkdir(sourceCheck,{recursive:true});
const ancestry='.local/complete-game-evidence/coastal-arrival-delivery-reruns/reader-after-disk-recovery-20261011T225509Z/',child=await json(ancestry+'actual-reader-whole-process.json'),raw=(await json(ancestry+'actual-reader-whole-tool-terminal.json')).actualToolTerminal,launch=(await json(ancestry+'actual-launch-tools.json')).actualReaderLaunchTool;
const source=await fs.readFile('scripts/coastalPlayedHostGates-evidence.mjs','utf8'),line=source.split('\n').find(row=>row.startsWith('export function validateWholeExternalReceipt(')),originalShape=Function('assert','return '+line.replace('export ',''))(assert);

test('frozen V7 normal and V6 public declarations retain original240 and complete V5/V6 provenance',async()=>{
 await v7.verifyV7Frozen();assert.deepEqual(v7.validateV7ManifestSchema(m7),{sourceDeclarationOnly:true,rows:4,actualPlayedParents:0});assert.equal(Object.keys(p.v7OriginalRuntimePins).length,240);assert.equal(Object.keys(m6.runtimeProvenancePins).length,18);assert.equal(Object.keys(m7.runtimeProvenancePins).length,24);assert.equal(p.guidedPreparations.length,2);assert.equal(p.explicitV7Successor.publicRelabelledAsV7,false);
});
test('changed version host source rows controls and story declarations reject',()=>{
 for(const mutate of [m=>m.version=6,m=>m.rows.pop(),m=>m.rows[3].loadedSHA256='f'.repeat(64),m=>m.rows[2].candidate=m.rows[0].candidate,m=>delete m.executables[pins.V7_NORMAL_ENTRY.file],m=>delete m.runtimeProvenancePins[pins.V7_PUBLIC_ENTRY.file],m=>delete m.runtimeProvenancePins['scripts/guidedBoatyardControlsV5.mjs'],m=>m.host.actualAppliedRows=181,m=>m.host.ownerFilesExact=5,m=>m.sceneStoreClockWrites=true,m=>m.creditedLearning=true,m=>m.authoredTurnsPerVariant=26,m=>m.allAuthoredRepliesRequiredInOrder=false,m=>m.productCandidatesApplied=true]){const changed=structuredClone(m7);mutate(changed);assert.throws(()=>v7.validateV7ManifestSchema(changed));}
});
test('per-role whole identities reject canonical V3 V4 V5 and every crossed V6/V7 role',()=>{
 const {normal,public:pub}=sourcePolicy.roleDeclarations;assert.deepEqual(v7.v7WholeEntry({declaration:normal},p,false),pins.V7_NORMAL_ENTRY);assert.deepEqual(v7.v7WholeEntry({declaration:pub},p,true),pins.V7_PUBLIC_ENTRY);assert.throws(()=>v7.v7WholeEntry({declaration:normal},p,true));assert.throws(()=>v7.v7WholeEntry({declaration:pub},p,false));assert.throws(()=>v7.v7WholeEntry({},p));
 for(const d of policy.guidedPreparations)for(const role of [false,true])assert.throws(()=>v7.v7WholeEntry({declaration:d},p,role));for(const version of [3,4,5])for(const role of [false,true])assert.throws(()=>v7.v7WholeEntry({declaration:{...normal,file:'.local/guidedBoatyard/preparation'+version+'/manifest.json'}},p,role));
});
test('public executable equivalence binds original entry bodies host and exact three effective overrides',async()=>{
 const normalBytes=await v7.v7Bytes(pins.V7_NORMAL_ENTRY.file),publicBytes=await v7.v7Bytes(pins.V7_PUBLIC_ENTRY.file),proof=v7.v7PublicExecutableEquivalence(m7,m6,normalBytes,publicBytes);assert.deepEqual(proof,sourcePolicy.publicExecutableEquivalence);assert.equal(proof.publicVersion,6);assert.equal(proof.publicRelabelledAsV7,false);assert.equal(proof.effectivePublicOverrides.length,3);assert.equal(proof.normalEffectiveOverrides.length,4);assert.throws(()=>v7.v7PublicExecutableEquivalence(m7,m6,Buffer.concat([normalBytes,Buffer.from('changed')]),publicBytes));assert.throws(()=>v7.v7PublicExecutableEquivalence(m7,{...m6,host:{...m6.host,actualAppliedRows:1}},normalBytes,publicBytes));
});
test('every authored24 ordered reply and actual ended model flag is required for both variants',()=>{
 for(const variant of ['two-piece','three-piece']){const turns=v7.v7AuthoredTurns(variant).map(row=>({...row,mode:'selected',actualEndedModels:true,assisted:true,speakingAssessed:false}));assert.deepEqual(v7.v7ValidateAuthoredTurns({variant,journey:{turns}}),{sourceContractOnly:true,authoredTurns:24});for(const mutate of [a=>a.pop(),a=>a.push(a[0],a[1]),a=>a.reverse(),a=>a[3].model='invented',a=>a[2].actualEndedModels=false,a=>a[2].assisted=false,a=>a[2].speakingAssessed=true,a=>a[2].mode='invented']){const changed=structuredClone(turns);mutate(changed);assert.throws(()=>v7.v7ValidateAuthoredTurns({variant,journey:{turns:changed}}));}}
});
test('authentic completed Arrival terminal shape is never either admitted Boatyard whole',()=>{
 assert.deepEqual(v7.v7ValidateTerminalShape(child,raw,launch,98286),originalShape(child,raw,launch,98286));for(const role of [false,true])assert.throws(()=>v7.v7ValidateWholeExternalReceipt(child,raw,launch,98286,role));
 for(const mutate of [c=>delete c.finishedAtUTC,c=>c.actualExitCode=1,c=>c.actualSignal='SIGTERM',c=>c.sourceAltered=true,c=>c.actualChildPID=0,c=>c.scriptSHA256After='f'.repeat(64),c=>c.sourceFixture=true,c=>c.elapsedWallMilliseconds=0,c=>c.launchError='interrupted']){const changed=structuredClone(child);mutate(changed);assert.throws(()=>v7.v7ValidateTerminalShape(changed,raw,launch,98286));}
 for(const changed of [{...raw,exit_code:1},{...raw,session_id:98286},{...raw,output:''},{...raw,output:JSON.stringify({actualExitCode:0})}])assert.throws(()=>v7.v7ValidateTerminalShape(child,changed,launch,98286));assert.throws(()=>v7.v7ValidateTerminalShape(child,raw,{...launch,session_id:1},98286));
});
test('four-role declaration requires distinct real terminal sessions and bounded selectors',()=>{
 const rows=['reader','letters','beginner','public'].map((id,index)=>({directory:sourceCheck+'/'+id,childReceipt:sourceCheck+'/'+id+'/child.json',toolReceipt:sourceCheck+'/'+id+'/tool.json',launchReceipt:sourceCheck+'/'+id+'/launch.json',session:index+1})),config={sourceFixture:true,normal:Object.fromEntries(['reader','letters','beginner'].map((id,i)=>[id,rows[i]])),public:rows[3]};assert(v7.v7ValidateCollectorConfig(config));for(const mutate of [c=>delete c.normal.beginner,c=>c.public=c.normal.reader,c=>c.public.session=c.normal.letters.session,c=>c.public.childReceipt=c.normal.beginner.childReceipt,c=>c.public.toolReceipt=c.normal.reader.toolReceipt,c=>c.public.launchReceipt=c.normal.reader.launchReceipt,c=>c.public.toolPath=Array(9).fill('x')]){const changed=structuredClone(config);mutate(changed);assert.throws(()=>v7.v7ValidateCollectorConfig(changed));}
});
test('all five actual hooks bind role-specific pins and reject missing public controls or private executables',async()=>{
 const h=await entry.installCoastalPlayedV7Admission();try{
  const core=await import('./coastalPlayedHostGates-core.mjs');await import('./coastalPlayedHostGates-evidence.mjs');await import('./coastalPlayedHostGates-cohort.mjs');await import('./coastalPlayedHostGates-collector.mjs');await import('./coastalPlayedHostGates-copy.mjs');const admitted=await core.playedHostPolicy();assert.equal(admitted.guidedPreparations.length,2);
  for(const publicRun of [false,true]){const role=v7.v7Role(p,publicRun),m=role.declaration.declaration,fixture={sourceFixture:true,mode:publicRun?'demo':'normal',sourceAndMediaHashes:v7.v7RunSourcePins(p,publicRun),guidedContinuation:{manifest:role.manifest.file,manifestSHA256:role.manifest.sha256,loadedOverrides:[...m.rows].reverse(),originalDiskSourcesUnchanged:true,sceneStoreClockWrites:false,creditedLearning:false}},before=structuredClone(fixture),provenance=core.guidedBoatyardProvenance(fixture,admitted);await core.verifyGuidedProvenanceBytes(provenance);assert.deepEqual(fixture,before);assert.equal(v7.v7WholeEntry(provenance,p,publicRun).file,role.entry.file);assert.throws(()=>v7.v7ValidateRunIdentity(fixture,p,{publicRun,directory:sourceCheck}));
   for(const file of [role.entry.file,'scripts/boatyardPublicTravelControls.mjs',m.rows[1].candidate,m.rows[2].candidate,...(publicRun?[]:[m.rows[3].candidate])]){const changed=structuredClone(fixture);delete changed.sourceAndMediaHashes[file];assert.throws(()=>core.guidedBoatyardProvenance(changed,admitted));}
   const crossed={...fixture,mode:publicRun?'normal':'demo'};assert.throws(()=>core.guidedBoatyardProvenance(crossed,admitted));
  }
  assert.equal(new Set(h.loaded.map(row=>row.file)).size,5);assert(!h.imports.some(url=>url.includes('/node_modules/playwright')));await fs.writeFile(sourceCheck+'/actual-source-hooks.json',JSON.stringify({sourceOnly:true,loaded:h.loaded,actualBrowser:0,positiveParents:0},null,2)+'\n',{flag:'wx'});
 }finally{h.close();}
});
test('normal source union retains every public V6 key without public relabelling or extra public keys',()=>{
 const normal=v7.v7RunSourcePins(p,false),pub=v7.v7RunSourcePins(p,true);for(const [file,hash] of Object.entries(pub))assert.equal(normal[file],hash,file);assert.equal(normal[pins.V7_NORMAL_ENTRY.file],pins.V7_NORMAL_ENTRY.hash);assert.equal(pub[pins.V7_NORMAL_ENTRY.file],undefined);assert.equal(pub[pins.V7_NORMAL_MANIFEST.file],undefined);assert.equal(normal[m7.rows[3].candidate],m7.rows[3].loadedSHA256);assert.equal(pub[m7.rows[3].candidate],undefined);
});
test('exact private snapshot whitelist and missing whole inputs create no collector output',async()=>{
 for(const m of [m6,m7]){for(const [file,hash] of Object.entries(m.runtimeProvenancePins))assert(await v7.v7SnapshotKeyAllowed(file,hash));for(const row of m.rows){assert(await v7.v7SnapshotKeyAllowed(row.candidate,row.loadedSHA256));await assert.rejects(v7.v7SnapshotKeyAllowed(row.candidate,'f'.repeat(64)));}}
 await assert.rejects(v7.v7SnapshotKeyAllowed('.local/guidedBoatyard/preparation3/manifest.json','f'.repeat(64)));const c=await import('./coastalPlayedHostGates-collector.mjs');await assert.rejects(c.collectPlayedBoatyardCohort({output:'.local/coastalPlayedV7Admission/cohorts/must-not-exist'}));await assert.rejects(fs.access('.local/coastalPlayedV7Admission/cohorts'));
});
test('actual V5 count failure remains a failed whole with every earned byte retained',async()=>{
 const dir='.local/complete-game-evidence/guided-boatyard-v5-reader-20261012T031553Z/',failed=await json(dir+'actual-reader-whole-process.json'),terminal=await json(dir+'actual-reader-whole-tool-terminal.json');assert.equal(failed.actualExitCode,1);assert.equal(failed.actualChildPID,14534);for(const role of [false,true])assert.throws(()=>v7.v7ValidateWholeExternalReceipt(failed,terminal,{session_id:19052},19052,role));
});
test('stitched public backup pointers reject before any nonexistent backup can be read',async()=>{
 await assert.rejects(()=>v7.v7VerifyRunBackupPointers({mode:'demo',actualPublicBackupReceipt:{path:sourceCheck+'/foreign-run/actual-coastal-boatyard-public-demo-backup.json',sha256:'0'.repeat(64)}},path.resolve(sourceCheck,'own-run')),/No stitched backup pointer/);
});
test('tiny real independent copy preserves bytes and distinct inode without heavy evidence copies',async()=>{
 const copy=await import('./coastalPlayedHostGates-copy.mjs'),source=sourceCheck+'/source-copy-fixture.txt',target=sourceCheck+'/target-copy-fixture.txt',data=Buffer.from('Unearned source fixture.\n');await fs.writeFile(source,data,{flag:'wx'});const result=await copy.copyPlayedHostIndependent(source,target,{expectedSHA256:v7.v7SHA(data)}),a=await fs.stat(source),b=await fs.stat(target);assert(!(a.dev===b.dev&&a.ino===b.ino));assert.equal(a.nlink,1);assert.equal(b.nlink,1);assert.equal(v7.v7SHA(await fs.readFile(source)),v7.v7SHA(await fs.readFile(target)));assert.equal(result.independentInode,true);
});
