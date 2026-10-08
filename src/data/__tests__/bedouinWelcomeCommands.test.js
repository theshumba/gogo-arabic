import {describe,it,expect} from 'vitest';
import {configureStore} from '@reduxjs/toolkit';
import openingReducer from '../../store/slices/openingSlice.js';
import journeyReducer,{bedouinWelcomeCommand} from '../../store/slices/oasisJourneySlice.js';
import timeReducer,{tickTime,setPaused} from '../../store/slices/timeSlice.js';
import {freshOpeningLearning} from '../opening/learning.js';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {freshBedouinWelcome,applyBedouinWelcomeEvent,validateBedouinWelcome,bedouinWelcomeConversation,bedouinWelcomeTurn,bedouinWelcomeLine,BEDOUIN_WELCOME_READING} from '../oasis/bedouinWelcome.js';
import {BEDOUIN_WELCOME_TALK_WORDS,canonicalBedouinWelcomeCommand,bedouinWelcomeCanWrite} from '../oasis/bedouinWelcomeCommands.js';
import {BEDOUIN_WELCOME_STATIONS as stations,BEDOUIN_WELCOME_SPACES as spaces,BEDOUIN_WELCOME_IDS as ids,BEDOUIN_WELCOME_ART as assets,BEDOUIN_WELCOME_CAST as cast} from '../oasis/bedouinWelcomePlaces.js';
import {bedouinWelcomeWorkerAt} from '../oasis/bedouinWelcomeWork.js';
import {projectBedouinWelcomeSpace,projectBedouinWelcomeMap} from '../oasis/bedouinWelcomeProjection.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {buildOpeningPlacements,openingBlocked,OPENING_PLACEMENTS} from '../opening/placements.js';
import {BedouinWelcomeWorkers} from '../../game/systems/BedouinWelcomeWorkers.js';
import {NativeGridWalker} from '../../game/systems/NativeGridWalker.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';

