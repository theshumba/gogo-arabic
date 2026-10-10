import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainPassConstruction} from './mountain-pass-construction.mjs';
import {exercisePassWork} from './mountain-pass-work-exercise.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {projectMountainPassMap} from '../src/data/oasis/mountainPassProjection.js';
const bytes=await readCompletedNormalCheckpoint('mountain-shelter','reader'),parent=JSON.parse(bytes);assert(parent.opening.facts.mountainShelterPassed&&parent.opening.facts.mountainWeatherPassed);assert.equal(parent.oasisJourney.campaign.pages.length,5);
const result=mountainPassConstruction(),branches=[];
for(const route of ['shelter-first','station-first'])for(const variant of ['wrong-time','wrong-need']){
 const branch=exercisePassWork(parent,route,variant);branches.push(branch);
 for(const snap of branch.snapshots){
  const map=projectMountainPassMap(result.data.maps[snap.work.guide.map],snap.work,result.data.maps);let p={x:snap.work.guide.x-1,y:snap.work.guide.y,dir:'right'};
  const {openingBlocked}=await import('../src/data/opening/placements.js');if(openingBlocked(map,p.x,p.y))p={x:snap.work.guide.x,y:snap.work.guide.y+1,dir:'up'};assert(!openingBlocked(map,p.x,p.y));
  const key=route+'-'+variant+'-'+snap.label;result.states[key]={map,player:p,constructionOnly:true,sourceWorkOnly:true};
  const carried=Object.values(result.data.maps).flatMap(m=>projectMountainPassMap(m,snap.work,result.data.maps).people).filter(p=>p.carryAsset==='pass-held-route-book');assert.equal(carried.length,1);
 }
}
const paths=['src/data/oasis/mountainPassPlaces.js','src/data/oasis/mountainPassWork.js','src/data/oasis/mountainPassWorkCommands.js','src/data/oasis/mountainPassProjection.js','src/game/systems/MountainPassGuide.js','src/game/systems/NativeGridWalker.js','scripts/mountain-pass-construction.mjs','scripts/mountain-pass-work-exercise.mjs','scripts/verify-mountain-pass-work.mjs'],sourceHashes={};for(const p of paths)sourceHashes[p]=createHash('sha256').update(await fs.readFile(p)).digest('hex');
result.workEvidence={branches,sourceHashes,actualShelterReaderParentSha256:createHash('sha256').update(bytes).digest('hex'),mainSaveCodecRegistration:false,normalBrowserJourneys:0,publicBrowserJourneys:0};
const out='.local/complete-game-evidence/mountain-pass-work';await fs.mkdir(out,{recursive:true});await fs.writeFile(out+'/result.json',JSON.stringify(result));await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({branches:branches.length,events:branches.reduce((n,b)=>n+b.events.length,0),workLeafRestores:branches.reduce((n,b)=>n+b.restores.length,0),sourceStates:Object.keys(result.states).length,registeredNewPlaces:0,mainSaveCodec:false}));
