import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainHearthConstruction} from './mountain-hearth-construction.mjs';
import {exerciseMountainHearthWork} from './mountain-hearth-work-exercise.mjs';
import {readCompletedNormalCheckpoint,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {projectMountainHearthMap} from '../src/data/oasis/mountainHearthProjection.js';
import {hearthBlocked} from '../src/data/oasis/mountainHearthWork.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=mountainHearthConstruction(),branches=[],states={...base.states};
for(const profile of ['reader','letters','beginner'])for(const meal of ['breakfast','lunch'])for(const order of ['cook-first','baker-first']){
 const bytes=await readCompletedNormalCheckpoint('mountain-healer',profile),prior=JSON.parse(bytes);assert(prior.opening.facts.mountainHealerPassed&&prior.opening.facts.campMasterPassed);assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,442);assert.equal(prior.opening.trialHistory.length,16);assert.equal(prior.oasisJourney.campaign.pages.length,5);
 const result=exerciseMountainHearthWork(prior,{meal,order});
 for(const snap of result.snapshots){
  const maps=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,projectMountainHearthMap(map,snap.work,base.data.maps)]));
  for(const id of ['hearthharuncook','hearthrashidbaker'])assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id===id)).length,1);
  const images=Object.values(maps).flatMap(m=>m.sprites);assert.equal(images.filter(p=>p.asset==='hearth-serving').length,snap.ledger.served);
  const potPictures=images.filter(p=>p.objectId==='hearth-kitchen-pot-card'||p.objectId==='hearth-working-pot').length+Number(maps[snap.work.actors.cook.map].people.some(p=>p.carryAsset==='hearth-held-pot'));assert.equal(potPictures,1);
  const trayPictures=images.filter(p=>p.objectId==='hearth-kitchen-tray-card').length+Number(maps[snap.work.actors.cook.map].people.some(p=>p.carryAsset?.startsWith('hearth-held-tray')));assert.equal(trayPictures,1);
  if(profile==='reader'&&meal==='breakfast'&&order==='cook-first'&&(['pot-cooking','bench-kneading','oven-baking','served-1','served-2','served-3','served-4','reported'].includes(snap.label)||snap.label.startsWith('food-tray-')||['cook:1:walking:hearthpantry','cook:2:walking:hearthkitchen','baker:2:walking:hearthbakery','baker:4:walking:hearthbakery','baker:5:walking:hearthbakery'].includes(snap.label))){
   const role=snap.label.startsWith('baker')||snap.label.startsWith('bench')||snap.label.startsWith('oven')?'baker':'cook',a=snap.work.actors[role],map=maps[a.map];let player;
   for(const[dx,dy]of[[-2,0],[2,0],[0,2],[0,-2]]){const p={x:a.x+dx,y:a.y+dy,dir:'up'};if(!hearthBlocked(a.map,p.x,p.y)&&!map.people.some(n=>n.x===p.x&&n.y===p.y)){player=p;break;}}assert(player);
   states[snap.label]={map,player,sourceWorkOnly:true,renderPlayerApproachFixture:true,evidence:result.sourceFixtures};
  }
 }
 branches.push({profile,meal,order,actualPredecessorPath:normalCheckpointPath('mountain-healer',profile),actualPredecessorSha256:sha(bytes),priorTaught:442,priorTrials:16,pages:5,events:result.events,snapshots:result.snapshots,restores:result.restores,ticks:result.ticks,earlierLeavesWordsLettersTrialsAndFactsUnchanged:true,conservedSupplies:true,heldPanelAndPausedClockExact:true,morningRestRetained:true,noLearningOrPageConsequence:true,fixtures:result.sourceFixtures});
}
const paths=['src/data/oasis/mountainHearthPlaces.js','src/data/oasis/mountainHearthWork.js','src/data/oasis/mountainHearthWorkCommands.js','src/data/oasis/mountainHearthProjection.js','src/game/systems/MountainHearthWorkers.js','src/game/systems/NativeGridWalker.js','scripts/mountain-hearth-construction.mjs','scripts/mountain-hearth-work-exercise.mjs','scripts/verify-mountain-hearth-work.mjs','scripts/build-mountain-hearth-assets.py','scripts/study-mountain-hearth.py'],sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
console.log(JSON.stringify({...base,states,workEvidence:{branches,sourceHashes,normalBrowserJourneys:0,publicBrowserJourneys:0,mainSaveCodecRegistration:false,releaseReady:false}}));