// Earlier fourth page, taught word modalities and model ends are fixtures.
// These exercise the actual physical controller/reducer, not browser lessons or native audio.
const skip=(id,variant='rania')=>{const s=freshBedouinWelcome();applyBedouinWelcomeEvent(s,{type:'skip',id,variant,minute:360},true);return s;};
const fixture=(campWelcome=freshBedouinWelcome(),profile='reader')=>{
 const opening=freshOpeningLearning(),oasisJourney=freshOasisJourney();
 Object.assign(opening,{profile,map:'hosttent',position:{x:15,y:7,dir:'up'}});opening.facts.farmlandMasterPassed=true;
 const primary=profile==='beginner'?'listen':'read';
 opening.words=Object.fromEntries([...new Set([...BEDOUIN_WELCOME_TALK_WORDS,...BEDOUIN_WELCOME_READING.flatMap(r=>r.words)])].map(id=>[id,{taughtAt:1,primary,modalities:{[primary]:{taughtAt:1}}}]));
 oasisJourney.campWelcome=campWelcome;oasisJourney.campaign.met=['oasis_village','ancient_library','desert_marketplace','farmland'];oasisJourney.campaign.pages=[...oasisJourney.campaign.met];
 return {opening,oasisJourney,time:{totalGameMinutes:360,isPaused:false,speedMultiplier:1}};
};
const make=s=>configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,time:timeReducer},preloadedState:structuredClone(s)});
const world=(s=fixture())=>{
 let store=make(s),player=null,halted=false;
 const w={state:()=>store.getState(),work:()=>store.getState().oasisJourney.campWelcome,dispatch:a=>store.dispatch(a),call:(e,p)=>store.dispatch(bedouinWelcomeCommand(e,p)),at:(map,position)=>{const s=structuredClone(store.getState());Object.assign(s.opening,{map,position});store=make(s);player=null;},halt:v=>{halted=v;},reload:()=>{const s=readBackup(buildBackup(store.getState()));expect(s.data.time).toEqual(store.getState().time);store=make(s.data);player=null;}};
 w.player=()=>player||(player={map:w.state().opening.map,walker:new NativeGridWalker(w.state().opening.position,()=>false)});
 w.controller=()=>new BedouinWelcomeWorkers(w.state,w.player,w.call,()=>halted);
 w.nearPerson=id=>{const entry=Object.entries(spaces).map(([id])=>[id,projectBedouinWelcomeSpace(id,w.work())]).find(([,m])=>m.people.some(p=>p.id===id));expect(entry).toBeTruthy();const [map,m]=entry,p=m.people.find(p=>p.id===id);const q=[{x:p.x,y:p.y+1,dir:'up'},{x:p.x+1,y:p.y,dir:'left'},{x:p.x,y:p.y-1,dir:'down'},{x:p.x-1,y:p.y,dir:'right'}].find(q=>!nativeSpaceBlocked(m,q.x,q.y)&&!m.people.some(p=>p.x===q.x&&p.y===q.y));expect(q).toBeTruthy();w.at(map,q);};
 return w;
};
const refused=(w,e,p)=>{const before=structuredClone(w.state());w.call(e,p);expect(w.state()).toEqual(before);};
let nonce=0;
const agree=w=>{
 const c=bedouinWelcomeConversation(w.work());w.nearPerson(c.person);
 for(let n=c.turns.length-w.work().turn;n>0;n--){
  const s=w.work(),t=bedouinWelcomeTurn(s),context={id:c.id,turn:s.turn};
  w.call({type:'hear',...context});for(const line of t.choices)w.call({type:'model',...context,line});
  if(t.repeat)w.call({type:'replay',...context,line:t.repeat});
  const written=bedouinWelcomeCanWrite(w.state().opening,w.work());
  w.call({type:'answer',...context,...(written?{mode:'written',text:bedouinWelcomeLine(t.answer)?.ar}:{mode:'selected',selected:t.answer}),token:'camp-physical:'+ ++nonce,at:1700000000000+nonce});
 }
 expect(w.work().phase).toBe(c.after);
};
const walk=(w,done,{reload=false}={})=>{
 let c=w.controller();const trace=[];let restored=false;
 for(let tick=0;tick<1600&&!done(w.work());tick++){
  c.tick(50);expect(validateBedouinWelcome(w.work())).toEqual(w.work());trace.push(structuredClone(w.work().workers));
  const taken=new Set();
  for(const role of Object.keys(stations)){
   const p=w.work().workers[role],walker=c.currentWalker(role),points=[p,walker?.motion?.to].filter(Boolean),own=new Set(points.map(q=>p.map+':'+q.x+','+q.y));
   for(const key of own){expect(taken.has(key)).toBe(false);taken.add(key);}
   for(const q of points){expect(nativeSpaceBlocked(spaces[p.map],q.x,q.y)).toBe(false);expect(c.occupied(p.map,q.x,q.y)).toBe(true);}
  }
  if(reload&&tick===48){w.reload();c=w.controller();restored=true;}
 }
 expect(done(w.work())).toBe(true);if(reload)expect(restored).toBe(true);return {c,trace};
};

