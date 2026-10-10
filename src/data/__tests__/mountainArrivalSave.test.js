import {describe,it,expect} from 'vitest';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {freshMountainArrival,applyMountainArrivalEvent,mountainArrivalConversation} from '../oasis/mountainArrival.js';
import {freshOpeningLearning} from '../opening/learning.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';
const old=()=>{const j=freshOasisJourney();delete j.mountainArrival;j.campDeparture.rested=true;return j;};
describe('Mountain Arrival additive parent save preparation',()=>{
 it('adds only an absent source leaf while preserving every old journey and the source input',()=>{
  const previous=old(),before=structuredClone(previous),loaded=validateOasisJourney(previous);expect(previous).toEqual(before);expect(loaded.mountainArrival).toEqual(freshMountainArrival());for(const[k,v]of Object.entries(previous))expect(loaded[k]).toEqual(v);
 });
 for(const profile of ['reader','letters','beginner'])it(profile+' keeps the existing opening, words, letters and pages through the public backup codec',()=>{
  const opening={...freshOpeningLearning(),profile,facts:{campMasterPassed:true},words:{bayt:{heardAt:1,taughtAt:2,primary:'listen',modalities:{listen:{taughtAt:2,assisted:3,independent:4}}}},letters:{ba:{heardAt:1}}},prior={opening,oasisJourney:old()},before=structuredClone(prior),loaded=readBackup(buildBackup(prior)).data;
  expect(prior).toEqual(before);expect(loaded.opening).toEqual(opening);expect(loaded.oasisJourney.mountainArrival).toEqual(freshMountainArrival());for(const[k,v]of Object.entries(prior.oasisJourney))expect(loaded.oasisJourney[k]).toEqual(v);
 });
 it('preserves partial heard and wrong-reply source metadata, retaining the earlier opening bookmark',()=>{
  const story=freshMountainArrival();applyMountainArrivalEvent(story,{type:'start',situation:'cold'});const c=mountainArrivalConversation(story),ctx={map:c.map,person:c.person,id:c.id,turn:0,revision:1};
  applyMountainArrivalEvent(story,{type:'hear',...ctx});for(const line of c.turns[0].choices)applyMountainArrivalEvent(story,{type:'model',...ctx,line});applyMountainArrivalEvent(story,{type:'answer',...ctx,selected:c.turns[0].choices[1],mode:'selected',token:'explicit-source-wrong',at:1});
  const state={opening:freshOpeningLearning(),oasisJourney:{...old(),mountainArrival:story}},decoded=readBackup(buildBackup(state)).data;expect(decoded).toEqual(state);expect(decoded.oasisJourney.mountainArrival.attempts[0].correct).toBe(false);
 });
 it('refuses damaged work or dialogue before replacing any existing save',()=>{
  const state={opening:freshOpeningLearning(),oasisJourney:{...old(),mountainArrival:freshMountainArrival()}};
  for(const damage of [s=>s.work.traveller.x=999,s=>s.work.phase='reported',s=>s.reported=true,s=>s.destination='shade',s=>s.extra='raw reply']){const corrupt=structuredClone(state);damage(corrupt.oasisJourney.mountainArrival);const before=structuredClone(corrupt);expect(()=>readBackup(buildBackup(corrupt))).toThrow(/invalid/);expect(corrupt).toEqual(before);expect(state.oasisJourney.mountainArrival).toEqual(freshMountainArrival());}
 });
});
