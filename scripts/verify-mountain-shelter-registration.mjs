// Current registration evidence, distinct from played journeys and human approval.
import assert from 'node:assert/strict';
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {OPENING_PLACEMENTS as places,getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {WORDS} from '../src/data/opening/learning.js';
import {NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS} from '../src/data/oasis/districtTrials.js';
import {MOUNTAIN_SHELTER_WORDS,MOUNTAIN_SHELTER_DISTRICT} from '../src/data/oasis/mountainShelterCurriculum.js';
import {MOUNTAIN_SHELTER_LINES} from '../src/data/oasis/mountainShelterLines.js';
import {MOUNTAIN_SHELTER_IDS,MOUNTAIN_SHELTER_ART} from '../src/data/oasis/mountainShelterPlaces.js';
import {mountainShelterDemoMoment,mountainShelterDemoPose,MOUNTAIN_SHELTER_DEMO_MOMENTS} from '../src/data/oasis/mountainShelterDemo.js';
import {freshOasisJourney} from '../src/data/oasis/journey.js';
import {mountainShelterConstruction} from './mountain-shelter-construction.mjs';
const root='.local/complete-game-evidence',base='210d8085503bb8243d404702093cedbfc456e22f',sha=b=>createHash('sha256').update(b).digest('hex');
async function priorModule(path){
 const source=execFileSync('git',['show',base+':'+path],{encoding:'utf8'}),url=pathToFileURL(process.cwd()+'/'+path);
 const absolute=source.replace(/from (['"])(\.{1,2}\/[^'"]+)\1/g,(_,q,p)=>'from '+q+new URL(p,url).href+q);
 return import('data:text/javascript;base64,'+Buffer.from(absolute).toString('base64'));
}
const old=(await priorModule('src/data/opening/placements.js')).OPENING_PLACEMENTS;
const previousWords=(await priorModule('src/data/oasis/roadCurriculum.js')).NATIVE_WORDS;
const previousTrials=(await priorModule('src/data/oasis/districtTrials.js')).NATIVE_TRIALS;
assert.equal(Object.keys(old.maps).length,212);assert.equal(Object.keys(previousWords).length,478);
for(const[id,map]of Object.entries(old.maps)){
 const current=structuredClone(places.maps[id]);
 if(id==='weatherridge')current.interactions=current.interactions.filter(t=>t.id!=='weather-ridge-shelter-path');
 assert.deepEqual(current,map,'Preserve previous place '+id);
}
assert.deepEqual(places.peopleRows.slice(0,old.peopleRows.length),old.peopleRows);
for(const[id,word]of Object.entries(previousWords))assert.deepEqual(WORDS[id],word,'Preserve previous word '+id);
for(const[id,trial]of Object.entries(previousTrials))assert.deepEqual(NATIVE_TRIALS[id],trial,'Preserve previous trial '+id);
for(const[id,word]of Object.entries(MOUNTAIN_SHELTER_WORDS)){assert(!previousWords[id]);assert.deepEqual(WORDS[id],word);}
assert.equal(Object.keys(places.maps).length,218);assert.equal(places.peopleRows.length,204);assert.equal(Object.keys(WORDS).length,504);
assert.equal(Object.keys(NATIVE_TRIALS).length,40);assert.equal(NATIVE_TRIALS.mountainShelter.strong,.97);
assert.deepEqual(NATIVE_TRIALS.mountainShelter.words,MOUNTAIN_SHELTER_DISTRICT.words);assert(!NATIVE_TRIALS.mountainShelter.page);
assert.deepEqual(NATIVE_TRIAL_MOMENTS.mountainShelter,{id:'shelterbasimcoordinator',activity:'shelter-trial',map:'sheltercourt',trial:true});
const gate=places.maps.weatherridge.interactions.find(t=>t.id==='weather-ridge-shelter-path');
assert.deepEqual(gate.requires,['mountainWeatherPassed','mountainHearthPassed','mountainHealerPassed','mountainArrivalPassed','campMasterPassed']);assert.equal(gate.requiresMasterPage,'bedouin_camp');
assert(!openingBlocked(places.maps.weatherridge,gate.x,gate.y));assert(!openingBlocked(places.maps.sheltercourt,gate.warp.x,gate.warp.y));
assert.equal(places.maps.weatherridge.interactions.find(t=>t.id==='weather-ridge-lookout-path').warp.to,'weatherlookout');
let chapters=0;
for(const variant of ['sami-quiet','rana-quiet'])for(const order of ['cloth-first','carpentry-first'])for(const id of Object.keys(MOUNTAIN_SHELTER_DEMO_MOMENTS)){
 const journey=freshOasisJourney();journey.mountainShelter=mountainShelterDemoMoment(id,variant,order);const pose=mountainShelterDemoPose(id,variant,order),map=getOpeningMap(pose.map,{},null,undefined,journey);
 assert(!openingBlocked(map,pose.position.x,pose.position.y),'Safe projected chapter '+id);chapters++;
}
const audio=JSON.parse(await readFile('src/data/opening/mountainShelterAudioModels.json')),lines={...MOUNTAIN_SHELTER_WORDS,...MOUNTAIN_SHELTER_LINES};
assert.equal(Object.keys(audio).length,111);assert.deepEqual(Object.keys(audio).sort(),Object.keys(lines).sort());
for(const[id,clip]of Object.entries(audio)){assert.equal(clip.ar,lines[id].ar);assert.equal(clip.nativeHumanRecording,false);assert.equal(clip.review,'pending-native-review');assert.equal(sha(await readFile('public/assets/opening/audio/'+clip.file)),clip.sha256);}
async function protectedMedia(){
 const result={};async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=dir+'/'+e.name;if(e.isDirectory())await walk(p);else if(!['public/assets/opening/placements.json','public/assets/opening/CREDITS.txt','public/assets/opening/people.png'].includes(p))result[p]=sha(await readFile(p));}}
 await walk('public/assets/opening');await walk('docs/review-tool/data');await walk('docs/reference-library/data');return result;
}
const snapshot=root+'/mountain-shelter-registration-protected.json';
if(process.argv.includes('--capture')){
 await writeFile(snapshot,JSON.stringify({base,media:await protectedMedia(),people:Buffer.from(await readFile('public/assets/opening/people.png')).toString('base64')})+'\n');
 console.log(JSON.stringify({captured:true,preservedPlaces:212,preservedWords:478,chapters}));
}else{
 const protectedBefore=JSON.parse(await readFile(snapshot)),changed=[];
 for(const[p,hash]of Object.entries(protectedBefore.media))if(sha(await readFile(p))!==hash)changed.push(p);
 assert.deepEqual(changed,[]);
 for(const id of Object.keys(MOUNTAIN_SHELTER_ART))assert((await readFile('public/assets/opening/'+id+'.png')).length>0);
 for(const id of Object.keys(MOUNTAIN_SHELTER_IDS))assert((await readFile('public/assets/opening/ground-'+id+'.png')).length>0);
 const report={base,preservedPlaces:212,preservedDefinitions:478,preservedCastPrefix:198,registeredPlaces:218,registeredDefinitions:504,registeredCastRows:204,trialContracts:40,developmentClips:111,ownerDemoChapters:chapters,constructionChecks:mountainShelterConstruction().constructionChecks,protectedFiles:Object.keys(protectedBefore.media).length,protectedChanged:changed,normalBrowserJourneys:0,publicBrowserJourneys:0,nativeReview:'pending',ownerReview:'pending',releaseReady:false};
 await writeFile(root+'/mountain-shelter-registration.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
}
