import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {OPENING_PLACEMENTS as placements,openingBlocked,getOpeningMap} from '../src/data/opening/placements.js';
import {NATIVE_WORDS as words} from '../src/data/oasis/roadCurriculum.js';
import {NATIVE_TRIALS as trials,NATIVE_TRIAL_MOMENTS} from '../src/data/oasis/districtTrials.js';
import {MOUNTAIN_HEALER_IDS,MOUNTAIN_HEALER_CAST} from '../src/data/oasis/mountainHealerPlaces.js';
import {MOUNTAIN_HEALER_WORDS} from '../src/data/oasis/mountainHealerCurriculum.js';
import {mountainHealerStillRecipes} from './mountain-healer-still-recipes.mjs';
const dir='.local/complete-game-evidence/',read=p=>JSON.parse(fs.readFileSync(p,'utf8')),sha=b=>createHash('sha256').update(b).digest('hex');
const before=read(dir+'mountain-healer-registration-before.json'),protectedFiles=read(dir+'mountain-healer-registration-protected.json'),six=read(dir+'mountain-arrival-six-protected-at-continuation.json');
assert.equal(Object.keys(before.placements.maps).length,194);assert.equal(Object.keys(before.words).length,420);assert.equal(before.placements.peopleRows.length,180);
for(const[id,map]of Object.entries(before.placements.maps)){
 const current=structuredClone(placements.maps[id]);if(id==='ridgeentry')current.interactions=current.interactions.filter(p=>p.id!=='ridge-healer-court-path');
 assert.deepEqual(current,map,'Earlier place '+id);
}
for(const[id,w]of Object.entries(before.words))assert.deepEqual(words[id],w,'Earlier definition '+id);
for(const[id,t]of Object.entries(before.trials))assert.deepEqual(trials[id],t,'Earlier trial '+id);
assert.equal(Object.keys(placements.maps).length,200);assert.equal(Object.keys(words).length,442);
assert.deepEqual(placements.peopleRows.slice(0,180),before.placements.peopleRows);assert.deepEqual(placements.peopleRows.slice(180),MOUNTAIN_HEALER_CAST.map(([id])=>id));
const gate=placements.maps.ridgeentry.interactions.find(p=>p.id==='ridge-healer-court-path');assert.deepEqual(gate.requires,['mountainArrivalPassed','campMasterPassed']);assert.equal(gate.requiresMasterPage,'bedouin_camp');assert.equal(gate.warp.to,'healercourt');assert(!openingBlocked(placements.maps.ridgeentry,gate.x,gate.y));assert(!openingBlocked(placements.maps.healercourt,gate.warp.x,gate.warp.y));assert.equal(NATIVE_TRIAL_MOMENTS.mountainHealer.id,'courtanwarhealer');
const changed=Object.keys(protectedFiles).filter(p=>sha(fs.readFileSync(p))!==protectedFiles[p]).sort();assert.deepEqual(changed,['public/assets/opening/CREDITS.txt','public/assets/opening/people.png','public/assets/opening/placements.json']);
const oldCastHash=execFileSync('python3',['-c',"from PIL import Image;import hashlib,io;im=Image.open('public/assets/opening/people.png');b=io.BytesIO();im.crop((0,0,im.width,180*24)).save(b,format='PNG');print(hashlib.sha256(b.getvalue()).hexdigest())"],{encoding:'utf8'}).trim();assert.equal(oldCastHash,protectedFiles['public/assets/opening/people.png']);
const clips=read('src/data/opening/mountainHealerAudioModels.json'),source=read(dir+'mountain-healer-development-audio/manifest.json');assert.equal(Object.keys(clips).length,95);
for(const[id,c]of Object.entries(clips)){assert.equal(c.ar,source.clips[id].ar);assert.equal(sha(fs.readFileSync('public/assets/opening/audio/'+c.file)),source.clips[id].sha256);assert.equal(c.review,'pending-native-review');assert.equal(c.nativeHumanRecording,false);assert(c.sampleBytes>0&&c.peak>0);}
assert.equal(sha(fs.readFileSync('src/data/opening/audioModels.json')),six['src/data/opening/audioModels.json']);
const states=read('docs/stills-complete-opening/states.json'),older=Object.fromEntries(Object.entries(states).filter(([id])=>!id.startsWith('mountain-healer-')));assert.equal(sha(JSON.stringify(older,null,2)+'\n'),six['docs/stills-complete-opening/states.json']);assert.equal(sha(fs.readFileSync('docs/stills-complete-opening/things.json')),six['docs/stills-complete-opening/things.json']);
const recipes=mountainHealerStillRecipes();assert.equal(Object.keys(recipes).length,64);
for(const recipe of Object.values(recipes)){const map=getOpeningMap(recipe.map,{},null,undefined,recipe.journey);assert.equal(new Set(map.people.map(p=>p.id)).size,map.people.length);assert(!openingBlocked(map,recipe.player.x,recipe.player.y));}
const result={registeredPlaces:200,registeredDefinitions:442,registeredTrials:Object.keys(trials).length,registeredCastRows:186,courtPlaces:Object.keys(MOUNTAIN_HEALER_IDS).length,courtDefinitions:Object.keys(MOUNTAIN_HEALER_WORDS).length,courtDevelopmentClips:95,courtChapterRecipes:64,earlierMapsExactExceptDeliberateRidgeExit:194,earlierDefinitionsExact:420,earlierTrialsExact:Object.keys(before.trials).length,earlierCastRowsAndPixelsExact:180,earlierModelsExact:true,earlierStillRecipesAndThingsExact:true,protectedFiles:Object.keys(protectedFiles).length,expectedGeneratedChanges:changed,publicBrowserJourneys:0,normalBrowserJourneys:0,languageVoiceAndOwnerReview:'pending',releaseReady:false};
fs.writeFileSync(dir+'mountain-healer-registration-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
