// Read current shared interfaces and write guarded private candidates only.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {transform} from 'esbuild';
import {coastalBoatyardAudioOverlay,COASTAL_BOATYARD_AUDIO_REUSES} from '../src/data/oasis/coastalBoatyardAudio.js';

const out='.local/complete-game-evidence/coastalBoatyard-player-registration';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex'),files=new Map();
async function edit(file,before,after){
 if(!files.has(file)){const text=await fs.readFile(file,'utf8');files.set(file,{file,beforeSHA256:sha(text),text,edits:[]});}
 const row=files.get(file);assert.equal(row.text.split(before).length-1,1,'One current source anchor: '+file+' '+before.slice(0,80));
 row.text=row.text.replace(before,after);row.edits.push({before,after});
}
async function prepend(file,imports){const text=files.get(file)?.text??await fs.readFile(file,'utf8'),anchor=text.split('\n')[0]+'\n';await edit(file,anchor,imports+anchor);}
const oldAudio={};
for(const name of ['audioModels','mountainHealerAudioModels','mountainHearthAudioModels','mountainWeatherAudioModels','mountainShelterAudioModels','mountainPassAudioModels','coastalArrivalAudioModels'])Object.assign(oldAudio,JSON.parse(await fs.readFile('src/data/opening/'+name+'.json','utf8')));
assert.equal(Object.keys(oldAudio).length,1816);
const manifest=JSON.parse(await fs.readFile('.local/coastalBoatyard/audio/manifest.json','utf8'));
const guardedOverlay=coastalBoatyardAudioOverlay(oldAudio,manifest),newAudio={},boundClips={},copies=[];
for(const [id,clip]of Object.entries(manifest.clips)){
 const canonical=COASTAL_BOATYARD_AUDIO_REUSES[id]||id;
 const src=path.resolve('.local/coastalBoatyard/audio',clip.file),bytes=await fs.readFile(src);assert.equal(sha(bytes),clip.sha256,id);
 const file=COASTAL_BOATYARD_AUDIO_REUSES[id]?oldAudio[canonical].file:'coastal-boatyard-'+id+'.wav';
 const row={file,ar:clip.ar,en:clip.en,source:clip.source,sha256:clip.sha256,seconds:clip.seconds,canonicalAudioId:canonical,generatedForBoatyard:clip.generatedForBoatyard,voice:clip.voice,nativeHumanRecording:false,review:'pending-native-review',...(COASTAL_BOATYARD_AUDIO_REUSES[id]?{reusedFrom:'registered:'+canonical,reusedSource:clip.reusedSource}:{})};
 boundClips[id]=row;
 if(COASTAL_BOATYARD_AUDIO_REUSES[id])assert.equal(sha(await fs.readFile('public/assets/opening/audio/'+file)),clip.sha256,canonical);
 else{newAudio[id]=row;copies.push({id,source:src,destination:'public/assets/opening/audio/'+file,sha256:clip.sha256});}
}
assert.equal(Object.keys(newAudio).length,73);assert.equal(copies.length,73);assert.equal(Object.keys(guardedOverlay.overlay).length,1889);
await fs.mkdir(out,{recursive:true});
await fs.writeFile(out+'/coastalBoatyardAudioModels.json',JSON.stringify(newAudio,null,2)+'\n');
await fs.writeFile(out+'/coastalBoatyardAudioBindings.json',JSON.stringify({clips:boundClips,nativeHumanRecording:false,review:'pending-native-review',releaseReady:false},null,2)+'\n');

const journey='src/data/oasis/journey.js';
await prepend(journey,"import {freshCoastalBoatyard,validateCoastalBoatyard} from './coastalBoatyard.js';\n");
await edit(journey,'mountainScholar:freshMountainScholar(), coastalArrival:','coastalBoatyard:freshCoastalBoatyard(), mountainScholar:freshMountainScholar(), coastalArrival:');
await edit(journey,'mountainScholar:validateMountainScholar(value.mountainScholar), coastalArrival:','coastalBoatyard:validateCoastalBoatyard(value.coastalBoatyard,{demo}), mountainScholar:validateMountainScholar(value.mountainScholar), coastalArrival:');
const curriculum='src/data/oasis/roadCurriculum.js';
await prepend(curriculum,"import {COASTAL_BOATYARD_WORDS} from './coastalBoatyardWords.js';\nimport {coastalBoatyardTeachingDefinition} from './coastalBoatyardTeaching.js';\n");
await edit(curriculum,'export const NATIVE_WORDS = {','export const NATIVE_WORDS = { ...Object.fromEntries(Object.entries(COASTAL_BOATYARD_WORDS).map(([id,word])=>[id,coastalBoatyardTeachingDefinition(id,word)])),');
const trials='src/data/oasis/districtTrials.js';
await prepend(trials,"import {COASTAL_BOATYARD_TRIAL} from './coastalBoatyardReadiness.js';\n");
await edit(trials,'export const NATIVE_TRIALS = {','export const NATIVE_TRIALS = {\n  coastalBoatyard:COASTAL_BOATYARD_TRIAL,');
await edit(trials,'export const NATIVE_TRIAL_MOMENTS = {',"export const NATIVE_TRIAL_MOMENTS = {\n  coastalBoatyard:{id:'coastalBoatyardMarwan',activity:'coastal-boatyard-trial',map:'coastalBoatyardLaunch',trial:true},");
const audio='src/services/openingAudio.js';
await prepend(audio,"import coastalBoatyardManifest from '../data/opening/coastalBoatyardAudioModels.json' with { type: 'json' };\nimport {COASTAL_BOATYARD_AUDIO_REUSES} from '../data/oasis/coastalBoatyardAudio.js';\n");
await edit(audio,'...passManifest,...coastalArrivalManifest};','...passManifest,...coastalArrivalManifest,...coastalBoatyardManifest};');
await edit(audio,"if(id==='caUnderstood')id='mhUnderstood';","if(id==='caUnderstood')id='mhUnderstood';\n      if(COASTAL_BOATYARD_AUDIO_REUSES[id])id=COASTAL_BOATYARD_AUDIO_REUSES[id];");

