import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import BedouinDepartureMoment from './BedouinDepartureMoment.jsx';
import openingReducer,{setOpeningPosition} from '../../store/slices/openingSlice.js';
import journeyReducer from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {bedouinDepartureTurn,bedouinDepartureConversation,applyBedouinDepartureEvent} from '../../data/oasis/bedouinDeparture.js';
import {bedouinDepartureDemoMoment,BEDOUIN_DEPARTURE_DEMO_MOMENTS} from '../../data/oasis/bedouinDepartureDemo.js';
import {bedouinStarsDemoMoment} from '../../data/oasis/bedouinStarsDemo.js';
import {BEDOUIN_DEPARTURE_DISTRICT} from '../../data/oasis/bedouinDepartureCurriculum.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
function mount(id='plan',order='blue',last='valley',audio=voice(),teach=true,override={}){
 const p=BEDOUIN_DEPARTURE_DEMO_MOMENTS[id],j=freshOasisJourney(),o=freshOpeningLearning();
 j.campStars=bedouinStarsDemoMoment('personal',last==='hill'?'return':'outward',360);j.campDeparture=bedouinDepartureDemoMoment(id,order,last,360);j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];j.campaign.met=[...j.campaign.pages];
 o.profile='reader';o.facts={campStarsPassed:true};o.map=p.map;o.position=override.position||p.position;
 if(teach)o.words=Object.fromEntries(BEDOUIN_DEPARTURE_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1,independent:0,assisted:0}}}]));
 if(override.startPacking)applyBedouinDepartureEvent(j.campDeparture,{type:'start-packing',order});
 const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer,time:(s={totalGameMinutes:360,isPaused:false})=>s},preloadedState:{opening:o,oasisJourney:j}}),c=bedouinDepartureConversation(j.campDeparture),moment=override.moment||{id:c?.person||'azizacoordinator',map:p.map,activity:'camp-departure-person'};
 const view=render(<Provider store={store}><BedouinDepartureMoment moment={moment} audio={audio} onClose={vi.fn()} /></Provider>);return {store,audio,view};
}
const saved=store=>store.getState().oasisJourney.campDeparture;
describe('Departure conversations and physical work screens',()=>{
 it('opens the Camp scholar from the supported folio before the Departure story is finished',()=>{
  const o=freshOpeningLearning(),j=freshOasisJourney();Object.assign(o,{map:'counciltent',position:{x:16,y:9,dir:'up'}});
  j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];j.campaign.met=[...j.campaign.pages];
  const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer},preloadedState:{opening:o,oasisJourney:j}}),before=structuredClone(store.getState().oasisJourney.campDeparture);
  render(<Provider store={store}><BedouinDepartureMoment moment={{id:'departure-master-folio-card',map:'counciltent',activity:'camp-departure-reading'}} audio={voice()} onClose={()=>{}} /></Provider>);
  fireEvent.click(screen.getByRole('button',{name:'Meet the Camp master scholar',exact:true}));expect(screen.getByText('Sufyan, Camp master scholar')).toBeTruthy();expect(store.getState().oasisJourney.campDeparture).toEqual(before);expect(store.getState().oasisJourney.campaign.pages).toHaveLength(4);expect(store.getState().opening.facts.campMasterPassed).toBeUndefined();
 });

 it('offers the next taught word before an unlearned conversation',()=>{const {store}=mount('plan','blue','valley',voice(),false);expect(screen.getByRole('button',{name:'Learn council'})).toBeTruthy();expect(screen.queryByRole('button',{name:'Hear Aziza'})).toBeNull();expect(saved(store).heard).toBe(false);});
 for(const order of ['blue','green'])for(const last of ['hill','valley'])it(order+' '+last+' binds all 26 replies and three repetition ends to the current conversation',async()=>{
  let total=0,repeats=0;
  for(const id of ['plan','brief','loading','store','route','council','road']){
   const {store,audio}=mount(id,order,last),c=bedouinDepartureConversation(saved(store)),count=c.turns.length;
   for(let i=0;i<count;i++){
    const t=bedouinDepartureTurn(saved(store)),oldPhase=saved(store).phase;fireEvent.click(screen.getByRole('button',{name:/^Hear (Aziza|Murad|Tamim|Nuha|Sufyan|Hafsa)$/}));await waitFor(()=>expect(saved(store).heard).toBe(true));
    for(let n=1;n<=2;n++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+n,exact:true}));await waitFor(()=>expect(saved(store).models.length).toBe(n));}
    fireEvent.click(document.querySelector('[data-departure-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).phase!==oldPhase||saved(store).turn===i+1).toBe(true));if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}total++;
   }
   expect(saved(store).attempts).toHaveLength(count);expect(saved(store).attempts.every(a=>a.correct&&a.variant===order+'-'+last)).toBe(true);cleanup();
  }
  expect(total).toBe(26);expect(repeats).toBe(3);
 },30000);
 it('binds pickup, receiving and inspection buttons to actual separate working positions',()=>{
  for(const order of ['blue','green']){
   const y=order==='blue'?20:25;
   let a=mount('packing',order,'valley',voice(),true,{startPacking:true,position:{x:14,y:y+1,dir:'up'},moment:{id:'departure-'+order+'-bundle',map:'packingroute',activity:'camp-departure-load',load:order}});
   fireEvent.click(screen.getByRole('button',{name:'Take your '+order+' bundle'}));expect(saved(a.store).work.loads[order]).toBe('player');cleanup();
   a=mount('carrying',order,'valley',voice(),true,{position:{x:34,y:y+1,dir:'up'},moment:{id:'departure-'+order+'-receiving-bench',map:'packingroute',activity:'camp-departure-receive',load:order}});
   fireEvent.click(screen.getByRole('button',{name:'Load your bundle on this receiving bench'}));expect(saved(a.store).work.loads[order]).toBe('loaded');cleanup();
   a=mount('loaded',order,'valley',voice(),true,{moment:{id:'departure-load-manifest-card',map:'packingroute',activity:'camp-departure-inspect'}});
   fireEvent.click(screen.getByRole('button',{name:'Inspect both loaded bundles'}));expect(saved(a.store).work.phase).toBe('await-report');expect(saved(a.store).loadingReported).toBe(false);cleanup();
  }
 });
 it('refuses failed media, a late prompt at another place and audio after unmount',async()=>{
  let a=mount('plan','blue','valley',{stop:vi.fn(),play:vi.fn(()=>Promise.reject(new Error('Departure voice unavailable')))});fireEvent.click(screen.getByRole('button',{name:'Hear Aziza'}));await screen.findByText('Departure voice unavailable');expect(saved(a.store).heard).toBe(false);cleanup();
  let finish;const delayed={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})};a=mount('plan','blue','valley',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Aziza'}));act(()=>a.store.dispatch(setOpeningPosition({map:'maptent',position:{x:13,y:12,dir:'up'}})));await act(async()=>finish());expect(saved(a.store).heard).toBe(false);cleanup();
  a=mount('plan','blue','valley',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Aziza'}));a.view.unmount();await act(async()=>finish());expect(saved(a.store).heard).toBe(false);expect(delayed.stop).toHaveBeenCalled();
 });
});
