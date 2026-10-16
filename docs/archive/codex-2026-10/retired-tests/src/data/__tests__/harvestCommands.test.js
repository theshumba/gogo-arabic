import {describe,it,expect} from 'vitest';
import {configureStore} from '@reduxjs/toolkit';
import openingReducer from '../../store/slices/openingSlice.js';
import journeyReducer,{harvestCommand,resetDemoHarvest} from '../../store/slices/oasisJourneySlice.js';
import timeReducer,{tickTime,setPaused} from '../../store/slices/timeSlice.js';
import {freshOpeningLearning} from '../opening/learning.js';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {freshHarvest,applyHarvestEvent,validateHarvest,harvestStock,harvestCargo,FARM_HARVEST_INSPECTIONS,FARM_HARVEST_TALK_WORDS,FARM_HARVEST_READING} from '../oasis/harvest.js';
import {canonicalHarvestCommand} from '../oasis/harvestCommands.js';
import {harvestWorkerAt,harvestWorkerPositions,harvestWorkerGoal,validateHarvestWorkers} from '../oasis/harvestWork.js';
import {HARVEST_SPACES,HARVEST_WORKER_STATIONS} from '../oasis/harvestPlaces.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import {HarvestWorkers} from '../../game/systems/HarvestWorkers.js';
import {NativeGridWalker} from '../../game/systems/NativeGridWalker.js';

// Chapter/page, candidate taught words, model completions and player squares are fixtures.
// Actual reserved walking and reducer clock work below do not establish lessons or browser input.
const fixture=(harvest=freshHarvest())=>{
 const opening=freshOpeningLearning();Object.assign(opening,{map:'harvestgreen',position:{x:39,y:24,dir:'down'}});opening.facts.farmWorkshopsPassed=true;
 opening.words=Object.fromEntries([...new Set([...FARM_HARVEST_TALK_WORDS,...FARM_HARVEST_READING.flatMap(r=>r.words)])].map(id=>[id,{taughtAt:1}]));
 const oasisJourney=freshOasisJourney();oasisJourney.harvest=harvest;oasisJourney.campaign.met=['desert_marketplace'];oasisJourney.campaign.pages=['desert_marketplace'];
 return {opening,oasisJourney,time:{totalGameMinutes:360,isPaused:false,speedMultiplier:1}};
};
const make=s=>configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,time:timeReducer},preloadedState:structuredClone(s)});
const world=(s=fixture())=>{
 let st=make(s);const w={state:()=>st.getState(),work:()=>st.getState().oasisJourney.harvest,dispatch:e=>st.dispatch(e),call:e=>st.dispatch(harvestCommand(e)),reload:()=>{st=make(JSON.parse(JSON.stringify(st.getState())));}};
 w.at=(map,position)=>{const s=structuredClone(st.getState());Object.assign(s.opening,{map,position});st=make(s);};
 w.near=(map,predicate)=>{const m=getOpeningMap(map,{},null,undefined,w.state().oasisJourney),target=[...m.interactions,...m.people].find(predicate);expect(target).toBeTruthy();const b=target.bounds||{x:target.x,y:target.y,width:1,height:1},options=[];
  for(let x=b.x;x<b.x+b.width;x++)options.push({x,y:b.y-1,dir:'down'},{x,y:b.y+b.height,dir:'up'});for(let y=b.y;y<b.y+b.height;y++)options.push({x:b.x-1,y,dir:'right'},{x:b.x+b.width,y,dir:'left'});
  const p=options.find(p=>!openingBlocked(m,p.x,p.y));expect(p).toBeTruthy();w.at(map,p);
 };
 w.controller=()=>new HarvestWorkers(w.state,()=>({map:w.state().opening.map,walker:new NativeGridWalker(w.state().opening.position,()=>false)}),w.call);
 return w;
};
const refused=(w,e)=>{const before=structuredClone(w.state());w.call(e);expect(w.state()).toEqual(before);};
const skip=id=>{const s=freshHarvest();applyHarvestEvent(s,{type:'skip',id},true);return s;};
const assign=w=>{for(const[id,task]of [['grower','gather'],['carrier','carry'],['cook','prepare']])w.call({type:'assign',id,task});};
const ready=()=>{const w=world(fixture(skip('plan')));assign(w);return w;};
const walk=(w,id,station='site',restore=false)=>{
 let c=w.controller(),reloaded=false;const trace=[];
 for(let tick=0;tick<1800&&!harvestWorkerAt(w.work(),id,station);tick++){
  c.tick(50);expect(validateHarvest(w.work())).toEqual(w.work());trace.push({...harvestWorkerPositions(w.work())[id]});
  const occupied=new Set();
  for(const[other,walker]of c.walkers){const p=harvestWorkerPositions(w.work())[other],points=[p,c.maps.get(other)===p.map?walker.motion?.to:null].filter(Boolean),own=new Set(points.map(q=>p.map+':'+q.x+','+q.y));
   for(const key of own){expect(occupied.has(key)).toBe(false);occupied.add(key);}for(const q of points){expect(openingBlocked(getOpeningMap(p.map),q.x,q.y,false)).toBe(false);expect(c.occupied(p.map,q.x,q.y)).toBe(true);expect(w.state().opening.map===p.map&&w.state().opening.position.x===q.x&&w.state().opening.position.y===q.y).toBe(false);}
  }
  if(restore&&tick===50){w.reload();c=w.controller();reloaded=true;}
 }
 expect(harvestWorkerAt(w.work(),id,station),id+':'+station).toBe(true);if(restore)expect(reloaded).toBe(true);expect(validateOasisJourney(w.state().oasisJourney)).toEqual(w.state().oasisJourney);return trace;
};
const handoff=(w,type,quantity)=>w.call({type,role:'carrier',item:'harvest-produce',quantity});

