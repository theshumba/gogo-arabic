import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import MountainHealerMoment from './MountainHealerMoment.jsx';
import openingReducer,{setOpeningPosition} from '../../store/slices/openingSlice.js';
import journeyReducer from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {mountainHealerConversation,mountainHealerTurn,healerTalkOrder,MOUNTAIN_HEALER_LINES} from '../../data/oasis/mountainHealer.js';
import {mountainHealerDemoMoment,mountainHealerDemoPose} from '../../data/oasis/mountainHealerDemo.js';
import {MOUNTAIN_HEALER_REGIONAL_WORDS} from '../../data/oasis/mountainHealerCurriculum.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
// Model-end and teaching fixtures exercise the real screen/reducers, not human speech or decoded clips.
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
function mount(id='welcome',variant='inside',order='chair-first',audio=voice(),teach=true){
 const j=freshOasisJourney(),o=freshOpeningLearning(),p=mountainHealerDemoPose(id,variant,order);
 j.mountainHealer=mountainHealerDemoMoment(id,variant,order);j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];j.campaign.met=[...j.campaign.pages];
 Object.assign(o,{profile:'reader',facts:{campMasterPassed:true,mountainArrivalPassed:true},map:p.map,position:p.position});
 if(teach)o.words=Object.fromEntries([...MOUNTAIN_HEALER_REGIONAL_WORDS,'ghurfa','zill'].map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1}}}]));
 const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,demo:demoReducer,time:(s={isPaused:false})=>s},preloadedState:{opening:o,oasisJourney:j}}),c=mountainHealerConversation(j.mountainHealer);
 const view=render(<Provider store={store}><MountainHealerMoment moment={{id:c?.person||'courtsihamsteward',map:p.map,activity:'healer-person'}} audio={audio} onClose={vi.fn()} /></Provider>);return {store,audio,view};
}
const saved=s=>s.getState().oasisJourney.mountainHealer;
describe('Court request screens',()=>{
 it('offers only the words needed for the current conversation',()=>{
  const {store}=mount('welcome','inside','chair-first',voice(),false),c=mountainHealerConversation(saved(store));
  expect(document.querySelector('[data-healer-next-word]').getAttribute('data-healer-next-word')).toBe(c.words[0]);expect(screen.queryByRole('button',{name:'Hear Siham'})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 for(const variant of ['inside','shade'])for(const order of ['chair-first','message-first'])it(variant+' / '+order+' binds thirty replies and three repeats to the actual actor and model ends',async()=>{
  let replies=0,repeats=0;
  for(const id of healerTalkOrder(order)){
   const {store,audio}=mount(id,variant,order),c=mountainHealerConversation(saved(store));
   for(let n=0;n<c.turns.length;n++){
    const t=mountainHealerTurn(saved(store)),phase=saved(store).phase;
    fireEvent.click(screen.getByRole('button',{name:/^Hear (Siham|Badr|Ruqayya|Anwar|Muna)$/}));await waitFor(()=>expect(saved(store).heard).toBe(true));
    for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k,exact:true}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
    fireEvent.click(document.querySelector('[data-healer-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).phase!==phase||saved(store).turn===n+1).toBe(true));
    if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}replies++;
   }
   expect(saved(store).attempts).toHaveLength(c.turns.length);expect(saved(store).attempts.every(a=>a.correct&&a.variant===variant)).toBe(true);cleanup();
  }
  expect(replies).toBe(30);expect(repeats).toBe(3);
 },30000);
 it('submits actual typed familiar text without storing the raw reply or claiming speech',async()=>{
  const {store}=mount('message');
  for(let n=0;n<2;n++){
   const t=mountainHealerTurn(saved(store));fireEvent.click(screen.getByRole('button',{name:'Hear Muna'}));await waitFor(()=>expect(saved(store).heard).toBe(true));
   for(let k=1;k<=2;k++){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+k}));await waitFor(()=>expect(saved(store).models.length).toBe(k));}
   if(n===1){fireEvent.change(screen.getByLabelText('Write the reply you have practised.'),{target:{value:MOUNTAIN_HEALER_LINES[t.answer].ar}});fireEvent.click(screen.getByRole('button',{name:'Use my written reply'}));}
   else fireEvent.click(document.querySelector('[data-healer-reply="'+t.answer+'"]'));
   await waitFor(()=>expect(saved(store).turn).toBe(n+1));
  }
  const a=saved(store).attempts.at(-1);expect(a.mode).toBe('written');expect(a.correct).toBe(true);expect(a).not.toHaveProperty('text');
 });
 it('keeps unheard state after failed audio, a moved player or an unmounted screen',async()=>{
  let a=mount('welcome','inside','chair-first',{stop:vi.fn(),play:vi.fn(()=>Promise.reject(new Error('Court voice unavailable')))});fireEvent.click(screen.getByRole('button',{name:'Hear Siham'}));await screen.findByText('Court voice unavailable');expect(saved(a.store).heard).toBe(false);cleanup();
  let finish;const delayed={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})};a=mount('welcome','inside','chair-first',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Siham'}));act(()=>a.store.dispatch(setOpeningPosition({map:'healercourt',position:{x:38,y:35,dir:'up'}})));await act(async()=>finish());expect(saved(a.store).heard).toBe(false);cleanup();
  a=mount('welcome','inside','chair-first',delayed);fireEvent.click(screen.getByRole('button',{name:'Hear Siham'}));a.view.unmount();await act(async()=>finish());expect(saved(a.store).heard).toBe(false);expect(delayed.stop).toHaveBeenCalled();
 });
});
