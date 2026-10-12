import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {ROOT,sha,pin,ACCESS,ACCESS_SHA,BASE_COHORT,BASELINE} from './nativeSavedRouteContinuationCore.mjs';
import {worldStreamingIntegrationReadBackup} from './worldStreamingIntegrationParents.mjs';
const phase=process.env.NATIVE_SAVED_ROUTE_PHASE||'before';assert(['before','after'].includes(phase));
const cohort=JSON.parse(await pin(BASE_COHORT)),baseline=JSON.parse(await pin(BASELINE));
const sourceFile=path.join(ROOT,cohort.sourceRoot,ACCESS),original=await fs.readFile(sourceFile);
assert.equal(sha(original),ACCESS_SHA);assert.equal(sha(await fs.readFile(path.join(ROOT,ACCESS))),ACCESS_SHA);
const edition=JSON.parse(await pin({path:cohort.nativeIndex,sha256:cohort.nativeIndexSHA256}));
let hook=null,loads=0;
const canonical=pathToFileURL(path.join(ROOT,ACCESS)).href;
if(phase==='after'){
 const candidate=path.join(ROOT,'.local/nativeSavedRouteContinuation/candidates',ACCESS),manifest=JSON.parse(await fs.readFile(path.join(ROOT,'.local/nativeSavedRouteContinuation/source-proposal.json')));
 assert.equal(manifest.sourceRow.beforeSHA256,ACCESS_SHA);assert.equal(sha(await fs.readFile(candidate)),manifest.sourceRow.afterSHA256);
 hook=registerHooks({load(url,context,next){if(url!==canonical)return next(url,context);const bytes=fsSync.readFileSync(candidate);assert.equal(sha(bytes),manifest.sourceRow.afterSHA256);loads++;return{format:'module',source:bytes.toString(),shortCircuit:true};}});
}
const access=await import(canonical);hook?.deregister();assert.equal(loads,phase==='after'?1:0);
const states={};
for(const profile of ['reader','letters','beginner']){
 const row=baseline.genuinePublicBackups[profile],bytes=await pin({path:row.backup,sha256:row.backupSHA256});
 const result=JSON.parse(await pin({path:row.result,sha256:row.resultSHA256}));assert.equal(result.profile,profile);
 states[profile]=(await worldStreamingIntegrationReadBackup('futureBoatyard237',bytes)).data;
 assert.equal(states[profile].opening.profile,profile);assert.equal(states[profile].oasisJourney.campaign.pages.length,6);
 test(profile+' can physically leave the valid retained council save without inventing its missing first errand',()=>{
  const state=states[profile],before=structuredClone(state),portal=edition.maps.counciltent.portals.find(row=>row.id==='departure-council-return');
  assert.equal(state.opening.map,'counciltent');assert.equal(Boolean(state.opening.facts.errand),false);
  assert.equal(access.nativeRuntimeEditionCanEnter(edition,'counciltent',state,false),true);
  assert.equal(access.nativeRuntimeEditionPortalAllowed(portal,'counciltent',state,false),true);
  assert.equal(access.nativeRuntimeEditionCanEnter(edition,'departurecircle',state,false),true);
  assert.deepEqual(state,before);
 });
}
const graph={maps:{bedroom:{portals:[{id:'stairs',warp:{to:'downstairs'}}]},downstairs:{portals:[{id:'mat',gate:'gotErrand',warp:{to:'village'}}]},village:{portals:[]},saved:{portals:[{id:'saved-return',warp:{to:'neighbor'}}]},neighbor:{portals:[{id:'neighbor-saved',warp:{to:'saved'}},{id:'locked',requires:['lockedFact'],requiresMasterPage:'coastal_port',warp:{to:'locked'}}]},locked:{portals:[]}}};
const saved={opening:{profile:'reader',map:'saved',facts:{},words:{genuine:{independent:3}},letters:{}},oasisJourney:{campaign:{pages:[]}},trialHistory:[{id:'retained',passed:true}]};
test('an ungated real return from a valid saved map survives disconnected earlier quest prerequisites',()=>{
 const before=structuredClone(saved);assert.equal(access.nativeRuntimeEditionCanEnter(graph,'neighbor',saved,false),true);assert.deepEqual(saved,before);
});
test('the saved root preserves both fact and manuscript portal requirements',()=>{
 for(const [facts,pages,expected]of [[{},[],false],[{lockedFact:true},[],false],[{},['coastal_port'],false],[{lockedFact:true},['coastal_port'],true]]){
  const state=structuredClone(saved);state.opening.facts=facts;state.oasisJourney.campaign.pages=pages;
  const before=structuredClone(state);assert.equal(access.nativeRuntimeEditionCanEnter(graph,'locked',state,false),expected);assert.deepEqual(state,before);
 }
});
test('unknown saved roots and absent destinations never grant normal or demo access',()=>{
 const state=structuredClone(saved);state.opening.map='absent';
 assert.equal(access.nativeRuntimeEditionCanEnter(graph,'neighbor',state,false),false);
 assert.equal(access.nativeRuntimeEditionCanEnter(graph,'absent',state,false),false);
 assert.equal(access.nativeRuntimeEditionCanEnter(graph,'absent',state,true),false);
});
test('the bedroom and its original unassigned-profile boundary remain unchanged',()=>{
 const state={opening:{map:'bedroom',facts:{}},oasisJourney:{campaign:{pages:[]}}};
 assert.equal(access.nativeRuntimeEditionCanEnter(graph,'bedroom',state,false),true);
 assert.equal(access.nativeRuntimeEditionCanEnter(graph,'downstairs',state,false),false);
 state.opening.profile='reader';assert.equal(access.nativeRuntimeEditionCanEnter(graph,'downstairs',state,false),true);
 assert.equal(access.nativeRuntimeEditionCanEnter(graph,'village',state,false),false);
 state.opening.facts.errand=true;assert.equal(access.nativeRuntimeEditionCanEnter(graph,'village',state,false),true);
});
test('original demo access bypasses known destinations without touching normal evidence',()=>{
 const before=structuredClone(saved);for(const id of Object.keys(graph.maps))assert.equal(access.nativeRuntimeEditionCanEnter(graph,id,saved,true),true);assert.deepEqual(saved,before);
});
test('cyclic portal routes terminate and keep each original portal requirement',()=>{
 const loop={maps:{bedroom:{portals:[]},saved:{portals:[{warp:{to:'neighbor'}}]},neighbor:{portals:[{warp:{to:'saved'}},{gate:'lockedFact',warp:{to:'locked'}}]},locked:{portals:[]}}};
 assert.equal(access.nativeRuntimeEditionCanEnter(loop,'neighbor',saved,false),true);
 assert.equal(access.nativeRuntimeEditionCanEnter(loop,'locked',saved,false),false);
});

