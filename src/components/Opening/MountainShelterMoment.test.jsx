import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import MountainShelterMoment from './MountainShelterMoment.jsx';
import openingReducer,{setOpeningPosition} from '../../store/slices/openingSlice.js';
import journeyReducer from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {mountainShelterConversation,mountainShelterTurn,mountainShelterInspections,shelterTalkOrder,MOUNTAIN_SHELTER_LINES} from '../../data/oasis/mountainShelter.js';
import {mountainShelterDemoMoment,mountainShelterDemoPose} from '../../data/oasis/mountainShelterDemo.js';
import {mountainWeatherDemoMoment} from '../../data/oasis/mountainWeatherDemo.js';
import {MOUNTAIN_SHELTER_REGIONAL_WORDS} from '../../data/oasis/mountainShelterCurriculum.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
// Model-end and teaching fixtures exercise the real screen/reducers, not human speech or decoded clips.
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
function mount(id='welcome',variant='sami-quiet',order='cloth-first',audio=voice(),teach=true,profile='reader'){
 const j=freshOasisJourney(),o=freshOpeningLearning(),p=mountainShelterDemoPose(id,variant,order);
 j.mountainWeather=mountainWeatherDemoMoment('remembered');j.mountainShelter=mountainShelterDemoMoment(id,variant,order);j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];j.campaign.met=[...j.campaign.pages];
 Object.assign(o,{profile,facts:{campMasterPassed:true,mountainArrivalPassed:true,mountainHealerPassed:true,mountainHearthPassed:true,mountainWeatherPassed:true},map:p.map,position:p.position});
 if(teach){const modality=profile==='beginner'?'listen':'read';o.words=Object.fromEntries(MOUNTAIN_SHELTER_REGIONAL_WORDS.map(id=>[id,{taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}}}]));}
 const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer,time:(s={isPaused:false})=>s},preloadedState:{opening:o,oasisJourney:j}}),c=mountainShelterConversation(j.mountainShelter);
 const view=render(<Provider store={store}><MountainShelterMoment moment={{id:c?.person||mountainShelterInspections().find(r=>id==='inspect-'+r.id)?.object||'shelterbasimcoordinator',map:p.map,activity:'shelter-person'}} audio={audio} onClose={vi.fn()} /></Provider>);return {store,audio,view};
}
const saved=s=>s.getState().oasisJourney.mountainShelter;
describe('Shelter request screens',()=>{
 it('offers only the words needed for the current conversation',()=>{
  const {store}=mount('welcome','sami-quiet','cloth-first',voice(),false),c=mountainShelterConversation(saved(store));
  expect(document.querySelector('[data-shelter-next-word]').getAttribute('data-shelter-next-word')).toBe(c.words[0]);expect(screen.queryByRole('button',{name:'Hear Basim'})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 for(const variant of ['sami-quiet','rana-quiet'])for(const order of ['cloth-first','carpentry-first'])it(variant+' / '+order+' binds thirty-eight replies and three repeats to the actual actor and model ends',async()=>{
  let replies=0,repeats=0;
  for(const id of shelterTalkOrder(order)){
   const {store,audio}=mount(id,variant,order),c=mountainShelterConversation(saved(store));
   for(let n=0;n<c.turns.length;n++){
    const t=mountainShelterTurn(saved(store)),phase=saved(store).phase;
    fireEvent.click(screen.getByRole('button',{name:/^Hear (Basim|Rahat|Imad|Nuha|Sami|Rana)$/}));await waitFor(()=>expect(saved(store).heard).toBe(true));
    for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k,exact:true}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
    fireEvent.click(document.querySelector('[data-shelter-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).phase!==phase||saved(store).turn===n+1).toBe(true));
    if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}replies++;
   }
   expect(saved(store).attempts).toHaveLength(c.turns.length);expect(saved(store).attempts.every(a=>a.correct&&a.variant===variant)).toBe(true);cleanup();
  }
  expect(replies).toBe(38);expect(repeats).toBe(3);
 },30000);

 for(const variant of ['sami-quiet','rana-quiet'])for(const place of ['quiet','dry'])it(variant+' checks the '+place+' bay only after both complete models',async()=>{
  const {store}=mount('inspect-'+place,variant),r=mountainShelterInspections().find(r=>r.id===place);
  expect(saved(store).work[place+'Checked']).toBe(false);expect(saved(store).work.reported).toBe(false);
  expect(document.querySelector('[data-shelter-inspection]')).toBeNull();
  for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear complete inspection model '+k}));await waitFor(()=>expect(saved(store).inspectionModels[place].length).toBe(k));}
  fireEvent.click(document.querySelector('[data-shelter-inspection="'+r.models.find(id=>id!==r.answer)+'"]'));expect(saved(store).phase).toBe('inspect-'+place);expect(saved(store).work[place+'Checked']).toBe(false);
  fireEvent.click(document.querySelector('[data-shelter-inspection="'+r.answer+'"]'));await waitFor(()=>expect(saved(store).work[place+'Checked']).toBe(true));
  expect(saved(store).phase).not.toBe('inspect-'+place);expect(saved(store).work.reported).toBe(false);expect(saved(store).work[place==='quiet'?'dryChecked':'quietChecked']).toBe(place==='dry');
 });
 it('submits actual typed familiar text without storing the raw reply or claiming speech',async()=>{
  const {store}=mount('correction');
  for(let n=0;n<2;n++){
   const t=mountainShelterTurn(saved(store));fireEvent.click(screen.getByRole('button',{name:'Hear Nuha'}));await waitFor(()=>expect(saved(store).heard).toBe(true));
   for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
   if(n===0){fireEvent.change(screen.getByLabelText('Write the reply you have practised.'),{target:{value:MOUNTAIN_SHELTER_LINES[t.answer].ar}});fireEvent.click(screen.getByRole('button',{name:'Use my written reply'}));}
   else fireEvent.click(document.querySelector('[data-shelter-reply="'+t.answer+'"]'));
   await waitFor(()=>expect(saved(store).turn).toBe(n+1));
  }
  const a=saved(store).attempts.find(a=>a.mode==='written');expect(a.mode).toBe('written');expect(a.correct).toBe(true);expect(a).not.toHaveProperty('text');
 });
 it('lets a beginner hear familiar replies and continue without writing or speech evidence',async()=>{
  const {store}=mount('correction','rana-quiet','carpentry-first',voice(),true,'beginner'),t=mountainShelterTurn(saved(store));
  fireEvent.click(screen.getByRole('button',{name:'Hear Nuha'}));await waitFor(()=>expect(saved(store).heard).toBe(true));expect(screen.queryByLabelText('Write the reply you have practised.')).toBeNull();
  for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
  fireEvent.click(document.querySelector('[data-shelter-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).turn).toBe(1));expect(saved(store).attempts.at(-1)).toMatchObject({mode:'selected',correct:true});expect(saved(store).attempts.at(-1)).not.toHaveProperty('spoken');
 });
 it('keeps unheard state after failed audio, a moved player or an unmounted screen',async()=>{
  let a=mount('welcome','sami-quiet','cloth-first',{stop:vi.fn(),play:vi.fn(()=>Promise.reject(new Error('Shelter voice unavailable')))});fireEvent.click(screen.getByRole('button',{name:'Hear Basim'}));await screen.findByText('Shelter voice unavailable');expect(saved(a.store).heard).toBe(false);cleanup();
  let finish;const delayed={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})};a=mount('welcome','sami-quiet','cloth-first',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Basim'}));act(()=>a.store.dispatch(setOpeningPosition({map:'sheltercourt',position:{x:70,y:29,dir:'up'}})));await act(async()=>finish());expect(saved(a.store).heard).toBe(false);cleanup();
  a=mount('welcome','sami-quiet','cloth-first',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Basim'}));a.view.unmount();await act(async()=>finish());expect(saved(a.store).heard).toBe(false);expect(delayed.stop).toHaveBeenCalled();
 });
});
