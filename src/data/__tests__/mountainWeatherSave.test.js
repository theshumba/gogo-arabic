import {describe,it,expect} from 'vitest';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {freshMountainWeather,applyMountainWeatherEvent,mountainWeatherConversation} from '../oasis/mountainWeather.js';
import {freshOpeningLearning} from '../opening/learning.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';
import journeyReducer,{resetDemoMountainWeather,setDemoMountainWeatherMoment,mountainWeatherCommand} from '../../store/slices/oasisJourneySlice.js';
import demoReducer,{resetDemoMountainWeatherChecks,setDemoOpeningFact} from '../../store/slices/demoSlice.js';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
const previous=()=>{const j=freshOasisJourney();delete j.mountainWeather;j.campaign.met=['bedouin_camp'];j.campaign.pages=['bedouin_camp'];return j;};
describe('Weather Ridge additive normal save connection',()=>{
 it('adds only an absent Weather leaf, preserving earlier records and the input',()=>{
  const old=previous(),before=structuredClone(old),loaded=validateOasisJourney(old);
  expect(old).toEqual(before);expect(loaded.mountainWeather).toEqual(freshMountainWeather());
  for(const[k,v]of Object.entries(old))expect(loaded[k]).toEqual(v);
 });
 for(const profile of ['reader','letters','beginner'])it(profile+' keeps prior learning and journeys through the public backup codec',()=>{
  const opening={...freshOpeningLearning(),profile,facts:{mountainHearthPassed:true},words:{bayt:{heardAt:1,taughtAt:2,primary:'listen',modalities:{listen:{taughtAt:2,independent:4}}}},letters:{ba:{recognized:true}}},old={opening,oasisJourney:previous()},before=structuredClone(old),loaded=readBackup(buildBackup(old)).data;
  expect(old).toEqual(before);expect(loaded.opening).toEqual(opening);expect(loaded.oasisJourney.mountainWeather).toEqual(freshMountainWeather());
  for(const[k,v]of Object.entries(old.oasisJourney))expect(loaded.oasisJourney[k]).toEqual(v);
 });
 it('round-trips partial unheard/heard models and a recoverable wrong answer',()=>{
  const s=freshMountainWeather();expect(applyMountainWeatherEvent(s,{type:'start',variant:'west-wet',order:'observer-first'})).toBe(true);
  const c=mountainWeatherConversation(s),context={id:c.id,map:c.map,person:c.person,turn:s.turn,revision:s.revision},state={opening:freshOpeningLearning(),oasisJourney:{...previous(),mountainWeather:s}};
  expect(readBackup(buildBackup(state)).data).toEqual(state);
  expect(applyMountainWeatherEvent(s,{type:'hear',...context})).toBe(true);
  for(const line of c.turns[0].choices){expect(applyMountainWeatherEvent(s,{type:'model',...context,line})).toBe(true);expect(readBackup(buildBackup(state)).data).toEqual(state);}
  expect(applyMountainWeatherEvent(s,{type:'answer',...context,selected:c.turns[0].choices[1],mode:'selected',token:'source-wrong',at:1})).toBe(true);
  const loaded=readBackup(buildBackup(state)).data;expect(loaded).toEqual(state);expect(loaded.oasisJourney.mountainWeather.attempts[0].correct).toBe(false);
 });
 it('rejects damaged work, invented corrections and dialogue without mutating the live input',()=>{
  const state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney()},before=structuredClone(state);
  for(const damage of [s=>s.work.actors.tools.task=999,s=>s.work.waterUnits=2,s=>s.work.phase='reported',s=>s.oldAccountRetained=true,s=>s.reported=true,s=>s.extra='raw reply']){
   const corrupt=structuredClone(state);damage(corrupt.oasisJourney.mountainWeather);const untouched=structuredClone(corrupt);
   expect(()=>readBackup(buildBackup(corrupt))).toThrow(/invalid/);expect(corrupt).toEqual(untouched);expect(state).toEqual(before);
  }
 });
 it('blocks demo presets, skips, reset and pass facts in a normal root store',()=>{
  const store=configureStore({reducer:combineReducers({oasisJourney:journeyReducer,demo:demoReducer,opening:(s=freshOpeningLearning())=>s,time:(s={isPaused:false})=>s})}),before=structuredClone(store.getState());
  store.dispatch(setDemoMountainWeatherMoment({id:'remembered',variant:'east-wet',order:'messenger-first'}));store.dispatch(resetDemoMountainWeather());store.dispatch(resetDemoMountainWeatherChecks());store.dispatch(setDemoOpeningFact('mountainWeatherPassed'));store.dispatch(mountainWeatherCommand({type:'skip',id:'reading'}));
  expect(store.getState()).toEqual(before);
 });
});
