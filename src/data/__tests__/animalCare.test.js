import {describe,it,expect} from 'vitest';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {ANIMAL_CARE_WORDS,ANIMAL_CARE_DISTRICT,ANIMAL_CARE_STUDY} from '../oasis/animalCareCurriculum.js';
import {ANIMAL_CARE_LINES,ANIMAL_CARE_CASES,ANIMAL_CARE_INSPECTIONS,ANIMAL_CARE_READING,freshAnimalCare,animalCareCase,animalCareTurn,applyAnimalCareEvent,validateAnimalCare,animalCareSupply,animalCareCargo,animalCareCondition,writtenAnimalCareReply,animalCareObjective} from '../oasis/animalCare.js';
let nonce=0;
const emit=(s,e,demo=false)=>{applyAnimalCareEvent(s,e,demo);expect(validateAnimalCare(s)).toEqual(s);return s;};
const observed=()=>{const s=freshAnimalCare();emit(s,{type:'start'});ANIMAL_CARE_INSPECTIONS.forEach(i=>emit(s,{type:'inspect',...i}));return s;};
const answer=(s,{wrong=false,written=false}={})=>{
 const c=animalCareCase(s),t=animalCareTurn(s);
 emit(s,{type:'hear',id:c.id,turn:s.turn});
 if(!written)t.choices.forEach(id=>emit(s,{type:'model',id}));
 if(t.repeat)emit(s,{type:'replay'});
 emit(s,{type:'answer',id:c.id,turn:s.turn,selected:wrong?t.choices.find(id=>id!==t.answer):t.answer,mode:written?'written':'selected',token:'animal:'+ ++nonce,at:1700000000000+nonce});
};
const agree=s=>{for(let n=0;n<7;n++)answer(s,{written:n===6});return s;};
const collect=s=>{const c=animalCareCase(s);return emit(s,{type:'collect',id:c.id,map:c.source,supply:c.supply});};
const work=s=>{const c=animalCareCase(s);return emit(s,{type:'work',id:c.id,map:c.site,supply:c.supply});};
const verify=s=>{const c=animalCareCase(s);return emit(s,{type:'verify',id:c.id,map:c.site,condition:c.result});};
const report=s=>emit(s,{type:'report',id:animalCareCase(s).id,map:'keepersyard'});
const finish=s=>{collect(s);work(s);verify(s);report(s);return s;};
const full=()=>{const s=observed();agree(s);finish(s);agree(s);finish(s);return s;};
const refused=(s,e)=>{const before=structuredClone(s);emit(s,e);expect(s).toEqual(before);};
describe('Animal care observation and checked keeper response groundwork',()=>{
 it('drafts ten inspected new forms, ten unchanged reuses and a strict twenty-word bank without registration',()=>{
  expect(Object.keys(NATIVE_WORDS)).toHaveLength(309);expect(Object.keys(ANIMAL_CARE_WORDS)).toHaveLength(10);
  expect(ANIMAL_CARE_DISTRICT.strong).toBe(.97);expect(new Set(ANIMAL_CARE_DISTRICT.words).size).toBe(20);
  expect(Object.keys(ANIMAL_CARE_WORDS).every(id=>!NATIVE_WORDS[id])).toBe(true);
  expect(ANIMAL_CARE_DISTRICT.words.filter(id=>!ANIMAL_CARE_WORDS[id]).every(id=>NATIVE_WORDS[id])).toBe(true);
  expect(new Set(Object.values(ANIMAL_CARE_STUDY).flatMap(s=>s.words))).toEqual(new Set(ANIMAL_CARE_DISTRICT.words));
  expect(Object.values(ANIMAL_CARE_WORDS).every(w=>w.review==='pending-native-review'&&w.source.includes('Kaikki'))).toBe(true);
  expect(Object.keys(ANIMAL_CARE_LINES)).toHaveLength(28);
 });
 it('defaults only the additive leaf in older journeys and preserves prior work',()=>{
  const j=freshOasisJourney();j.orchard.personal='grapes';j.water.personal='right';
  const older=structuredClone(j);delete older.animalCare;expect(validateOasisJourney(older)).toEqual(j);
  expect(validateOasisJourney({...older,animalCare:full()}).orchard).toEqual(j.orchard);
 });
 it('requires all six observations at their declared actual places before the first exchange',()=>{
  const s=freshAnimalCare();emit(s,{type:'start'});
  refused(s,{type:'inspect',id:'sheep-trough',map:'animalstable'});
  for(const i of ANIMAL_CARE_INSPECTIONS.slice(0,5))emit(s,{type:'inspect',...i});
  expect(s.phase).toBe('observing');refused(s,{type:'hear',id:'water',turn:0});
  emit(s,{type:'inspect',...ANIMAL_CARE_INSPECTIONS[5]});expect(s.phase).toBe('talking');
 });
 it('refuses unheard and unpractised written answers',()=>{
  const s=observed();refused(s,{type:'answer',id:'water',turn:0,selected:'acWaterLow',mode:'written',token:'early',at:1});
  emit(s,{type:'hear',id:'water',turn:0});refused(s,{type:'answer',id:'water',turn:0,selected:'acWaterLow',mode:'written',token:'early',at:1});
  emit(s,{type:'model',id:'acWaterLow'});refused(s,{type:'answer',id:'water',turn:0,selected:'acWaterLow',mode:'selected',token:'one-model',at:1});
 });
 it('requires actual repetition at the clarification turn',()=>{
  const s=observed();answer(s);answer(s);const t=animalCareTurn(s);emit(s,{type:'hear',id:'water',turn:2});t.choices.forEach(id=>emit(s,{type:'model',id}));
  refused(s,{type:'answer',id:'water',turn:2,selected:'dpRepeat',mode:'selected',token:'no-replay',at:1});
  emit(s,{type:'replay'});emit(s,{type:'answer',id:'water',turn:2,selected:'dpRepeat',mode:'selected',token:'replayed',at:1});expect(s.turn).toBe(3);
 });
 it('retains wrong replies without progressing and canonicalises writing without raw text',()=>{
  const s=observed();answer(s,{wrong:true});expect(s.turn).toBe(0);expect(s.attempts.at(-1).correct).toBe(false);
  expect(writtenAnimalCareReply(s,'الماء في الحوض ناقص',NATIVE_WORDS)).toBe('acWaterLow');agree(s);
  expect(s.attempts.filter(a=>a.mode==='written')).toHaveLength(1);expect(s.attempts.some(a=>'text' in a)).toBe(false);
 });
 it('keeps collection, keeper cargo, changed condition, player check and final report separate',()=>{
  const s=agree(observed());expect(s.phase).toBe('dispatch');expect(animalCareCargo(s)).toBe(null);
  collect(s);expect(animalCareCargo(s)).toEqual({id:'water',supply:'water-jar',quantity:1});expect(animalCareCondition(s,'water')).toBe('acWaterLow');
  work(s);expect(animalCareCargo(s)).toBe(null);expect(animalCareCondition(s,'water')).toBe('acWaterPresent');expect(s.verified).toEqual([]);
  verify(s);expect(s.reports).toEqual([]);report(s);expect(s.phase).toBe('talking');expect(animalCareCase(s).id).toBe('gate');
 });
 it('refuses wrong supply, wrong collection place, early work and duplicate collection',()=>{
  const s=agree(observed());refused(s,{type:'work',id:'water',map:'pastureroute',supply:'water-jar'});
  refused(s,{type:'collect',id:'water',map:'animalfeedstore',supply:'repair-kit'});
  refused(s,{type:'collect',id:'water',map:'animalcareroom',supply:'water-jar'});
  collect(s);expect(animalCareSupply(s,'water')).toBe(1);refused(s,{type:'collect',id:'water',map:'animalfeedstore',supply:'water-jar'});
 });
 it('preserves cargo and the old condition when work targets the wrong place or resource',()=>{
  const s=collect(agree(observed()));refused(s,{type:'work',id:'water',map:'animalstable',supply:'water-jar'});
  refused(s,{type:'work',id:'water',map:'pastureroute',supply:'repair-kit'});expect(animalCareCondition(s,'water')).toBe('acWaterLow');
 });
 it('requires checking the changed condition at its place before reporting',()=>{
  const s=work(collect(agree(observed())));refused(s,{type:'report',id:'water',map:'keepersyard'});
  refused(s,{type:'verify',id:'water',map:'pastureroute',condition:'acWaterLow'});
  refused(s,{type:'verify',id:'water',map:'animalstable',condition:'acWaterPresent'});verify(s);
  refused(s,{type:'report',id:'water',map:'keeperhome'});report(s);
 });
 it('conserves source stock and consumes each response once across both full exchanges',()=>{
  const s=full();expect(s.reported).toBe(true);expect(s.reports).toEqual(['water','gate']);
  expect(animalCareSupply(s,'water')).toBe(1);expect(animalCareSupply(s,'gate')).toBe(0);
  for(const c of ANIMAL_CARE_CASES){expect(animalCareSupply(s,c.id)+(s.collected.includes(c.id)?1:0)).toBe(c.initial);refused(s,{type:'collect',id:c.id,map:c.source,supply:c.supply});refused(s,{type:'work',id:c.id,map:c.site,supply:c.supply});}
  expect(s.attempts.filter(a=>a.correct)).toHaveLength(14);expect(s.repetitions).toBe(2);expect(s.attempts.filter(a=>a.mode==='written'&&a.correct)).toHaveLength(2);
 });
 it('round-trips every partial dialogue and keeper response stage',()=>{
  const s=observed();for(let i=0;i<7;i++){answer(s,{written:i===6});expect(validateAnimalCare(JSON.parse(JSON.stringify(s)))).toEqual(s);}
  for(const step of [collect,work,verify,report]){step(s);expect(validateAnimalCare(JSON.parse(JSON.stringify(s)))).toEqual(s);}
 });
 it('rejects forged forward stages, wrong order, malformed booleans and duplicate evidence tokens',()=>{
  const s=full();for(const change of [{collected:['gate','water']},{worked:['water']},{verified:[]},{reported:false},{heard:true},{phase:'working'},{repetitions:31}])expect(()=>validateAnimalCare({...s,...change})).toThrow('invalid');
  expect(()=>validateAnimalCare({...s,attempts:[s.attempts[0],s.attempts[0]]})).toThrow('invalid');
  expect(()=>validateAnimalCare({...s,attempts:[{...s.attempts[0],correct:false}]})).toThrow('invalid');
 });
 it('permits familiar writing before current support and preserves its limited context classification',()=>{
  const s=observed();for(let i=0;i<6;i++)answer(s);answer(s,{written:true});
  expect(s.attempts.at(-1)).toMatchObject({mode:'written',supported:false,task:'familiar-observation-and-keeper-response'});
 });
 it('requires both complete comparison models and the matching answer without word-strength evidence',()=>{
  const s=full();for(const r of ANIMAL_CARE_READING){refused(s,{type:'reading',id:r.id,selected:r.answer});r.models.forEach(line=>emit(s,{type:'reading-model',id:r.id,line}));refused(s,{type:'reading',id:r.id,selected:r.models.find(id=>id!==r.answer)});emit(s,{type:'reading',id:r.id,selected:r.answer});}
  expect(s.readings).toHaveLength(4);expect(s).not.toHaveProperty('words');expect(s).not.toHaveProperty('fsrs');
 });
 it('keeps root-family examples unavailable as normal reading checks before both reported responses',()=>{
  const s=observed(),r=ANIMAL_CARE_READING[0];refused(s,{type:'reading-model',id:r.id,line:r.models[0]});refused(s,{type:'reading',id:r.id,selected:r.answer});
 });
 it('allows independent monotonic demo stages with exact consequences and no practice attempts',()=>{
  for(const id of ['observe','water-plan','water','gate-plan','work','reading']){
   const s=freshAnimalCare();emit(s,{type:'skip',id},true);const copy=structuredClone(s);emit(s,{type:'skip',id},true);expect(s).toEqual(copy);
   expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);
  }
  const s=freshAnimalCare();emit(s,{type:'skip',id:'work'},true);expect(s.reports).toEqual(['water','gate']);expect(animalCareSupply(s,'water')).toBe(1);expect(animalCareSupply(s,'gate')).toBe(0);
  for(const id of ['observe','water-plan','water','gate-plan'])refused(s,{type:'skip',id});
  const after=structuredClone(s);for(const id of ['observe','water-plan','water','gate-plan','work'])emit(s,{type:'skip',id},true);expect(s).toEqual(after);
 });
 it('keeps all demo stage controls inert in normal work',()=>{
  const s=freshAnimalCare();for(const id of ['observe','water-plan','water','gate-plan','work','reading'])refused(s,{type:'skip',id});
 });
 it('bounds returns and personal choices independently from earlier campaign evidence',()=>{
  const s=full();for(const id of ['keeper','pasture','stable','store'])emit(s,{type:'return',id});
  emit(s,{type:'personal',id:'care'});emit(s,{type:'personal',id:'repair'});emit(s,{type:'discover'});
  expect(s.returns).toHaveLength(4);expect(s.personal).toBe('repair');expect(s.discovery).toBe(true);refused(s,{type:'personal',id:'diagnosis'});
 });
 it('gives a bounded next action for every stage and no advice on other places',()=>{
  const s=freshAnimalCare();expect(animalCareObjective('keepersyard',s)).toContain('Meet');expect(animalCareObjective('sortingyard',s)).toBe(null);
  for(const id of ['observe','water-plan','water','gate-plan','work']){emit(s,{type:'skip',id},true);expect(animalCareObjective('keepersyard',s)).toBeTruthy();}
  expect(animalCareObjective('animalstable',s,{animalCarePassed:true})).toContain('remembers');
 });
});
