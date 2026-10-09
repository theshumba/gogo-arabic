import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import BedouinStarsMoment from './BedouinStarsMoment.jsx';
import openingReducer from '../../store/slices/openingSlice.js';
import journeyReducer,{bedouinStarsCommand} from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {bedouinStarsTurn,bedouinStarsConversation} from '../../data/oasis/bedouinStars.js';
import {bedouinStarsDemoMoment,BEDOUIN_STARS_DEMO_MOMENTS} from '../../data/oasis/bedouinStarsDemo.js';
import {bedouinStoriesDemoMoment} from '../../data/oasis/bedouinStoriesDemo.js';
import {setOpeningPosition} from '../../store/slices/openingSlice.js';
import {BEDOUIN_STARS_DISTRICT} from '../../data/oasis/bedouinStarsCurriculum.js';
beforeEach(()=>vi.useRealTimers());
afterEach(cleanup);
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
function mount(id='plan',variant='outward',audio=voice(),teach=true){
 const p=BEDOUIN_STARS_DEMO_MOMENTS[id],j=freshOasisJourney(),o=freshOpeningLearning();
 j.campStories=bedouinStoriesDemoMoment('personal','checks',360);j.campStars=bedouinStarsDemoMoment(id,variant,360);j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];j.campaign.met=[...j.campaign.pages];
 o.profile='reader';o.facts={campStoriesPassed:true};o.map=p.map;o.position=p.position;
 if(teach)o.words=Object.fromEntries(BEDOUIN_STARS_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1,independent:0,assisted:0}}}]));
 const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer,time:(s={totalGameMinutes:360,isPaused:false})=>s},preloadedState:{opening:o,oasisJourney:j}});
 const c=bedouinStarsConversation(j.campStars),moment={id:c?.person||'nafisasurveyor',map:p.map,activity:'camp-stars-person'};
 const view=render(<Provider store={store}><BedouinStarsMoment moment={moment} audio={audio} onClose={vi.fn()} /></Provider>);
 return {store,audio,view};
}
const saved=store=>store.getState().oasisJourney.campStars;
describe('Stories modelled conversation screens',()=>{
 it('offers the next missing word and refuses an untaught conversation',()=>{
  const {store}=mount('plan','outward',voice(),false);expect(screen.getByRole('button',{name:'Learn view'})).toBeTruthy();expect(screen.queryByRole('button',{name:'Hear Nafisa'})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 it('requires successful prompt and reply ends, then binds all 31 turns and three repetitions for both requests',async()=>{
  for(const variant of ['outward','return']){
   let total=0,repeats=0;
   for(const id of ['plan','brief','hill','slope','valley','comparison','correction','relay','report']){
    const {store,audio}=mount(id,variant),c=bedouinStarsConversation(saved(store)),count=c.turns.length;
    for(let i=0;i<count;i++){
     const t=bedouinStarsTurn(saved(store)),oldPhase=saved(store).phase;fireEvent.click(screen.getByRole('button',{name:/^Hear (Nafisa|Mahdi|Lamis|Siham|Nawfal)$/}));await waitFor(()=>expect(saved(store).heard).toBe(true));
     for(let n=1;n<=2;n++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+n,exact:true}));await waitFor(()=>expect(saved(store).models.length).toBe(n));}
     fireEvent.click(document.querySelector('[data-stars-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).phase!==oldPhase||saved(store).turn===i+1).toBe(true));
     if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}total++;
    }
    expect(saved(store).attempts).toHaveLength(count);expect(saved(store).attempts.every(a=>a.correct&&a.variant===variant)).toBe(true);cleanup();
   }
   expect(total).toBe(31);expect(repeats).toBe(3);
  }
 },30000);
 it('does not acknowledge failed playback or an old prompt ending after the player leaves',async()=>{
  const audio={stop:vi.fn(),play:vi.fn(()=>Promise.reject(new Error('Story voice unavailable')))};let mounted=mount('plan','outward',audio);
  fireEvent.click(screen.getByRole('button',{name:'Hear Nafisa'}));await screen.findByText('Story voice unavailable');expect(saved(mounted.store).heard).toBe(false);cleanup();
  let finish;const delayed={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})};mounted=mount('plan','outward',delayed);
  fireEvent.click(screen.getByRole('button',{name:'Hear Nafisa'}));
  act(()=>mounted.store.dispatch(setOpeningPosition({map:'charttent',position:{x:13,y:12,dir:'up'}})));
  await act(async()=>finish());expect(saved(mounted.store).heard).toBe(false);expect(saved(mounted.store).attempts).toEqual([]);
 });
 it('stops audio on leaving and refuses its late completion',async()=>{
  let finish;const audio={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})},{store,view}=mount('plan','outward',audio);fireEvent.click(screen.getByRole('button',{name:'Hear Nafisa'}));view.unmount();await act(async()=>finish());expect(saved(store).heard).toBe(false);expect(audio.stop).toHaveBeenCalled();
 });
});
