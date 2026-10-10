import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {OPENING_PLACEMENTS as placements,openingBlocked} from '../src/data/opening/placements.js';
import {NATIVE_WORDS as words} from '../src/data/oasis/roadCurriculum.js';
import {NATIVE_TRIALS as trials} from '../src/data/oasis/districtTrials.js';
import {MOUNTAIN_ARRIVAL_IDS,MOUNTAIN_ARRIVAL_CAST} from '../src/data/oasis/mountainArrivalPlaces.js';
const dir='.local/complete-game-evidence/',read=p=>JSON.parse(fs.readFileSync(p,'utf8')),sha=x=>createHash('sha256').update(x).digest('hex');
const before=read(dir+'mountain-arrival-registration-before.json'),protectedFiles=read(dir+'mountain-arrival-registration-protected.json');
assert.equal(Object.keys(before.placements.maps).length,188);assert.equal(Object.keys(before.words).length,403);assert.equal(before.placements.peopleRows.length,174);
for(const[id,map]of Object.entries(before.placements.maps)){
 if(id!=='mountainroad')assert.deepEqual(placements.maps[id],map,'Earlier place '+id);
 else{
  const current=structuredClone(placements.maps[id]);current.interactions=current.interactions.filter(p=>p.id!=='camp-mountain-arrival-path').map(p=>p.id==='departure-road-end'?{...p,look:map.interactions.find(t=>t.id===p.id).look}:p);
  assert.deepEqual(current,map,'Only the guarded Mountain exit and cliff description change');
 }
}
for(const[id,w]of Object.entries(before.words))assert.deepEqual(words[id],w,'Earlier definition '+id);
for(const[id,t]of Object.entries(before.trials))assert.deepEqual(trials[id],t,'Earlier trial '+id);
assert.deepEqual(placements.peopleRows.slice(0,174),before.placements.peopleRows);
assert.deepEqual(placements.peopleRows.slice(174),MOUNTAIN_ARRIVAL_CAST.map(([id])=>id));
const gate=placements.maps.mountainroad.interactions.find(p=>p.id==='camp-mountain-arrival-path');assert.deepEqual(gate.requires,['campMasterPassed']);assert.equal(gate.requiresMasterPage,'bedouin_camp');assert.equal(gate.warp.to,'ridgeentry');assert(!openingBlocked(placements.maps.mountainroad,gate.x,gate.y));assert(!openingBlocked(placements.maps.ridgeentry,gate.warp.x,gate.warp.y));
const changed=Object.entries(protectedFiles).filter(([p,h])=>sha(fs.readFileSync(p))!==h).map(([p])=>p).sort();
assert.deepEqual(changed,['public/assets/opening/CREDITS.txt','public/assets/opening/people.png','public/assets/opening/placements.json','src/data/opening/audioModels.json']);
const clips=read('public/assets/opening/audio/mountain-arrival-manifest.json'),source=read(dir+'mountain-arrival-development-audio/manifest.json');assert.equal(Object.keys(clips).length,80);
for(const[id,c]of Object.entries(clips)){assert.equal(c.ar,source.clips[id].ar);assert.equal(sha(fs.readFileSync('public/assets/opening/audio/'+c.file)),source.clips[id].sha256);assert.equal(c.review,'pending-native-review');assert.equal(c.nativeHumanRecording,false);}
const models=read('src/data/opening/audioModels.json'),oldModels=structuredClone(models);for(const id of Object.keys(clips)){assert(models[id]);delete oldModels[id];}
assert.equal(Object.keys(oldModels).length,1151);assert.equal(sha(JSON.stringify(oldModels,null,2)+'\n'),protectedFiles['src/data/opening/audioModels.json']);
const oldCastHash=execFileSync('python3',['-c',"from PIL import Image;import hashlib,io;im=Image.open('public/assets/opening/people.png');b=io.BytesIO();im.crop((0,0,im.width,174*24)).save(b,format='PNG');print(hashlib.sha256(b.getvalue()).hexdigest())"],{encoding:'utf8'}).trim();assert.equal(oldCastHash,protectedFiles['public/assets/opening/people.png']);
const historical=read(dir+'mountain-arrival-rest-pre-build-protected.json'),states=read('docs/stills-complete-opening/states.json'),olderStates=Object.fromEntries(Object.entries(states).filter(([id])=>!id.startsWith('mountain-arrival-')));assert.equal(Object.keys(states).length-Object.keys(olderStates).length,34);assert.equal(sha(JSON.stringify(olderStates,null,2)+'\n'),historical['docs/stills-complete-opening/states.json']);assert.equal(sha(fs.readFileSync('docs/stills-complete-opening/things.json')),historical['docs/stills-complete-opening/things.json']);
const result={registeredPlaces:Object.keys(placements.maps).length,registeredDefinitions:Object.keys(words).length,registeredTrials:Object.keys(trials).length,registeredCastRows:placements.peopleRows.length,registeredModels:Object.keys(models).length,arrivalPlaces:Object.keys(MOUNTAIN_ARRIVAL_IDS).length,arrivalClips:Object.keys(clips).length,earlierMapsExactExceptDeliberateCampExit:188,earlierDefinitionsExact:403,earlierTrialContractsExact:35,earlierCastRowsAndPixelsExact:174,earlierModelsExact:1151,protectedArtAudioFilesUnchanged:Object.keys(protectedFiles).length-changed.length,expectedGeneratedChanges:changed,earlierStillRecipesExact:true,newChapterRecipes:34,privateBaselineSha256:sha(fs.readFileSync(dir+'mountain-arrival-registration-before.json')),humanReview:'pending',releaseReady:false};
fs.writeFileSync(dir+'mountain-arrival-registration-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
