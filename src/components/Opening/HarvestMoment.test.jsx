import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import HarvestMoment from './HarvestMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import time from '../../store/slices/timeSlice.js';
import {freshOpeningLearning,openingProgress} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {freshHarvest,applyHarvestEvent,harvestStock,harvestTurn,harvestLine,FARM_HARVEST_TALK_WORDS,FARM_HARVEST_READING} from '../../data/oasis/harvest.js';
import {FARM_HARVEST_DISTRICT} from '../../data/oasis/harvestCurriculum.js';
import {HARVEST_WORKER_STATIONS} from '../../data/oasis/harvestPlaces.js';
import recipes from '../../../docs/complete-game/harvest-worker-still-recipes.json';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
const audio=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
const stage=id=>{const s=freshHarvest();applyHarvestEvent(s,{type:'skip',id},true);return s;};
const mount=(s,voice=audio(),moment={map:'harvestgreen',activity:'harvest-role',role:'coordinator'},position={x:39,y:24,dir:'down'})=>{
 const j=freshOasisJourney();j.harvest=s;j.campaign.met=['desert_marketplace'];j.campaign.pages=['desert_marketplace'];
 const o=freshOpeningLearning();Object.assign(o,{map:moment.map,position,profile:'reader',words:Object.fromEntries([...new Set([...FARM_HARVEST_DISTRICT.words,...FARM_HARVEST_TALK_WORDS,...FARM_HARVEST_READING.flatMap(r=>r.words)])].map(id=>[id,{taughtAt:1,modalities:{}}]))});o.facts.farmWorkshopsPassed=true;
 const store=configureStore({reducer:{opening,oasisJourney,demo,time},preloadedState:{opening:o,oasisJourney:j}}),close=vi.fn();render(<Provider store={store}><HarvestMoment moment={moment} audio={voice} onClose={close} /></Provider>);return{store,close};
};
const saved=store=>store.getState().oasisJourney.harvest;
describe('Harvest guided player screens',()=>{
 it('keeps the season cards separate from story-gated cooperation and hears their actual complete models',async()=>{
  const voice=audio(),{store}=mount(freshHarvest(),voice,{map:'seedlibrary',activity:'harvest-seasons'},{x:15,y:2,dir:'down'});
  expect(screen.getByText('Five season words')).toBeTruthy();expect(screen.queryByText(/Check and report the shared plan/)).toBeNull();
  fireEvent.click(screen.getByRole('button',{name:'Hear the complete spring model',exact:true}));await screen.findByText('This is spring.');expect(voice.play).toHaveBeenCalledWith('hlSpring');expect(saved(store).readings).toEqual([]);expect(saved(store).attempts).toEqual([]);
 });
 it('keeps a failed prompt from hearing, then requires both successful reply models',async()=>{
  let fail=true;const {store}=mount(stage('inspect'),{stop:()=>{},play:()=>fail?Promise.reject(new Error('Harvest voice missing')):Promise.resolve()});
  fireEvent.click(screen.getByRole('button',{name:'Hear Fathi',exact:true}));await screen.findByText('Harvest voice missing');expect(saved(store).heard).toBe(false);
  fail=false;fireEvent.click(screen.getByRole('button',{name:'Hear Fathi',exact:true}));await waitFor(()=>expect(saved(store).heard).toBe(true));
  for(const n of [1,2]){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+n,exact:true}));await waitFor(()=>expect(saved(store).models).toHaveLength(n));}
  fireEvent.click(document.querySelector('[data-harvest-reply="hlHelpTeam"]'));expect(saved(store).turn).toBe(1);
 });
 it('allows the familiar seventh reply before current answer help without saving raw writing',async()=>{
  const s=stage('inspect');for(let turn=0;turn<6;turn++){const t=harvestTurn(s);applyHarvestEvent(s,{type:'hear',id:'plan',turn});t.choices.forEach(id=>applyHarvestEvent(s,{type:'model',id}));if(t.repeat)applyHarvestEvent(s,{type:'replay'});applyHarvestEvent(s,{type:'answer',id:'plan',turn,selected:t.answer,mode:'selected',token:'fixture:'+turn,at:1});}
  const {store}=mount(s);fireEvent.click(screen.getByRole('button',{name:'Hear Fathi',exact:true}));await screen.findByLabelText('Write the reply you have practised.');
  fireEvent.change(screen.getByLabelText('Write the reply you have practised.'),{target:{value:harvestLine('hlCollectFirst').ar}});fireEvent.click(screen.getByRole('button',{name:'Use my written reply',exact:true}));
  expect(saved(store).phase).toBe('assigning');expect(saved(store).attempts.at(-1)).toMatchObject({mode:'written',supported:false,correct:true});expect(saved(store).attempts.at(-1)).not.toHaveProperty('text');
 });
 it('requires the grower arrival and guides a close while the service square is pending',()=>{
  const s=stage('gather');s.phase='field-work';s.gathered=false;
  const {store,close}=mount(s,audio(),{map:'harvestfieldroute',activity:'harvest-source',inspection:'ready-stock'},{x:15,y:18,dir:'down'});
  expect(document.querySelector('[data-harvest-work]')).toBeNull();expect(screen.getByText(/leave the service square clear/)).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'Back to Harvest',exact:true}));expect(close).toHaveBeenCalledOnce();expect(saved(store).gathered).toBe(false);
 });
 it('preserves ready stock on a failed gathering model, then gathers exactly three portions',async()=>{
  const s=structuredClone(recipes['farm-harvest-grower-at-ready-stock'].journey.harvest);let fail=true;
  const {store}=mount(s,{stop:()=>{},play:()=>fail?Promise.reject(new Error('Gather voice missing')):Promise.resolve()},{map:'harvestfieldroute',activity:'harvest-source',inspection:'ready-stock'},{x:15,y:18,dir:'down'});
  fireEvent.click(document.querySelector('[data-harvest-work="gather"]'));await screen.findByText('Gather voice missing');expect(harvestStock(saved(store)).atField).toBe(3);
  fail=false;fireEvent.click(document.querySelector('[data-harvest-work="gather"]'));await waitFor(()=>expect(saved(store).gathered).toBe(true));expect(harvestStock(saved(store)).fieldCounter).toBe(3);
 });
 it('keeps carrier arrival distinct from an adjacent person visit',()=>{
  const s=structuredClone(recipes['farm-harvest-carrier-to-barn-saved-square'].journey.harvest);
  const {store}=mount(s,audio(),{map:'harvestbarn',activity:'harvest-barn'},{x:13,y:9,dir:'down'});expect(document.querySelector('[data-harvest-work="place-barn"]')).toBeNull();expect(saved(store).placedBarn).toBe(false);
 });
 it('preserves the carrier load when receiving audio fails',async()=>{
  const s=structuredClone(recipes['farm-harvest-carrier-at-barn'].journey.harvest);
  const {store}=mount(s,{stop:()=>{},play:()=>Promise.reject(new Error('Receiving voice missing'))},{map:'harvestbarn',activity:'harvest-barn'},{x:13,y:9,dir:'down'});
  fireEvent.click(document.querySelector('[data-harvest-work="place-barn"]'));await screen.findByText('Receiving voice missing');expect(harvestStock(saved(store)).carriedToBarn).toBe(3);expect(saved(store).placedBarn).toBe(false);
 });
 it('recovers the wrong split without spending and keeps one supported reserve',async()=>{
  const s=stage('barn');s.workers.carrier={...HARVEST_WORKER_STATIONS.carrier.barn};const {store}=mount(s,audio(),{map:'harvestbarn',activity:'harvest-barn'},{x:13,y:9,dir:'down'});
  fireEvent.click(document.querySelector('[data-harvest-allocation="3"]'));await screen.findByText(/Choose the split again/);expect(harvestStock(saved(store)).barnCounter).toBe(3);
  fireEvent.click(document.querySelector('[data-harvest-allocation="2"]'));await waitFor(()=>expect(saved(store).allocated).toBe(true));expect(harvestStock(saved(store))).toMatchObject({barnReserve:1,mealCounter:2});
 });
 it('shows partial preparation without advancing the clock from an open view',()=>{
  const s=structuredClone(recipes['farm-harvest-carrier-at-kitchen'].journey.harvest);applyHarvestEvent(s,{type:'place-meal',role:'carrier',map:'harvestkitchen',item:'harvest-produce',quantity:2,minute:360});applyHarvestEvent(s,{type:'prepare',role:'cook',map:'harvestkitchen',step:1,minute:361});
  const {store}=mount(s,audio(),{map:'harvestkitchen',activity:'harvest-preparation'},{x:13,y:8,dir:'down'});expect(screen.getByText(/1 of 2 work steps/)).toBeTruthy();expect(saved(store).prepareProgress).toBe(1);expect(document.querySelector('[data-harvest-work]')).toBeNull();
 });
 it('serves only after the successful model and keeps the barn reserve during the actual check',async()=>{
  const s=structuredClone(recipes['farm-harvest-cook-at-serving-table'].journey.harvest);let fail=true;
  const {store}=mount(s,{stop:()=>{},play:()=>fail?Promise.reject(new Error('Serving voice missing')):Promise.resolve()},{map:'harvestkitchen',activity:'harvest-serving'},{x:13,y:14,dir:'down'});
  fireEvent.click(document.querySelector('[data-harvest-work="serve"]'));await screen.findByText('Serving voice missing');expect(harvestStock(saved(store)).preparedAtKitchen).toBe(2);
  fail=false;fireEvent.click(document.querySelector('[data-harvest-work="serve"]'));await waitFor(()=>expect(saved(store).served).toBe(true));fireEvent.click(document.querySelector('[data-harvest-check-meal]'));expect(saved(store).checked).toBe(true);expect(harvestStock(saved(store))).toMatchObject({barnReserve:1,sharedMeal:2});
 });
 it('remembers readiness only after four completed comparisons without creating delayed recall',async()=>{
  const s=stage('work');for(const r of FARM_HARVEST_READING.slice(0,3)){r.models.forEach(line=>applyHarvestEvent(s,{type:'reading-model',id:r.id,line}));applyHarvestEvent(s,{type:'reading',id:r.id,selected:r.answer});}
  const {store}=mount(s,audio(),{map:'seedlibrary',activity:'harvest-reading'},{x:15,y:6,dir:'down'});expect(store.getState().opening.facts.harvestReady).toBeUndefined();fireEvent.click(screen.getByRole('button',{name:'Study after-gathering',exact:true}));
  for(const n of [1,2]){fireEvent.click(screen.getByRole('button',{name:'Hear complete model '+n,exact:true}));await waitFor(()=>expect(saved(store).readingModels['after-gathering']).toHaveLength(n));}
  fireEvent.click(document.querySelector('[data-harvest-reading="hlAfter"]'));expect(store.getState().opening.facts.harvestReady).toBe(true);expect(openingProgress(store.getState().opening,Date.now(),FARM_HARVEST_DISTRICT).ready).toBe(false);expect(saved(store).attempts).toEqual([]);
 });
});
