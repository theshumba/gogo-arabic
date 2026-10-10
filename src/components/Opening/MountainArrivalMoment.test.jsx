import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import MountainArrivalMoment from './MountainArrivalMoment.jsx';
import openingReducer,{setOpeningPosition} from '../../store/slices/openingSlice.js';
import journeyReducer from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {mountainArrivalConversation,mountainArrivalTurn} from '../../data/oasis/mountainArrival.js';
import {mountainArrivalDemoMoment,mountainArrivalDemoPose} from '../../data/oasis/mountainArrivalDemo.js';
import {MOUNTAIN_ARRIVAL_REGIONAL_WORDS} from '../../data/oasis/mountainArrivalCurriculum.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
function mount(id='welcome',situation='heat',audio=voice(),teach=true){
 const j=freshOasisJourney(),o=freshOpeningLearning(),p=mountainArrivalDemoPose(id,situation);
 j.mountainArrival=mountainArrivalDemoMoment(id,situation);j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];j.campaign.met=[...j.campaign.pages];
 Object.assign(o,{profile:'reader',facts:{campMasterPassed:true},map:p.map,position:p.position});
 if(teach)o.words=Object.fromEntries(MOUNTAIN_ARRIVAL_REGIONAL_WORDS.map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1}}}]));
 const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer,time:(s={isPaused:false})=>s},preloadedState:{opening:o,oasisJourney:j}}),c=mountainArrivalConversation(j.mountainArrival);
 const view=render(<Provider store={store}><MountainArrivalMoment moment={{id:c?.person||'ridgezaynacoordinator',map:p.map,activity:'ridge-arrival-person'}} audio={audio} onClose={vi.fn()} /></Provider>);return {store,audio,view};
}
const saved=s=>s.getState().oasisJourney.mountainArrival;
describe('Arrival model screens',()=>{
 it('keeps the lodge body lessons available after its remembered reading is complete',()=>{
  const {store,view,audio}=mount('personal','heat',voice(),false);
  view.rerender(<Provider store={store}><MountainArrivalMoment moment={{id:'ridge-study:travellerslodge-card',map:'travellerslodge',study:'travellerslodge',activity:'ridge-arrival-study'}} audio={audio} onClose={vi.fn()} /></Provider>);
  expect(screen.getByRole('heading',{name:'The remembered body example'})).toBeTruthy();
  for(const name of ['body','back','knee','forearm','shoulder'])expect(screen.getAllByRole('button',{name:'Learn '+name,exact:true}).length).toBeGreaterThan(0);
  fireEvent.click(screen.getByRole('button',{name:'Learn back',exact:true}));expect(screen.getByRole('button',{name:'Learn this word',exact:true})).toBeTruthy();expect(saved(store).readings).toHaveLength(4);
 });
 it('offers the current conversation words without demanding the whole district bank',()=>{
  const {store}=mount('welcome','heat',voice(),false),c=mountainArrivalConversation(saved(store));
  expect(document.querySelector('[data-arrival-next-word]').getAttribute('data-arrival-next-word')).toBe(c.words[0]);expect(screen.queryByRole('button',{name:'Hear Zayna'})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 for(const situation of ['heat','cold'])it(situation+' binds all 26 replies and three repetitions to the current person, turn and model ends',async()=>{
  let replies=0,repeats=0;
  for(const id of ['welcome','request','clarification','plan','rest','account','weather','guide','report']){
   const {store,audio}=mount(id,situation),c=mountainArrivalConversation(saved(store));
   for(let n=0;n<c.turns.length;n++){
    const t=mountainArrivalTurn(saved(store)),phase=saved(store).phase;
    fireEvent.click(screen.getByRole('button',{name:/^Hear (Zayna|Kamal|Latifa|Mahir)$/}));await waitFor(()=>expect(saved(store).heard).toBe(true));
    for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k,exact:true}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
    fireEvent.click(document.querySelector('[data-arrival-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).phase!==phase||saved(store).turn===n+1).toBe(true));
    if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}replies++;
   }
   expect(saved(store).attempts).toHaveLength(c.turns.length);expect(saved(store).attempts.every(a=>a.correct&&a.variant===situation)).toBe(true);cleanup();
  }
  expect(replies).toBe(26);expect(repeats).toBe(3);
 },30000);
 it('keeps unheard state after failed audio, a moved player or an unmounted screen',async()=>{
  let a=mount('welcome','heat',{stop:vi.fn(),play:vi.fn(()=>Promise.reject(new Error('Arrival voice unavailable')))});fireEvent.click(screen.getByRole('button',{name:'Hear Zayna'}));await screen.findByText('Arrival voice unavailable');expect(saved(a.store).heard).toBe(false);cleanup();
  let finish;const delayed={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})};a=mount('welcome','heat',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Zayna'}));act(()=>a.store.dispatch(setOpeningPosition({map:'ridgesquare',position:{x:34,y:29,dir:'right'}})));await act(async()=>finish());expect(saved(a.store).heard).toBe(false);cleanup();
  a=mount('welcome','heat',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Zayna'}));a.view.unmount();await act(async()=>finish());expect(saved(a.store).heard).toBe(false);expect(delayed.stop).toHaveBeenCalled();
 });
});
