// Source/asset registration, distinct from browser journeys, human review and learning.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {OPENING_PLACEMENTS as places,getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {WORDS} from '../src/data/opening/learning.js';
import {NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS} from '../src/data/oasis/districtTrials.js';
import {MOUNTAIN_PASS_WORDS,MOUNTAIN_PASS_DISTRICT} from '../src/data/oasis/mountainPassCurriculum.js';
import {MOUNTAIN_PASS_LINES} from '../src/data/oasis/mountainPassLines.js';
import {MOUNTAIN_PASS_IDS,MOUNTAIN_PASS_ART} from '../src/data/oasis/mountainPassPlaces.js';
import {mountainPassTeachingDefinition,MOUNTAIN_PASS_WORD_ART} from '../src/data/oasis/mountainPassTeaching.js';
import {mountainPassDemoMoment,mountainPassDemoPose,MOUNTAIN_PASS_DEMO_MOMENTS} from '../src/data/oasis/mountainPassDemo.js';
import {freshOasisJourney} from '../src/data/oasis/journey.js';
const root='.local/complete-game-evidence',before=JSON.parse(await fs.readFile(root+'/mountain-pass-player-before.json')),sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(Object.keys(before.places.maps).length,218);assert.equal(Object.keys(before.words).length,504);assert.equal(before.places.peopleRows.length,204);
for(const[id,map]of Object.entries(before.places.maps)){
 const current=places.maps[id];
 if(id!=='sheltercourt'){assert.deepEqual(current,map,'Keep earlier place '+id);continue;}
 for(const k of ['id','mapId','districtId','name','width','height','squarePx','floor','interior','supports','people','start','workplaces','review','variants'])assert.deepEqual(current[k],map[k],k);
 assert.deepEqual(current.interactions.filter(o=>o.id!=='shelter-court-pass-path'),map.interactions);
 assert.deepEqual(current.sprites.filter(o=>!o.boundary),map.sprites.filter(o=>!o.boundary));
 for(let y=0;y<map.height;y++)for(let x=0;x<map.width;x++)if(!(x>=92&&y>=35&&y<=51))assert.equal(current.ground[y][x],map.ground[y][x],`Old court ground ${x},${y}`);
 assert.deepEqual(current.interactions.find(o=>o.id==='shelter-court-lane-path'),map.interactions.find(o=>o.id==='shelter-court-lane-path'));
}
assert.deepEqual(places.peopleRows.slice(0,204),before.places.peopleRows);
for(const[id,w]of Object.entries(before.words))assert.deepEqual(WORDS[id],w,'Keep earlier definition '+id);
for(const[id,t]of Object.entries(before.trials))assert.deepEqual(NATIVE_TRIALS[id],t,'Keep earlier trial '+id);
for(const[id,t]of Object.entries(before.trialMoments))assert.deepEqual(NATIVE_TRIAL_MOMENTS[id],t,'Keep earlier trial moment '+id);
for(const[id,w]of Object.entries(MOUNTAIN_PASS_WORDS)){assert(!before.words[id]);assert.deepEqual(WORDS[id],mountainPassTeachingDefinition(id,w));}
assert.equal(Object.keys(places.maps).length,225);assert.equal(places.peopleRows.length,211);assert.equal(Object.keys(WORDS).length,543);assert.equal(Object.keys(NATIVE_TRIALS).length,42);
assert.equal(NATIVE_TRIALS.mountainPass.strong,.97);assert.deepEqual(NATIVE_TRIALS.mountainPass.words,MOUNTAIN_PASS_DISTRICT.words);assert(!NATIVE_TRIALS.mountainPass.page);
assert.deepEqual(NATIVE_TRIAL_MOMENTS.mountainPass,{id:'passnabilcoordinator',activity:'pass-trial',map:'passcourt',trial:true});
const gate=places.maps.sheltercourt.interactions.find(o=>o.id==='shelter-court-pass-path');assert(gate);assert.equal(gate.y,45);assert.equal(gate.requiresMasterPage,'bedouin_camp');assert(gate.requires.includes('mountainShelterPassed'));
assert(!openingBlocked(places.maps.sheltercourt,gate.x,gate.y));assert(!openingBlocked(places.maps.passcourt,gate.warp.x,gate.warp.y));
const back=places.maps.passcourt.interactions.find(o=>o.id==='pass-court-shelter-return');assert.equal(back.warp.to,'sheltercourt');assert.equal(back.warp.y,45);assert(!openingBlocked(places.maps.sheltercourt,back.warp.x,back.warp.y));
let chapters=0;
for(const variant of ['wrong-time','wrong-need'])for(const route of ['shelter-first','station-first'])for(const weather of ['east-wet','west-wet'])for(const needs of ['sami-quiet','rana-quiet'])for(const id of Object.keys(MOUNTAIN_PASS_DEMO_MOMENTS)){
 const j=freshOasisJourney();j.mountainPass=mountainPassDemoMoment(id,variant,route,weather,needs);const pose=mountainPassDemoPose(id,variant,route,weather,needs),map=getOpeningMap(pose.map,{},null,undefined,j);assert(map);assert(!openingBlocked(map,pose.position.x,pose.position.y),'Safe actual chapter '+id);chapters++;
}
const manifests=['audioModels','mountainHealerAudioModels','mountainHearthAudioModels','mountainWeatherAudioModels','mountainShelterAudioModels','mountainPassAudioModels'];let audio={};for(const name of manifests)Object.assign(audio,JSON.parse(await fs.readFile('src/data/opening/'+name+'.json')));
assert.equal(Object.keys(audio).length,1740);const overlay=JSON.parse(await fs.readFile('src/data/opening/mountainPassAudioModels.json'));assert.equal(Object.keys(overlay).length,114);
for(const[id,line]of Object.entries({...MOUNTAIN_PASS_WORDS,...MOUNTAIN_PASS_LINES})){const clip=audio[id];assert(clip,id);assert.equal(clip.ar,line.ar);assert.equal(clip.en,line.en);assert.equal(clip.source,line.source);assert.equal(clip.nativeHumanRecording,false);assert.equal(sha(await fs.readFile('public/assets/opening/audio/'+clip.file)),clip.sha256);}
const changed=[];for(const[p,h]of Object.entries(before.media))if(sha(await fs.readFile(p))!==h)changed.push(p);assert.deepEqual(changed,[]);
for(const id of [...Object.keys(MOUNTAIN_PASS_ART),...Object.keys(MOUNTAIN_PASS_WORD_ART)])assert((await fs.readFile('public/assets/opening/'+id+'.png')).length>0);
for(const id of Object.keys(MOUNTAIN_PASS_WORDS))assert((await fs.readFile('public/assets/opening/word-'+id+'.png')).length>0);
for(const id of Object.keys(MOUNTAIN_PASS_IDS))assert((await fs.readFile('public/assets/opening/ground-'+id+'.png')).length>0);
const pixels=JSON.parse(execFileSync('python3',['-c',"from PIL import Image;import json;a=Image.open('.local/complete-game-evidence/mountain-pass-people-before.png').convert('RGBA');b=Image.open('public/assets/opening/people.png').convert('RGBA');assert b.crop((0,0,*a.size)).tobytes()==a.tobytes();assert b.size==(256,211*24);print(json.dumps({'earlier204CastPixelsExact':True,'size':b.size}))"],{encoding:'utf8'}));
const paths=['scripts/verify-mountain-pass-registration.mjs','src/data/opening/placements.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/oasis/mountainPassPlaces.js','src/data/oasis/mountainPassTeaching.js','src/game/scenes/OpeningScene.js','src/game/systems/MountainPassGuide.js','src/components/Opening/MountainPassMoment.jsx','src/components/Opening/OpeningWorld.jsx','src/components/Opening/NativeWord.jsx','src/components/Opening/OpeningLesson.jsx','src/services/openingAudio.js','scripts/build-opening.mjs','scripts/build-opening-assets.py','scripts/build-mountain-pass-assets.py','scripts/build-mountain-pass-word-art.py','docs/stills/sprites.py'];const sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
const result={base:before.base,earlierPlacesExact:217,olderCourtObjectsAndQuietLaneExact:true,intendedCourtChange:'Separate lower-eastern gated Pass branch, preserving all earlier functional objects and other court ground.',earlierDefinitionsExact:504,earlierTrialsExact:40,...pixels,registeredPlaces:225,registeredDefinitions:543,registeredCastRows:211,trialContracts:42,preparedDevelopmentClips:145,newAudioOverlayClips:114,familiarReusedClips:31,allAudioEntries:1740,wordDiagrams:39,worldArtEntries:20,projectedDemoChapterLeaves:chapters,protectedMedia:Object.keys(before.media).length,protectedChanged:[],sourceHashes,mainSaveEvidence:'docs/complete-game/mountain-pass-root-evidence.json',normalBrowserJourneys:0,publicBrowserJourneys:0,nativeOwnerLearnerReview:'pending',releaseReady:false};
await fs.writeFile(root+'/mountain-pass-registration-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
