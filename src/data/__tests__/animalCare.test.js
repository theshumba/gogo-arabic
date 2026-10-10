import {describe,it,expect} from 'vitest';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {ANIMAL_CARE_WORDS,ANIMAL_CARE_DISTRICT,ANIMAL_CARE_STUDY} from '../oasis/animalCareCurriculum.js';
import {ANIMAL_CARE_LINES,ANIMAL_CARE_CASES,ANIMAL_CARE_INSPECTIONS,ANIMAL_CARE_READING,freshAnimalCare,animalCareCase,animalCareTurn,applyAnimalCareEvent,validateAnimalCare,animalCareSupply,animalCareCargo,animalCareCondition,writtenAnimalCareReply,animalCareObjective} from '../oasis/animalCare.js';
import {ANIMAL_CARE_IDS,ANIMAL_CARE_CAST,ANIMAL_CARE_ART,ANIMAL_CARE_GRIPS,ANIMAL_CARE_KIT_GRIPS,ANIMAL_CARE_WORKER_STATIONS} from '../oasis/animalCarePlaces.js';
import {getOpeningMap,openingBlocked,OPENING_PLACEMENTS} from '../opening/placements.js';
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
 it('registers ten inspected pending forms, ten unchanged reuses and a strict twenty-word bank',()=>{
  expect((Object.keys(NATIVE_WORDS)).length).toBeGreaterThanOrEqual(478);expect(Object.keys(ANIMAL_CARE_WORDS)).toHaveLength(10);
  expect(ANIMAL_CARE_DISTRICT.strong).toBe(.97);expect(new Set(ANIMAL_CARE_DISTRICT.words).size).toBe(20);
  for(const [id,w]of Object.entries(ANIMAL_CARE_WORDS))expect(NATIVE_WORDS[id]).toEqual(w);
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

describe('Animal care shared native scene construction',()=>{
 it('preserves six stable IDs, appends six distinct faceless cast rows and distinguishes original art from native cuts',()=>{
  expect(Object.values(ANIMAL_CARE_IDS)).toEqual(['keepers-yard','pasture-route','feed-store','stable','care-room','keeper-home'].map(id=>'farmland:animals:'+id));
  expect(OPENING_PLACEMENTS.peopleRows.slice(118,124).map(id=>OPENING_PLACEMENTS.castKeys[id])).toEqual(ANIMAL_CARE_CAST.map(p=>p[2]));
  expect(Object.keys(ANIMAL_CARE_ART)).toHaveLength(35);expect(Object.values(ANIMAL_CARE_ART).filter(a=>a.original)).toHaveLength(31);
  expect(Object.values(ANIMAL_CARE_ART).filter(a=>a.existing)).toHaveLength(4);
  expect(ANIMAL_CARE_ART['animal-care-sheep-idle'].nativeCells).toEqual([[0,0,32,32],[32,0,32,32]]);
 });
 it('reaches every control and person from the compiled dry start and every portal lands safely',()=>{
  for(const id of Object.keys(ANIMAL_CARE_IDS)){
   const map=getOpeningMap(id),q=[[map.start.x,map.start.y]],seen=new Set(q.map(([x,y])=>x+','+y));
   expect(openingBlocked(map,map.start.x,map.start.y),id+' start').toBe(false);
   for(let i=0;i<q.length;i++)for(const[dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const[x,y]=q[i],nx=x+dx,ny=y+dy,key=nx+','+ny;if(!seen.has(key)&&!openingBlocked(map,nx,ny)){seen.add(key);q.push([nx,ny]);}}
   for(const target of [...map.interactions.filter(o=>o.activity||o.warp),...map.people]){
    const b=target.bounds||{x:target.x,y:target.y,width:1,height:1};
    expect(q.some(([x,y])=>Math.max(b.x-x,0,x-(b.x+b.width-1))+Math.max(b.y-y,0,y-(b.y+b.height-1))<=1),id+':'+target.id).toBe(true);
    if(target.warp)expect(openingBlocked(getOpeningMap(target.warp.to),target.warp.x,target.warp.y),id+':'+target.id+' arrival').toBe(false);
   }
   for(const sprite of map.sprites.filter(s=>s.supportId))expect(map.supports.some(s=>s.id===sprite.supportId)).toBe(true);
  }
 });
 it('puts work stations on dry object-free squares and its workers beside their actual controls',()=>{
  for(const stations of Object.values(ANIMAL_CARE_WORKER_STATIONS))for(const name of ['home','source','site']){
   const p=stations[name],map=getOpeningMap(p.map);expect(openingBlocked(map,p.x,p.y,false),stations.person+':'+name).toBe(false);
  }
  const s=agree(observed());
  for(const step of [()=>{},collect,work,verify,report]){
   step(s);
   for(const id of Object.keys(ANIMAL_CARE_IDS))for(const person of getOpeningMap(id,{},null,undefined,{animalCare:s}).people)expect(openingBlocked(getOpeningMap(id),person.x,person.y,false),id+':'+person.id).toBe(false);
  }
 });
 it('projects contained trough changes and gate repair without removing the pen collision',()=>{
  const s=agree(observed()),low=getOpeningMap('pastureroute',{},null,undefined,{animalCare:s}).sprites.find(p=>p.objectId==='animal-care-trough');
  expect(ANIMAL_CARE_ART['animal-care-trough-low'].frames).toBe(3);expect(ANIMAL_CARE_ART['animal-care-trough-full'].frames).toBe(3);
  expect(low).toMatchObject({asset:'animal-care-trough-low',width:80,height:48,frames:3,animated:true});collect(s);work(s);
  expect(getOpeningMap('pastureroute',{},null,undefined,{animalCare:s}).sprites.find(p=>p.objectId==='animal-care-trough').asset).toBe('animal-care-trough-full');
  const before=getOpeningMap('animalstable');verify(s);report(s);agree(s);collect(s);work(s);
  const after=getOpeningMap('animalstable',{},null,undefined,{animalCare:s});expect(after.sprites.find(p=>p.objectId==='animal-care-stable-gate').asset).toBe('animal-care-gate-repaired');
  expect(after.collision).toEqual(before.collision);expect(openingBlocked(after,10,16,false)).toBe(true);
 });
 it('projects derived stock, one native worker cargo and its receiving consequence from the same saved state',()=>{
  const s=collect(agree(observed()));
  expect(getOpeningMap('animalfeedstore',{},null,undefined,{animalCare:s}).sprites.find(p=>p.objectId==='animal-care-water-store').asset).toBe('animal-care-water-store-1');
  const map=getOpeningMap('pastureroute',{},null,undefined,{animalCare:s}),cargo=map.sprites.filter(p=>p.carrierId);expect(cargo).toHaveLength(1);expect(cargo[0]).toMatchObject({asset:'animal-care-held-water',width:8,height:11,carrierId:'sumayyaherder'});
  expect(getOpeningMap('animalfeedstore',{},null,undefined,{animalCare:s}).people.some(p=>p.id==='sumayyaherder')).toBe(false);expect(map.people.some(p=>p.id==='sumayyaherder')).toBe(true);
  work(s);expect(getOpeningMap('pastureroute',{},null,undefined,{animalCare:s}).sprites.some(p=>p.carrierId)).toBe(false);
 });
 it('uses distinct native supply grids and directional frame grips rather than scaled word icons',()=>{
  expect(ANIMAL_CARE_ART['animal-care-held-water']).toMatchObject({w:8,h:11});expect(ANIMAL_CARE_ART['animal-care-held-kit']).toMatchObject({w:12,h:10});
  expect(Object.keys(ANIMAL_CARE_GRIPS)).toEqual(['down','left','right','up']);for(const grips of Object.values({...ANIMAL_CARE_GRIPS,...Object.fromEntries(Object.entries(ANIMAL_CARE_KIT_GRIPS).map(([dir,frames])=>[dir+'kit',frames]))})){expect(grips.map(g=>g.frame)).toEqual([0,1,2,3]);expect(grips.every(g=>Number.isInteger(g.x)&&Number.isInteger(g.y)&&['front','behind'].includes(g.layer))).toBe(true);}
  const s=freshAnimalCare();expect(getOpeningMap('keepersyard',{},null,undefined,{animalCare:s}).sprites.find(p=>p.objectId==='animal-care-plan-board').asset).toBe('animal-care-plan-open');emit(s,{type:'skip',id:'work'},true);emit(s,{type:'personal',id:'repair'});
  expect(getOpeningMap('keepersyard',{},null,undefined,{animalCare:s}).sprites.find(p=>p.objectId==='animal-care-plan-board').asset).toBe('animal-care-plan-done');expect(getOpeningMap('keeperhome',{},null,undefined,{animalCare:s}).sprites.find(p=>p.objectId==='animal-care-personal-card').asset).toBe('animal-care-card-repair');
 });
});
