import {describe,it,expect} from 'vitest';
import {exerciseWeaversWork,weaversWorkFixture} from '../../../scripts/resolve-bedouin-weavers-work.mjs';
import {BEDOUIN_WEAVERS_SPACES as spaces,BEDOUIN_WEAVERS_IDS as ids,BEDOUIN_WEAVERS_ART as assets,BEDOUIN_WEAVERS_CAST as cast,BEDOUIN_WEAVERS_STATIONS as stations} from '../oasis/bedouinWeaversPlaces.js';
import {freshBedouinWeaversWork,validateBedouinWeaversWork,applyBedouinWeaversWorkEvent,weaversSame,bedouinWeaversWorkerRoute} from '../oasis/bedouinWeaversWork.js';
import {canonicalBedouinWeaversWorkCommand as canonical,bedouinWeaversReserved,bedouinWeaversWorkAvailable} from '../oasis/bedouinWeaversWorkCommands.js';
import {projectBedouinWeaversMap,projectBedouinWeaversSpace,bedouinWeaversCarry} from '../oasis/bedouinWeaversProjection.js';
import {BedouinWeaversWorkers} from '../../game/systems/BedouinWeaversWorkers.js';
import {NativeGridWalker} from '../../game/systems/NativeGridWalker.js';
import {buildOpeningPlacements} from '../opening/placements.js';
const results=Object.fromEntries(['stripes','checks'].map(v=>[v,exerciseWeaversWork(v,{reload:true})]));
const withWork=(work,variant=work.design||'stripes')=>{const state=weaversWorkFixture(variant);state.oasisJourney.campWeavers.work=structuredClone(work);return state;};
const work=state=>state.oasisJourney.campWeavers.work;
const send=(state,e,physical={})=>{const c=canonical(state,e,false,physical);return c&&applyBedouinWeaversWorkEvent(work(state),c);};
describe('isolated Weavers physical work, with explicit order and clock fixtures',()=>{
 for(const variant of ['stripes','checks'])it(variant+' carries finite supplies through actual doors and returns one inspected cloth',()=>{
  const {state,trace,restores,snapshots}=results[variant],s=work(state);
  expect(restores).toBeGreaterThan(10);expect(s.phase).toBe('reported');expect(s.output).toBe('displayed');expect(weaversSame(s.maker,stations.weaver.home)).toBe(true);
  expect(s.stock).toEqual(variant==='stripes'?{wool:0,cotton:2,red:2,blue:1}:{wool:2,cotton:1,red:1,blue:2});
  expect(trace.filter(e=>e.type==='take-thread')).toHaveLength(variant==='stripes'?2:1);
  expect(trace.filter(e=>e.type==='worker-warp').map(e=>e.map)).toContain('clothshelter');
  expect(trace.filter(e=>e.type==='worker-warp').map(e=>e.map)).toContain('dyestore');
  expect(trace.filter(e=>e.type==='worker-warp'&&e.map==='dyerslane')).toHaveLength(1);
  expect(trace.filter(e=>e.type==='weave-step')).toHaveLength(12);expect(trace.filter(e=>e.type==='dry-step')).toHaveLength(4);
  for(const type of ['take-dye','take-cloth','hang-cloth','inspect-cloth','take-output','display-cloth','report-work'])expect(trace.filter(e=>e.type===type),type).toHaveLength(1);
  expect(snapshots.dry.output).toBe('dry');expect(snapshots.dry.inspected).toBe(false);expect(snapshots['output-carried'].cargo).toBe('cloth');
  expect(Object.keys(state)).toEqual(['opening','oasisJourney','time','settings']);expect(Object.keys(state.oasisJourney.campWeavers)).toEqual(['variant','agreed','work']);
 });
 it('uses the agreed design and refuses production before the earlier real gates',()=>{
  const state=weaversWorkFixture('checks');expect(canonical(state,{type:'start-production',design:'stripes'})).toEqual({type:'start-production',design:'checks'});
  state.oasisJourney.campWeavers.agreed=false;expect(canonical(state,{type:'start-production'})).toBeNull();state.oasisJourney.campWeavers.agreed=true;
  state.opening.facts.campHerdsPassed=false;expect(bedouinWeaversWorkAvailable(state)).toBe(false);expect(canonical(state,{type:'start-production'})).toBeNull();
  state.demo={opening:structuredClone(state.opening)};expect(canonical(state,{type:'start-production'},true)).toEqual({type:'start-production',design:'checks'});
  state.oasisJourney.campWeavers.variant='missing';expect(canonical(state,{type:'start-production'},true)).toBeNull();
 });
 it('accepts property-order changes while rejecting corrupt quantities, clocks, cargo and working feet',()=>{
  const s=results.stripes.snapshots['woven-4'];expect(validateBedouinWeaversWork(Object.fromEntries(Object.entries(s).reverse()))).toEqual(s);
  expect(validateBedouinWeaversWork(Object.fromEntries(Object.entries(freshBedouinWeaversWork()).reverse())).phase).toBe('idle');
  for(const mutate of [s=>s.stock.wool++,s=>s.delivered.thread--,s=>s.cargo='thread',s=>s.progress=12,s=>s.workMinute=-1,s=>s.maker.x++,s=>s.maker.x=.5,s=>s.extra=true,s=>s.stock.extra=1,s=>s.output='displayed']){
   const bad=structuredClone(s);mutate(bad);expect(()=>validateBedouinWeaversWork(bad)).toThrow();
  }
  for(const saved of Object.values(results.checks.snapshots))expect(validateBedouinWeaversWork(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
 });
 it('refuses distant collection, impossible steps and unauthored warps',()=>{
  const state=weaversWorkFixture();expect(send(state,{type:'start-production'})).toBe(true);
  expect(canonical(state,{type:'take-thread'})).toBeNull();
  for(const e of [{type:'worker-step',map:'weaverscourt',x:10,y:9,dir:'up'},{type:'worker-step',map:'weaverscourt',x:39,y:23,dir:'left'},{type:'worker-warp',map:'clothshelter',x:10,y:9,dir:'up'}])expect(canonical(state,e)).toBeNull();
  const route=bedouinWeaversWorkerRoute(work(state));expect(route.warp.to).toBe('clothshelter');
 });
 it('reserves both player feet, residents and other workers, including a remote door arrival',()=>{
  const state=weaversWorkFixture();send(state,{type:'start-production'});const s=work(state),p={map:'weaverscourt',x:39,y:23,dir:'right'},e={type:'worker-step',...p};
  for(const physical of [{player:p},{playerTarget:p},{entityTargets:[{id:'another-maker',...p}]}])expect(canonical(state,e,false,physical)).toBeNull();
  expect(canonical(state,e)).toEqual(e);expect(bedouinWeaversReserved(state,s,{},stations.coordinator.home,true)).toBe(true);
  expect(bedouinWeaversReserved(state,s,{},s.maker)).toBe(true);
  const route=bedouinWeaversWorkerRoute(s);s.maker={map:route.map,x:route.x,y:route.y,dir:route.dir};
  const arrival={map:route.warp.to,x:route.warp.x,y:route.warp.y,dir:route.warp.dir};
  expect(canonical(state,{type:'worker-warp',...arrival},false,{playerTarget:arrival})).toBeNull();expect(canonical(state,{type:'worker-warp',...arrival})).toBeTruthy();
 });
 it('stops moving, working and advancing the pose while a panel or clock is paused',()=>{
  for(const saved of [results.stripes.snapshots.started,results.stripes.snapshots['woven-4'],results.stripes.snapshots.drying]){
   const state=withWork(saved);state.time.totalGameMinutes=99;let halted=true;
   const worker=new BedouinWeaversWorkers(()=>state,()=>null,(e,p)=>send(state,e,p),()=>halted),before=JSON.stringify(work(state));
   for(let i=0;i<80;i++)worker.tick(50);expect(JSON.stringify(work(state))).toBe(before);expect(worker.poseElapsed).toBe(0);
   halted=false;state.time.isPaused=true;worker.tick(50);expect(JSON.stringify(work(state))).toBe(before);
   expect(canonical(state,{type:saved.phase==='drying'?'dry-step':'weave-step'})).toBeNull();
  }
 });
 it('allows one unit per new local minute, no catch-up burst, and safely rebases a backward clock',()=>{
  const state=withWork(results.stripes.snapshots['woven-4']);state.time.totalGameMinutes=400;
  expect(send(state,{type:'weave-step',step:12})).toBeNull();expect(send(state,{type:'weave-step'})).toBe(true);expect(work(state).progress).toBe(5);
  expect(send(state,{type:'weave-step'})).toBeNull();state.time.totalGameMinutes=1;
  expect(canonical(state,{type:'weave-step'})).toEqual({type:'work-clock',minute:1});send(state,{type:'weave-step'});expect(work(state).progress).toBe(5);
  state.time.totalGameMinutes=2;send(state,{type:'weave-step'});expect(work(state).progress).toBe(6);
  state.time.totalGameMinutes=NaN;expect(send(state,{type:'weave-step'})).toBeNull();
 });
 it('requires the actual dry frame and physical coordinator return before inspection or reporting',()=>{
  const state=withWork(results.stripes.snapshots.drying);state.time.totalGameMinutes=99;
  state.opening={...state.opening,map:'dyerslane',position:{x:35,y:25,dir:'up'}};expect(canonical(state,{type:'inspect-cloth'})).toBeNull();
  state.oasisJourney.campWeavers.work=structuredClone(results.stripes.snapshots.dry);state.opening.map='weaverscourt';expect(canonical(state,{type:'inspect-cloth'})).toBeNull();
  state.opening.map='dyerslane';expect(send(state,{type:'inspect-cloth'})).toBe(true);expect(send(state,{type:'inspect-cloth'})).toBeNull();expect(send(state,{type:'report-work'})).toBeNull();
  state.oasisJourney.campWeavers.work=structuredClone(results.stripes.snapshots.displayed);state.opening={...state.opening,map:'weaverscourt',position:{x:37,y:28,dir:'up'}};
  expect(send(state,{type:'report-work'})).toBeNull();work(state).maker={...stations.weaver.report};expect(send(state,{type:'report-work'})).toBe(true);expect(send(state,{type:'report-work'})).toBeNull();
 });
 it('reloads during an actual half-step without spending a supply twice',()=>{
  let state=weaversWorkFixture();const emit=(e,p)=>send(state,e,p);send(state,{type:'start-production'});
  let worker=new BedouinWeaversWorkers(()=>state,()=>null,emit);worker.tick(50);worker.tick(50);
  expect(worker.currentWalker().motion).toBeTruthy();const before=structuredClone(work(state));state=JSON.parse(JSON.stringify(state));worker=new BedouinWeaversWorkers(()=>state,()=>null,emit);
  expect(work(state)).toEqual(before);for(let i=0;i<1100&&work(state).phase!=='weave';i++)worker.tick(50);
  // The two wool trips exceed this sample window, but every accepted partial state remains conserved.
  expect(validateBedouinWeaversWork(work(state))).toEqual(work(state));expect(work(state).taken.thread-work(state).delivered.thread).toBe(work(state).cargo==='thread'?1:0);
 });
 it('reserves the walking destination and uses reduced-motion poses without moving feet',()=>{
  const state=weaversWorkFixture();send(state,{type:'start-production'});const player={map:'weavingtent',walker:new NativeGridWalker({x:13,y:12,dir:'up'},()=>false)};
  const worker=new BedouinWeaversWorkers(()=>state,()=>player,(e,p)=>send(state,e,p));worker.tick(50);
  const next=worker.physical().entityTargets[0];expect(next).toBeTruthy();expect(worker.occupied(next.map,next.x,next.y)).toBe(true);
  state.oasisJourney.campWeavers.work=structuredClone(results.stripes.snapshots['woven-4']);state.settings.reducedMotion=true;worker.tick(50);
  expect(worker.displayWorker('weaverscourt').poseFrame).toBe(0);expect(worker.displayWorker('weaverscourt').frame).toBe(0);
  state.settings.reducedMotion=false;for(let i=0;i<5;i++)worker.tick(50);expect(worker.displayWorker('weaverscourt').poseFrame).toBeGreaterThan(0);
 });
 it('keeps one maker and identical collision in all six projected rooms without mutating the compiler',()=>{
  const compiled=buildOpeningPlacements({spaces,ids,assets,cast}),before=JSON.stringify(compiled);
  for(const result of Object.values(results))for(const s of Object.values(result.snapshots)){
   const projected=Object.fromEntries(Object.keys(ids).map(id=>[id,projectBedouinWeaversMap(compiled.maps[id],s,compiled.maps)]));
   expect(Object.values(projected).flatMap(m=>m.people.filter(p=>p.id===stations.weaver.person))).toHaveLength(1);
   for(const id of Object.keys(ids)){
    expect(projected[id].collision,id).toEqual(compiled.maps[id].collision);
    const rebuilt=buildOpeningPlacements({spaces:Object.fromEntries(Object.keys(ids).map(id=>[id,projectBedouinWeaversSpace(id,s)])),ids,assets,cast}).maps[id];
    // Projection appends the cord; compare authored placement values independently of array order.
    const placements=map=>map.sprites.map(p=>({asset:p.asset,x:p.x,y:p.y,width:p.width,height:p.height,depth:p.depth})).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
    expect(placements(projected[id]),id).toEqual(placements(rebuilt));
   }
  }
  expect(JSON.stringify(compiled)).toBe(before);
 });
 it('uses sixteen native grip entries for every actual cargo kind',()=>{
  for(const result of Object.values(results))for(const key of ['thread-1','dye-collected','cloth-carried'])for(const dir of ['down','left','right','up'])for(const frame of [0,1,2,3]){
   const held=bedouinWeaversCarry(result.snapshots[key],dir,frame);expect(assets[held.carryAsset]).toBeTruthy();expect(held.carryGrip.frame).toBe(frame);expect(held.carryGrip.layer).toBe(dir==='up'?'behind':'front');
   expect(held.carryGrip.y+assets[held.carryAsset].h).toBeLessThan(24);
  }
 });
});