const placements='src/data/opening/placements.js';
await prepend(placements,"import {COASTAL_BOATYARD_IDS,COASTAL_BOATYARD_CAST} from '../oasis/coastalBoatyardPlaces.js';\nimport {COASTAL_BOATYARD_ART} from '../oasis/coastalBoatyardArt.js';\nimport {COASTAL_BOATYARD_WORD_ART} from '../oasis/coastalBoatyardTeaching.js';\nimport {coastalBoatyardConnectedPlayerSpaces} from '../oasis/coastalBoatyardPlayerActivities.js';\nimport {coastalBoatyardCradleSupport} from '../oasis/coastalBoatyardProjection.js';\nimport {projectCoastalBoatyardMap} from '../oasis/coastalBoatyardRegisteredProjection.js';\n");
await edit(placements,'const mapIds = {','const mapIds = {\n  ...COASTAL_BOATYARD_IDS,');
await edit(placements,'const peopleRows = [...atlas.people.rows, ...Object.keys(castKeys)];','Object.assign(castKeys,Object.fromEntries(COASTAL_BOATYARD_CAST.map(([id,,key])=>[id,key])));\nconst peopleRows = [...atlas.people.rows, ...Object.keys(castKeys)];');
await edit(placements,'const people = {','const people = { ...Object.fromEntries(COASTAL_BOATYARD_CAST.map(([id,name])=>[id,{name,look:id}])),');
await edit(placements,'  const assets = {','  const assets = { ...COASTAL_BOATYARD_ART, ...COASTAL_BOATYARD_WORD_ART,');
await edit(placements,'coastalArrivalConnectedInitialSpaces(), extra.spaces || {});','coastalArrivalConnectedInitialSpaces(), coastalBoatyardConnectedPlayerSpaces(), extra.spaces || {});');
await edit(placements,"composition: COASTAL_ARRIVAL_IDS[id] ?","composition: COASTAL_BOATYARD_IDS[id] ? 'original-native-supported-dry-hull-finite-repairs-and-retained-cloth-correction; pending-owner-review' : COASTAL_ARRIVAL_IDS[id] ?");
await edit(placements,"  return { version: 1, source:","  for(const [id,map]of Object.entries(maps))if(COASTAL_BOATYARD_IDS[id])maps[id]=coastalBoatyardCradleSupport(map);\n  return { version: 1, source:");
await edit(placements,'  if(COASTAL_ARRIVAL_IDS[id])return projectCoastalArrivalMap(',"  if(COASTAL_BOATYARD_IDS[id])return projectCoastalBoatyardMap(source,journey.coastalBoatyard||freshOasisJourney().coastalBoatyard);\n  if(COASTAL_ARRIVAL_IDS[id])return projectCoastalArrivalMap(");

const proposals=[];
for(const row of files.values()){
 await transform(row.text,{loader:'js',format:'esm',target:'esnext'});
 const candidate=out+'/candidates/'+row.file;await fs.mkdir(path.dirname(candidate),{recursive:true});await fs.writeFile(candidate,row.text);
 assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
 proposals.push({file:row.file,beforeSHA256:row.beforeSHA256,afterSHA256:sha(row.text),candidate,edits:row.edits});
}
const receipt={sourceOnly:true,applied:false,files:proposals,existingAudioRows:1816,appendAudioRows:73,exactReusedBindings:3,newAliasRows:0,copies,bindings:out+'/coastalBoatyardAudioBindings.json',actualArrivalParents:0,actualBoatyardJourneys:0,sharedWrites:0,productionWrites:0,remainingIntegration:['Actual scene/store/components/demo/letter memory','Reusable production art/cast/ground generators and exact private pixel proof','Genuine completed Arrival normal/public predecessors','All normal/public journeys and human review'],releaseReady:false};
await fs.writeFile(out+'/shared-proposals.json',JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({guardedCandidates:proposals.length,newClips:73,reuses:3,existingRows:1816,applied:false,sharedWrites:0}));
