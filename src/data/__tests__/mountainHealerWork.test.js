import {describe,it,expect} from 'vitest';
import {freshMountainHealerWork,validateMountainHealerWork,healerMovement,applyMountainHealerWorkEvent} from '../oasis/mountainHealerWork.js';
import {canonicalMountainHealerWorkCommand} from '../oasis/mountainHealerWorkCommands.js';
import {exerciseMountainHealerWork} from '../../../scripts/mountain-healer-work-exercise.mjs';

// Synthetic state only for guard tests, not a played campaign or earned learning claim.
const parent=()=>({opening:{map:'ridgeentry',position:{x:53,y:19,dir:'left'},facts:{campMasterPassed:true,mountainArrivalPassed:true},words:{old:{taughtAt:1}},letters:{old:{seen:true}},trialHistory:[{district:'earlier'}]},oasisJourney:{campaign:{pages:['bedouin_camp']},mountainArrival:{earlier:true}},time:{isPaused:false},settings:{reducedMotion:false}});
const played=()=>exerciseMountainHealerWork(parent(),{destination:'inside',order:'chair-first'});
const snapshot=(run,label)=>structuredClone(run.snapshots.find(s=>s.label===label).work);
describe('Healer finite requests and source save guards',()=>{
 it('accepts an absent work leaf and independently reordered keys without inventing supplies',()=>{
  const fresh=freshMountainHealerWork();expect(validateMountainHealerWork()).toEqual(fresh);
  expect(validateMountainHealerWork(Object.fromEntries(Object.entries(fresh).reverse()))).toEqual(fresh);
 });
 it('keeps both task orders finite, with one towel and no changes to earlier learning',()=>{
  for(const destination of ['inside','shade'])for(const order of ['chair-first','message-first']){
   const p=parent(),run=exerciseMountainHealerWork(p,{destination,order});expect(run.state.oasisJourney.mountainHealer.work.phase).toBe('reported');expect(run.state.oasisJourney.mountainHealer.work.towel).toEqual({store:0,carried:false,placed:destination});expect(run.state.opening.words).toEqual(p.opening.words);expect(run.state.opening.trialHistory).toEqual(p.opening.trialHistory);
  }
 });
 it('rejects duplicated towel stock and an unprepared visitor arrival in restored work',()=>{
  const run=played(),carrying=snapshot(run,'carrying');carrying.towel.store=1;expect(()=>validateMountainHealerWork(carrying)).toThrow(/invalid/);
  const prepared=snapshot(run,'prepared-and-arrived');prepared.prepared=false;prepared.towel={store:1,carried:false,placed:null};expect(()=>validateMountainHealerWork(prepared)).toThrow(/invalid/);
 });
 it('rejects unknown maps, fractional positions and unexpected actor fields',()=>{
  for(const mutation of [s=>s.actors.steward.map='__proto__',s=>s.actors.steward.x=12.5,s=>s.actors.relative.carried=1]){
   const s=freshMountainHealerWork();mutation(s);expect(()=>validateMountainHealerWork(s)).toThrow(/invalid/);
  }
 });
 it('rejects a helper in a place outside the current task route',()=>{
  const s=snapshot(played(),'carrying');Object.assign(s.actors.steward,{map:'healerherbgarden',x:9,y:30});expect(()=>validateMountainHealerWork(s)).toThrow(/invalid/);
 });
 it('requires Arrival completion and the actual recorded requests before starting work',()=>{
  const state=parent();state.oasisJourney.mountainHealer={work:freshMountainHealerWork(),quietRequested:true,familyRequested:true,recipient:'courtmunaaccompanier',initialDestination:'shade'};state.opening.map='healerreception';state.opening.position={x:11,y:13,dir:'right'};
  delete state.opening.facts.mountainArrivalPassed;expect(canonicalMountainHealerWorkCommand(state,{type:'record-requests',mountainArrivalPassed:true})).toBeNull();state.opening.facts.mountainArrivalPassed=true;state.oasisJourney.mountainHealer.familyRequested=false;expect(canonicalMountainHealerWorkCommand(state,{type:'record-requests',familyRequested:true})).toBeNull();
 });
 it('derives the requested place from the story instead of caller destination fields',()=>{
  const state=parent();state.oasisJourney.mountainHealer={work:freshMountainHealerWork(),quietRequested:true,familyRequested:true,recipient:'courtmunaaccompanier',initialDestination:'shade'};state.opening.map='healerreception';state.opening.position={x:11,y:13,dir:'right'};
  expect(canonicalMountainHealerWorkCommand(state,{type:'record-requests',destination:'inside'})).toEqual({type:'record-requests',destination:'shade'});
 });
 it('rejects skipped squares, arbitrary warps and unknown worker roles',()=>{
  const s=snapshot(played(),'carrying'),a=s.actors.steward;
  expect(healerMovement(s,{type:'worker-step',role:'steward',map:a.map,x:a.x+2,y:a.y,dir:'right'})).toBeNull();
  expect(healerMovement(s,{type:'worker-warp',role:'steward',map:'healerquietroom',x:13,y:17,dir:'up'})).toBeNull();
  expect(healerMovement(s,{type:'worker-step',role:'__proto__',map:a.map,x:a.x,y:a.y+1,dir:'down'})).toBeNull();
 });
 it('reserves actual player and in-flight player/worker destinations',()=>{
  const s=snapshot(played(),'carrying'),a=s.actors.steward,state=parent();state.oasisJourney.mountainHealer={work:s};state.opening.map='healerherbgarden';state.opening.position={x:9,y:30,dir:'up'};
  const e={type:'worker-step',role:'steward',map:a.map,x:a.x+1,y:a.y,dir:'right'};expect(canonicalMountainHealerWorkCommand(state,e)).not.toBeNull();
  for(const physical of [{player:{map:e.map,x:e.x,y:e.y}},{playerTarget:{map:e.map,x:e.x,y:e.y}},{entityTargets:[{role:'relative',map:e.map,x:e.x,y:e.y}]}])expect(canonicalMountainHealerWorkCommand(state,e,false,physical)).toBeNull();
 });
 it('does not move or repeat consequences while paused, halted or already reported',()=>{
  const run=played();expect(run.heldPanelAndPausedClockExact).toBe(true);const s=run.state.oasisJourney.mountainHealer.work,before=structuredClone(s);expect(applyMountainHealerWorkEvent(s,{type:'report-help'})).toBe(false);expect(s).toEqual(before);
  const state=parent();state.oasisJourney.mountainHealer={work:snapshot(run,'carrying')};const a=state.oasisJourney.mountainHealer.work.actors.steward,e={type:'worker-step',role:'steward',map:a.map,x:a.x+1,y:a.y,dir:'right'};state.time.isPaused=true;expect(canonicalMountainHealerWorkCommand(state,e)).toBeNull();state.time.isPaused=false;expect(canonicalMountainHealerWorkCommand(state,e,false,{halted:true})).toBeNull();
 });
});
