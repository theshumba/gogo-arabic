import {describe,it,expect} from 'vitest';
import {ORCHARD_DISTRICT,ORCHARD_WORDS,ORCHARD_STUDY} from '../oasis/orchardCurriculum.js';
import {ORCHARD_IDS,ORCHARD_ART,ORCHARD_CAST} from '../oasis/orchardPlaces.js';
import {ORCHARD_LOTS,ORCHARD_ORDERS,ORCHARD_INSPECTIONS,ORCHARD_READING,freshOrchard,orchardOrder,orchardTurn,applyOrchardEvent,validateOrchard,orchardAvailable,orchardPacked,writtenOrchardReply,orchardObjective} from '../oasis/orchard.js';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {getOpeningMap,openingBlocked,OPENING_PLACEMENTS} from '../opening/placements.js';
let nonce=0;
const emit=(s,e,demo=false)=>{applyOrchardEvent(s,e,demo);expect(validateOrchard(s)).toEqual(s);return s;};
const inspect=s=>{emit(s,{type:'start'});ORCHARD_INSPECTIONS.forEach(id=>emit(s,{type:'inspect',id}));};
const answer=(s,{wrong=false,written=false}={})=>{
 const o=orchardOrder(s),spec=orchardTurn(s);
 emit(s,{type:'hear',id:o.id,turn:s.turn});
 if(!written)spec.choices.forEach(id=>emit(s,{type:'model',id}));
 if(spec.repeat)emit(s,{type:'replay'});
 emit(s,{type:'answer',id:o.id,turn:s.turn,selected:wrong?spec.choices.find(id=>id!==spec.answer):spec.answer,mode:written?'written':'selected',token:'orchard:'+ ++nonce,at:1700000000000+nonce});
};
const agree=s=>{for(let t=0;t<7;t++)answer(s,{written:t===6});};
const allocate=s=>{const o=orchardOrder(s);emit(s,{type:'allocate',id:o.id,lot:o.lot,quantity:o.quantity});};
const finish=s=>{const o=orchardOrder(s);allocate(s);emit(s,{type:'load',id:o.id});emit(s,{type:'deliver',id:o.id,destination:o.destination});emit(s,{type:'report',id:o.id});};
const full=()=>{const s=freshOrchard();inspect(s);agree(s);finish(s);agree(s);finish(s);return s;};
const total=s=>ORCHARD_LOTS.reduce((n,l)=>n+orchardAvailable(s,l.id),0)+s.allocations.reduce((n,a)=>n+a.quantity,0);
const refused=(s,e)=>{const before=structuredClone(s);emit(s,e);expect(s).toEqual(before);};
describe('Orchard conserved selection construction',()=>{
 it('keeps its ten inspected forms outside the prior active bank and reuses ten definitions unchanged',()=>{
  expect(Object.keys(NATIVE_WORDS)).toHaveLength(299);expect(Object.keys(ORCHARD_WORDS)).toHaveLength(10);
  expect(ORCHARD_DISTRICT.words).toHaveLength(20);expect(new Set(ORCHARD_DISTRICT.words).size).toBe(20);
  expect(ORCHARD_DISTRICT.words.filter(id=>!ORCHARD_WORDS[id]).every(id=>NATIVE_WORDS[id])).toBe(true);
  expect(Object.keys(ORCHARD_WORDS).every(id=>!NATIVE_WORDS[id])).toBe(true);
  expect(new Set(Object.values(ORCHARD_STUDY).flatMap(s=>s.words))).toEqual(new Set(ORCHARD_DISTRICT.words));
 });
 it('uses the six stable places, original native drawing metadata and six distinct appended people',()=>{
  expect(Object.values(ORCHARD_IDS)).toEqual(['orchard-gate','fruit-path','sorting-yard','fruit-store','preserving-kitchen','orchard-home'].map(id=>'farmland:orchard:'+id));
  expect(new Set(ORCHARD_CAST.map(([id])=>id)).size).toBe(6);
  expect(OPENING_PLACEMENTS.peopleRows.slice(112,118).map(id=>OPENING_PLACEMENTS.castKeys[id])).toEqual(ORCHARD_CAST.map(p=>p[2]));
  expect(Object.values(ORCHARD_ART).every(a=>a.original==='scripts/build-orchard-assets.py')).toBe(true);
  expect(ORCHARD_ART['orchard-carried-apples']).toMatchObject({w:14,h:12});
 });
 it('reaches every control, support, person and door from a dry compiled start',()=>{
  for(const id of Object.keys(ORCHARD_IDS)){
   const map=getOpeningMap(id),q=[[map.start.x,map.start.y]],seen=new Set(q.map(([x,y])=>x+','+y));
   expect(openingBlocked(map,map.start.x,map.start.y)).toBe(false);
   for(let i=0;i<q.length;i++)for(const[dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const[x,y]=q[i],nx=x+dx,ny=y+dy,key=nx+','+ny;if(!seen.has(key)&&!openingBlocked(map,nx,ny)){seen.add(key);q.push([nx,ny]);}}
   for(const target of [...map.interactions.filter(o=>o.activity||o.warp),...map.people]){
    const b=target.bounds||{x:target.x,y:target.y,width:1,height:1};
    expect(q.some(([x,y])=>Math.max(b.x-x,0,x-(b.x+b.width-1))+Math.max(b.y-y,0,y-(b.y+b.height-1))<=1),id+':'+target.id).toBe(true);
    if(target.warp)expect(openingBlocked(getOpeningMap(target.warp.to),target.warp.x,target.warp.y),id+':'+target.id+' arrival').toBe(false);
   }
   for(const sprite of map.sprites.filter(s=>s.supportId))expect(map.supports.some(s=>s.id===sprite.supportId)).toBe(true);
  }
 });
 it('collides with tree bases while the original canopy extends above them',()=>{
  const map=getOpeningMap('fruitpath'),tree=map.interactions.find(o=>o.id==='orchard-path-tree:0'),sprite=map.sprites.find(s=>s.objectId===tree.id);
  expect(tree.h).toBe(1);expect(sprite.height).toBe(64);expect(sprite.y).toBe((tree.y-3)*16);
  expect(map.collision.find(c=>c.id===tree.id)).toMatchObject({height:1,width:2});
 });
 it('requires all actual inspections before hearing or allocating a request',()=>{
  const s=freshOrchard();refused(s,{type:'allocate',id:'store',lot:'firm-apples',quantity:2});refused(s,{type:'skip',id:'work'});
  emit(s,{type:'start'});for(const id of ORCHARD_INSPECTIONS.slice(0,5))emit(s,{type:'inspect',id});expect(s.phase).toBe('inspecting');
  refused(s,{type:'hear',id:'store',turn:0});emit(s,{type:'inspect',id:ORCHARD_INSPECTIONS[5]});expect(s.phase).toBe('talking');
 });
 it('refuses unheard answers, unpractised writing and replay-free clarification',()=>{
  const s=freshOrchard();inspect(s);
  refused(s,{type:'answer',id:'store',turn:0,selected:'ohChooseApples',mode:'written',token:'early',at:1700000000000});
  emit(s,{type:'hear',id:'store',turn:0});refused(s,{type:'answer',id:'store',turn:0,selected:'ohChooseApples',mode:'written',token:'early',at:1700000000000});
  for(let i=0;i<3;i++)answer(s);const spec=orchardTurn(s);emit(s,{type:'hear',id:'store',turn:3});spec.choices.forEach(id=>emit(s,{type:'model',id}));
  refused(s,{type:'answer',id:'store',turn:3,selected:'dpRepeat',mode:'selected',token:'no-repeat',at:1700000000000});
 });
 it('remembers a wrong reply without advancing and canonicalises familiar writing without raw text',()=>{
  const s=freshOrchard();inspect(s);answer(s,{wrong:true});expect(s.turn).toBe(0);expect(s.attempts.at(-1).correct).toBe(false);
  agree(s);expect(s.phase).toBe('sorting');expect(s.attempts.filter(a=>a.mode==='written')).toHaveLength(1);
  const t=freshOrchard();inspect(t);expect(writtenOrchardReply(t,'أختار التفاح الناضج الصلب',NATIVE_WORDS)).toBe('ohChooseApples');
  expect(s.attempts.some(a=>'text' in a)).toBe(false);
 });
 it('rejects wrong fruit qualities, wrong counts and duplicate allocation before packing',()=>{
  const s=freshOrchard();inspect(s);agree(s);
  refused(s,{type:'allocate',id:'store',lot:'soft-apples',quantity:2});refused(s,{type:'allocate',id:'store',lot:'firm-apples',quantity:3});
  allocate(s);expect(orchardAvailable(s,'firm-apples')).toBe(1);expect(orchardPacked(s)).toEqual({id:'store',lot:'firm-apples',quantity:2});
  refused(s,{type:'allocate',id:'store',lot:'firm-apples',quantity:2});expect(total(s)).toBe(11);
 });
 it('preserves loaded baskets at the wrong destination and never duplicates delivery',()=>{
  const s=freshOrchard();inspect(s);agree(s);allocate(s);emit(s,{type:'load',id:'store'});
  refused(s,{type:'load',id:'store'});refused(s,{type:'deliver',id:'store',destination:'preservingkitchen'});refused(s,{type:'deliver',id:'kitchen',destination:'fruitstore'});
  expect(s.carried.quantity).toBe(2);emit(s,{type:'deliver',id:'store',destination:'fruitstore'});refused(s,{type:'deliver',id:'store',destination:'fruitstore'});
  expect(s.carried).toBe(null);expect(total(s)).toBe(11);expect(s.phase).toBe('returning');
 });
 it('restores packed, carried and first-delivery states without mixing the second request',()=>{
  const s=freshOrchard();inspect(s);agree(s);allocate(s);expect(validateOrchard(JSON.parse(JSON.stringify(s)))).toEqual(s);
  emit(s,{type:'load',id:'store'});expect(validateOrchard(JSON.parse(JSON.stringify(s)))).toEqual(s);
  emit(s,{type:'deliver',id:'store',destination:'fruitstore'});emit(s,{type:'report',id:'store'});
  expect(orchardOrder(s).lot).toBe('sweet-grapes');expect(orchardAvailable(s,'firm-apples')).toBe(1);expect(validateOrchard(s)).toEqual(s);
 });
 it('conserves eleven baskets through both complete requests with fourteen correct replies and two repetitions',()=>{
  const s=full();expect(s.phase).toBe('reported');expect(s.reported).toBe(true);expect(s.attempts.filter(a=>a.correct)).toHaveLength(14);
  expect(s.repetitions).toBe(2);expect(s.attempts.filter(a=>a.mode==='written'&&a.correct)).toHaveLength(2);
  expect(ORCHARD_LOTS.map(l=>orchardAvailable(s,l.id))).toEqual([1,2,1,2]);expect(total(s)).toBe(11);
  refused(s,{type:'report',id:'kitchen'});refused(s,{type:'load',id:'kitchen'});
 });
 it('projects remaining stock, packed outputs and actual destination receipts separately',()=>{
  const s=freshOrchard();inspect(s);agree(s);allocate(s);
  const asset=(map,id)=>getOpeningMap(map,{},null,undefined,{orchard:s}).sprites.find(p=>p.objectId===id).asset;
  expect(asset('sortingyard','orchard-lot:firm-apples')).toBe('orchard-stock-firm-apples-1');expect(asset('sortingyard','orchard-packing-bench')).toBe('orchard-packing-apples');
  expect(asset('fruitstore','orchard-store-receiving')).toBe('orchard-receiving-empty');
  emit(s,{type:'load',id:'store'});expect(asset('sortingyard','orchard-packing-bench')).toBe('orchard-packing-empty');
  emit(s,{type:'deliver',id:'store',destination:'fruitstore'});expect(asset('fruitstore','orchard-store-receiving')).toBe('orchard-receiving-apples');
  expect(asset('preservingkitchen','orchard-kitchen-receiving')).toBe('orchard-receiving-empty');
 });
 it('requires both supported models for examples and remembers returns, discovery and changeable cards',()=>{
  const s=full();for(const r of ORCHARD_READING){refused(s,{type:'reading',id:r.id,selected:r.answer});r.models.forEach(line=>emit(s,{type:'reading-model',id:r.id,line}));emit(s,{type:'reading',id:r.id,selected:r.answer});}
  ['sorter','store','kitchen','path'].forEach(id=>emit(s,{type:'return',id}));emit(s,{type:'discover'});emit(s,{type:'personal',id:'apples'});emit(s,{type:'personal',id:'grapes'});
  expect(s.readings).toHaveLength(4);expect(s.returns).toHaveLength(4);expect(s.personal).toBe('grapes');expect(s.discovery).toBe(true);
  expect(orchardObjective('sortingyard',s,{})).toContain('trial');
 });
 it('executes arbitrary demo stages monotonically without inventing normal reply evidence',()=>{
  for(const stage of ['inspect','store-plan','store','kitchen-plan','work','reading']){const s=freshOrchard();emit(s,{type:'skip',id:stage},true);emit(s,{type:'skip',id:'work'},true);const before=structuredClone(s);emit(s,{type:'skip',id:stage},true);expect(s.allocations).toEqual(before.allocations);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(total(s)).toBe(11);}
 });
 it('rejects forged allocation, cargo, ordering, heard support and repeat metadata',()=>{
  const s=full();for(const mutate of [v=>v.allocations[0].quantity++,v=>v.allocations[1].lot='firm-apples',v=>v.carried={...v.allocations[0]},v=>v.reports.reverse(),v=>v.delivered=['kitchen'],v=>v.models=['ohChooseApples'],v=>v.heard=true,v=>v.repetitions=NaN,v=>v.personal='unknown',v=>v.attempts[0].correct=false]){const v=structuredClone(s);mutate(v);expect(()=>validateOrchard(v)).toThrow('Orchard');}
 });
 it('defaults only the new leaf in older journeys and validates the additive round trip',()=>{
  const older=freshOasisJourney();delete older.orchard;const before=structuredClone(older),loaded=validateOasisJourney(older);
  expect(loaded.orchard).toEqual(freshOrchard());delete loaded.orchard;expect(loaded).toEqual(before);
  const current=freshOasisJourney();current.orchard=full();expect(validateOasisJourney(current)).toEqual(current);
  expect(Object.keys(OPENING_PLACEMENTS.maps)).toHaveLength(134);
 });
});
