import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {OPENING_PLACEMENTS as placements,openingBlocked,getOpeningMap} from '../src/data/opening/placements.js';
import {NATIVE_WORDS as words} from '../src/data/oasis/roadCurriculum.js';
import {NATIVE_TRIALS as trials,NATIVE_TRIAL_MOMENTS} from '../src/data/oasis/districtTrials.js';
import {MOUNTAIN_HEARTH_IDS,MOUNTAIN_HEARTH_CAST} from '../src/data/oasis/mountainHearthPlaces.js';
import {MOUNTAIN_HEARTH_WORDS} from '../src/data/oasis/mountainHearthCurriculum.js';
import {mountainHearthStillRecipes} from './mountain-hearth-still-recipes.mjs';
const dir='.local/complete-game-evidence/',read=p=>JSON.parse(fs.readFileSync(p,'utf8')),sha=b=>createHash('sha256').update(b).digest('hex');
const before=read(dir+'mountain-hearth-registration-before.json'),protectedFiles=read(dir+'mountain-hearth-registration-protected.json');
assert.equal(Object.keys(before.placements.maps).length,200);assert.equal(Object.keys(before.words).length,442);assert.equal(before.placements.peopleRows.length,186);
for(const[id,map]of Object.entries(before.placements.maps)){
 const current=structuredClone(placements.maps[id]);if(id==='healercourt')current.interactions=current.interactions.filter(p=>p.id!=='healer-court-hearth-path');
 assert.deepEqual(current,map,'Earlier place '+id);
}
for(const[id,w]of Object.entries(before.words))assert.deepEqual(words[id],w,'Earlier definition '+id);
for(const[id,t]of Object.entries(before.trials))assert.deepEqual(trials[id],t,'Earlier trial '+id);
assert.equal(Object.keys(placements.maps).length,206);assert.equal(Object.keys(words).length,466);
assert.deepEqual(placements.peopleRows.slice(0,186),before.placements.peopleRows);assert.deepEqual(placements.peopleRows.slice(186),MOUNTAIN_HEARTH_CAST.map(([id])=>id));
const gate=placements.maps.healercourt.interactions.find(p=>p.id==='healer-court-hearth-path');assert.deepEqual(gate.requires,['mountainHealerPassed','mountainArrivalPassed','campMasterPassed']);assert.equal(gate.requiresMasterPage,'bedouin_camp');assert.equal(gate.warp.to,'hearthlane');assert(!openingBlocked(placements.maps.healercourt,gate.x,gate.y));assert(!openingBlocked(placements.maps.hearthlane,gate.warp.x,gate.warp.y));assert.equal(NATIVE_TRIAL_MOMENTS.mountainHearth.id,'hearthnaylaorganiser');
const changed=Object.keys(protectedFiles).filter(p=>sha(fs.readFileSync(p))!==protectedFiles[p]).sort();assert.deepEqual(changed,['docs/stills-complete-opening/states.json','public/assets/opening/CREDITS.txt','public/assets/opening/people.png','public/assets/opening/placements.json']);
const oldCastHash=execFileSync('python3',['-c',"from PIL import Image;import hashlib,io;im=Image.open('public/assets/opening/people.png');b=io.BytesIO();im.crop((0,0,im.width,186*24)).save(b,format='PNG');print(hashlib.sha256(b.getvalue()).hexdigest())"],{encoding:'utf8'}).trim();assert.equal(oldCastHash,protectedFiles['public/assets/opening/people.png']);
const clips=read('src/data/opening/mountainHearthAudioModels.json'),source=read(dir+'mountain-hearth-development-audio/manifest.json');assert.equal(Object.keys(clips).length,102);
for(const[id,c]of Object.entries(clips)){assert.equal(c.ar,source.clips[id].ar);assert.equal(sha(fs.readFileSync('public/assets/opening/audio/'+c.file)),source.clips[id].sha256);assert.equal(c.review,'pending-native-review');assert.equal(c.nativeHumanRecording,false);assert(c.sampleBytes>0&&c.peak>0);}
assert.equal(sha(fs.readFileSync('src/data/opening/audioModels.json')),protectedFiles['src/data/opening/audioModels.json']);
const states=read('docs/stills-complete-opening/states.json'),older=Object.fromEntries(Object.entries(states).filter(([id])=>!id.startsWith('mountain-hearth-')));assert.equal(sha(JSON.stringify(older,null,2)+'\n'),protectedFiles['docs/stills-complete-opening/states.json']);assert.equal(sha(fs.readFileSync('docs/stills-complete-opening/things.json')),protectedFiles['docs/stills-complete-opening/things.json']);
const recipes=mountainHearthStillRecipes();assert.equal(Object.keys(recipes).length,68);
for(const recipe of Object.values(recipes)){const map=getOpeningMap(recipe.map,{},null,undefined,recipe.journey);assert.equal(new Set(map.people.map(p=>p.id)).size,map.people.length);assert(!openingBlocked(map,recipe.player.x,recipe.player.y));}
const result={registeredPlaces:206,registeredDefinitions:466,registeredTrials:Object.keys(trials).length,registeredCastRows:192,hearthPlaces:Object.keys(MOUNTAIN_HEARTH_IDS).length,hearthDefinitions:Object.keys(MOUNTAIN_HEARTH_WORDS).length,hearthDevelopmentClips:102,hearthChapterRecipes:68,earlierMapsExactExceptDeliberateCourtExit:200,earlierDefinitionsExact:442,earlierTrialsExact:Object.keys(before.trials).length,earlierCastRowsAndPixelsExact:186,earlierModelsExact:true,earlierStillRecipesAndThingsExact:true,protectedFiles:Object.keys(protectedFiles).length,expectedGeneratedChanges:changed,publicBrowserJourneys:0,normalBrowserJourneys:0,languageVoiceAndOwnerReview:'pending',releaseReady:false};
fs.writeFileSync(dir+'mountain-hearth-registration-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
