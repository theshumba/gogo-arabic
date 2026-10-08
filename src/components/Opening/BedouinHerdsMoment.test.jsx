import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import BedouinHerdsMoment from './BedouinHerdsMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import time from '../../store/slices/timeSlice.js';
import {freshOpeningLearning,openingProgress,WORDS} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {freshBedouinHerds,applyBedouinHerdsEvent,bedouinHerdsConversation,bedouinHerdsTurn,bedouinHerdsLine,bedouinHerdsReadings} from '../../data/oasis/bedouinHerds.js';
import {BEDOUIN_HERDS_DISTRICT} from '../../data/oasis/bedouinHerdsCurriculum.js';
beforeEach(()=>vi.useRealTimers());
afterEach(cleanup);
const voice=()=>({stop:vi.fn(),play:vi.fn(()=>Promise.resolve())});
const stage=(id,variant='tree')=>{const s=freshBedouinHerds();applyBedouinHerdsEvent(s,{type:'skip',id,variant,minute:360},true);return s;};
const start=variant=>{const s=freshBedouinHerds();applyBedouinHerdsEvent(s,{type:'start',map:'herdgate',person:'rafiherdkeeper',variant});return s;};
function mount(s,audio=voice(),moment={id:'rafiherdkeeper',map:'herdgate',activity:'camp-herds-plan'},position={x:26,y:25,dir:'up'},edit=()=>{}){
 const j=freshOasisJourney();j.campHerds=s;j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];j.campaign.met=[...j.campaign.pages];
 const o=freshOpeningLearning();o.profile='reader';o.map=moment.map;o.position=position;o.facts.farmlandMasterPassed=true;o.facts.campWelcomePassed=true;
 o.words=Object.fromEntries(BEDOUIN_HERDS_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1}}}]));edit(o);
 const store=configureStore({reducer:{opening,oasisJourney,demo,time},preloadedState:{opening:o,oasisJourney:j}}),close=vi.fn();
 const view=render(<Provider store={store}><BedouinHerdsMoment moment={moment} audio={audio} onClose={close} /></Provider>);
 return {store,close,view,audio};
}
const saved=store=>store.getState().oasisJourney.campHerds;
async function hearModels(store){for(const n of [1,2]){fireEvent.click(screen.getByRole('button',{name:'Hear reply model '+n,exact:true}));await waitFor(()=>expect(saved(store).models).toHaveLength(n));}}
describe('Herds player conversations and actual comparisons',()=>{
 it('guides one untaught word and keeps an unheard exchange unavailable',()=>{
  const {store}=mount(start('tree'),voice(),undefined,undefined,o=>{delete o.words.qati;delete o.words.majmua;});
  expect(document.querySelector('[data-herds-next-word]').getAttribute('data-herds-next-word')).toBe('qati');expect(screen.queryByRole('button',{name:'Hear Rafi',exact:true})).toBeNull();expect(saved(store).heard).toBe(false);
 });
 it('keeps failed prompt and model audio out of the hearing and practice record',async()=>{
  let fail=true;const audio={stop:vi.fn(),play:vi.fn(()=>fail?Promise.reject(new Error('Herd voice unavailable')):Promise.resolve())},{store}=mount(start('tree'),audio);
  fireEvent.click(screen.getByRole('button',{name:'Hear Rafi',exact:true}));await screen.findByText('Herd voice unavailable');expect(saved(store).heard).toBe(false);
  fail=false;fireEvent.click(screen.getByRole('button',{name:'Hear Rafi',exact:true}));await waitFor(()=>expect(saved(store).heard).toBe(true));fail=true;
  fireEvent.click(screen.getByRole('button',{name:'Hear reply model 1',exact:true}));await screen.findByText('Herd voice unavailable');expect(saved(store).models).toEqual([]);expect(saved(store).practised).toEqual([]);
 });
 it('captures all twenty-one exchange contexts and four completed repeat callbacks for either group',async()=>{
  for(const variant of ['tree','rock']){
   let total=0,repeats=0;
   for(const [name,skip,person,map,position]of [['Rafi',null,'rafiherdkeeper','herdgate',{x:26,y:25,dir:'up'}],['Burhan','gate','burhanroutescribe','keeperstent',{x:15,y:9,dir:'up'}],['Anis','scribe','anisfeedkeeper','feedshelter',{x:13,y:9,dir:'up'}],['Sahla','supply','sahlaherder','grazingroute',{x:35,y:15,dir:'up'}],['Suad','work','suadwaterkeeper','waterstop',{x:43,y:26,dir:'up'}]]){
    const s=skip?stage(skip,variant):start(variant);
    if(skip==='work')applyBedouinHerdsEvent(s,{type:'inspect',map:'waterstop',member:'herds-'+variant+'-front'});
    if(skip)applyBedouinHerdsEvent(s,{type:'meet',map,person});
    const {store,audio}=mount(s,voice(),{id:person,map,activity:'camp-herds-person'},position),count=bedouinHerdsConversation(s).turns.length;
    for(let i=0;i<count;i++){
     const t=bedouinHerdsTurn(saved(store));fireEvent.click(screen.getByRole('button',{name:'Hear '+name,exact:true}));await waitFor(()=>expect(saved(store).heard).toBe(true));await hearModels(store);
     fireEvent.click(document.querySelector('[data-herds-reply="'+t.answer+'"]'));await waitFor(()=>expect(saved(store).turn).toBe(i===count-1?0:i+1));
     if(t.repeat){repeats++;expect(audio.play).toHaveBeenLastCalledWith(t.repeat);}total++;
    }
    expect(saved(store).attempts.filter(a=>a.correct)).toHaveLength(count);expect(saved(store).attempts.every(a=>a.mode==='selected'&&a.supported)).toBe(true);cleanup();
   }
   expect(total).toBe(21);expect(repeats).toBe(4);
  }
 });
 it('retains a wrong description, then recovers without moving or spending supplies',async()=>{
  const {store}=mount(start('rock'));fireEvent.click(screen.getByRole('button',{name:'Hear Rafi',exact:true}));await waitFor(()=>expect(saved(store).heard).toBe(true));await hearModels(store);
  fireEvent.click(document.querySelector('[data-herds-reply="chNearTree"]'));expect(saved(store).turn).toBe(0);expect(saved(store).stock).toEqual({feed:4,water:2});expect(saved(store).attempts.at(-1).correct).toBe(false);
  fireEvent.click(document.querySelector('[data-herds-reply="chBehindRock"]'));expect(saved(store).turn).toBe(1);expect(saved(store).variant).toBe('rock');
 });
 it('ignores unmounted audio ends and stops playback',async()=>{
  let finish;const audio={stop:vi.fn(),play:()=>new Promise(resolve=>{finish=resolve;})},{store,view}=mount(start('tree'),audio);
  fireEvent.click(screen.getByRole('button',{name:'Hear Rafi',exact:true}));view.unmount();await act(async()=>finish());expect(saved(store).heard).toBe(false);expect(audio.stop).toHaveBeenCalledOnce();
 });
 it('keeps familiar writing behind reading practice and saves only the canonical reply',async()=>{
  const s=start('rock');for(let turn=0;turn<4;turn++){const t=bedouinHerdsTurn(s),ctx={id:'gate',turn,map:'herdgate',person:'rafiherdkeeper'};applyBedouinHerdsEvent(s,{type:'hear',...ctx});t.choices.forEach(line=>applyBedouinHerdsEvent(s,{type:'model',...ctx,line}));if(t.repeat)applyBedouinHerdsEvent(s,{type:'replay',...ctx,line:t.repeat});applyBedouinHerdsEvent(s,{type:'answer',...ctx,selected:t.answer,mode:'selected',token:'fixture:'+turn,at:turn+1});}
  const {store}=mount(s);fireEvent.click(screen.getByRole('button',{name:'Hear Rafi',exact:true}));await screen.findByLabelText('Write the reply you have practised.');
  fireEvent.change(screen.getByLabelText('Write the reply you have practised.'),{target:{value:bedouinHerdsLine('chBehindRock',WORDS).ar}});fireEvent.click(screen.getByRole('button',{name:'Use my written reply',exact:true}));
  expect(saved(store).phase).toBe('find-scribe');expect(saved(store).attempts.at(-1)).toMatchObject({mode:'written',correct:true,supported:false});expect(saved(store).attempts.at(-1)).not.toHaveProperty('text');
 });
 it('requires actual animal inspection and four local comparisons without inventing strength or a page',async()=>{
  const s=stage('work','rock'),{store}=mount(s,voice(),{id:'herds-rock-front',activity:'camp-herds-animal',herdMember:true,group:'rock',map:'waterstop'},{x:30,y:29,dir:'down'});
  fireEvent.click(document.querySelector('[data-herds-inspect]'));expect(saved(store).phase).toBe('find-report');expect(store.getState().opening.facts.campHerdsReady).toBeUndefined();cleanup();
  let current=stage('report','rock');
  const targets={shapes:{id:'herds-keeper-confirm',position:{x:12,y:7,dir:'up'}},position:{id:'herds-tree-front',herdMember:true,group:'tree',position:{x:26,y:21,dir:'up'}},comparison:{id:'herds-request-record',position:{x:26,y:24,dir:'up'}},water:{id:'herds-rock-front',herdMember:true,group:'rock',position:{x:30,y:29,dir:'down'}}};
  for(const r of bedouinHerdsReadings(current)){
   const {position,...moment}=targets[r.id],w=mount(structuredClone(current),voice(),{...moment,activity:'camp-herds-reading',map:r.map},position);
   for(const n of [1,2]){fireEvent.click(screen.getByRole('button',{name:'Hear complete model '+n,exact:true}));await waitFor(()=>expect(saved(w.store).readingModels[r.id]).toHaveLength(n));}
   fireEvent.click(document.querySelector('[data-herds-reading="'+r.answer+'"]'));expect(saved(w.store).readings).toContain(r.id);
   expect(w.store.getState().opening.facts.campHerdsReady).toBe(r.id==='water'?true:undefined);expect(w.store.getState().opening.facts.campHerdsPassed).toBeUndefined();
   expect(openingProgress(w.store.getState().opening,Date.now(),BEDOUIN_HERDS_DISTRICT).ready).toBe(false);expect(w.store.getState().oasisJourney.campaign.pages).toHaveLength(4);
   current=structuredClone(saved(w.store));cleanup();
  }
 });
});
