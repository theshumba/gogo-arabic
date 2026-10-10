import {describe,it,expect} from 'vitest';
import {freshMountainPass,validateMountainPass,applyMountainPassEvent,mountainPassConversation,mountainPassReadings,PASS_TALK_WORDS,PASS_VARIANTS,PASS_WEATHER_VARIANTS,PASS_SHELTER_VARIANTS,MOUNTAIN_PASS_LINES,passTalkOrder} from '../mountainPass.js';
import {canonicalMountainPassCommand,mountainPassCanWrite} from '../mountainPassCommands.js';
import {MOUNTAIN_PASS_WORDS,MOUNTAIN_PASS_CORE,MOUNTAIN_PASS_STUDIES} from '../mountainPassCurriculum.js';
import {NATIVE_WORDS as WORDS} from '../roadCurriculum.js';
import {mountainPassTeachingDefinition} from '../mountainPassTeaching.js';
import {MOUNTAIN_PASS_ROUTES as routes} from '../mountainPassPlaces.js';
import {exercisePassStory} from '../../../../scripts/mountain-pass-story-exercise.mjs';
const taught={taughtAt:1700000000000,primary:'read',modalities:{read:{taughtAt:1700000000000}}};
function fixture(weatherVariant='east-wet',shelterVariant='sami-quiet'){
 return {opening:{profile:'reader',map:'passcourt',position:{x:48,y:29,dir:'right'},words:Object.fromEntries(Object.keys(WORDS).filter(id=>!Object.hasOwn(MOUNTAIN_PASS_WORDS,id)).map(id=>[id,structuredClone(taught)])),letters:{},facts:Object.fromEntries(['mountainShelterPassed','mountainWeatherPassed','mountainHearthPassed','mountainHealerPassed','mountainArrivalPassed','campMasterPassed'].map(id=>[id,true])),trialHistory:[]},oasisJourney:{campaign:{pages:['oasis','ancient_library','desert_marketplace','farmland','bedouin_camp']},mountainWeather:{variant:weatherVariant,reported:true},mountainShelter:{variant:shelterVariant,reported:true,work:{reported:true}},mountainPass:freshMountainPass()},time:{isPaused:false},settings:{reducedMotion:false}};
}
const start=r=>{const e=canonicalMountainPassCommand(r,{type:'start',route:'shelter-first',variant:'wrong-time',weatherVariant:'forged',shelterVariant:'forged'});expect(e).toBeTruthy();expect(applyMountainPassEvent(r.oasisJourney.mountainPass,e)).toBe(true);return r.oasisJourney.mountainPass;};
describe('Pass Departure earns its linked account through bounded conversation',()=>{
 it('derives the Weather and Shelter context from actual predecessor leaves',()=>{const r=fixture('west-wet','rana-quiet'),s=start(r);expect(s.weatherVariant).toBe('west-wet');expect(s.shelterVariant).toBe('rana-quiet');r.oasisJourney.mountainWeather.variant='east-wet';expect(canonicalMountainPassCommand(r,{type:'hear',id:'welcome',turn:0,revision:1})).toBeNull();});
 it('rejects remote, occupied and paused starts and a predecessor without reported actual work',()=>{
  const e={type:'start',route:'shelter-first',variant:'wrong-time'};
  for(const modify of [r=>r.opening.position.x=15,r=>r.opening.position.x=49,r=>r.time.isPaused=true,r=>r.oasisJourney.mountainShelter.work.reported=false,r=>r.oasisJourney.campaign.pages=[]]){const r=fixture();modify(r);expect(canonicalMountainPassCommand(r,e)).toBeNull();}
  expect(canonicalMountainPassCommand(fixture(),e,false,{halted:true})).toBeNull();
 });
 it('requires actual teaching in the practised modality before a model callback',()=>{const r=fixture(),s=start(r),e={type:'hear',id:'welcome',turn:0,revision:1};expect(canonicalMountainPassCommand(r,e)).toBeNull();for(const id of PASS_TALK_WORDS.welcome)r.opening.words[id]=structuredClone(taught);expect(canonicalMountainPassCommand(r,e)).toMatchObject({map:'passcourt',person:'passnabilcoordinator'});r.opening.words.tansiq.primary='listen';expect(canonicalMountainPassCommand(r,e)).toBeNull();});
 it('normal play cannot dispatch any story consequence or demo skip',()=>{const r=fixture();start(r);for(const type of ['start-guide','agree-rehearsal','agree-summary','hear-retelling','correct-retelling','agree-condition','report-rehearsal','skip']){expect(canonicalMountainPassCommand(r,{type})).toBeNull();expect(applyMountainPassEvent(r.oasisJourney.mountainPass,{type})).toBe(false);}});
 it('rejects malformed context, flags, work, talk order and attempts without changing the save',()=>{
  const r=fixture(),s=start(r);
  for(const modify of [s=>s.weatherVariant='forged',s=>s.shelterVariant='forged',s=>s.agreed=true,s=>s.stopReplies=['pass'],s=>s.work.reported=true,s=>s.completedTalks=['weather'],s=>s.extra=true,s=>s.turn=99,s=>s.attempts=[{mode:'spoken'}]]){const bad=structuredClone(s);modify(bad);expect(()=>validateMountainPass(bad)).toThrow();const before=structuredClone(bad);expect(applyMountainPassEvent(bad,{type:'rest'})).toBe(false);expect(bad).toEqual(before);}
 });
 it('registers contextual teaching without changing the exact-source nouns or familiar reuses',()=>{
  expect(Object.keys(MOUNTAIN_PASS_WORDS)).toHaveLength(39);expect(MOUNTAIN_PASS_CORE).toHaveLength(20);expect(Object.keys(WORDS)).toHaveLength(567);
  for(const [id,word] of Object.entries(MOUNTAIN_PASS_WORDS))expect(WORDS[id]).toEqual(mountainPassTeachingDefinition(id,word));
  const all={...WORDS,...MOUNTAIN_PASS_WORDS},study=new Set(Object.values(MOUNTAIN_PASS_STUDIES).flatMap(s=>s.words));
  expect(study.size).toBe(63);for(const id of Object.keys(MOUNTAIN_PASS_WORDS))expect(study.has(id)).toBe(true);
  for(const s of Object.values(MOUNTAIN_PASS_STUDIES))for(const id of s.words)expect(all[id],id).toBeTruthy();
  for(const ids of Object.values(PASS_TALK_WORDS))for(const id of ids)expect(all[id],id).toBeTruthy();
  expect(MOUNTAIN_PASS_WORDS.muhimma).toMatchObject({ar:'مُهِمَّةٌ',en:'mission'});expect(MOUNTAIN_PASS_WORDS.khulasa.en).toBe('gist');
 });
 it('continues a migrated fresh Pass leaf while preserving earlier teaching and journey records',()=>{
  const parent=fixture();parent.opening.words.tansiq={...structuredClone(taught),taughtAt:1700000000500};
  const before=structuredClone(parent),result=exercisePassStory(parent);
  expect(parent).toEqual(before);expect(result.state.opening.words.tansiq).toEqual(before.opening.words.tansiq);
  for(const [key,value] of Object.entries(before.oasisJourney))if(key!=='mountainPass')expect(result.state.oasisJourney[key]).toEqual(value);
  expect(result.state.oasisJourney.mountainPass.reported).toBe(true);
 });
 it('all authored choices refer to vowelled models with explicit provenance',()=>{
  for(const weatherVariant of PASS_WEATHER_VARIANTS)for(const shelterVariant of PASS_SHELTER_VARIANTS)for(const variant of PASS_VARIANTS)for(const route of Object.keys(routes)){
   const s={...freshMountainPass(),weatherVariant,shelterVariant,variant,route};
   for(const id of passTalkOrder(route)){const c=mountainPassConversation({...s,phase:id+'-talk'});expect(c,id).toBeTruthy();for(const t of c.turns)for(const line of [t.prompt,...t.choices,...(t.repeat?[t.repeat]:[])])expect(MOUNTAIN_PASS_LINES[line],line).toMatchObject({ar:expect.stringMatching(/[\u064b-\u0652]/),source:expect.any(String),review:'pending-native-review'});}
   for(const reading of mountainPassReadings(s))expect(reading.models).toContain(reading.answer);
  }
 });
 it('never turns a beginner selected reply into a written or spoken attempt',()=>{const r=fixture(),s=start(r);s.phase='correction-talk';s.turn=1;s.practised=['wpKeepBoth','wpEraseEarlier'];for(const id of PASS_TALK_WORDS.correction)r.opening.words[id]=structuredClone(taught);expect(mountainPassCanWrite(r.opening,s)).toBe(true);r.opening.profile='beginner';expect(mountainPassCanWrite(r.opening,s)).toBe(false);});
 for(const weather of PASS_WEATHER_VARIANTS)for(const shelter of PASS_SHELTER_VARIANTS)for(const route of Object.keys(routes))for(const variant of PASS_VARIANTS)it('rehearses '+[weather,shelter,route,variant].join('/'),()=>{
  const parent=fixture(weather,shelter),{mountainPass,...earlier}=parent.oasisJourney;parent.oasisJourney=earlier;const r=exercisePassStory(parent,route,variant),s=r.state.oasisJourney.mountainPass;
  expect(s.completedTalks).toHaveLength(17);expect(s.attempts.filter(a=>a.correct)).toHaveLength(47);expect(s.attempts.filter(a=>!a.correct)).toHaveLength(3);expect(s.attempts.filter(a=>a.mode==='written')).toHaveLength(2);expect(s.repetitions).toBe(3);expect(s.readings).toHaveLength(4);expect(s.returns).toHaveLength(6);
  expect(s.oldRetellingRetained&&s.retellingClarified&&s.corrected&&s.conditionAgreed&&s.reported).toBe(true);expect(s.work.checked).toEqual(routes[route]);expect(s.work.reported).toBe(true);expect(r.restores).toHaveLength(36);expect(r.state.opening.facts.mountainPassPassed).toBeUndefined();
 });
});
