import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import MountainWeatherMoment from './MountainWeatherMoment.jsx';
import openingReducer,{setOpeningPosition} from '../../store/slices/openingSlice.js';
import journeyReducer from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {mountainWeatherConversation,mountainWeatherTurn,weatherTalkOrder,MOUNTAIN_WEATHER_LINES} from '../../data/oasis/mountainWeather.js';
import {mountainWeatherDemoMoment,mountainWeatherDemoPose} from '../../data/oasis/mountainWeatherDemo.js';
import {mountainHearthDemoMoment} from '../../data/oasis/mountainHearthDemo.js';
import {MOUNTAIN_WEATHER_REGIONAL_WORDS} from '../../data/oasis/mountainWeatherCurriculum.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
// Model-end and teaching fixtures exercise the real screen/reducers, not human speech or decoded clips.
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
function mount(id='welcome',variant='east-wet',order='messenger-first',audio=voice(),teach=true,profile='reader'){
 const j=freshOasisJourney(),o=freshOpeningLearning(),p=mountainWeatherDemoPose(id,variant,order);
 j.mountainHearth=mountainHearthDemoMoment('remembered');j.mountainWeather=mountainWeatherDemoMoment(id,variant,order);j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];j.campaign.met=[...j.campaign.pages];
 Object.assign(o,{profile,facts:{campMasterPassed:true,mountainArrivalPassed:true,mountainHealerPassed:true,mountainHearthPassed:true},map:p.map,position:p.position});
 if(teach){const modality=profile==='beginner'?'listen':'read';o.words=Object.fromEntries(MOUNTAIN_WEATHER_REGIONAL_WORDS.map(id=>[id,{taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}}}]));}
 const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer,time:(s={isPaused:false})=>s},preloadedState:{opening:o,oasisJourney:j}}),c=mountainWeatherConversation(j.mountainWeather);
 const view=render(<Provider store={store}><MountainWeatherMoment moment={{id:c?.person||'weathernaylaorganiser',map:p.map,activity:'weather-person'}} audio={audio} onClose={vi.fn()} /></Provider>);return {store,audio,view};
}
const saved=s=>s.getState().oasisJourney.mountainWeather;
describe('Weather request screens',()=>{
 it('offers only the words needed for the current conversation',()=>{
  const {store}=mount('welcome','east-wet','messenger-first',voice(),false),c=mountainWeatherConversation(saved(store));
  expect(document.querySelector('[data-weather-next-word]').getAttribute('data-weather-next-word')).toBe(c.words[0]);expect(screen.queryByRole('button',{name:'Hear Nadir'})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 for(const variant of ['east-wet','west-wet'])for(const order of ['messenger-first','observer-first'])it(variant+' / '+order+' binds thirty-five replies and three repeats to the actual actor and model ends',async()=>{
  let replies=0,repeats=0;
  for(const id of weatherTalkOrder(order)){
   const {store,audio}=mount(id,variant,order),c=mountainWeatherConversation(saved(store));
   for(let n=0;n<c.turns.length;n++){
    const t=mountainWeatherTurn(saved(store)),phase=saved(store).phase;
    fireEvent.click(screen.getByRole('button',{name:/^Hear (Nadir|Lamia|Aziz|Widad|Husam|Bushra)$/}));await waitFor(()=>expect(saved(store).heard).toBe(true));
    for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k,exact:true}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
    fireEvent.click(document.querySelector('[data-weather-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).phase!==phase||saved(store).turn===n+1).toBe(true));
    if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}replies++;
   }
   expect(saved(store).attempts).toHaveLength(c.turns.length);expect(saved(store).attempts.every(a=>a.correct&&a.variant===variant)).toBe(true);cleanup();
  }
  expect(replies).toBe(35);expect(repeats).toBe(3);
 },30000);
 it('submits actual typed familiar text without storing the raw reply or claiming speech',async()=>{
  const {store}=mount('correction');
  for(let n=0;n<2;n++){
   const t=mountainWeatherTurn(saved(store));fireEvent.click(screen.getByRole('button',{name:'Hear Widad'}));await waitFor(()=>expect(saved(store).heard).toBe(true));
   for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
   if(n===0){fireEvent.change(screen.getByLabelText('Write the reply you have practised.'),{target:{value:MOUNTAIN_WEATHER_LINES[t.answer].ar}});fireEvent.click(screen.getByRole('button',{name:'Use my written reply'}));}
   else fireEvent.click(document.querySelector('[data-weather-reply="'+t.answer+'"]'));
   await waitFor(()=>expect(saved(store).turn).toBe(n+1));
  }
  const a=saved(store).attempts.find(a=>a.mode==='written');expect(a.mode).toBe('written');expect(a.correct).toBe(true);expect(a).not.toHaveProperty('text');
 });
 it('lets a beginner hear familiar replies and continue without writing or speech evidence',async()=>{
  const {store}=mount('correction','west-wet','observer-first',voice(),true,'beginner'),t=mountainWeatherTurn(saved(store));
  fireEvent.click(screen.getByRole('button',{name:'Hear Widad'}));await waitFor(()=>expect(saved(store).heard).toBe(true));expect(screen.queryByLabelText('Write the reply you have practised.')).toBeNull();
  for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
  fireEvent.click(document.querySelector('[data-weather-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).turn).toBe(1));expect(saved(store).attempts.at(-1)).toMatchObject({mode:'selected',correct:true});expect(saved(store).attempts.at(-1)).not.toHaveProperty('spoken');
 });
 it('keeps unheard state after failed audio, a moved player or an unmounted screen',async()=>{
  let a=mount('welcome','east-wet','messenger-first',{stop:vi.fn(),play:vi.fn(()=>Promise.reject(new Error('Weather voice unavailable')))});fireEvent.click(screen.getByRole('button',{name:'Hear Nadir'}));await screen.findByText('Weather voice unavailable');expect(saved(a.store).heard).toBe(false);cleanup();
  let finish;const delayed={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})};a=mount('welcome','east-wet','messenger-first',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Nadir'}));act(()=>a.store.dispatch(setOpeningPosition({map:'weatherridge',position:{x:70,y:29,dir:'up'}})));await act(async()=>finish());expect(saved(a.store).heard).toBe(false);cleanup();
  a=mount('welcome','east-wet','messenger-first',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Nadir'}));a.view.unmount();await act(async()=>finish());expect(saved(a.store).heard).toBe(false);expect(delayed.stop).toHaveBeenCalled();
 });
});
