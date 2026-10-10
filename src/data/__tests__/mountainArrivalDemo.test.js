import {describe,it,expect} from 'vitest';
import {freshMountainArrival,validateMountainArrival,applyMountainArrivalEvent,mountainArrivalConversation,MOUNTAIN_ARRIVAL_DEMO_SKIPS} from '../oasis/mountainArrival.js';
import {mountainArrivalDemoMoment,mountainArrivalDemoPose,MOUNTAIN_ARRIVAL_DEMO_MOMENTS} from '../oasis/mountainArrivalDemo.js';
import {canonicalMountainArrivalCommand} from '../oasis/mountainArrivalCommands.js';
import {projectMountainArrivalSpace} from '../oasis/mountainArrivalProjection.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {NativeGridWalker} from '../../game/systems/NativeGridWalker.js';
import {exerciseMountainArrivalStory} from '../../../scripts/mountain-arrival-story-exercise.mjs';
const prior=()=>({opening:{profile:'reader',map:'mountainroad',position:{x:57,y:27,dir:'right'},words:{prior:{taughtAt:1}},letters:{prior:true},trialHistory:[{id:'prior'}],facts:{campMasterPassed:true}},oasisJourney:{campaign:{pages:['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp']},campDeparture:{reported:true}}});
describe('Mountain Arrival source demo chapters and coherent forward skips',()=>{
 for(const situation of ['heat','cold'])it(situation+' retains every safe chapter, requested place and unheard active question',()=>{
  for(const id of Object.keys(MOUNTAIN_ARRIVAL_DEMO_MOMENTS)){
   const s=mountainArrivalDemoMoment(id,situation),p=mountainArrivalDemoPose(id,situation),space=projectMountainArrivalSpace(p.map,s.work);
   expect(validateMountainArrival(JSON.parse(JSON.stringify(s)),{demo:true})).toEqual(s);expect(s.situation).toBe(situation);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);
   expect(nativeSpaceBlocked(space,p.position.x,p.position.y)).toBe(false);expect(space.people.some(n=>n.x===p.position.x&&n.y===p.position.y)).toBe(false);
   const c=mountainArrivalConversation(s);if(c){expect(c.map).toBe(p.map);expect(s.turn).toBe(0);expect(s.heard).toBe(false);expect(s.models).toEqual([]);const npc=space.people.find(n=>n.id===c.person);expect(Math.abs(npc.x-p.position.x)+Math.abs(npc.y-p.position.y)).toBe(1);}
   const walker=new NativeGridWalker(p.position,(x,y)=>nativeSpaceBlocked(space,x,y)||space.people.some(n=>n.x===x&&n.y===y));expect(walker.walkTo(space.start,space.w,space.h)).toBe(true);
  }
 });
 for(const situation of ['heat','cold'])it(situation+' advances each shared consequence once and keeps earlier normal records exact',()=>{
  const state=prior(),normal=structuredClone(state.opening),earlier=structuredClone(state.oasisJourney);state.demo={opening:{map:'bedroom',position:{x:7,y:3,dir:'down'}}};state.oasisJourney.mountainArrival=freshMountainArrival();const s=state.oasisJourney.mountainArrival;
  for(const id of MOUNTAIN_ARRIVAL_DEMO_SKIPS){
   const e=canonicalMountainArrivalCommand(state,{type:'skip',id,situation},true);expect(e).toBeTruthy();expect(applyMountainArrivalEvent(s,e,{demo:true})).toBe(true);expect(validateMountainArrival(s,{demo:true})).toEqual(s);
   const before=structuredClone(s);expect(applyMountainArrivalEvent(s,e,{demo:true})).toBe(true);expect(s).toEqual(before);
  }
  expect(s.phase).toBe('reported');expect(s.work.reported).toBe(true);expect(s.work.traveller.map).toBe('ridgesquare');expect(s.readings).toHaveLength(4);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(state.opening).toEqual(normal);for(const[k,v]of Object.entries(earlier))expect(state.oasisJourney[k]).toEqual(v);
 });
 it('never rewinds later work or changes the chosen destination through a conflicting valid request',()=>{
  for(const situation of ['heat','cold'])for(const chapter of Object.keys(MOUNTAIN_ARRIVAL_DEMO_MOMENTS)){
   const s=mountainArrivalDemoMoment(chapter,situation);expect(applyMountainArrivalEvent(s,{type:'skip',id:'reading',situation:situation==='heat'?'cold':'heat'},{demo:true})).toBe(true);expect(s.situation).toBe(situation);expect(s.work.destination).toBe(situation==='heat'?'shade':'inside');
   const before=structuredClone(s);for(const id of MOUNTAIN_ARRIVAL_DEMO_SKIPS)expect(applyMountainArrivalEvent(s,{type:'skip',id},{demo:true})).toBe(true);expect(s).toEqual(before);expect(validateMountainArrival(s,{demo:true})).toEqual(s);
  }
 });
 for(const situation of ['heat','cold'])for(const[startChapter,skipBefore]of[['request','clarification'],['rest','account']])it(situation+' continues real remaining walks and conversations after '+skipBefore+' without demo learning evidence',()=>{
  const p=prior(),result=exerciseMountainArrivalStory(p,situation,{demo:true,startChapter,skipBefore}),s=result.state.oasisJourney.mountainArrival;
  expect(s.phase).toBe('reported');expect(s.work.reported).toBe(true);expect(s.readings).toHaveLength(4);expect(s.returns).toHaveLength(6);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(result.state.opening).toEqual(p.opening);expect(result.restores).toContain('returning');expect(result.events.some(e=>e.type==='traveller-step')).toBe(true);
  if(startChapter==='request')expect(result.restores).toContain('escort');
 });
 it('rejects normal bypasses, invalid chapters and situations without changing the source leaf',()=>{
  const state=prior();state.oasisJourney.mountainArrival=freshMountainArrival();state.demo={opening:structuredClone(state.opening)};const s=state.oasisJourney.mountainArrival,before=structuredClone(s);
  expect(canonicalMountainArrivalCommand(state,{type:'skip',id:'reading'})).toBeNull();expect(applyMountainArrivalEvent(s,{type:'skip',id:'reading'})).toBe(false);
  for(const e of [{id:'missing'},{id:'reading',situation:'snow'},{id:'reading',situation:null}]){expect(canonicalMountainArrivalCommand(state,{type:'skip',...e},true)).toBeNull();expect(applyMountainArrivalEvent(s,{type:'skip',...e},{demo:true})).toBe(false);}expect(s).toEqual(before);
  expect(mountainArrivalDemoMoment('unknown','heat')).toBeNull();expect(mountainArrivalDemoMoment('welcome','snow')).toBeNull();expect(mountainArrivalDemoPose('unknown','cold')).toBeNull();expect(mountainArrivalDemoPose('rest','snow')).toBeNull();
 });
});
