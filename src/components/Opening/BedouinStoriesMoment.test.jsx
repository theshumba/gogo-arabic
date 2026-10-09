import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import BedouinStoriesMoment from './BedouinStoriesMoment.jsx';
import openingReducer from '../../store/slices/openingSlice.js';
import journeyReducer,{bedouinStoriesCommand} from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {bedouinStoriesTurn,bedouinStoriesConversation} from '../../data/oasis/bedouinStories.js';
import {bedouinStoriesDemoMoment,BEDOUIN_STORIES_DEMO_MOMENTS} from '../../data/oasis/bedouinStoriesDemo.js';
import {bedouinWeaversDemoMoment} from '../../data/oasis/bedouinWeaversDemo.js';
import {setOpeningPosition} from '../../store/slices/openingSlice.js';
import {BEDOUIN_STORIES_DISTRICT} from '../../data/oasis/bedouinStoriesCurriculum.js';
beforeEach(()=>vi.useRealTimers());
afterEach(cleanup);
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
function mount(id='plan',variant='stripes',audio=voice(),teach=true){
 const p=BEDOUIN_STORIES_DEMO_MOMENTS[id],j=freshOasisJourney(),o=freshOpeningLearning();
 j.campWeavers=bedouinWeaversDemoMoment('remembered',variant,360);j.campStories=bedouinStoriesDemoMoment(id,variant,360);j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];j.campaign.met=[...j.campaign.pages];
 o.profile='reader';o.facts={campWeaversPassed:true};o.map=p.map;o.position=p.position;
 if(teach)o.words=Object.fromEntries(BEDOUIN_STORIES_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1,independent:0,assisted:0}}}]));
 const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer,time:(s={totalGameMinutes:360,isPaused:false})=>s},preloadedState:{opening:o,oasisJourney:j}});
 const c=bedouinStoriesConversation(j.campStories),moment={id:c?.person||'husamcirclehost',map:p.map,activity:'camp-stories-person'};
 const view=render(<Provider store={store}><BedouinStoriesMoment moment={moment} audio={audio} onClose={vi.fn()} /></Provider>);
 return {store,audio,view};
}
const saved=store=>store.getState().oasisJourney.campStories;
describe('Stories modelled conversation screens',()=>{
 it('offers the next missing word and refuses an untaught conversation',()=>{
  const {store}=mount('plan','stripes',voice(),false);expect(screen.getByRole('button',{name:'Learn story'})).toBeTruthy();expect(screen.queryByRole('button',{name:'Hear Husam'})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 it('requires successful prompt and reply ends, then binds all 24 turns and three repetitions for both requests',async()=>{
  for(const variant of ['stripes','checks']){
   let total=0,repeats=0;
   for(const id of ['plan','storyteller','witness','recorder','comparison','report']){
    const {store,audio}=mount(id,variant),c=bedouinStoriesConversation(saved(store)),count=c.turns.length;
    for(let i=0;i<count;i++){
     const t=bedouinStoriesTurn(saved(store));fireEvent.click(screen.getByRole('button',{name:/^Hear (Husam|Yusra|Arwa|Burhan)$/}));await waitFor(()=>expect(saved(store).heard).toBe(true));
     for(let n=1;n<=2;n++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+n,exact:true}));await waitFor(()=>expect(saved(store).models.length).toBe(n));}
     fireEvent.click(document.querySelector('[data-stories-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).phase!==c.id+'-talk'||saved(store).turn===i+1).toBe(true));
     if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}total++;
    }
    expect(saved(store).attempts).toHaveLength(count);expect(saved(store).attempts.every(a=>a.correct&&a.revision===1&&a.variant===variant)).toBe(true);cleanup();
   }
   expect(total).toBe(24);expect(repeats).toBe(3);
  }
 },30000);
 it('does not acknowledge failed playback or an old prompt ending after the player leaves',async()=>{
  const audio={stop:vi.fn(),play:vi.fn(()=>Promise.reject(new Error('Story voice unavailable')))};let mounted=mount('plan','stripes',audio);
  fireEvent.click(screen.getByRole('button',{name:'Hear Husam'}));await screen.findByText('Story voice unavailable');expect(saved(mounted.store).heard).toBe(false);cleanup();
  let finish;const delayed={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})};mounted=mount('plan','stripes',delayed);
  fireEvent.click(screen.getByRole('button',{name:'Hear Husam'}));
  act(()=>mounted.store.dispatch(setOpeningPosition({map:'recordtent',position:{x:13,y:12,dir:'up'}})));
  await act(async()=>finish());expect(saved(mounted.store).heard).toBe(false);expect(saved(mounted.store).attempts).toEqual([]);
 });
 it('stops audio on leaving and refuses its late completion',async()=>{
  let finish;const audio={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})},{store,view}=mount('plan','stripes',audio);fireEvent.click(screen.getByRole('button',{name:'Hear Husam'}));view.unmount();await act(async()=>finish());expect(saved(store).heard).toBe(false);expect(audio.stop).toHaveBeenCalled();
 });
});
