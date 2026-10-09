import {describe,it,expect} from 'vitest';
import {freshBedouinDeparture,validateBedouinDeparture,applyBedouinDepartureEvent,BEDOUIN_DEPARTURE_DEMO_SKIPS,bedouinDepartureConversation} from '../oasis/bedouinDeparture.js';
import {bedouinDepartureDemoMoment,BEDOUIN_DEPARTURE_DEMO_MOMENTS} from '../oasis/bedouinDepartureDemo.js';
import {canonicalBedouinDepartureCommand} from '../oasis/bedouinDepartureCommands.js';
import {projectBedouinDepartureSpace} from '../oasis/bedouinDepartureProjection.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {NativeGridWalker} from '../../game/systems/NativeGridWalker.js';
describe('Departure independent demo chapters and coherent skips',()=>{
 for(const order of ['blue','green'])for(const last of ['hill','valley'])it(order+' '+last+' retains safe partial chapters without learning evidence',()=>{
  for(const [id,p]of Object.entries(BEDOUIN_DEPARTURE_DEMO_MOMENTS)){
   const s=bedouinDepartureDemoMoment(id,order,last,400),space=projectBedouinDepartureSpace(p.map,s.work);
   expect(validateBedouinDeparture(JSON.parse(JSON.stringify(s)),{demo:true})).toEqual(s);expect(s.order).toBe(order);expect(s.lastLandmark).toBe(last);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);
   expect(nativeSpaceBlocked(space,p.position.x,p.position.y)).toBe(false);expect(space.people.some(n=>n.x===p.position.x&&n.y===p.position.y)).toBe(false);
   const c=bedouinDepartureConversation(s);if(c)expect(c.map).toBe(p.map);
   const walker=new NativeGridWalker(p.position,(x,y)=>nativeSpaceBlocked(space,x,y)||space.people.some(n=>n.x===x&&n.y===y));
   expect(walker.walkTo(space.start,space.w,space.h)).toBe(true);
  }
 });
 it('uses the canonical local clock and advances each story consequence once',()=>{
  const state={opening:{map:'bedroom',position:{x:7,y:3,dir:'down'}},demo:{opening:{map:'bedroom',position:{x:7,y:3,dir:'down'}}},oasisJourney:{campDeparture:freshBedouinDeparture()},time:{totalGameMinutes:400}},s=state.oasisJourney.campDeparture;
  for(const id of BEDOUIN_DEPARTURE_DEMO_SKIPS){
   const e=canonicalBedouinDepartureCommand(state,{type:'skip',id,order:'green',lastLandmark:'hill',minute:999},true);expect(e.minute).toBe(400);expect(applyBedouinDepartureEvent(s,e,{demo:true})).toBe(true);expect(validateBedouinDeparture(s,{demo:true})).toEqual(s);
   const before=structuredClone(s);expect(applyBedouinDepartureEvent(s,e,{demo:true})).toBe(true);expect(s).toEqual(before);
  }
  expect(s.phase).toBe('reported');expect(s.work.reported).toBe(true);expect(s.departureTime).toBe('evening');expect(s.readings).toHaveLength(5);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(state.opening).toEqual({map:'bedroom',position:{x:7,y:3,dir:'down'}});
 });
 it('can skip forward from every chapter and never rewinds later work',()=>{
  for(const id of Object.keys(BEDOUIN_DEPARTURE_DEMO_MOMENTS)){
   const s=bedouinDepartureDemoMoment(id,'blue','valley',400);expect(applyBedouinDepartureEvent(s,{type:'skip',id:'reading',minute:401},{demo:true})).toBe(true);expect(s.phase).toBe('reported');expect(s.readings).toHaveLength(5);expect(validateBedouinDeparture(s,{demo:true})).toEqual(s);
   const before=structuredClone(s);for(const skip of BEDOUIN_DEPARTURE_DEMO_SKIPS)applyBedouinDepartureEvent(s,{type:'skip',id:skip,minute:402},{demo:true});expect(s).toEqual(before);
  }
 });
 it('refuses normal skips, unknown chapters, invalid variants and unsafe clocks',()=>{
  const s=freshBedouinDeparture(),before=structuredClone(s);expect(applyBedouinDepartureEvent(s,{type:'skip',id:'reading',minute:400})).toBe(false);expect(s).toEqual(before);
  for(const args of [['missing','blue','hill',400],['plan','red','hill',400],['plan','blue','slope',400],['plan','blue','hill',-1],['plan','blue','hill',1.5]])expect(bedouinDepartureDemoMoment(...args)).toBeNull();
  for(const e of [{id:'missing',minute:1},{id:'reading',minute:-1},{id:'reading',minute:1,order:'red'},{id:'reading',minute:1,lastLandmark:'slope'}])expect(applyBedouinDepartureEvent(s,{type:'skip',...e},{demo:true})).toBe(false);expect(s).toEqual(before);
 });
});
