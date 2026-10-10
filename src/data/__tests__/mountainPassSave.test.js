import {describe,it,expect} from 'vitest';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {freshMountainPass,applyMountainPassEvent,mountainPassConversation} from '../oasis/mountainPass.js';
import {freshOpeningLearning} from '../opening/learning.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';
import journeyReducer,{resetDemoMountainPass,setDemoMountainPassMoment,mountainPassCommand} from '../../store/slices/oasisJourneySlice.js';
import demoReducer,{resetDemoMountainPassChecks,setDemoOpeningFact} from '../../store/slices/demoSlice.js';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
const previous=()=>{const j=freshOasisJourney();delete j.mountainPass;j.campaign.met=['bedouin_camp'];j.campaign.pages=['bedouin_camp'];return j;};
describe('Pass Departure preserves normal saves at the additive root boundary',()=>{
 it('adds only the absent Pass leaf without changing any previous journey or input',()=>{
  const old=previous(),before=structuredClone(old),loaded=validateOasisJourney(old);
  expect(old).toEqual(before);expect(loaded.mountainPass).toEqual(freshMountainPass());
  for(const[k,v]of Object.entries(old))expect(loaded[k]).toEqual(v);
 });
 for(const profile of ['reader','letters','beginner'])it(profile+' retains words, letters and journeys through the public backup codec',()=>{
  const opening={...freshOpeningLearning(),profile,facts:{mountainShelterPassed:true},words:{bayt:{heardAt:1,taughtAt:2,primary:'listen',modalities:{listen:{taughtAt:2,independent:4}}}},letters:{ba:{recognized:true}}},old={opening,oasisJourney:previous()},before=structuredClone(old),loaded=readBackup(buildBackup(old)).data;
  expect(old).toEqual(before);expect(loaded.opening).toEqual(opening);expect(loaded.oasisJourney.mountainPass).toEqual(freshMountainPass());
  for(const[k,v]of Object.entries(old.oasisJourney))expect(loaded.oasisJourney[k]).toEqual(v);
 });
 it('round-trips partial models and a recoverable wrong reply without recording raw text',()=>{
  const s=freshMountainPass();expect(applyMountainPassEvent(s,{type:'start',variant:'wrong-need',route:'station-first',weatherVariant:'west-wet',shelterVariant:'rana-quiet'})).toBe(true);
  const c=mountainPassConversation(s),context={id:c.id,map:c.map,person:c.person,turn:s.turn,revision:s.revision},state={opening:freshOpeningLearning(),oasisJourney:{...previous(),mountainPass:s}};
  expect(readBackup(buildBackup(state)).data).toEqual(state);expect(applyMountainPassEvent(s,{type:'hear',...context})).toBe(true);
  for(const line of c.turns[0].choices){expect(applyMountainPassEvent(s,{type:'model',...context,line})).toBe(true);expect(readBackup(buildBackup(state)).data).toEqual(state);}
  expect(applyMountainPassEvent(s,{type:'answer',...context,selected:c.turns[0].choices[1],mode:'selected',token:'source-wrong',at:1})).toBe(true);
  const loaded=readBackup(buildBackup(state)).data;expect(loaded).toEqual(state);expect(loaded.oasisJourney.mountainPass.attempts[0].correct).toBe(false);expect(loaded.oasisJourney.mountainPass.attempts[0].text).toBeUndefined();
 });
 it('rejects forged guide, checks, corrections and readings without changing the live input',()=>{
  const state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney()},before=structuredClone(state);
  for(const damage of [s=>s.work.guide.x=999,s=>s.work.checked=['shelter'],s=>s.corrected=true,s=>s.phase='reported',s=>s.readings=['future-condition'],s=>s.extra='raw reply']){
   const bad=structuredClone(state);damage(bad.oasisJourney.mountainPass);const unchanged=structuredClone(bad);
   expect(()=>readBackup(buildBackup(bad))).toThrow(/invalid/);expect(bad).toEqual(unchanged);expect(state).toEqual(before);
  }
 });
 it('blocks demo chapter, skip, reset and pass actions in a normal store',()=>{
  const store=configureStore({reducer:combineReducers({oasisJourney:journeyReducer,demo:demoReducer,opening:(s=freshOpeningLearning())=>s,time:(s={isPaused:false})=>s})}),before=structuredClone(store.getState());
  store.dispatch(setDemoMountainPassMoment({id:'remembered',variant:'wrong-time',route:'shelter-first',weatherVariant:'east-wet',shelterVariant:'sami-quiet'}));store.dispatch(resetDemoMountainPass());store.dispatch(resetDemoMountainPassChecks());store.dispatch(setDemoOpeningFact('mountainPassPassed'));store.dispatch(mountainPassCommand({type:'skip',id:'reading'}));
  expect(store.getState()).toEqual(before);
 });
});
