import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import BedouinWeaversMoment from './BedouinWeaversMoment.jsx';
import openingReducer from '../../store/slices/openingSlice.js';
import journeyReducer,{bedouinWeaversCommand} from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {bedouinWeaversTurn,bedouinWeaversConversation} from '../../data/oasis/bedouinWeavers.js';
import {bedouinWeaversDemoMoment,BEDOUIN_WEAVERS_DEMO_MOMENTS} from '../../data/oasis/bedouinWeaversDemo.js';
import {BEDOUIN_WEAVERS_DISTRICT} from '../../data/oasis/bedouinWeaversCurriculum.js';
beforeEach(()=>vi.useRealTimers());
afterEach(cleanup);
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
function mount(id='order',variant='stripes',audio=voice(),teach=true){
 const p=BEDOUIN_WEAVERS_DEMO_MOMENTS[id],j=freshOasisJourney(),o=freshOpeningLearning();
 j.campWeavers=bedouinWeaversDemoMoment(id,variant,360);j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];j.campaign.met=[...j.campaign.pages];
 o.profile='reader';o.facts={campWelcomePassed:true,campHerdsPassed:true};o.map=p.map;o.position=p.position;
 if(teach)o.words=Object.fromEntries(BEDOUIN_WEAVERS_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1,independent:0,assisted:0}}}]));
 const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer,time:(s={totalGameMinutes:360,isPaused:false})=>s},preloadedState:{opening:o,oasisJourney:j}});
 const c=bedouinWeaversConversation(j.campWeavers),moment={id:c?.person||'munimcoordinator',map:p.map,activity:'camp-weavers-person'};
 const view=render(<Provider store={store}><BedouinWeaversMoment moment={moment} audio={audio} onClose={vi.fn()} /></Provider>);
 return {store,audio,view};
}
const saved=store=>store.getState().oasisJourney.campWeavers;
describe('Weavers modelled conversation screens',()=>{
 it('offers the next missing word and refuses an untaught conversation',()=>{
  const {store}=mount('order','stripes',voice(),false);expect(screen.getByRole('button',{name:'Learn wool'})).toBeTruthy();expect(screen.queryByRole('button',{name:'Hear Munim'})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 it('requires successful prompt and reply ends, then binds all 25 turns and five repetitions for both requests',async()=>{
  for(const variant of ['stripes','checks']){
   let total=0,repeats=0;
   for(const id of ['order','pattern','thread','dyer','weaver','report']){
    const {store,audio}=mount(id,variant),c=bedouinWeaversConversation(saved(store)),count=c.turns.length;
    for(let i=0;i<count;i++){
     const t=bedouinWeaversTurn(saved(store));fireEvent.click(screen.getByRole('button',{name:/^Hear (Munim|Rabia|Jalal|Sundus|Haniya)$/}));await waitFor(()=>expect(saved(store).heard).toBe(true));
     for(let n=1;n<=2;n++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+n,exact:true}));await waitFor(()=>expect(saved(store).models.length).toBe(n));}
     fireEvent.click(document.querySelector('[data-weavers-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).phase!==c.id+'-talk'||saved(store).turn===i+1).toBe(true));
     if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}total++;
    }
    expect(saved(store).attempts).toHaveLength(count);expect(saved(store).attempts.every(a=>a.correct&&a.revision===1&&a.variant===variant)).toBe(true);cleanup();
   }
   expect(total).toBe(25);expect(repeats).toBe(5);
  }
 },30000);
 it('does not acknowledge failed playback or an old prompt ending after a changed request',async()=>{
  const audio={stop:vi.fn(),play:vi.fn(()=>Promise.reject(new Error('Cloth voice unavailable')))};let mounted=mount('order','stripes',audio);
  fireEvent.click(screen.getByRole('button',{name:'Hear Munim'}));await screen.findByText('Cloth voice unavailable');expect(saved(mounted.store).heard).toBe(false);cleanup();
  let finish;const delayed={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})};mounted=mount('order','stripes',delayed);
  fireEvent.click(screen.getByRole('button',{name:'Hear Munim'}));
  act(()=>mounted.store.dispatch(bedouinWeaversCommand({type:'change-order',variant:'checks',revision:1})));
  await act(async()=>finish());expect(saved(mounted.store).variant).toBe('checks');expect(saved(mounted.store).revision).toBe(2);expect(saved(mounted.store).heard).toBe(false);expect(saved(mounted.store).attempts).toEqual([]);
 });
 it('stops audio on leaving and refuses its late completion',async()=>{
  let finish;const audio={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})},{store,view}=mount('order','stripes',audio);fireEvent.click(screen.getByRole('button',{name:'Hear Munim'}));view.unmount();await act(async()=>finish());expect(saved(store).heard).toBe(false);expect(audio.stop).toHaveBeenCalled();
 });
});