describe('Harvest guarded physical work',()=>{
 it('requires the Workshop pass, third page and actual nearby plan, ignoring claimed payload locations',()=>{
  for(const edit of [s=>delete s.opening.facts.farmWorkshopsPassed,s=>s.oasisJourney.campaign.pages=[],s=>s.opening.map='harvestbarn',s=>s.opening.position={x:70,y:30,dir:'left'},s=>s.opening.position={x:39,y:25,dir:'up'}]){const s=fixture();edit(s);refused(world(s),{type:'start',map:'harvestgreen',x:39,y:24});}
  const w=world();w.call({type:'start',map:'harvestbarn'});expect(w.work().phase).toBe('inspecting');
 });
 it('inspects only an actual nearby object and holds normal dialogue until every required word is taught',()=>{
  const s=freshHarvest();applyHarvestEvent(s,{type:'start'});const w=world(fixture(s));refused(w,{type:'inspect',id:'ready-stock',map:'harvestfieldroute'});w.near('harvestfieldroute',t=>t.inspection==='ready-stock');w.call({type:'inspect',id:'ready-stock',map:'harvestbarn'});expect(w.work().inspected).toEqual(['ready-stock']);
  const t=skip('inspect');for(const id of FARM_HARVEST_TALK_WORDS){const missing=fixture(t);delete missing.opening.words[id];refused(world(missing),{type:'hear',id:'plan',turn:0});}
 });
 it('accepts the coordinator controls beside Fathi even outside the plan table footprint',()=>{
  const w=world();w.at('harvestgreen',{x:40,y:25,dir:'left'});w.call({type:'start'});expect(w.work().phase).toBe('inspecting');
  const assigned=world(fixture(skip('plan')));assigned.at('harvestgreen',{x:40,y:25,dir:'left'});assign(assigned);expect(assigned.work().assigned).toBe(true);
  const report=world(fixture(skip('work')));report.work();const s=structuredClone(report.state());s.oasisJourney.harvest.reported=false;s.oasisJourney.harvest.phase='returning';const r=world(s);r.at('harvestgreen',{x:40,y:25,dir:'left'});r.call({type:'report'});expect(r.work().reported).toBe(true);
  const remote=world();remote.at('harvestgreen',{x:41,y:25,dir:'left'});refused(remote,{type:'start'});
 });
 it('keeps raw and compiled footprint/door collision identical in every Harvest square',()=>{
  for(const[id,space]of Object.entries(HARVEST_SPACES)){const m=getOpeningMap(id);for(let y=0;y<space.h;y++)for(let x=0;x<space.w;x++)expect(nativeSpaceBlocked(space,x,y),id+':'+x+','+y).toBe(openingBlocked(m,x,y,false));}
 });
 it('assigns bounded routes without moving stock and waits for the actual grower arrival before gathering',()=>{
  const w=world(fixture(skip('plan'))),before=structuredClone(harvestStock(w.work()));w.call({type:'assign',id:'grower',task:'carry'});expect(w.work().assignments).toEqual([]);w.call({type:'assign',id:'grower',task:'gather'});expect(harvestWorkerGoal(w.work(),'grower')).toEqual(HARVEST_WORKER_STATIONS.grower.site);expect(harvestStock(w.work())).toEqual(before);w.call({type:'assign',id:'carrier',task:'carry'});w.call({type:'assign',id:'cook',task:'prepare'});
  w.near('harvestfieldroute',t=>t.activity==='harvest-source');refused(w,{type:'gather',role:'grower',item:'harvest-produce',quantity:3});walk(w,'grower');refused(w,{type:'gather',role:'carrier',item:'harvest-produce',quantity:3});w.call({type:'gather',role:'grower',item:'harvest-produce',quantity:3});expect(harvestStock(w.work())).toMatchObject({atField:0,fieldCounter:3});
 });
 it('blocks remote steps, duplicate occupancy, worker teleports and forged door arrivals',()=>{
  const w=ready(),p=harvestWorkerPositions(w.work()).carrier;
  for(const e of [{type:'worker-step',role:'carrier',map:p.map,x:p.x+2,y:p.y,dir:'right'},{type:'worker-step',role:'carrier',map:'harvestbarn',x:p.x,y:p.y,dir:p.dir},{type:'worker-step',role:'carrier',map:p.map,x:18,y:24,dir:'up'},{type:'worker-warp',role:'carrier',map:'harvestbarn',x:16,y:18,dir:'up'}])refused(w,e);
  const c=w.controller();w.at('harvestfieldroute',{x:18,y:23,dir:'up'});for(let i=0;i<40;i++)c.tick(50);expect(harvestWorkerAt(w.work(),'grower')).toBe(false);w.at('harvestfieldroute',{x:20,y:24,dir:'up'});walk(w,'grower');
 });
 it('defaults only missing worker/clock fields and rejects blocked, overlapping or out-of-region positions',()=>{
  const s=skip('work'),old=structuredClone(s);delete old.workers;delete old.preparationMinute;expect(validateHarvest(old)).toEqual(s);
  for(const change of [{carrier:{map:'seedlibrary',x:18,y:8,dir:'down'}},{cook:{map:'harvestkitchen',x:15,y:10,dir:'left'}},{grower:{map:'harvestfieldroute',x:23,y:28,dir:'left'}},{coordinator:{map:'harvestgreen',x:39.5,y:25,dir:'left'}}])expect(()=>validateHarvestWorkers({...s.workers,...change})).toThrow('invalid');
  expect(()=>validateHarvest({...freshHarvest(),preparationMinute:360})).toThrow('invalid');
 });
 it('carries three portions through real portals, reloads mid-route and waits at the barn before placement',()=>{
  const s=skip('gather');s.carrierAgreed=true;s.phase='barn-collect';const w=world(fixture(s));w.near('harvestfieldroute',t=>t.activity==='harvest-collect');refused(w,{type:'collect-barn',role:'carrier',item:'harvest-produce',quantity:3});walk(w,'carrier');handoff(w,'collect-barn',3);expect(harvestCargo(w.work())?.quantity).toBe(3);
  w.near('harvestbarn',t=>t.activity==='harvest-barn');refused(w,{type:'place-barn',role:'carrier',item:'harvest-produce',quantity:3});const trace=walk(w,'carrier','barn',true);expect([...new Set(trace.map(p=>p.map))]).toEqual(['harvestfieldroute','harvestgreen','harvestbarn']);expect(trace.some(p=>p.map==='harvestgreen'&&p.x!==77)).toBe(true);
  const projected=getOpeningMap('harvestbarn',{},null,undefined,w.state().oasisJourney);expect(projected.people.filter(p=>p.id==='munawarcarrier')).toHaveLength(1);expect(getOpeningMap('harvestfieldroute',{},null,undefined,w.state().oasisJourney).people.some(p=>p.id==='munawarcarrier')).toBe(false);expect(projected.sprites.find(p=>p.carrierId==='munawarcarrier').asset).toBe('farm-harvest-held-produce-3');
  handoff(w,'place-barn',2);expect(w.work().placedBarn).toBe(false);handoff(w,'place-barn',3);expect(harvestCargo(w.work())).toBeNull();expect(harvestStock(w.work()).barnCounter).toBe(3);refused(w,{type:'place-barn',role:'carrier',item:'harvest-produce',quantity:3});
 });
 it('allocates one reserve, carries two meal portions to the kitchen, and preserves partial clock preparation',()=>{
  const s=skip('barn');s.workers.carrier={...HARVEST_WORKER_STATIONS.carrier.barn};const w=world(fixture(s));w.near('harvestbarn',t=>t.activity==='harvest-barn');refused(w,{type:'allocate',meal:3,reserve:0});w.call({type:'allocate',meal:2,reserve:1});expect(harvestStock(w.work()).barnReserve).toBe(1);
  const snapshot=structuredClone(w.state());applyHarvestEvent(snapshot.oasisJourney.harvest,{type:'skip',id:'kitchen-plan'},true);const k=world(snapshot);k.near('harvestbarn',t=>t.activity==='harvest-meal-pickup');refused(k,{type:'collect-meal',role:'carrier',item:'harvest-produce',quantity:2});walk(k,'carrier','meal');handoff(k,'collect-meal',2);k.reload();expect(harvestCargo(k.work()).quantity).toBe(2);
  k.near('harvestkitchen',t=>t.activity==='harvest-preparation');refused(k,{type:'place-meal',role:'carrier',item:'harvest-produce',quantity:2});const trace=walk(k,'carrier','kitchen',true);expect([...new Set(trace.map(p=>p.map))]).toEqual(['harvestbarn','harvestgreen','harvestkitchen']);handoff(k,'place-meal',2);expect(k.work().preparationMinute).toBe(360);expect(harvestStock(k.work())).toMatchObject({rawAtKitchen:2,barnReserve:1});
  const c=k.controller();c.tick(50);expect(k.work().prepareProgress).toBe(0);k.dispatch(setPaused(true));const before=structuredClone(k.state());for(let i=0;i<10;i++){k.dispatch(tickTime(1));c.tick(50);}expect(k.state()).toEqual(before);k.dispatch(setPaused(false));k.dispatch(tickTime(1));c.tick(50);expect(k.work().prepareProgress).toBe(1);expect(k.work().preparationMinute).toBe(361);
  k.reload();const resumed=k.controller();resumed.tick(50);expect(k.work().prepareProgress).toBe(1);k.dispatch(tickTime(1));resumed.tick(50);expect(k.work().prepared).toBe(true);expect(harvestStock(k.work()).preparedAtKitchen).toBe(2);refused(k,{type:'serve',role:'cook',item:'harvest-produce',quantity:2});walk(k,'cook','serving');k.near('harvestkitchen',t=>t.activity==='harvest-serving');k.call({type:'serve',role:'cook',item:'harvest-produce',quantity:2});expect(harvestStock(k.work())).toMatchObject({barnReserve:1,sharedMeal:2});refused(k,{type:'serve',role:'cook',item:'harvest-produce',quantity:2});k.call({type:'check',condition:'two-shared-one-reserved'});k.at('harvestgreen',{x:39,y:24,dir:'down'});k.call({type:'report'});expect(k.work().reported).toBe(true);walk(k,'carrier','home');walk(k,'cook','home');expect(Object.values(harvestStock(k.work())).reduce((a,b)=>a+b,0)).toBe(3);
 });
 it('starts an untimed construction record at the current clock without catching up two fictitious steps',()=>{
  const s=skip('kitchen-plan');applyHarvestEvent(s,{type:'collect-meal',role:'carrier',map:'harvestbarn',item:'harvest-produce',quantity:2});applyHarvestEvent(s,{type:'place-meal',role:'carrier',map:'harvestkitchen',item:'harvest-produce',quantity:2});s.workers.cook={...HARVEST_WORKER_STATIONS.cook.site};const w=world(fixture(s));w.call({type:'prepare',role:'cook',minute:9999});expect(w.work().prepareProgress).toBe(0);expect(w.work().preparationMinute).toBe(360);refused(w,{type:'prepare',role:'cook',step:2});w.dispatch(tickTime(1));w.call({type:'prepare',role:'cook'});expect(w.work().prepareProgress).toBe(1);refused(w,{type:'prepare',role:'cook'});
 });
 it('keeps normal skips/reset inert and demo canonical skips separate from language records',()=>{
  const w=ready();refused(w,{type:'skip',id:'work'});const before=structuredClone(w.state());w.dispatch(resetDemoHarvest());expect(w.state()).toEqual(before);
  const demo={...before,demo:{opening:structuredClone(before.opening)}};expect(canonicalHarvestCommand(demo,{type:'skip',id:'work'},true)).toEqual({type:'skip',map:'harvestgreen',id:'work'});expect(demo.opening).toEqual(before.opening);
 });
});
