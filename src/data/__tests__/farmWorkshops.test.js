import {describe,it,expect} from 'vitest';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {FARM_WORKSHOPS_WORDS,FARM_WORKSHOPS_DISTRICT,FARM_WORKSHOPS_STUDY} from '../oasis/farmWorkshopsCurriculum.js';
import {FARM_WORKSHOPS_LINES,FARM_WORKSHOPS_CASES,FARM_WORKSHOPS_INSPECTIONS,FARM_WORKSHOPS_READING,freshFarmWorkshops,farmWorkshopsCase,farmWorkshopsTurn,applyFarmWorkshopsEvent,validateFarmWorkshops,farmWorkshopsStock,farmWorkshopsOutput,farmWorkshopsCargo,writtenFarmWorkshopsReply,farmWorkshopsObjective} from '../oasis/farmWorkshops.js';
let nonce=0;
const emit=(s,e,demo=false)=>{applyFarmWorkshopsEvent(s,e,demo);expect(validateFarmWorkshops(s)).toEqual(s);return s;};
const refused=(s,e)=>{const before=structuredClone(s);emit(s,e);expect(s).toEqual(before);};
const observed=()=>{const s=freshFarmWorkshops();emit(s,{type:'start'});FARM_WORKSHOPS_INSPECTIONS.forEach(i=>emit(s,{type:'inspect',...i}));return s;};
const answer=(s,{wrong=false,written=false}={})=>{
 const c=farmWorkshopsCase(s),t=farmWorkshopsTurn(s);emit(s,{type:'hear',id:c.id,turn:s.turn});
 if(!written)t.choices.forEach(id=>emit(s,{type:'model',id}));
 if(t.repeat)emit(s,{type:'replay'});
 return emit(s,{type:'answer',id:c.id,turn:s.turn,selected:wrong?t.choices.find(id=>id!==t.answer):t.answer,mode:written?'written':'selected',token:'workshop:'+ ++nonce,at:1700000000000+nonce});
};
const agree=s=>{for(let i=0;i<7;i++)answer(s,{written:i===6});return s;};
const input=s=>{const c=farmWorkshopsCase(s);return {id:c.id,input:c.input,quantity:c.quantity};};
const reserve=s=>emit(s,{type:'reserve',...input(s),map:farmWorkshopsCase(s).source});
const collect=s=>emit(s,{type:'collect-input',...input(s),map:farmWorkshopsCase(s).source});
const place=s=>emit(s,{type:'place-input',...input(s),map:farmWorkshopsCase(s).site});
const produce=s=>{for(let step=1;step<=3;step++)emit(s,{type:'produce',id:farmWorkshopsCase(s).id,map:farmWorkshopsCase(s).site,step});return s;};
const output=s=>{const c=farmWorkshopsCase(s);return {id:c.id,output:c.output,quantity:1};};
const collectOutput=s=>emit(s,{type:'collect-output',...output(s),map:farmWorkshopsCase(s).site});
const deliver=s=>emit(s,{type:'deliver',...output(s),map:farmWorkshopsCase(s).destination});
const report=s=>emit(s,{type:'report',id:farmWorkshopsCase(s).id,map:'workshopcourt'});
const finish=s=>{for(const f of [reserve,collect,place,produce,collectOutput,deliver,report])f(s);return s;};
const full=()=>{const s=observed();agree(s);finish(s);agree(s);finish(s);return s;};
describe('Farm Workshops conserved production groundwork',()=>{
 it('registers ten inspected development forms and keeps ten unchanged reuses',()=>{
  expect((Object.keys(NATIVE_WORDS)).length).toBeGreaterThanOrEqual(478);expect(Object.keys(FARM_WORKSHOPS_WORDS)).toHaveLength(10);
  expect(FARM_WORKSHOPS_DISTRICT.strong).toBe(.97);expect(new Set(FARM_WORKSHOPS_DISTRICT.words).size).toBe(20);
  for(const [id,w]of Object.entries(FARM_WORKSHOPS_WORDS)){expect(NATIVE_WORDS[id]).toEqual(w);expect(w.review).toBe('pending-native-review');expect(Object.entries(NATIVE_WORDS).some(([key,n])=>key!==id&&n.ar.normalize('NFC')===w.ar.normalize('NFC'))).toBe(false);}
  expect(FARM_WORKSHOPS_DISTRICT.words.filter(id=>!FARM_WORKSHOPS_WORDS[id]).every(id=>NATIVE_WORDS[id])).toBe(true);
  expect(new Set(Object.values(FARM_WORKSHOPS_STUDY).flatMap(s=>s.words))).toEqual(new Set(FARM_WORKSHOPS_DISTRICT.words));
  expect(Object.keys(FARM_WORKSHOPS_LINES)).toHaveLength(26);
  for(const c of FARM_WORKSHOPS_CASES)for(const k of ['material','origin','first','next','recipient','result'])expect(FARM_WORKSHOPS_LINES[c[k]]).toBeTruthy();
 });
 it('defaults only the missing additive leaf and preserves earlier Animal, Orchard, Canal and learning fields',()=>{
  const j=freshOasisJourney();j.animalCare.personal='repair';j.orchard.personal='grapes';j.water.personal='right';
  const old=structuredClone(j);delete old.farmWorkshops;expect(validateOasisJourney(old)).toEqual(j);
  const restored=validateOasisJourney({...old,farmWorkshops:full()});for(const k of Object.keys(old))expect(restored[k]).toEqual(old[k]);
 });
 it('requires all six physical observations at their declared places before talking',()=>{
  const s=emit(freshFarmWorkshops(),{type:'start'});refused(s,{type:'inspect',id:'wheat-stock',map:'farmmill'});
  FARM_WORKSHOPS_INSPECTIONS.slice(0,5).forEach(i=>emit(s,{type:'inspect',...i}));expect(s.phase).toBe('inspecting');refused(s,{type:'hear',id:'mill',turn:0});
  emit(s,{type:'inspect',...FARM_WORKSHOPS_INSPECTIONS[5]});expect(s.phase).toBe('talking');
 });
 it('refuses unheard, partly modelled and unpractised familiar writing',()=>{
  const s=observed(),e={type:'answer',id:'mill',turn:0,selected:'fwCarryWheat',mode:'written',token:'early',at:1};refused(s,e);
  emit(s,{type:'hear',id:'mill',turn:0});refused(s,e);emit(s,{type:'model',id:'fwCarryWheat'});refused(s,{...e,mode:'selected'});
 });
 it('records recoverable wrong replies and canonical familiar writing without raw text',()=>{
  const s=observed();answer(s,{wrong:true});expect(s.turn).toBe(0);expect(s.attempts.at(-1).correct).toBe(false);
  expect(writtenFarmWorkshopsReply(s,'أحمل كيسا من القمح',NATIVE_WORDS)).toBe('fwCarryWheat');agree(s);
  expect(s.attempts.at(-1)).toMatchObject({mode:'written',supported:false,task:'familiar-workshop-sequencing'});expect(s.attempts.some(a=>'text' in a)).toBe(false);
 });
 it('requires the completed actual repeated first instruction at clarification',()=>{
  const s=observed();for(let i=0;i<3;i++)answer(s);const t=farmWorkshopsTurn(s);emit(s,{type:'hear',id:'mill',turn:3});t.choices.forEach(id=>emit(s,{type:'model',id}));
  refused(s,{type:'answer',id:'mill',turn:3,selected:'dpRepeat',mode:'selected',token:'before-repeat',at:1});emit(s,{type:'replay'});
  emit(s,{type:'answer',id:'mill',turn:3,selected:'dpRepeat',mode:'selected',token:'after-repeat',at:1});expect(s.turn).toBe(4);
 });
 it('separates agreement, reservation, input carrying, placed input, production, output, delivery and report',()=>{
  const s=agree(observed());expect(s.phase).toBe('reserving');expect(farmWorkshopsStock(s,'mill')).toMatchObject({available:2,atSource:2});
  reserve(s);expect(farmWorkshopsStock(s,'mill')).toMatchObject({available:1,atSource:2,reserved:1});expect(farmWorkshopsCargo(s)).toBeNull();
  collect(s);expect(farmWorkshopsCargo(s)).toEqual({id:'mill',item:'wheat-parcel',quantity:1});expect(farmWorkshopsStock(s,'mill').atSource).toBe(1);
  place(s);expect(farmWorkshopsCargo(s)).toBeNull();expect(farmWorkshopsStock(s,'mill')).toMatchObject({atStation:1,consumed:0});
  produce(s);expect(farmWorkshopsOutput(s,'mill')).toEqual({id:'mill',item:'flour-parcel',quantity:1});expect(farmWorkshopsStock(s,'mill')).toMatchObject({atStation:0,consumed:1});
  collectOutput(s);expect(farmWorkshopsOutput(s,'mill')).toBeNull();expect(farmWorkshopsCargo(s)).toEqual({id:'mill',item:'flour-parcel',quantity:1});
  deliver(s);expect(farmWorkshopsCargo(s)).toBeNull();expect(s.reports).toEqual([]);report(s);expect(s.phase).toBe('talking');
 });
 it('rejects wrong material, quantity and source before reserving or collecting',()=>{
  const s=agree(observed());for(const change of [{input:'plank'},{quantity:2},{map:'farmmill'}])refused(s,{type:'reserve',...input(s),map:'workshopseedstore',...change});
  refused(s,{type:'collect-input',...input(s),map:'workshopseedstore'});reserve(s);
  for(const change of [{input:'plank'},{quantity:2},{map:'farmmill'}])refused(s,{type:'collect-input',...input(s),map:'workshopseedstore',...change});
 });
 it('rejects early production, wrong work surface and duplicate input operations',()=>{
  const s=collect(reserve(agree(observed())));refused(s,{type:'produce',id:'mill',map:'farmmill',step:1});
  refused(s,{type:'place-input',...input(s),map:'farmjoinery'});refused(s,{type:'place-input',...input(s),map:'farmmill',quantity:2});
  place(s);refused(s,{type:'place-input',...input(s),map:'farmmill'});refused(s,{type:'collect-input',...input(s),map:'workshopseedstore'});
 });
 it('requires sequential production beats and ignores elapsed time, early output and repeated beats',()=>{
  const s=place(collect(reserve(agree(observed()))));refused(s,{type:'produce',id:'mill',map:'farmmill',step:3});refused(s,{type:'produce',id:'mill',map:'farmjoinery',step:1});
  refused(s,{type:'tick',elapsed:999999});refused(s,{type:'collect-output',...output(s),map:'farmmill'});
  emit(s,{type:'produce',id:'mill',map:'farmmill',step:1});refused(s,{type:'produce',id:'mill',map:'farmmill',step:1});expect(s.progress.mill).toBe(1);
 });
 it('preserves the finished output on wrong collection, quantity, destination and early report',()=>{
  const s=produce(place(collect(reserve(agree(observed())))));refused(s,{type:'collect-output',...output(s),map:'farmjoinery'});refused(s,{type:'collect-output',...output(s),map:'farmmill',output:'empty-seed-tray'});
  collectOutput(s);refused(s,{type:'deliver',...output(s),map:'workshopseedstore'});refused(s,{type:'deliver',...output(s),map:'workshopcourt',quantity:2});refused(s,{type:'report',id:'mill',map:'workshopcourt'});
  deliver(s);refused(s,{type:'report',id:'mill',map:'apprenticehome'});report(s);
 });
 it('conserves both finite inputs and makes both outputs once across fourteen replies',()=>{
  const s=full();expect(s.reported).toBe(true);expect(s.reports).toEqual(['mill','joinery']);expect(s.repetitions).toBe(2);expect(s.attempts.filter(a=>a.correct)).toHaveLength(14);expect(s.attempts.filter(a=>a.mode==='written')).toHaveLength(2);
  for(const c of FARM_WORKSHOPS_CASES){const stock=farmWorkshopsStock(s,c.id);expect(stock.atSource).toBe(c.initial-c.quantity);expect(stock.atSource+stock.consumed).toBe(c.initial);refused(s,{type:'produce',id:c.id,map:c.site,step:3});refused(s,{type:'collect-output',id:c.id,map:c.site,output:c.output,quantity:1});}
 });
 it('round-trips every partial conversation, input, production beat and output stage',()=>{
  let s=observed();const reload=()=>{s=validateFarmWorkshops(JSON.parse(JSON.stringify(s)));};
  for(let c=0;c<2;c++){for(let t=0;t<7;t++){answer(s,{written:t===6});reload();}for(const f of [reserve,collect,place]){f(s);reload();}for(let step=1;step<=3;step++){emit(s,{type:'produce',id:farmWorkshopsCase(s).id,map:farmWorkshopsCase(s).site,step});reload();}for(const f of [collectOutput,deliver,report]){f(s);reload();}}
  expect(s.reported).toBe(true);
 });
 it('rejects forged chronology, reordered operations, malformed progress, future attempts and duplicate tokens',()=>{
  const s=full();for(const change of [{reserved:['joinery','mill']},{placed:['mill']},{produced:[]},{outputCollected:[]},{reported:false},{heard:true},{phase:'producing'},{progress:{mill:2,joinery:3}},{progress:{mill:3,joinery:4}},{repetitions:31}])expect(()=>validateFarmWorkshops({...s,...change})).toThrow('invalid');
  expect(()=>validateFarmWorkshops({...s,attempts:[s.attempts[0],s.attempts[0]]})).toThrow('invalid');expect(()=>validateFarmWorkshops({...s,attempts:[{...s.attempts[0],correct:false}]})).toThrow('invalid');
  const early=observed();expect(()=>validateFarmWorkshops({...early,attempts:[{...s.attempts[0],turn:1}]})).toThrow('invalid');
 });
 it('requires both models and correct before/after comparisons after both reports',()=>{
  const s=observed(),r=FARM_WORKSHOPS_READING[0];refused(s,{type:'reading-model',id:r.id,line:r.models[0]});
  const done=full();for(const r of FARM_WORKSHOPS_READING){refused(done,{type:'reading',id:r.id,selected:r.answer});r.models.forEach(line=>emit(done,{type:'reading-model',id:r.id,line}));refused(done,{type:'reading',id:r.id,selected:r.models.find(id=>id!==r.answer)});emit(done,{type:'reading',id:r.id,selected:r.answer});}
  expect(done.readings).toHaveLength(4);for(const k of ['words','fsrs','speech'])expect(done).not.toHaveProperty(k);
 });
 it('provides monotonic independent demo stages with exact production consequences and no learning attempts',()=>{
  for(const id of ['inspect','mill-plan','mill','joinery-plan','work','reading']){const s=freshFarmWorkshops();emit(s,{type:'skip',id},true);const before=structuredClone(s);emit(s,{type:'skip',id},true);expect(s).toEqual(before);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);}
  const s=freshFarmWorkshops();emit(s,{type:'skip',id:'work'},true);expect(s.progress).toEqual({mill:3,joinery:3});for(const id of ['inspect','mill-plan','mill','joinery-plan','work']){const before=structuredClone(s);emit(s,{type:'skip',id},true);expect(s).toEqual(before);}
 });
 it('leaves every demo bypass inert in normal play',()=>{
  const s=freshFarmWorkshops();for(const id of ['inspect','mill-plan','mill','joinery-plan','work','reading'])refused(s,{type:'skip',id});
 });
 it('remembers four returns, discovery and a changeable personal choice without adding learning evidence',()=>{
  const s=full();for(const id of ['miller','joiner','store','court'])emit(s,{type:'return',id});emit(s,{type:'personal',id:'mill'});emit(s,{type:'personal',id:'joinery'});emit(s,{type:'discover'});
  expect(s.returns).toHaveLength(4);expect(s.personal).toBe('joinery');expect(s.discovery).toBe(true);refused(s,{type:'personal',id:'woodworking-advice'});
 });
 it('strips unknown save fields including raw writing and redundant mutable stock',()=>{
  const s=full();const v=validateFarmWorkshops({...s,text:'private writing',stock:{wheat:99},carried:{item:'forged'}});expect(v).toEqual(s);
 });
 it('gives a next action at each bounded production stage and stays silent outside the planned district',()=>{
  const s=agree(observed());expect(farmWorkshopsObjective('keepersyard',s)).toBeNull();
  for(const f of [reserve,collect,place,produce,collectOutput,deliver,report]){expect(farmWorkshopsObjective('farmmill',s)).toBeTruthy();f(s);}
  expect(farmWorkshopsObjective('farmmill',s,{farmWorkshopsPassed:true})).toContain('remembered');
 });
});
