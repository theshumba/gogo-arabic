// Add current native Farmland connections to the authored full-game plan.
// Planned content and human review remain separate from these source proofs.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {OPENING_PLACEMENTS,getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {FARMLAND_WORLD_WORDS,FARMLAND_WORLD_FACTS} from '../src/data/oasis/farmlandWorldCurriculum.js';
import {farmlandScholarSourceHashes} from './farmland-scholar-evidence.mjs';
const path='docs/complete-game/route-plan.json',plan=JSON.parse(await fs.readFile(path,'utf8')),beforeCounts=structuredClone(plan.counts);
const maps=Object.values(OPENING_PLACEMENTS.maps).filter(m=>m.districtId.startsWith('farmland:')),ids=new Set(maps.map(m=>m.mapId)),plannedIds=new Set(plan.maps.map(m=>m.id));
assert.equal(maps.length,36);assert.equal(new Set(maps.map(m=>m.districtId)).size,6);assert(maps.every(m=>plannedIds.has(m.mapId)));assert.equal(FARMLAND_WORLD_WORDS.length,120);
const sourceHashes=await farmlandScholarSourceHashes(),profiles=['reader','letters','beginner'];
for(const profile of profiles){const proof=JSON.parse(await fs.readFile(`docs/complete-game/farmland-scholar-${profile}-evidence.json`,'utf8'));assert.deepEqual(proof.sourceHashes,sourceHashes);assert.deepEqual(proof.errors,[]);assert(proof.oneMasterPassAndFourthPage);assert.equal(proof.currentDelayedIndependentRecalls,120);assert.equal(proof.perfectTrialAnswers,120);}
const world=plan.worlds.find(w=>w.id==='farmland');assert(world);
Object.assign(world,{status:'native-connected-intermediate',nativePlaces:36,nativeDistinctPeople:new Set(maps.flatMap(m=>m.people.map(p=>p.id))).size,nativeMasterScholar:'Akram',nativeMasterWords:120,nativeManuscriptPage:4,normalProfiles:Object.fromEntries(profiles.map(p=>[p,'recorded'])),regionalStoryComplete:false,nextWorldNativeConnected:false,humanReview:'pending',releaseReady:false});
for(const map of plan.maps)if(ids.has(map.id))Object.assign(map,{status:'native-connected-intermediate',source:'src/data/opening/placements.js',sceneReview:'pending-owner-review',languageReview:'pending',releaseReady:false});
const nativeEdges=[];
for(const map of Object.values(OPENING_PLACEMENTS.maps))for(const item of map.interactions){const w=item.warp;if(!w)continue;const to=OPENING_PLACEMENTS.maps[w.to];if(!ids.has(map.mapId)&&!ids.has(to.mapId))continue;assert(!openingBlocked(getOpeningMap(w.to),w.x,w.y),`${item.id} has a clear arrival`);const onReturnPortal=to.interactions.some(t=>t.warp&&t.x===w.x&&t.y===w.y);
 const edge={from:map.mapId,to:to.mapId,kind:'native-door-or-path',portal:item.id,arrival:{x:w.x,y:w.y,dir:w.dir},safeEntry:onReturnPortal?'collision-clear; off-portal-correction-required':'shared-native-placement-validated',arrivalOnReturnPortal:onReturnPortal,source:'src/data/opening/placements.js',demoRequires:'built-and-safe'};
 if(item.requiresMasterPage)edge.nativePageRequired=item.requiresMasterPage;if(item.gate)edge.nativeFactRequired=item.gate;if(item.requires)edge.nativeFactsRequired=item.requires;nativeEdges.push(edge);
}
const edgePairs=new Set(nativeEdges.map(e=>e.from+'|'+e.to));plan.routes=plan.routes.filter(e=>!edgePairs.has(e.from+'|'+e.to)).concat(nativeEdges);
for(const edge of plan.routes)if(edge.from==='farmland'&&edge.to==='bedouin_camp')Object.assign(edge,{nativeConnected:false,status:'planned-native-destination-unbuilt'});
const master=plan.storyDependencies.find(n=>n.id==='farmland:master-scholar');assert(master);assert.equal(master.requires.length,6);
Object.assign(master,{status:'native-connected-intermediate',nativeScholar:'Akram',nativeTrial:'farmlandMaster',nativeFact:'farmlandMasterPassed',currentConnectedWords:120,nativeSource:'src/data/oasis/districtTrials.js',nativeCommands:'src/data/oasis/farmlandScholar.js',nativeLocation:'farmland:harvest:seed-library',nativePage:'farmland',pageRequires:{districtFacts:FARMLAND_WORLD_FACTS,earlierPage:'desert_marketplace',nearbyTargets:['akramfarmscholar','harvest-scholar-folio']},publicEvidence:'docs/complete-game/farmland-scholar-build-evidence.json',normalProfileEvidence:profiles.map(p=>`docs/complete-game/farmland-scholar-${p}-evidence.json`),regionalStoryComplete:false,nextWorldNativeConnected:false,humanReview:'pending',releaseReady:false});
for(const node of plan.storyDependencies)if(node.id==='farmland:village:trial')node.nextDistrictNativeConnected=true;else if(node.id==='farmland:water:trial')node.nextDistrictConnected=true;
assert.deepEqual(plan.counts,beforeCounts);assert.equal(plan.storyDependencies.filter(n=>n.id.endsWith(':master-scholar')).length,8);assert.equal(plan.storyDependencies.filter(n=>n.id.endsWith(':trial')).length,48);assert.equal(master.consequence.nextWorld,'bedouin_camp');
await fs.writeFile(path,JSON.stringify(plan,null,2)+'\n');console.log(JSON.stringify({nativePlaces:maps.length,nativePeople:world.nativeDistinctPeople,actualDirectedPortals:nativeEdges.length,arrivalCorrectionsRequired:nativeEdges.filter(e=>e.arrivalOnReturnPortal).map(e=>({portal:e.portal,to:e.to,arrival:e.arrival})),masterWords:120,page:4,nextWorldNativeConnected:false,plannedCountsPreserved:true,releaseReady:false}));
