import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import MountainPassMoment from './MountainPassMoment.jsx';
import openingReducer,{setOpeningPosition} from '../../store/slices/openingSlice.js';
import journeyReducer from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {mountainPassConversation,mountainPassTurn,passTalkOrder,MOUNTAIN_PASS_LINES} from '../../data/oasis/mountainPass.js';
import {mountainPassDemoMoment,mountainPassDemoPose} from '../../data/oasis/mountainPassDemo.js';
import {mountainShelterDemoMoment} from '../../data/oasis/mountainShelterDemo.js';
import {mountainWeatherDemoMoment} from '../../data/oasis/mountainWeatherDemo.js';
import {MOUNTAIN_PASS_STUDIES} from '../../data/oasis/mountainPassCurriculum.js';
import {MOUNTAIN_PASS_CAST,MOUNTAIN_PASS_SPACES} from '../../data/oasis/mountainPassPlaces.js';
const names=Object.fromEntries(MOUNTAIN_PASS_CAST.map(([id,name])=>[id,name]));
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
// Explicit authored chapter, teaching and model-end fixtures. No decoded media or learner claim.
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
function mount(id='welcome',variant='wrong-time',route='shelter-first',audio=voice(),teach=true,profile='reader'){
 const j=freshOasisJourney(),o=freshOpeningLearning(),p=mountainPassDemoPose(id,variant,route,'west-wet','rana-quiet');
 j.mountainWeather=mountainWeatherDemoMoment('remembered','west-wet');j.mountainShelter=mountainShelterDemoMoment('remembered','rana-quiet');j.mountainPass=mountainPassDemoMoment(id,variant,route,'west-wet','rana-quiet');j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];j.campaign.met=[...j.campaign.pages];
 Object.assign(o,{profile,facts:{campMasterPassed:true,mountainArrivalPassed:true,mountainHealerPassed:true,mountainHearthPassed:true,mountainWeatherPassed:true,mountainShelterPassed:true},map:p.map,position:p.position});
 if(teach){const modality=profile==='beginner'?'listen':'read';o.words=Object.fromEntries([...new Set(Object.values(MOUNTAIN_PASS_STUDIES).flatMap(s=>s.words))].map(id=>[id,{taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}}}]));}
 const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer,time:(s={isPaused:false})=>s},preloadedState:{opening:o,oasisJourney:j}}),c=mountainPassConversation(j.mountainPass),card=id.startsWith('check-')?MOUNTAIN_PASS_SPACES[p.map].objects.find(r=>r.activity==='pass-stop-check'):null;
 const view=render(<Provider store={store}><MountainPassMoment moment={{id:c?.person||card?.id||'passnabilcoordinator',map:p.map,activity:card?'pass-stop-check':'pass-person',stop:card?.stop}} audio={audio} onClose={vi.fn()} /></Provider>);return {store,audio,view};
}
const saved=s=>s.getState().oasisJourney.mountainPass;
describe('Departure conversation and independent stop screens',()=>{
 it('offers the next required word before unheard dialogue',()=>{
  const {store}=mount('welcome','wrong-time','shelter-first',voice(),false),c=mountainPassConversation(saved(store));
  expect(document.querySelector('[data-pass-next-word]').getAttribute('data-pass-next-word')).toBe(c.words[0]);expect(screen.queryByRole('button',{name:'Hear Nabil'})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 for(const variant of ['wrong-time','wrong-need'])for(const route of ['shelter-first','station-first'])it(variant+' / '+route+' earns forty-seven replies and three repetitions at the actual actor',async()=>{
  let replies=0,repeats=0;
  for(const id of passTalkOrder(route)){
   const {store,audio}=mount(id,variant,route),c=mountainPassConversation(saved(store));
   for(let n=0;n<c.turns.length;n++){
    const t=mountainPassTurn(saved(store)),phase=saved(store).phase;
    fireEvent.click(screen.getByRole('button',{name:'Hear '+names[c.person]}));await waitFor(()=>expect(saved(store).heard).toBe(true));
    for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
    fireEvent.click(document.querySelector('[data-pass-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).phase!==phase||saved(store).turn===n+1).toBe(true));
    if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}replies++;
   }
   expect(saved(store).attempts).toHaveLength(c.turns.length);expect(saved(store).attempts.every(a=>a.correct&&a.variant===variant)).toBe(true);cleanup();
  }
  expect(replies).toBe(47);expect(repeats).toBe(3);
 },30000);
 for(const stop of ['shelter','station','pass'])it('requires the actual supported '+stop+' card after dialogue',()=>{
  const {store}=mount('check-'+stop);expect(saved(store).work.checked).not.toContain(stop);const before=structuredClone(saved(store));
  act(()=>store.dispatch(setOpeningPosition({map:'passcouncil',position:{x:15,y:21,dir:'up'}})));fireEvent.click(document.querySelector('[data-pass-stop="'+stop+'"]'));expect(saved(store)).toEqual(before);
  const p=mountainPassDemoPose('check-'+stop,'wrong-time','shelter-first','west-wet','rana-quiet');act(()=>store.dispatch(setOpeningPosition(p)));fireEvent.click(document.querySelector('[data-pass-stop="'+stop+'"]'));expect(saved(store).work.checked).toContain(stop);expect(saved(store).work.reported).toBe(false);
 });
 it('writes only a familiar practised reply and retains the earlier retelling',async()=>{
  const {store}=mount('correction','wrong-need');
  for(let n=0;n<2;n++){
   const t=mountainPassTurn(saved(store));fireEvent.click(screen.getByRole('button',{name:'Hear Iyad'}));await waitFor(()=>expect(saved(store).heard).toBe(true));
   for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
   if(n===1){fireEvent.change(screen.getByLabelText('Write the reply you have practised.'),{target:{value:MOUNTAIN_PASS_LINES[t.answer].ar}});fireEvent.click(screen.getByRole('button',{name:'Use my written reply'}));}
   else fireEvent.click(document.querySelector('[data-pass-reply="'+t.answer+'"]'));
   await waitFor(()=>expect(saved(store).turn).toBe(n+1));
  }
  expect(saved(store).attempts.at(-1)).toMatchObject({mode:'written',correct:true});expect(saved(store).attempts.at(-1)).not.toHaveProperty('text');expect(saved(store).retellingHeard).toBe(true);
 });
 it('keeps beginner continuation listening-led without written or spoken evidence',async()=>{
  const {store}=mount('correction','wrong-need','station-first',voice(),true,'beginner');
  for(let n=0;n<2;n++){
   const t=mountainPassTurn(saved(store));fireEvent.click(screen.getByRole('button',{name:'Hear Iyad'}));await waitFor(()=>expect(saved(store).heard).toBe(true));expect(screen.queryByLabelText('Write the reply you have practised.')).toBeNull();
   for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
   fireEvent.click(document.querySelector('[data-pass-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).turn).toBe(n+1));
  }
  expect(saved(store).attempts.every(a=>a.mode==='selected'&&!a.spoken)).toBe(true);
 });
 it('distinguishes the meeting time from the several-stop schedule at the study table',()=>{
  const {store,audio,view}=mount('council');
  view.rerender(<Provider store={store}><MountainPassMoment moment={{id:'pass-study:passcouncil-card',map:'passcouncil',study:'passcouncil',activity:'pass-study'}} audio={audio} onClose={vi.fn()} /></Provider>);
  const labels=screen.getAllByRole('button').map(b=>b.textContent).filter(text=>text.startsWith('Learn '));
  expect(new Set(labels).size).toBe(labels.length);
  fireEvent.click(screen.getByRole('button',{name:'Learn schedule, a time set for the meeting',exact:true}));
  expect(screen.getByText('The supported card records a time set for the meeting.')).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'Leave for now',exact:true}));
  fireEvent.click(screen.getByRole('button',{name:'Learn schedule, several stops and times',exact:true}));
  expect(screen.getByText('The planning table puts several stops and times into a schedule.')).toBeTruthy();
 });
 it('does not hear a model after failed playback, moving away or closing the screen',async()=>{
  let a=mount('welcome','wrong-time','shelter-first',{stop:vi.fn(),play:vi.fn(()=>Promise.reject(new Error('Departure voice unavailable')))});fireEvent.click(screen.getByRole('button',{name:'Hear Nabil'}));await screen.findByText('Departure voice unavailable');expect(saved(a.store).heard).toBe(false);cleanup();
  let finish;const delayed={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})};a=mount('welcome','wrong-time','shelter-first',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Nabil'}));act(()=>a.store.dispatch(setOpeningPosition({map:'passcourt',position:{x:70,y:29,dir:'up'}})));await act(async()=>finish());expect(saved(a.store).heard).toBe(false);cleanup();
  a=mount('welcome','wrong-time','shelter-first',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Nabil'}));a.view.unmount();await act(async()=>finish());expect(saved(a.store).heard).toBe(false);expect(delayed.stop).toHaveBeenCalled();
 });
});
