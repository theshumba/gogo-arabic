import {afterEach,beforeEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import AnimalCareMoment from './AnimalCareMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {freshAnimalCare,applyAnimalCareEvent,ANIMAL_CARE_INSPECTIONS,ANIMAL_CARE_TALK_WORDS,animalCareTurn} from '../../data/oasis/animalCare.js';
import {ANIMAL_CARE_WORKER_STATIONS} from '../../data/oasis/animalCarePlaces.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
const observed=()=>{const s=freshAnimalCare();applyAnimalCareEvent(s,{type:'start'});for(const i of ANIMAL_CARE_INSPECTIONS)applyAnimalCareEvent(s,{type:'inspect',...i});return s;};
const agree=()=>{const s=observed();for(let turn=0;turn<7;turn++){const t=animalCareTurn(s);applyAnimalCareEvent(s,{type:'hear',id:'water',turn});t.choices.forEach(id=>applyAnimalCareEvent(s,{type:'model',id}));if(t.repeat)applyAnimalCareEvent(s,{type:'replay'});applyAnimalCareEvent(s,{type:'answer',id:'water',turn,selected:t.answer,mode:'selected',token:'screen:'+turn,at:1});}return s;};
const mount=(s,audio,moment={map:'keepersyard',activity:'animal-care-plan'},position={x:34,y:23,dir:'up'})=>{
 const journey=freshOasisJourney();journey.animalCare=s;journey.campaign.pages=['desert_marketplace'];journey.campaign.met=['desert_marketplace'];
 const o=freshOpeningLearning();Object.assign(o,{map:moment.map,position,profile:'reader',words:Object.fromEntries([...ANIMAL_CARE_TALK_WORDS,'muslah'].map(id=>[id,{taughtAt:1}]))});o.facts.orchardPassed=true;
 const store=configureStore({reducer:{opening,oasisJourney,demo},preloadedState:{opening:o,oasisJourney:journey}}),close=vi.fn();
 render(<Provider store={store}><AnimalCareMoment moment={moment} audio={audio} onClose={close} /></Provider>);return {store,close};
};
describe('Animal-care guided moments',()=>{
 it('keeps a failed observation prompt unheard and restores only actual completed models',async()=>{
  let fail=true;const {store}=mount(observed(),{stop:()=>{},play:()=>fail?Promise.reject(new Error('Keeper voice missing')):Promise.resolve()});
  fireEvent.click(screen.getByRole('button',{name:'Hear Yahya',exact:true}));await screen.findByText('Keeper voice missing');expect(store.getState().oasisJourney.animalCare.heard).toBe(false);
  fail=false;fireEvent.click(screen.getByRole('button',{name:'Hear Yahya',exact:true}));await waitFor(()=>expect(store.getState().oasisJourney.animalCare.heard).toBe(true));
  for(const n of [1,2]){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+n,exact:true}));await waitFor(()=>expect(store.getState().oasisJourney.animalCare.models).toHaveLength(n));}
  fireEvent.click(document.querySelector('[data-animal-care-reply="acWaterLow"]'));expect(store.getState().oasisJourney.animalCare.turn).toBe(1);
 });
 it('explains the next action while the keeper is travelling, without spending a jar',()=>{
  const s=agree(),{store,close}=mount(s,{stop:()=>{},play:()=>Promise.resolve()},{map:'animalfeedstore',activity:'animal-care-source',case:'water',inspection:'water-store'},{x:11,y:10,dir:'right'});
  expect(screen.getByText(/Close this view and leave the doorway clear/)).toBeTruthy();expect(document.querySelector('[data-animal-care-collect]')).toBeNull();
  fireEvent.click(screen.getByRole('button',{name:'Back to Animal care',exact:true}));expect(close).toHaveBeenCalledOnce();expect(store.getState().oasisJourney.animalCare.collected).toEqual([]);
 });
 it('spends the matching supply once only after its model succeeds and the keeper is at source',async()=>{
  const s=agree();s.keepers.water={...ANIMAL_CARE_WORKER_STATIONS.water.source};let fail=true;
  const {store}=mount(s,{stop:()=>{},play:()=>fail?Promise.reject(new Error('Carry model missing')):Promise.resolve()},{map:'animalfeedstore',activity:'animal-care-source',case:'water'},{x:11,y:10,dir:'right'});
  const take=()=>document.querySelector('[data-animal-care-collect="water-jar"]');fireEvent.click(take());await screen.findByText('Carry model missing');expect(store.getState().oasisJourney.animalCare.collected).toEqual([]);
  fail=false;fireEvent.click(document.querySelector('[data-animal-care-collect="repair-kit"]'));await screen.findByText('This response needs the matching supply. Stored stock is unchanged.');expect(store.getState().oasisJourney.animalCare.collected).toEqual([]);
  fireEvent.click(take());await waitFor(()=>expect(store.getState().oasisJourney.animalCare.collected).toEqual(['water']));expect(take()).toBeNull();
 });
 it('crops one contained trough frame and requires a completed result model before verification',async()=>{
  const s=agree();applyAnimalCareEvent(s,{type:'collect',id:'water',map:'animalfeedstore',supply:'water-jar'});applyAnimalCareEvent(s,{type:'work',id:'water',map:'pastureroute',supply:'water-jar'});
  let fail=true;const {store}=mount(s,{stop:()=>{},play:()=>fail?Promise.reject(new Error('Result model missing')):Promise.resolve()},{map:'pastureroute',activity:'animal-care-condition',case:'water',inspection:'sheep-trough'},{x:32,y:24,dir:'up'});
  const img=screen.getByAltText('Water remains inside the trough rim');expect(img.width).toBe(720);expect(img.parentElement.style.overflow).toBe('hidden');expect(img.parentElement.style.width).toBe('240px');
  fireEvent.click(document.querySelector('[data-animal-care-verify="acWaterPresent"]'));await screen.findByText('Result model missing');expect(store.getState().oasisJourney.animalCare.verified).toEqual([]);
  fail=false;fireEvent.click(document.querySelector('[data-animal-care-verify="acWaterPresent"]'));await waitFor(()=>expect(store.getState().oasisJourney.animalCare.verified).toEqual(['water']));expect(store.getState().oasisJourney.animalCare.phase).toBe('returning');
 });
});
