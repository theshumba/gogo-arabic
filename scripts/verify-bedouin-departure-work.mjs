import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {departureConstruction} from './bedouin-departure-construction.mjs';
import {exerciseDepartureWork} from './bedouin-departure-work-exercise.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {projectBedouinDepartureMap,departureCarry} from '../src/data/oasis/bedouinDepartureProjection.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=departureConstruction(),states={},branches=[];
for(const profile of ['reader','letters','beginner'])for(const order of ['blue','green']){
 const bytes=await readCompletedNormalCheckpoint('bedouin-stars',profile),prior=JSON.parse(bytes),result=exerciseDepartureWork(prior,order);
 assert(prior.opening.facts.campStarsPassed&&prior.oasisJourney.campStars.work.reported);assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,393);assert.equal(prior.opening.trialHistory.length,12);assert.equal(prior.oasisJourney.campaign.pages.length,4);
 for(const snapshot of result.snapshots){
  const maps=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,projectBedouinDepartureMap(map,snapshot.work,base.data.maps)]));
  assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id==='muradcompanion')).length,1);
  for(const key of ['blue','green']){
   const holders=snapshot.work.loads[key],props=Object.values(maps).flatMap(m=>m.sprites.filter(s=>s.objectId==='departure-'+key+'-bundle'));
   assert.equal(props.length,['player','companion'].includes(holders)?0:1,key+' finite bundle projection');
  }
  if(profile==='reader'){
   const playerCarry=departureCarry(snapshot.work,'player',snapshot.opening.position.dir);
   states[order+'-'+snapshot.label]={map:maps.packingroute,player:snapshot.opening.position,...(playerCarry.carryAsset?{playerCarry}:{}),sourceWorkOnly:true,evidence:result.sourceFixtures};
   if(snapshot.label==='both-carrying')for(const dir of ['down','left','right','up'])for(let frame=0;frame<4;frame++){
    const work=structuredClone(snapshot.work);work.companion.dir=dir;
    const map=projectBedouinDepartureMap(base.data.maps.packingroute,work,base.data.maps),npc=map.people.find(p=>p.id==='muradcompanion');
    Object.assign(npc,departureCarry(work,'companion',dir,frame));npc.frame+=frame;
    states[order+'-grip-'+dir+'-'+frame]={map,player:{...snapshot.opening.position,dir},playerWalkFrame:frame,playerCarry:departureCarry(work,'player',dir,frame),sourceWorkOnly:true,constructionGrip:true,evidence:'Static facing and grip frame at an actual source carrying checkpoint. No additional movement, work, audio or learning is inferred.'};
   }
  }
 }
 branches.push({profile,order,actualPredecessorSha256:sha(bytes),priorTaught:393,priorTrials:12,pages:4,elapsedSourceSimulationMs:result.elapsedMs,events:result.events,restores:result.restores,snapshots:result.snapshots,priorLeavesWordsTrialsAndFactsUnchanged:true,fixtures:result.sourceFixtures});
}
const paths=['src/data/oasis/bedouinDeparturePlaces.js','src/data/oasis/bedouinDepartureWork.js','src/data/oasis/bedouinDepartureWorkCommands.js','src/data/oasis/bedouinDepartureProjection.js','src/game/systems/BedouinDepartureCompanion.js','src/game/systems/NativeGridWalker.js','scripts/bedouin-departure-work-exercise.mjs','scripts/verify-bedouin-departure-work.mjs'],sourceHashes={};
for(const path of paths)sourceHashes[path]=sha(await fs.readFile(path));
console.log(JSON.stringify({...base,states:{...base.states,...states},workEvidence:{branches,sourceHashes,registeredMaps:182,registeredDefinitions:393,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false}}));
