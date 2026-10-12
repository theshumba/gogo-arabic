// Narrow source admission fixtures. No V6 played result, backup or positive terminal is created.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const phase=process.env.COASTAL_V6_SOURCE_PHASE||'after';assert(['before','after'].includes(phase));
const json=async file=>JSON.parse(await fs.readFile(file));
const m6=await json('.local/guidedBoatyard/preparation6-public-travel/manifest.json');
const policy=await json('.local/coastalPlayedHostGates/coastalPlayedHostGates-policy.json');
const v5=await json('.local/guidedBoatyard/preparation5/manifest.json'),v4=await json('.local/guidedBoatyard/preparation4/manifest.json');
const ancestry='.local/complete-game-evidence/coastal-arrival-delivery-reruns/reader-after-disk-recovery-20261011T225509Z/';
const child=await json(ancestry+'actual-reader-whole-process.json'),raw=(await json(ancestry+'actual-reader-whole-tool-terminal.json')).actualToolTerminal,launch=(await json(ancestry+'actual-launch-tools.json')).actualReaderLaunchTool;
const source=await fs.readFile('scripts/coastalPlayedHostGates-evidence.mjs','utf8'),line=source.split('\n').find(row=>row.startsWith('export function validateWholeExternalReceipt('));
const originalShape=Function('assert','return '+line.replace('export ',''))(assert);
if(phase==='before'){
 const old=await import('./coastalPlayedV5Admission-core.mjs');
 test('V6 source declaration is accepted by its separate schema',()=>assert.doesNotThrow(()=>old.validateV5ManifestSchema(m6,policy,v4)));
 test('strict V6 whole identity rejects the frozen V5 entry',()=>{
  const declaration={file:'.local/guidedBoatyard/preparation5/manifest.json',sha256:'c3e428f7aa0fa582f1c7bff1a09701b4e2c92d6ba01c6c264b39166741c29c45',declaration:v5};
  assert.throws(()=>old.v5WholeEntry({declaration},{...policy,guidedPreparations:[declaration]},false));
 });
 test('an authentic Arrival terminal cannot stand in for a V6 whole terminal',()=>assert.throws(()=>originalShape(child,raw,launch,98286)));
}else{
 const v6=await import('./coastalPlayedV6Admission-core.mjs'),pins=await import('./coastalPlayedV6Admission-policy.mjs'),entry=await import('./coastalPlayedV6Admission-entry.mjs');
 const sourcePolicy=await v6.v6Policy(),p=await v6.extendCoastalPlayedV6Policy(policy),declaration=sourcePolicy.rootDeclaration;
 test('exact V6 declaration preserves all frozen sources, original240 and inherited18 pins',async()=>{
  assert.deepEqual(v6.validateV6ManifestSchema(m6),{sourceDeclarationOnly:true,rows:3,actualPlayedParents:0});await v6.verifyV6Frozen();assert.equal(Object.keys(sourcePolicy.originalRuntimePins).length,240);assert.equal(Object.keys(m6.runtimeProvenancePins).length,18);assert.equal(p.guidedPreparations.length,1);assert.equal(p.guidedPreparations[0].file,pins.V6_MANIFEST.file);
 });
 test('schema rejects crossed versions and altered critical declarations',()=>{
  const mutations=[m=>m.version=5,m=>m.rows.pop(),m=>m.rows[1].loadedSHA256='f'.repeat(64),m=>m.rows[2].candidate=m.rows[0].candidate,m=>delete m.executables[pins.V6_WHOLE_ENTRY.file],m=>m.executables['scripts/boatyardPublicTravelControls.mjs']='a'.repeat(64),m=>delete m.runtimeProvenancePins['.local/guidedBoatyard/preparation5/manifest.json'],m=>m.host.actualAppliedRows=181,m=>m.host.ownerFilesExact=5,m=>m.sceneStoreClockWrites=true,m=>m.creditedLearning=true,m=>m.maximumPointerAttemptsPerApproachOrCarry=61,m=>m.actualPlayerAcceptance=true,m=>m.productCandidatesApplied=true];
  for(const mutate of mutations){const changed=structuredClone(m6);mutate(changed);assert.throws(()=>v6.validateV6ManifestSchema(changed));}
 });
 test('whole identity accepts only exact V6 and rejects canonical V3 V4 V5 and invented entries',()=>{
  for(const publicRun of [false,true])assert.deepEqual(v6.v6WholeEntry({declaration},p,publicRun),pins.V6_WHOLE_ENTRY);
  for(const d of [...policy.guidedPreparations,{file:'.local/guidedBoatyard/preparation3/manifest.json',sha256:'f'.repeat(64),declaration:v5},{file:'.local/guidedBoatyard/preparation4/manifest.json',sha256:'a93fb5d09754fca93ca604cd05c30ab8be9454d946f323ededa556747293feba',declaration:v4},{file:'.local/guidedBoatyard/preparation5/manifest.json',sha256:'c3e428f7aa0fa582f1c7bff1a09701b4e2c92d6ba01c6c264b39166741c29c45',declaration:v5}])assert.throws(()=>v6.v6WholeEntry({declaration:d},p));assert.throws(()=>v6.v6WholeEntry({},p));
 });
 test('authentic completed Arrival shape passes structural checks but never qualifies as V6',()=>{
  assert.deepEqual(v6.v6ValidateTerminalShape(child,raw,launch,98286),originalShape(child,raw,launch,98286));assert.throws(()=>v6.v6ValidateWholeExternalReceipt(child,raw,launch,98286));
  for(const mutate of [c=>delete c.finishedAtUTC,c=>c.actualExitCode=1,c=>c.actualSignal='SIGTERM',c=>c.sourceAltered=true,c=>c.actualChildPID=0,c=>c.scriptSHA256After='f'.repeat(64),c=>c.sourceFixture=true,c=>c.elapsedWallMilliseconds=0]){const changed=structuredClone(child);mutate(changed);assert.throws(()=>v6.v6ValidateTerminalShape(changed,raw,launch,98286));}
  for(const changed of [{...raw,exit_code:1},{...raw,session_id:98286},{...raw,output:''},{...raw,output:JSON.stringify({actualExitCode:0})}])assert.throws(()=>v6.v6ValidateTerminalShape(child,changed,launch,98286));assert.throws(()=>v6.v6ValidateTerminalShape(child,raw,{...launch,session_id:1},98286));
 });
 test('authored24 turn identities reject truncation duplicates wrong answers and false model flags',()=>{
  for(const variant of ['two-piece','three-piece']){const turns=v6.v6AuthoredTurns(variant).map(row=>({...row,mode:'selected',actualEndedModels:true,assisted:true,speakingAssessed:false}));assert.equal(turns.length,24);assert.deepEqual(v6.v6ValidateAuthoredTurns({variant,journey:{turns}}),{sourceContractOnly:true,authoredTurns:24});for(const mutate of [a=>a.pop(),a=>a.push(a[0],a[1]),a=>a.reverse(),a=>a[3].model='invented',a=>a[2].actualEndedModels=false]){const changed=structuredClone(turns);mutate(changed);assert.throws(()=>v6.v6ValidateAuthoredTurns({variant,journey:{turns:changed}}));}}
 });
 test('four-profile config rejects missing roles reused sessions paths or selected tool declarations',()=>{
  const rows=['reader','letters','beginner','public'].map((id,index)=>({directory:'.local/source-fixture/'+id,childReceipt:'.local/source-fixture/'+id+'/child.json',toolReceipt:'.local/source-fixture/'+id+'/tool.json',launchReceipt:'.local/source-fixture/'+id+'/launch.json',session:index+1})),config={sourceFixture:true,normal:Object.fromEntries(['reader','letters','beginner'].map((id,i)=>[id,rows[i]])),public:rows[3]};assert(v6.v6ValidateCollectorConfig(config));
  for(const mutate of [c=>delete c.normal.beginner,c=>c.public=c.normal.reader,c=>c.public.session=c.normal.letters.session,c=>c.public.childReceipt=c.normal.beginner.childReceipt,c=>c.public.toolReceipt=c.normal.reader.toolReceipt,c=>c.public.launchReceipt=c.normal.reader.launchReceipt,c=>c.public.toolPath=Array(9).fill('x')]){const changed=structuredClone(config);mutate(changed);assert.throws(()=>v6.v6ValidateCollectorConfig(changed));}
 });
 test('all five actual hooks retain declared source keys and reject missing controls driver or entry identity',async()=>{
  const h=await entry.installCoastalPlayedV6Admission();try{const core=await import('./coastalPlayedHostGates-core.mjs');await import('./coastalPlayedHostGates-evidence.mjs');await import('./coastalPlayedHostGates-cohort.mjs');await import('./coastalPlayedHostGates-collector.mjs');await import('./coastalPlayedHostGates-copy.mjs');const admitted=await core.playedHostPolicy();assert.equal(admitted.guidedPreparations.length,1);
   const hashes={...p.v6OriginalRuntimePins,[pins.V6_MANIFEST.file]:pins.V6_MANIFEST.sha256,...m6.runtimeProvenancePins,...m6.executables,...Object.fromEntries(m6.rows.map(row=>[row.candidate,row.loadedSHA256]))},fixture={sourceFixture:true,sourceAndMediaHashes:hashes,guidedContinuation:{manifest:pins.V6_MANIFEST.file,manifestSHA256:pins.V6_MANIFEST.sha256,loadedOverrides:m6.rows,originalDiskSourcesUnchanged:true,sceneStoreClockWrites:false,creditedLearning:false}};
   const before=structuredClone(fixture),provenance=core.guidedBoatyardProvenance(fixture,admitted);await core.verifyGuidedProvenanceBytes(provenance);assert.deepEqual(fixture,before);assert.equal(new Set(h.loaded.map(row=>row.file)).size,5);assert(!h.imports.some(url=>url.includes('/node_modules/playwright')));
   for(const file of [pins.V6_WHOLE_ENTRY.file,'scripts/boatyardPublicTravelControls.mjs',m6.rows[1].candidate,m6.rows[2].candidate]){const changed=structuredClone(fixture);delete changed.sourceAndMediaHashes[file];assert.throws(()=>core.guidedBoatyardProvenance(changed,admitted));}assert.throws(()=>v6.v6ValidateRunIdentity(fixture,admitted,{directory:'.local/not-a-real-run'}));
   await fs.writeFile('.local/coastalPlayedV6Admission/actual-source-hooks.json',JSON.stringify({sourceOnly:true,loaded:h.loaded,actualBrowser:0,positiveParents:0},null,2)+'\n',{flag:'wx'});
  }finally{h.close();}
 });
 test('snapshot keys are exact and missing genuine whole config creates no collector output',async()=>{
  for(const [file,hash] of Object.entries(m6.runtimeProvenancePins))assert(await v6.v6SnapshotKeyAllowed(file,hash));for(const row of m6.rows){assert(await v6.v6SnapshotKeyAllowed(row.candidate,row.loadedSHA256));await assert.rejects(v6.v6SnapshotKeyAllowed(row.candidate,'f'.repeat(64)));}await assert.rejects(v6.v6SnapshotKeyAllowed('.local/guidedBoatyard/preparation3/manifest.json','f'.repeat(64)));
  const c=await import('./coastalPlayedHostGates-collector.mjs');await assert.rejects(c.collectPlayedBoatyardCohort({output:'.local/coastalPlayedV6Admission/cohorts/must-not-exist'}));await assert.rejects(fs.access('.local/coastalPlayedV6Admission/cohorts'));
 });
 test('actual failed V5 whole remains rejected after all work and reported phase',async()=>{
  const directory='.local/complete-game-evidence/guided-boatyard-v5-reader-20261012T031553Z/',failed=await json(directory+'actual-reader-whole-process.json'),terminal=await json(directory+'actual-reader-whole-tool-terminal.json');assert.equal(failed.actualExitCode,1);assert.equal(failed.actualChildPID,14534);assert.throws(()=>v6.v6ValidateWholeExternalReceipt(failed,terminal,{session_id:19052},19052));
 });
 test('small real independent copy retains distinct inodes and original bytes',async()=>{
  const copy=await import('./coastalPlayedHostGates-copy.mjs'),source='.local/coastalPlayedV6Admission/source-copy-fixture.txt',target='.local/coastalPlayedV6Admission/target-copy-fixture.txt',bytes=Buffer.from('Unearned source fixture.\n');await fs.writeFile(source,bytes,{flag:'wx'});const result=await copy.copyPlayedHostIndependent(source,target,{expectedSHA256:v6.v6SHA(bytes)}),a=await fs.stat(source),b=await fs.stat(target);assert(!(a.dev===b.dev&&a.ino===b.ino));assert.equal(a.nlink,1);assert.equal(b.nlink,1);assert.equal(v6.v6SHA(await fs.readFile(source)),v6.v6SHA(await fs.readFile(target)));assert.equal(result.independentInode,true);
 });
}
