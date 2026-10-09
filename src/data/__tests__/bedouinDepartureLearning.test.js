import {describe,it,expect} from 'vitest';
import {freshOpeningLearning,openingProgress} from '../opening/learning.js';
import {freshBedouinDeparture,applyBedouinDepartureEvent,bedouinDepartureConversation} from '../oasis/bedouinDeparture.js';
import {bedouinDepartureDemoMoment} from '../oasis/bedouinDepartureDemo.js';
import {canonicalBedouinDepartureCommand,bedouinDepartureCanWrite} from '../oasis/bedouinDepartureCommands.js';
import {BEDOUIN_DEPARTURE_DISTRICT} from '../oasis/bedouinDepartureCurriculum.js';
const fixture=profile=>{
 const o={...freshOpeningLearning(),profile,map:'departurecircle',position:{x:33,y:28,dir:'right'},facts:{campStarsPassed:true}};
 o.words=Object.fromEntries(BEDOUIN_DEPARTURE_DISTRICT.words.map(id=>[id,{heardAt:1,taughtAt:2,primary:profile==='beginner'?'listen':'read',modalities:{listen:{taughtAt:2},read:{taughtAt:2}}}]));
 const s=freshBedouinDeparture();applyBedouinDepartureEvent(s,{type:'start',order:'blue',lastLandmark:'valley'});
 return {opening:o,oasisJourney:{campDeparture:s,campStars:{reported:true,work:{reported:true}},campaign:{pages:['farmland']}}};
};
describe('Departure taught modality and source readiness guards',()=>{
 for(const profile of ['reader','letters','beginner'])it(profile+' hears only a taught current-modality conversation',()=>{
  const state=fixture(profile),c=bedouinDepartureConversation(state.oasisJourney.campDeparture),e={type:'hear',id:c.id,turn:0,revision:1};
  expect(canonicalBedouinDepartureCommand(state,e)).toBeTruthy();
  for(const damage of [w=>delete w.taughtAt,w=>delete w.modalities[state.opening.words.majlis.primary].taughtAt,w=>w.primary='unpractised']){
   const corrupt=structuredClone(state);damage(corrupt.opening.words.majlis);expect(canonicalBedouinDepartureCommand(corrupt,e)).toBeNull();expect(corrupt.oasisJourney.campDeparture.heard).toBe(false);
  }
 });
 it('keeps writing unavailable to beginners and requires both familiar models and read teaching otherwise',()=>{
  const state=fixture('reader'),s=bedouinDepartureDemoMoment('council','blue','valley',400);s.turn=3;state.oasisJourney.campDeparture=s;
  expect(bedouinDepartureCanWrite(state.opening,s)).toBe(false);s.practised=['dpTomorrowEvening','dpTomorrowMorning'];expect(bedouinDepartureCanWrite(state.opening,s)).toBe(true);
  delete state.opening.words.majlis.modalities.read.taughtAt;expect(bedouinDepartureCanWrite(state.opening,s)).toBe(false);state.opening.profile='beginner';expect(bedouinDepartureCanWrite(state.opening,s)).toBe(false);
 });
 it('does not treat fresh cards or assisted practice as the existing 97 percent readiness',()=>{
  const o=fixture('reader').opening;for(const w of Object.values(o.words))w.modalities.read={taughtAt:2,assisted:10,independent:0,lastCorrect:true,card:{reps:5,stability:100,last_review:new Date(100000).toISOString()}};
  expect(BEDOUIN_DEPARTURE_DISTRICT.strong).toBe(.97);expect(openingProgress(o,100000,BEDOUIN_DEPARTURE_DISTRICT)).toEqual({total:20,taught:20,strong:0,ratio:0,ready:false});
  delete o.words.majlis.taughtAt;expect(openingProgress(o,100000,BEDOUIN_DEPARTURE_DISTRICT).ready).toBe(false);
 });
 it('allows separate demo support without inserting taught words or normal attempts',()=>{
  const state=fixture('beginner');state.demo={opening:{map:state.opening.map,position:state.opening.position}};state.opening.words={};const before=structuredClone(state.opening),c=bedouinDepartureConversation(state.oasisJourney.campDeparture);
  const e=canonicalBedouinDepartureCommand(state,{type:'hear',id:c.id,turn:0,revision:1},true);expect(e).toBeTruthy();expect(applyBedouinDepartureEvent(state.oasisJourney.campDeparture,e,{demo:true})).toBe(true);expect(state.opening).toEqual(before);expect(state.oasisJourney.campDeparture.attempts).toEqual([]);
 });
});
