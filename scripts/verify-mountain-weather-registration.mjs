import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {OPENING_PLACEMENTS as placements,openingBlocked,getOpeningMap} from '../src/data/opening/placements.js';
import {NATIVE_WORDS as words} from '../src/data/oasis/roadCurriculum.js';
import {NATIVE_TRIALS as trials,NATIVE_TRIAL_MOMENTS} from '../src/data/oasis/districtTrials.js';
import {MOUNTAIN_WEATHER_IDS,MOUNTAIN_WEATHER_CAST} from '../src/data/oasis/mountainWeatherPlaces.js';
import {MOUNTAIN_WEATHER_WORDS} from '../src/data/oasis/mountainWeatherCurriculum.js';
import {mountainWeatherStillRecipes} from './mountain-weather-still-recipes.mjs';
const dir='.local/complete-game-evidence/',read=p=>JSON.parse(fs.readFileSync(p,'utf8')),sha=b=>createHash('sha256').update(b).digest('hex');
const before=read(dir+'mountain-weather-registration-before.json'),protectedFiles=read(dir+'mountain-weather-registration-protected.json');
assert.equal(Object.keys(before.placements.maps).length,206);assert.equal(Object.keys(before.words).length,466);assert.equal(before.placements.peopleRows.length,192);
for(const[id,map]of Object.entries(before.placements.maps)){
 const current=structuredClone(placements.maps[id]);if(id==='hearthterrace'){
  current.interactions=current.interactions.filter(p=>p.id!=='hearth-terrace-weather-path');
  const expectedGround=map.ground.map((row,y)=>y>=26&&y<=30?row.slice(0,63)+'='.repeat(row.length-63):row);
  assert.deepEqual(current.ground,expectedGround,'Only the eastern ground strip changes');current.ground=map.ground;
  const semantic=p=>{const {id,...value}=p;return value;};
  const previous=map.sprites.filter(p=>p.boundary).map(semantic),present=current.sprites.filter(p=>p.boundary).map(semantic);
  for(const p of present)assert(previous.some(old=>JSON.stringify(old)===JSON.stringify(p)),'No new or moved old boundary decoration');
  const removed=previous.filter(p=>!present.some(now=>JSON.stringify(now)===JSON.stringify(p)));
  assert(removed.length>0&&removed.every(p=>p.x>=1240&&p.y>=300&&p.y<=560),'Only the eastern boundary opening is removed');
  assert.deepEqual(current.sprites.filter(p=>!p.boundary),map.sprites.filter(p=>!p.boundary),'Every supported object stays exact');current.sprites=map.sprites;
 }
 assert.deepEqual(current,map,'Earlier place '+id);
}
for(const[id,w]of Object.entries(before.words))assert.deepEqual(words[id],w,'Earlier definition '+id);
for(const[id,t]of Object.entries(before.trials))assert.deepEqual(trials[id],t,'Earlier trial '+id);
assert.equal(Object.keys(placements.maps).length,212);assert.equal(Object.keys(words).length,478);
assert.deepEqual(placements.peopleRows.slice(0,192),before.placements.peopleRows);assert.deepEqual(placements.peopleRows.slice(192),MOUNTAIN_WEATHER_CAST.map(([id])=>id));
const gate=placements.maps.hearthterrace.interactions.find(p=>p.id==='hearth-terrace-weather-path');assert.deepEqual(gate.requires,['mountainHearthPassed','mountainHealerPassed','mountainArrivalPassed','campMasterPassed']);assert.equal(gate.requiresMasterPage,'bedouin_camp');assert.equal(gate.warp.to,'weatherridge');assert(!openingBlocked(placements.maps.hearthterrace,gate.x,gate.y));assert(!openingBlocked(placements.maps.weatherridge,gate.warp.x,gate.warp.y));assert.equal(NATIVE_TRIAL_MOMENTS.mountainWeather.id,'weathernadircoordinator');
const changed=Object.keys(protectedFiles).filter(p=>sha(fs.readFileSync(p))!==protectedFiles[p]).sort();assert.deepEqual(changed,['docs/stills-complete-opening/states.json','public/assets/opening/CREDITS.txt','public/assets/opening/ground-hearthterrace.png','public/assets/opening/people.png','public/assets/opening/placements.json']);
const oldCastHash=execFileSync('python3',['-c',"from PIL import Image;import hashlib,io;im=Image.open('public/assets/opening/people.png');b=io.BytesIO();im.crop((0,0,im.width,192*24)).save(b,format='PNG');print(hashlib.sha256(b.getvalue()).hexdigest())"],{encoding:'utf8'}).trim();assert.equal(oldCastHash,protectedFiles['public/assets/opening/people.png']);
const clips=read('src/data/opening/mountainWeatherAudioModels.json'),source=read(dir+'mountain-weather-development-audio-majed-retry/manifest.json');assert.equal(Object.keys(clips).length,87);
for(const[id,c]of Object.entries(clips)){assert.equal(c.ar,source.clips[id].ar);assert.equal(sha(fs.readFileSync('public/assets/opening/audio/'+c.file)),source.clips[id].sha256);assert.equal(c.review,'pending-native-review');assert.equal(c.nativeHumanRecording,false);assert(c.sampleBytes>0&&c.peak>0);}
assert.equal(sha(fs.readFileSync('src/data/opening/audioModels.json')),protectedFiles['src/data/opening/audioModels.json']);
const states=read('docs/stills-complete-opening/states.json'),older=Object.fromEntries(Object.entries(states).filter(([id])=>!id.startsWith('mountain-weather-')));assert.equal(sha(JSON.stringify(older,null,2)+'\n'),protectedFiles['docs/stills-complete-opening/states.json']);assert.equal(sha(fs.readFileSync('docs/stills-complete-opening/things.json')),protectedFiles['docs/stills-complete-opening/things.json']);
const recipes=mountainWeatherStillRecipes();assert.equal(Object.keys(recipes).length,72);
for(const recipe of Object.values(recipes)){const map=getOpeningMap(recipe.map,{},null,undefined,recipe.journey);assert.equal(new Set(map.people.map(p=>p.id)).size,map.people.length);assert(!openingBlocked(map,recipe.player.x,recipe.player.y));}
const result={registeredPlaces:212,registeredDefinitions:478,registeredTrials:Object.keys(trials).length,registeredCastRows:198,weatherPlaces:Object.keys(MOUNTAIN_WEATHER_IDS).length,weatherDefinitions:Object.keys(MOUNTAIN_WEATHER_WORDS).length,weatherDevelopmentClips:87,weatherChapterRecipes:72,earlierMapsExactExceptDeliberateHearthEasternPath:206,earlierDefinitionsExact:466,earlierTrialsExact:Object.keys(before.trials).length,earlierCastRowsAndPixelsExact:192,earlierModelsExact:true,earlierStillRecipesAndThingsExact:true,protectedFiles:Object.keys(protectedFiles).length,expectedGeneratedChanges:changed,publicBrowserJourneys:0,normalBrowserJourneys:0,languageVoiceAndOwnerReview:'pending',releaseReady:false};
fs.writeFileSync(dir+'mountain-weather-registration-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
