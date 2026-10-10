import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainShelterConstruction} from './mountain-shelter-construction.mjs';
import {exerciseMountainShelterWork} from './mountain-shelter-work-exercise.mjs';
import {readCompletedNormalCheckpoint,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {projectMountainShelterMap} from '../src/data/oasis/mountainShelterProjection.js';
import {shelterBlocked} from '../src/data/oasis/mountainShelterWork.js';
import {WORDS} from '../src/data/opening/learning.js';
import {MOUNTAIN_SHELTER_WORDS,MOUNTAIN_SHELTER_DISTRICT,MOUNTAIN_SHELTER_REGIONAL_WORDS} from '../src/data/oasis/mountainShelterCurriculum.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=mountainShelterConstruction(),branches=[],states={...base.states};
for(const profile of ['reader','letters','beginner'])for(const variant of ['sami-quiet','rana-quiet'])for(const order of ['cloth-first','carpentry-first']){
 const bytes=await readCompletedNormalCheckpoint('mountain-weather',profile),prior=JSON.parse(bytes);assert(prior.opening.facts.mountainWeatherPassed&&prior.oasisJourney.mountainWeather.reported&&prior.opening.facts.campMasterPassed);assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,478);assert.equal(prior.opening.trialHistory.length,18);assert.equal(prior.oasisJourney.campaign.pages.length,5);
 const result=exerciseMountainShelterWork(prior,{variant,order});
 for(const snap of result.snapshots){
  const maps=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,projectMountainShelterMap(map,snap.work,base.data.maps)]));
  for(const id of ['shelterrahatclothmaker','shelterimadcarpenter'])assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id===id)).length,1,'One body per worker');
  const images=Object.values(maps).flatMap(m=>m.sprites),people=Object.values(maps).flatMap(m=>m.people);
  for(const output of ['curtain','cover','bench','shelf']){
   const carry='shelter-held-'+({bench:'bench-top',shelf:'shelf-top'}[output]||output);
   const owners=images.filter(p=>p.workOutput===output).length+images.filter(p=>p.workContents?.includes(output)).length+people.filter(p=>p.carryAsset===carry).length;
   assert.equal(owners,Number(['bench','carried','quiet-bay','dry-bay'].includes(snap.ledger[output])),output+' has one finished owner');
  }
  assert.equal(images.filter(p=>p.objectId==='shelter-store-old-card').length,1,'Old assignment is retained');
  const corrected=images.filter(p=>p.objectId==='shelter-store-corrected-card').length;assert.equal(corrected,Number(snap.work.assignmentsCorrected));
  for(const[map,baseMap]of Object.entries(base.data.maps)){assert.deepEqual(maps[map].collision,baseMap.collision);assert.deepEqual(maps[map].supports,baseMap.supports);}
  if(profile==='reader'&&variant==='sami-quiet'&&order==='cloth-first'&&(['sew-curtain-working','sew-cover-working','fit-bench-working','fit-shelf-working','install-curtain-working','install-cover-working','place-bench-working','place-shelf-working','await-checks','await-correction','reported'].includes(snap.label)||/^(curtain|cover|bench|shelf)-(up|down|left|right)$/.test(snap.label))){
   const role=/^(bench|shelf)-/.test(snap.label)||/^(fit|place)-/.test(snap.label)?'carpentry':'cloth',a=snap.work.actors[role],map=maps[a.map];let player;
   for(const[dx,dy]of[[-2,0],[2,0],[0,2],[0,-2]]){const p={x:a.x+dx,y:a.y+dy,dir:'up'};if(!shelterBlocked(a.map,p.x,p.y)&&!map.people.some(n=>n.x===p.x&&n.y===p.y)){player=p;break;}}assert(player);
   states[snap.label]={map,player,sourceWorkOnly:true,renderPlayerApproachFixture:true,evidence:result.sourceFixtures};
   if(['await-checks','reported'].includes(snap.label))for(const id of ['shelterlane','sheltercovered'])states[snap.label+'-'+id]={map:maps[id],player:base.states[id].player,sourceWorkOnly:true,evidence:result.sourceFixtures};
  }
 }
 const actualCarryDirections=Object.fromEntries(['curtain','cover','bench','shelf'].map(output=>[output,['up','down','left','right'].filter(dir=>result.snapshots.some(s=>s.label===output+'-'+dir))]));
 for(const dirs of Object.values(actualCarryDirections))assert(dirs.length,'Actual finished carry');
 branches.push({profile,variant,order,actualPredecessorPath:normalCheckpointPath('mountain-weather',profile),actualPredecessorSha256:sha(bytes),priorTaught:478,priorTrials:18,pages:5,events:result.events,snapshots:result.snapshots,restores:result.restores,ticks:result.ticks,actualCarryDirections,earlierLeavesWordsLettersTrialsAndFactsUnchanged:true,conservedMaterialsAndFourOutputs:true,heldPanelAndPausedClockExact:true,oldAssignmentAndCorrectionRetained:true,noLearningOrPageConsequence:true,fixtures:result.sourceFixtures});
}
assert.equal(Object.keys(MOUNTAIN_SHELTER_WORDS).length,26);assert.equal(MOUNTAIN_SHELTER_DISTRICT.words.length,20);for(const id of MOUNTAIN_SHELTER_REGIONAL_WORDS)assert(WORDS[id]||MOUNTAIN_SHELTER_WORDS[id]);for(const id of Object.keys(MOUNTAIN_SHELTER_WORDS))assert(!WORDS[id]);
const paths=['src/data/oasis/mountainShelterPlaces.js','src/data/oasis/mountainShelterWork.js','src/data/oasis/mountainShelterWorkCommands.js','src/data/oasis/mountainShelterProjection.js','src/data/oasis/mountainShelterCurriculum.js','src/game/systems/MountainShelterWorkers.js','src/game/systems/NativeGridWalker.js','scripts/mountain-shelter-construction.mjs','scripts/mountain-shelter-work-exercise.mjs','scripts/verify-mountain-shelter-work.mjs','scripts/build-mountain-shelter-assets.py','scripts/study-mountain-shelter.py','docs/complete-game/mountain-shelter-content-draft.json'],sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
console.log(JSON.stringify({...base,states,workEvidence:{branches,sourceHashes,newSourceDefinitions:26,districtCoreWords:20,regionalStudyWords:MOUNTAIN_SHELTER_REGIONAL_WORDS.length,normalBrowserJourneys:0,publicBrowserJourneys:0,mainSaveCodecRegistration:false,releaseReady:false}}));