describe('Camp physical descriptions, reserved walking and shade clock',()=>{
 it('keeps every source footprint and doorway identical to the production compiler',()=>{
  const compiled=buildOpeningPlacements({spaces,ids,assets,cast});
  for(const [id,space]of Object.entries(spaces)){
   const mask=blocked=>Array.from({length:space.h},(_,y)=>Array.from({length:space.w},(_,x)=>blocked(x,y)?'#':'.').join(''));
   expect(mask((x,y)=>nativeSpaceBlocked(space,x,y))).toEqual(mask((x,y)=>openingBlocked(compiled.maps[id],x,y,false)));
  }
 });
 it('requires the actual Farmland master, fourth page and a clear square beside Sahm',()=>{
  for(const change of [s=>delete s.opening.facts.farmlandMasterPassed,s=>s.oasisJourney.campaign.pages=[],s=>s.opening.map='welcomecircle',s=>s.opening.position={x:24,y:18,dir:'up'},s=>s.opening.position={x:15,y:6,dir:'up'}]){const s=fixture();change(s);refused(world(s),{type:'start',variant:'munira',map:'hosttent',person:'sahmhost'});}
  const w=world();w.call({type:'start',variant:'munira',map:'guesttent',person:'unrelated'});expect(w.work()).toMatchObject({phase:'host-talk',variant:'munira'});
 });
 it('requires taught material in the recorded modality and rejects remote or stale model ends',()=>{
  const s=fixture();applyBedouinWelcomeEvent(s.oasisJourney.campWelcome,{type:'start',map:'hosttent',person:'sahmhost',variant:'rania'});
  for(const edit of [s=>delete s.opening.words.wishah,s=>delete s.opening.words.wishah.modalities.read,s=>s.opening.map='guesttent',s=>s.opening.position={x:20,y:15,dir:'up'}]){const copy=structuredClone(s);edit(copy);refused(world(copy),{type:'hear',id:'host',turn:0,map:'hosttent'});}
  const w=world(s);refused(w,{type:'hear',id:'host',turn:1});w.call({type:'hear',id:'host',turn:0});expect(w.work().heard).toBe(true);refused(w,{type:'model',id:'host',turn:0,line:'cwTired'});
 });
 it('resolves a written familiar reply without saving raw input and keeps listening users on selected replies',()=>{
  const w=world();w.call({type:'start',variant:'rania'});
  for(let i=0;i<4;i++){
   const t=bedouinWelcomeTurn(w.work()),ctx={id:'host',turn:w.work().turn};w.call({type:'hear',...ctx});for(const line of t.choices)w.call({type:'model',...ctx,line});if(t.repeat)w.call({type:'replay',...ctx,line:t.repeat});w.call({type:'answer',...ctx,mode:'selected',selected:t.answer,token:'prewrite:'+ ++nonce,at:nonce});
  }
  w.call({type:'hear',id:'host',turn:4});for(const line of bedouinWelcomeTurn(w.work()).choices)w.call({type:'model',id:'host',turn:4,line});
  const e={type:'answer',id:'host',turn:4,mode:'written',text:'وشاحها أخضر وطويل',token:'canonical-write',at:100};
  const canonical=canonicalBedouinWelcomeCommand(w.state(),e);expect(canonical).toMatchObject({selected:'cwLongGreen',mode:'written',person:'sahmhost'});expect(canonical).not.toHaveProperty('text');
  const listening=structuredClone(w.state());listening.opening.profile='beginner';delete listening.opening.words.wishah.modalities.read;refused(world(listening),e);
  refused(w,{...e,text:'my private name'});w.call(e);expect(w.work().phase).toBe('find-guest');expect(JSON.stringify(w.work())).not.toContain('وشاحها');
 });
 it('keeps the wrong green-scarf guest unchanged and makes all nineteen exchanges with each learner profile',()=>{
  for(const profile of ['reader','letters','beginner'])for(const variant of ['rania','munira']){
   const w=world(fixture(freshBedouinWelcome(),profile));w.call({type:'start',variant});agree(w);
   w.nearPerson(stations[variant==='rania'?'munira':'rania'].person);refused(w,{type:'meet',person:stations[variant].person});
   for(const person of [stations[variant].person,'nahlacustodian','qudamamaker']){w.nearPerson(person);w.call({type:'meet',person});agree(w);w.reload();}
   expect(w.work()).toMatchObject({phase:'maker-walking',variant,invited:[variant]});expect(w.work().attempts.filter(a=>a.correct)).toHaveLength(19);expect(w.work().repetitions).toBe(4);
   expect(w.work().attempts.filter(a=>a.mode==='written')).toHaveLength(profile==='beginner'?0:3);expect(w.work().workers).toEqual(freshBedouinWelcome().workers);
  }
 });
 it('refuses teleports, wrong directions, forged clock payloads and premature seating',()=>{
  const w=world(fixture(skip('maker'))),p=w.work().workers.maker;
  for(const e of [{type:'worker-step',role:'maker',map:p.map,x:p.x-1,y:p.y,dir:'right'},{type:'worker-step',role:'maker',map:p.map,x:p.x+2,y:p.y,dir:'right'},{type:'worker-warp',role:'maker',map:'meetingshelter',x:7,y:25,dir:'right'},{type:'secure-shade',role:'maker',minute:9999},{type:'maker-arrived',minute:9999},{type:'seat',guest:'rania',map:'meetingshelter'}])refused(w,e);
 });
 it('reserves both the player square and live next square, holding a blocked portal until it clears',()=>{
  const s=skip('maker');s.workers.maker={map:'tentlane',x:34,y:42,dir:'right'};
  const w=world(fixture(s));w.at('meetingshelter',{x:7,y:25,dir:'down'});const c=w.controller(),before=structuredClone(w.work());
  for(let i=0;i<10;i++)c.tick(50);expect(w.work()).toEqual(before);
  w.at('meetingshelter',{x:7,y:26,dir:'up'});const player=w.player();player.walker.step('up');
  for(let i=0;i<10;i++)c.tick(50);expect(w.work()).toEqual(before);
  w.at('meetingshelter',{x:10,y:25,dir:'right'});c.tick(50);expect(w.work().workers.maker).toEqual({map:'meetingshelter',x:7,y:25,dir:'right'});
 });
 it('checks saved/player/motion reservations in the public command boundary as well as path planning',()=>{
  const w=world(fixture(skip('maker'))),p=w.work().workers.maker,e={type:'worker-step',role:'maker',map:p.map,x:p.x+1,y:p.y,dir:'right'};
  w.at(p.map,{x:p.x+1,y:p.y,dir:'left'});refused(w,e);
  w.at('hosttent',{x:15,y:7,dir:'up'});refused(w,e,{playerTarget:{map:p.map,x:e.x,y:e.y}});refused(w,e,{workerTargets:[{role:'rania',map:p.map,x:e.x,y:e.y}]});refused(w,e,{halted:true});
  w.call(e);expect(w.work().workers.maker.x).toBe(e.x);
 });
 it('walks, reloads, repairs in two later minutes, seats exactly one guest and returns the maker home',()=>{
  for(const variant of ['rania','munira']){
   const w=world(fixture(skip('maker',variant)));w.at('welcomecircle',{x:39,y:23,dir:'down'});
   const {c,trace}=walk(w,s=>s.phase==='shade-work',{reload:true});expect(new Set(trace.map(t=>t.maker.map))).toEqual(new Set(['tentlane','meetingshelter']));expect(w.work().workMinute).toBe(360);
   c.tick(50);expect(w.work().shadeProgress).toBe(0);refused(w,{type:'secure-shade',role:'maker',step:2,minute:9999});
   w.dispatch(tickTime(1));c.tick(50);expect(w.work().shadeProgress).toBe(1);c.tick(50);expect(w.work().shadeProgress).toBe(1);w.reload();
   w.dispatch(tickTime(1));w.controller().tick(50);expect(w.work().phase).toBe('guest-walking');
   const {trace:guestTrace}=walk(w,s=>s.phase==='seated',{reload:true});expect(new Set(guestTrace.map(t=>t[variant].map))).toEqual(new Set(['guesttent','tentlane','meetingshelter']));
   expect(w.work().workers[variant==='rania'?'munira':'rania']).toEqual(stations[variant==='rania'?'munira':'rania'].home);refused(w,{type:'report',map:'meetingshelter'});
   w.nearPerson('firyalscribe');w.call({type:'report',person:'wrong',map:'hosttent'});expect(w.work().reported).toBe(true);refused(w,{type:'report'});
   walk(w,s=>bedouinWelcomeWorkerAt(s,'maker','home'));expect(w.work().workers[variant]).toEqual(stations[variant].seat);expect(validateOasisJourney(w.state().oasisJourney)).toEqual(w.state().oasisJourney);
  }
 });
 it('holds in-flight walking and work during pause, panels or a hidden page without catch-up',()=>{
  const w=world(fixture(skip('maker'))),c=w.controller();c.tick(50);const motion=c.walkers.get('maker').motion;expect(motion).toBeTruthy();
  const elapsed=motion.elapsed,before=structuredClone(w.state());w.halt(true);for(let i=0;i<10;i++)c.tick(5000);expect(w.state()).toEqual(before);expect(motion.elapsed).toBe(elapsed);
  w.halt(false);w.dispatch(setPaused(true));const paused=structuredClone(w.state());c.tick(5000);expect(w.state()).toEqual(paused);expect(motion.elapsed).toBe(elapsed);w.dispatch(setPaused(false));c.tick(5000);expect(motion.elapsed-elapsed).toBe(50);
  const stage=skip('maker');stage.workers.maker={...stations.maker.site};applyBedouinWelcomeEvent(stage,{type:'maker-arrived',minute:9000});const work=world(fixture(stage));work.controller().tick(50);expect(work.work().workMinute).toBe(360);expect(work.work().shadeProgress).toBe(0);work.controller().tick(50);expect(work.work().shadeProgress).toBe(0);work.dispatch(tickTime(1));work.controller().tick(50);expect(work.work().shadeProgress).toBe(1);
 });
 it('does not begin even transient walking without the normal master and fourth page',()=>{
  for(const edit of [s=>delete s.opening.facts.farmlandMasterPassed,s=>s.oasisJourney.campaign.pages=[]]){
   const s=fixture(skip('maker'));edit(s);const w=world(s),c=w.controller(),before=structuredClone(w.state());
   for(let i=0;i<20;i++)c.tick(50);expect(w.state()).toEqual(before);expect(c.walkers.size).toBe(0);expect(c.display('qudamamaker','tentlane')).toBeNull();
  }
 });
 it('drops stale motion reservations and display after a district reset at the first walking square',()=>{
  const state=fixture(skip('maker')),c=new BedouinWelcomeWorkers(()=>state,()=>null,(e,p)=>{const cmd=canonicalBedouinWelcomeCommand(state,e,false,p);if(cmd)applyBedouinWelcomeEvent(state.oasisJourney.campWelcome,cmd);});
  c.tick(50);const next=c.walkers.get('maker').motion.to;expect(c.occupied('tentlane',next.x,next.y)).toBe(true);
  state.oasisJourney.campWelcome=freshBedouinWelcome();expect(c.display('qudamamaker','tentlane')).toBeNull();expect(c.occupied('tentlane',next.x,next.y)).toBe(false);c.tick(50);expect(c.walkers.get('maker').motion).toBeNull();expect(state.oasisJourney.campWelcome).toEqual(freshBedouinWelcome());
 });
 it('guards every study, remembered person, introduction, rest and discovery at its actual supported place',()=>{
  const w=world(fixture(skip('report','munira')));
  for(const r of BEDOUIN_WELCOME_READING){
   refused(w,{type:'reading-model',id:r.id,line:r.models[0],map:r.map});
   const m=projectBedouinWelcomeSpace(r.map,w.work()),item=m.objects.find(t=>t.reading===r.id||r.id==='introduction'&&t.id==='camp-guest-introduction-card'),support=m.objects.find(t=>t.id===item.on)||item;
   w.at(r.map,{x:support.x+1,y:support.y+1,dir:'up'});
   for(const line of r.models)w.call({type:'reading-model',id:r.id,line});w.call({type:'reading',id:r.id,selected:r.answer});expect(w.work().readings).toContain(r.id);
  }
  w.nearPerson('muniraguest');refused(w,{type:'return',id:'host'});w.call({type:'return',id:'guest'});expect(w.work().returns).toEqual(['guest']);
  w.at('welcomecircle',{x:15,y:36,dir:'up'});w.call({type:'personal',id:'tired',text:'private name'});expect(w.work().personal).toBe('tired');refused(w,{type:'rest'});
  w.at('welcomecircle',{x:13,y:29,dir:'up'});w.call({type:'rest'});expect(w.work().rested).toBe(true);
  refused(w,{type:'discover'});w.at('meetingshelter',{x:44,y:35,dir:'up'});w.call({type:'discover'});expect(w.work().discovery).toBe(true);
 });
 it('projects each worker once from the save, including only the chosen guest and sequential earned shade art',()=>{
  const compiled=buildOpeningPlacements({spaces,ids,assets,cast}),before=JSON.stringify(compiled.maps);
  for(const variant of ['rania','munira']){
   const s=skip('maker',variant);s.workers.maker={...stations.maker.site};applyBedouinWelcomeEvent(s,{type:'maker-arrived',minute:360});
   for(const [step,expected]of [[0,'loose'],[1,'working'],[2,'ready']]){
    if(step)applyBedouinWelcomeEvent(s,{type:'secure-shade',role:'maker',map:'meetingshelter',step,minute:360+step});
    const shelter=projectBedouinWelcomeMap(compiled.maps.meetingshelter,s,compiled.maps);expect(shelter.sprites.find(p=>p.objectId==='camp-meeting-shade').asset).toBe('camp-welcome-shade-'+expected);expect(shelter.sprites.find(p=>p.objectId==='camp-meeting-record').asset).toBe('camp-welcome-welcome-record-open');
    expect(shelter.people.some(p=>p.id===stations[variant].person)).toBe(false);
   }
   s.workers[variant]={...stations[variant].seat};applyBedouinWelcomeEvent(s,{type:'seat',guest:variant,map:'meetingshelter'});
   const projected=Object.fromEntries(Object.keys(ids).map(id=>[id,projectBedouinWelcomeMap(compiled.maps[id],s,compiled.maps)])),all=Object.values(projected).flatMap(m=>m.people);
   expect(all).toHaveLength(7);expect(new Set(all.map(p=>p.id)).size).toBe(7);
   const guest=projected.meetingshelter.people.find(p=>p.id===stations[variant].person);expect(guest).toMatchObject({xPx:stations[variant].seat.x*16,yPx:stations[variant].seat.y*16-8});expect(guest.frame%16).toBe(12);
   expect(projected.guesttent.people.map(p=>p.id)).toEqual([stations[variant==='rania'?'munira':'rania'].person]);expect(projected.meetingshelter.sprites.find(p=>p.objectId==='camp-meeting-record').asset).toBe('camp-welcome-welcome-record-ready');
   for(const [id,m]of Object.entries(projected)){const source=projectBedouinWelcomeSpace(id,s);expect(m.people.map(p=>[p.id,p.x,p.y,p.dir])).toEqual(source.people.map(p=>[p.id,p.x,p.y,p.dir]));for(const p of m.people)expect(openingBlocked(m,p.x,p.y,false)).toBe(false);}
  }
  expect(JSON.stringify(compiled.maps)).toBe(before);expect(Object.keys(ids).every(id=>OPENING_PLACEMENTS.maps[id])).toBe(true);
 });
 it('keeps arbitrary demo skips coherent and normal word records/pages unchanged',()=>{
  const s=fixture(),before=structuredClone(s);refused(world(s),{type:'skip',id:'work'});
  s.demo={opening:{map:'tentlane',position:{x:31,y:20,dir:'up'},facts:{},words:{}}};
  const canonical=canonicalBedouinWelcomeCommand(s,{type:'skip',id:'work',variant:'munira',minute:99999},true);expect(canonical.minute).toBe(360);applyBedouinWelcomeEvent(s.oasisJourney.campWelcome,canonical,true);expect(s.oasisJourney.campWelcome).toMatchObject({phase:'seated',variant:'munira',attempts:[],practised:[]});
  expect(s.opening).toEqual(before.opening);expect(s.oasisJourney.campaign).toEqual(before.oasisJourney.campaign);expect(validateBedouinWelcome(s.oasisJourney.campWelcome)).toEqual(s.oasisJourney.campWelcome);
 });
});
