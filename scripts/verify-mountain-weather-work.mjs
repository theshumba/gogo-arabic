import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainWeatherConstruction} from './mountain-weather-construction.mjs';
import {exerciseMountainWeatherWork} from './mountain-weather-work-exercise.mjs';
import {readCompletedNormalCheckpoint,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {projectMountainWeatherMap} from '../src/data/oasis/mountainWeatherProjection.js';
import {weatherBlocked} from '../src/data/oasis/mountainWeatherWork.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=mountainWeatherConstruction(),branches=[],states={...base.states};
for(const profile of ['reader','letters','beginner'])for(const variant of ['east-wet','west-wet'])for(const order of ['messenger-first','observer-first']){
 const bytes=await readCompletedNormalCheckpoint('mountain-hearth',profile),prior=JSON.parse(bytes);assert(prior.opening.facts.mountainHearthPassed&&prior.oasisJourney.mountainHearth.reported&&prior.opening.facts.campMasterPassed);assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,466);assert.equal(prior.opening.trialHistory.length,17);assert.equal(prior.oasisJourney.campaign.pages.length,5);
 const result=exerciseMountainWeatherWork(prior,{variant,order});
 for(const snap of result.snapshots){
  const maps=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,projectMountainWeatherMap(map,snap.work,base.data.maps)]));
  for(const id of ['weatherlamiatools','weatherazizobserver','weatherbushramessenger'])assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id===id)).length,1);
  const images=Object.values(maps).flatMap(m=>m.sprites),people=Object.values(maps).flatMap(m=>m.people);
  assert.equal(images.filter(p=>['weather-vessel-west-card','weather-vessel-east-card'].includes(p.objectId)).length+people.filter(p=>p.carryAsset?.startsWith('weather-held-vessel')).length,2,'Both vessels remain unique');
  for(const side of ['west','east'])assert.equal(images.filter(p=>p.objectId==='weather-lookout-'+side+'-note-card'||p.objectId==='weather-relay-'+side+'-note-card').length+people.filter(p=>p.carryAsset==='weather-held-'+side+'-note').length,Number(snap.ledger[side+'Written']),side+' note provenance');
  assert.equal(images.filter(p=>['weather-ridge-old-card','weather-record-old-card'].includes(p.objectId)).length,2,'Older account remains on both supports');
  if(profile==='reader'&&variant==='east-wet'&&order==='messenger-first'&&(['read-west-vessel-working','read-east-vessel-working','inspect-west-working','inspect-east-working','record-west-working','record-east-working','deliver-west-note-working','deliver-east-note-working','delivered-1','delivered-2','reported'].includes(snap.label)||snap.label.startsWith('vessel-')||snap.label.startsWith('note-'))){
   const role=snap.label.startsWith('note-')||snap.label.startsWith('deliver')?'messenger':snap.label.startsWith('vessel-')||snap.label.startsWith('read-')?'tools':'observer',a=snap.work.actors[role],map=maps[a.map];let player;
   for(const[dx,dy]of[[-2,0],[2,0],[0,2],[0,-2]]){const p={x:a.x+dx,y:a.y+dy,dir:'up'};if(!weatherBlocked(a.map,p.x,p.y)&&!map.people.some(n=>n.x===p.x&&n.y===p.y)){player=p;break;}}assert(player);
   states[snap.label]={map,player,sourceWorkOnly:true,renderPlayerApproachFixture:true,evidence:result.sourceFixtures};
  }
 }
 branches.push({profile,variant,order,actualPredecessorPath:normalCheckpointPath('mountain-hearth',profile),actualPredecessorSha256:sha(bytes),priorTaught:466,priorTrials:17,pages:5,events:result.events,snapshots:result.snapshots,restores:result.restores,ticks:result.ticks,earlierLeavesWordsLettersTrialsAndFactsUnchanged:true,conservedVesselsAndTwoNotes:true,heldPanelAndPausedClockExact:true,oldRecordAndCorrectionRetained:true,noLearningOrPageConsequence:true,fixtures:result.sourceFixtures});
}
const paths=['src/data/oasis/mountainWeatherPlaces.js','src/data/oasis/mountainWeatherWork.js','src/data/oasis/mountainWeatherWorkCommands.js','src/data/oasis/mountainWeatherProjection.js','src/game/systems/MountainWeatherWorkers.js','src/game/systems/NativeGridWalker.js','scripts/mountain-weather-construction.mjs','scripts/mountain-weather-work-exercise.mjs','scripts/verify-mountain-weather-work.mjs','scripts/build-mountain-weather-assets.py','scripts/study-mountain-weather.py'],sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
console.log(JSON.stringify({...base,states,workEvidence:{branches,sourceHashes,normalBrowserJourneys:0,publicBrowserJourneys:0,mainSaveCodecRegistration:false,releaseReady:false}}));
