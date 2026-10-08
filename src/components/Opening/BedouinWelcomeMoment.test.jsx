import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import BedouinWelcomeMoment from './BedouinWelcomeMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney,{bedouinWelcomeCommand} from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import time from '../../store/slices/timeSlice.js';
import {freshOpeningLearning,openingProgress,WORDS} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {freshBedouinWelcome,applyBedouinWelcomeEvent,bedouinWelcomeConversation,bedouinWelcomeTurn,bedouinWelcomeLine,BEDOUIN_WELCOME_READING} from '../../data/oasis/bedouinWelcome.js';
import {BEDOUIN_WELCOME_DISTRICT} from '../../data/oasis/bedouinWelcomeCurriculum.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
const stage=(id,variant='rania')=>{const s=freshBedouinWelcome();applyBedouinWelcomeEvent(s,{type:'skip',id,variant,minute:360},true);return s;};
const start=variant=>{const s=freshBedouinWelcome();applyBedouinWelcomeEvent(s,{type:'start',map:'hosttent',person:'sahmhost',variant});return s;};
function mount(s,audio=voice(),moment={id:'sahmhost',map:'hosttent',activity:'camp-welcome-host'},position={x:15,y:7,dir:'up'},edit=()=>{}){
 const j=freshOasisJourney();j.campWelcome=s;j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];j.campaign.met=[...j.campaign.pages];
 const o=freshOpeningLearning();o.profile='reader';o.map=moment.map;o.position=position;o.facts.farmlandMasterPassed=true;
 o.words=Object.fromEntries([...BEDOUIN_WELCOME_DISTRICT.words,'liqa','jahiz'].map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1}}}]));edit(o);
 const store=configureStore({reducer:{opening,oasisJourney,demo,time},preloadedState:{opening:o,oasisJourney:j}}),close=vi.fn();
 const view=render(<Provider store={store}><BedouinWelcomeMoment moment={moment} audio={audio} onClose={close} /></Provider>);
 return {store,close,view,audio};
}
const saved=store=>store.getState().oasisJourney.campWelcome;
async function hearModels(store){
 for(const n of [1,2]){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+n,exact:true}));await waitFor(()=>expect(saved(store).models).toHaveLength(n));}
}
describe('Camp welcome player conversation controls',()=>{
 it('guides one untaught word at a time and never exposes an unheard exchange',()=>{
  const {store}=mount(start('rania'),voice(),undefined,undefined,o=>{delete o.words.mudif;delete o.words.zaair;});
  expect(document.querySelector('[data-camp-next-word]').getAttribute('data-camp-next-word')).toBe('mudif');expect(screen.queryByRole('button',{name:'Hear Sahm',exact:true})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 it('keeps failed prompt and reply audio out of saved hearing and practice',async()=>{
  let fail=true;const audio={stop:vi.fn(),play:vi.fn(()=>fail?Promise.reject(new Error('Camp voice unavailable')):Promise.resolve())},{store}=mount(start('rania'),audio);
  fireEvent.click(screen.getByRole('button',{name:'Hear Sahm',exact:true}));await screen.findByText('Camp voice unavailable');expect(saved(store).heard).toBe(false);
  fail=false;fireEvent.click(screen.getByRole('button',{name:'Hear Sahm',exact:true}));await waitFor(()=>expect(saved(store).heard).toBe(true));fail=true;
  fireEvent.click(screen.getByRole('button',{name:'Hear reply model 1',exact:true}));await screen.findByText('Camp voice unavailable');expect(saved(store).models).toEqual([]);expect(saved(store).practised).toEqual([]);
 });
 it('uses exact captured contexts for all nineteen turns and four actual repeat callbacks, in both variants',async()=>{
  for(const variant of ['rania','munira']){
   let total=0,repeats=0;
   for(const [role,skip,person,map,position]of [['host',null,'sahmhost','hosttent',{x:15,y:7,dir:'up'}],['guest','host',variant+'guest','guesttent',{x:variant==='rania'?9:18,y:10,dir:'up'}],['custodian','guest','nahlacustodian','supplytent',{x:13,y:9,dir:'up'}],['maker','custodian','qudamamaker','tentlane',{x:36,y:27,dir:'up'}]]){
    const s=skip?stage(skip,variant):start(variant);if(skip)applyBedouinWelcomeEvent(s,{type:'meet',map,person});
    const {store,audio}=mount(s,voice(),{id:person,map,activity:'camp-welcome-'+role},position),count=bedouinWelcomeConversation(s).turns.length;
    for(let i=0;i<count;i++){
     const t=bedouinWelcomeTurn(saved(store));fireEvent.click(screen.getByRole('button',{name:'Hear '+({host:'Sahm',guest:variant==='rania'?'Rania':'Munira',custodian:'Nahla',maker:'Qudama'}[role]),exact:true}));await waitFor(()=>expect(saved(store).heard).toBe(true));await hearModels(store);
     fireEvent.click(document.querySelector('[data-camp-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).turn).toBe(i===count-1?0:i+1));
     if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}total++;
    }
    expect(saved(store).attempts.filter(a=>a.correct)).toHaveLength(count);expect(saved(store).attempts.every(a=>a.mode==='selected'&&a.supported)).toBe(true);cleanup();
   }
   expect(total).toBe(19);expect(repeats).toBe(4);
  }
 });
 it('retains the turn and invitation after a wrong choice, then recovers through models',async()=>{
  const {store}=mount(start('munira'));fireEvent.click(screen.getByRole('button',{name:'Hear Sahm',exact:true}));await waitFor(()=>expect(saved(store).heard).toBe(true));await hearModels(store);
  fireEvent.click(document.querySelector('[data-camp-reply="cwLongGreen"]'));expect(saved(store).turn).toBe(0);expect(saved(store).invited).toEqual([]);expect(saved(store).attempts.at(-1).correct).toBe(false);
  fireEvent.click(document.querySelector('[data-camp-reply="cwShortGreen"]'));expect(saved(store).turn).toBe(1);expect(saved(store).variant).toBe('munira');
 });
 it('keeps stale and unmounted audio ends from advancing a changed conversation',async()=>{
  let finish;const audio={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})},{store,view}=mount(start('rania'),audio);
  fireEvent.click(screen.getByRole('button',{name:'Hear Sahm',exact:true}));view.unmount();await act(async()=>finish());expect(saved(store).heard).toBe(false);expect(audio.stop).toHaveBeenCalledOnce();
 });
 it('offers familiar writing only after reading teaching and preserves only a canonical answer',async()=>{
  const s=start('munira');for(let turn=0;turn<4;turn++){const t=bedouinWelcomeTurn(s),ctx={id:'host',turn,map:'hosttent',person:'sahmhost'};applyBedouinWelcomeEvent(s,{type:'hear',...ctx});t.choices.forEach(line=>applyBedouinWelcomeEvent(s,{type:'model',...ctx,line}));if(t.repeat)applyBedouinWelcomeEvent(s,{type:'replay',...ctx,line:t.repeat});applyBedouinWelcomeEvent(s,{type:'answer',...ctx,selected:t.answer,mode:'selected',token:'fixture:'+turn,at:turn+1});}
  const {store}=mount(s);fireEvent.click(screen.getByRole('button',{name:'Hear Sahm',exact:true}));await screen.findByLabelText('Write the reply you have practised.');
  fireEvent.change(screen.getByLabelText('Write the reply you have practised.'),{target:{value:bedouinWelcomeLine('cwShortGreen',WORDS).ar}});fireEvent.click(screen.getByRole('button',{name:'Use my written reply',exact:true}));
  expect(saved(store).phase).toBe('find-guest');expect(saved(store).attempts.at(-1)).toMatchObject({mode:'written',correct:true,supported:false});expect(saved(store).attempts.at(-1)).not.toHaveProperty('text');
 });
 it('separates shade work, a physical arrival report, and four comparisons from learning readiness',async()=>{
  const s=stage('work','munira'),{store}=mount(s,voice(),{id:'firyalscribe',activity:'camp-welcome-report',map:'meetingshelter'},{x:37,y:25,dir:'up'});
  fireEvent.click(document.querySelector('[data-camp-report]'));expect(saved(store).reported).toBe(true);expect(store.getState().opening.facts.campWelcomeReady).toBeUndefined();cleanup();
  let current=structuredClone(saved(store));
  for(const r of BEDOUIN_WELCOME_READING){
   const state=structuredClone(current),position={scarves:{x:20,y:17,dir:'up'},availability:{x:56,y:36,dir:'up'},agreement:{x:41,y:16,dir:'up'},introduction:{x:13,y:13,dir:'up'}}[r.id];
   const w=mount(state,voice(),{id:r.id==='introduction'?'camp-guest-introduction-card':'reading-'+r.id,activity:'camp-welcome-reading',map:r.map,reading:r.id},position);
   for(const n of [1,2]){fireEvent.click(screen.getByRole('button',{name:'Hear complete model '+n,exact:true}));await waitFor(()=>expect(saved(w.store).readingModels[r.id]).toHaveLength(n));}
   fireEvent.click(document.querySelector('[data-camp-reading="'+r.answer+'"]'));expect(saved(w.store).readings).toContain(r.id);
   expect(w.store.getState().opening.facts.campWelcomeReady).toBe(r.id==='introduction'?true:undefined);
   expect(openingProgress(w.store.getState().opening,Date.now(),BEDOUIN_WELCOME_DISTRICT).ready).toBe(false);
   current=structuredClone(saved(w.store));cleanup();
  }
 });
});
