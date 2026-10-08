import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import FarmWorkshopsMoment from './FarmWorkshopsMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import time from '../../store/slices/timeSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {freshFarmWorkshops,applyFarmWorkshopsEvent,FARM_WORKSHOPS_INSPECTIONS,farmWorkshopsTurn} from '../../data/oasis/farmWorkshops.js';
import {FARM_WORKSHOPS_DISTRICT} from '../../data/oasis/farmWorkshopsCurriculum.js';
import {FARM_WORKSHOPS_MAKER_STATIONS} from '../../data/oasis/farmWorkshopsPlaces.js';
beforeEach(()=>vi.useRealTimers());
afterEach(cleanup);
const observed=()=>{const s=freshFarmWorkshops();applyFarmWorkshopsEvent(s,{type:'start'});FARM_WORKSHOPS_INSPECTIONS.forEach(i=>applyFarmWorkshopsEvent(s,{type:'inspect',...i}));return s;};
const agree=()=>{const s=observed();for(let turn=0;turn<7;turn++){const t=farmWorkshopsTurn(s);applyFarmWorkshopsEvent(s,{type:'hear',id:'mill',turn});t.choices.forEach(id=>applyFarmWorkshopsEvent(s,{type:'model',id}));if(t.repeat)applyFarmWorkshopsEvent(s,{type:'replay'});applyFarmWorkshopsEvent(s,{type:'answer',id:'mill',turn,selected:t.answer,mode:'selected',token:'screen:'+turn,at:1});}return s;};
const input=()=>{const s=agree();for(const type of ['reserve','collect-input'])applyFarmWorkshopsEvent(s,{type,id:'mill',map:'workshopseedstore',input:'wheat-parcel',quantity:1});return s;};
const mount=(s,audio,moment={map:'workshopcourt',activity:'farm-workshops-plan'},position={x:35,y:23,dir:'up'})=>{
 const j=freshOasisJourney();j.farmWorkshops=s;j.campaign.pages=['desert_marketplace'];j.campaign.met=['desert_marketplace'];
 const o=freshOpeningLearning();Object.assign(o,{map:moment.map,position,profile:'reader',words:Object.fromEntries(FARM_WORKSHOPS_DISTRICT.words.map(id=>[id,{taughtAt:1}]))});o.facts.animalCarePassed=true;
 const store=configureStore({reducer:{opening,oasisJourney,demo,time},preloadedState:{opening:o,oasisJourney:j}}),close=vi.fn();render(<Provider store={store}><FarmWorkshopsMoment moment={moment} audio={audio} onClose={close} /></Provider>);return {store,close};
};
const saved=st=>st.getState().oasisJourney.farmWorkshops;
describe('Workshop guided player screens',()=>{
 it('requires successful prompt and reply model ends before the conversation can progress',async()=>{
  let fail=true;const {store}=mount(observed(),{stop:()=>{},play:()=>fail?Promise.reject(new Error('Workshop voice missing')):Promise.resolve()});
  fireEvent.click(screen.getByRole('button',{name:'Hear Sadiq',exact:true}));await screen.findByText('Workshop voice missing');expect(saved(store).heard).toBe(false);
  fail=false;fireEvent.click(screen.getByRole('button',{name:'Hear Sadiq',exact:true}));await waitFor(()=>expect(saved(store).heard).toBe(true));
  for(const n of [1,2]){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+n,exact:true}));await waitFor(()=>expect(saved(store).models).toHaveLength(n));}
  fireEvent.click(document.querySelector('[data-farm-workshops-reply="fwCarryWheat"]'));expect(saved(store).turn).toBe(1);
 });
 it('keeps reservation, source stock and carrying distinct and recovers a wrong material without spending',async()=>{
  const {store}=mount(agree(),{stop:()=>{},play:()=>Promise.resolve()},{map:'workshopseedstore',activity:'farm-workshops-source',case:'mill'},{x:7,y:11,dir:'up'});
  fireEvent.click(document.querySelector('[data-farm-workshops-input="plank"]'));await screen.findByText('This order needs its agreed material and quantity. Stock is unchanged.');expect(saved(store).reserved).toEqual([]);
  fireEvent.click(document.querySelector('[data-farm-workshops-input="wheat-parcel"]'));await waitFor(()=>expect(saved(store).phase).toBe('input-ready'));expect(saved(store).collected).toEqual([]);expect(screen.getByText(/2 wheat parcels remain at the source; 1 reserved/)).toBeTruthy();
  fireEvent.click(document.querySelector('[data-farm-workshops-input="wheat-parcel"]'));await waitFor(()=>expect(saved(store).phase).toBe('input-carrying'));expect(document.querySelector('[data-farm-workshops-input]')).toBeNull();
 });
 it('keeps a failed collection model from changing reserved source stock',async()=>{
  const s=agree();applyFarmWorkshopsEvent(s,{type:'reserve',id:'mill',input:'wheat-parcel',quantity:1,map:'workshopseedstore'});
  const {store}=mount(s,{stop:()=>{},play:()=>Promise.reject(new Error('Carry voice missing'))},{map:'workshopseedstore',activity:'farm-workshops-source',case:'mill'},{x:7,y:11,dir:'up'});
  fireEvent.click(document.querySelector('[data-farm-workshops-input="wheat-parcel"]'));await screen.findByText('Carry voice missing');expect(saved(store).phase).toBe('input-ready');expect(saved(store).collected).toEqual([]);
 });
 it('guides the player to close the bench view while its maker is walking',()=>{
  const {store,close}=mount(input(),{stop:()=>{},play:()=>Promise.resolve()},{map:'farmmill',activity:'farm-workshops-station',case:'mill'},{x:7,y:14,dir:'up'});
  expect(screen.getByText(/leave the bench’s service square clear/)).toBeTruthy();expect(document.querySelector('[data-farm-workshops-place]')).toBeNull();fireEvent.click(screen.getByRole('button',{name:'Back to Farm Workshops',exact:true}));expect(close).toHaveBeenCalledOnce();expect(saved(store).placed).toEqual([]);
 });
 it('places the input only after maker arrival and its model succeeds, then explains the paused work',async()=>{
  const s=input();s.makers.mill={...FARM_WORKSHOPS_MAKER_STATIONS.mill.site};let fail=true;
  const {store}=mount(s,{stop:()=>{},play:()=>fail?Promise.reject(new Error('Placement voice missing')):Promise.resolve()},{map:'farmmill',activity:'farm-workshops-station',case:'mill'},{x:7,y:14,dir:'up'});
  fireEvent.click(document.querySelector('[data-farm-workshops-place="mill"]'));await screen.findByText('Placement voice missing');expect(saved(store).placed).toEqual([]);
  fail=false;fireEvent.click(document.querySelector('[data-farm-workshops-place="mill"]'));await waitFor(()=>expect(saved(store).phase).toBe('producing'));expect(saved(store).productionMinute.mill).toBe(360);expect(screen.getByText(/Close this view to let the maker continue/)).toBeTruthy();expect(document.querySelector('[data-farm-workshops-place]')).toBeNull();
 });
 it('requires the actual bench view for a material handoff, keeping a maker visit distinct',()=>{
  const s=input();s.makers.mill={...FARM_WORKSHOPS_MAKER_STATIONS.mill.site};const {store}=mount(s,{stop:()=>{},play:()=>Promise.resolve()},{map:'farmmill',activity:'farm-workshops-maker',case:'mill'},{x:12,y:12,dir:'left'});
  expect(screen.getByText(/Look at the supported workbench/)).toBeTruthy();expect(document.querySelector('[data-farm-workshops-place]')).toBeNull();expect(saved(store).placed).toEqual([]);
 });
 it('preserves a finished output on failed audio and carries it only after the successful model',async()=>{
  const s=input();s.makers.mill={...FARM_WORKSHOPS_MAKER_STATIONS.mill.site};applyFarmWorkshopsEvent(s,{type:'place-input',id:'mill',input:'wheat-parcel',quantity:1,map:'farmmill'});for(let step=1;step<=3;step++)applyFarmWorkshopsEvent(s,{type:'produce',id:'mill',map:'farmmill',step});let fail=true;
  const {store}=mount(s,{stop:()=>{},play:()=>fail?Promise.reject(new Error('Result voice missing')):Promise.resolve()},{map:'farmmill',activity:'farm-workshops-station',case:'mill'},{x:7,y:14,dir:'up'});
  fireEvent.click(document.querySelector('[data-farm-workshops-output="flour-parcel"]'));await screen.findByText('Result voice missing');expect(saved(store).outputCollected).toEqual([]);
  fail=false;fireEvent.click(document.querySelector('[data-farm-workshops-output="flour-parcel"]'));await waitFor(()=>expect(saved(store).phase).toBe('output-carrying'));expect(document.querySelector('[data-farm-workshops-output]')).toBeNull();
 });
 it('does not lose the carried output at the other receiving table',async()=>{
  const s=freshFarmWorkshops();applyFarmWorkshopsEvent(s,{type:'skip',id:'mill-plan'},true);for(const [type,extra]of [['reserve',{}],['collect-input',{}],['place-input',{map:'farmmill'}]])applyFarmWorkshopsEvent(s,{type,id:'mill',map:'workshopseedstore',input:'wheat-parcel',quantity:1,...extra});for(let step=1;step<=3;step++)applyFarmWorkshopsEvent(s,{type:'produce',id:'mill',map:'farmmill',step});applyFarmWorkshopsEvent(s,{type:'collect-output',id:'mill',map:'farmmill',output:'flour-parcel',quantity:1});
  const {store}=mount(s,{stop:()=>{},play:()=>Promise.resolve()},{map:'workshopseedstore',activity:'farm-workshops-deliver',case:'joinery'},{x:24,y:11,dir:'up'});
  fireEvent.click(document.querySelector('[data-farm-workshops-deliver="joinery"]'));await screen.findByText('This finished item belongs at the other receiving table. Keep carrying it there.');expect(saved(store).phase).toBe('output-carrying');expect(saved(store).delivered).toEqual([]);
 });
});
