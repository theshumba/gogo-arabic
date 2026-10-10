import {describe,it,expect} from 'vitest';
import {WORDS} from '../opening/learning.js';
import {freshMountainHealer,validateMountainHealer,applyMountainHealerEvent,mountainHealerConversation} from '../oasis/mountainHealer.js';
import {canonicalMountainHealerCommand,mountainHealerCanWrite} from '../oasis/mountainHealerCommands.js';
import {MOUNTAIN_HEALER_WORDS,MOUNTAIN_HEALER_DISTRICT} from '../oasis/mountainHealerCurriculum.js';
import {mountainHealerReadiness,mountainHealerStoryReady} from '../oasis/mountainHealerReadiness.js';
import {exerciseMountainHealerStory} from '../../../scripts/mountain-healer-story-exercise.mjs';
import {MOUNTAIN_HEALER_DEMO_MOMENTS,mountainHealerDemoMoment,mountainHealerDemoPose} from '../oasis/mountainHealerDemo.js';
import {healerBlocked} from '../oasis/mountainHealerWork.js';
// Synthetic guard fixtures, never a walked campaign, earned vocabulary or human learning outcome.
const parent=(profile='reader')=>({opening:{profile,map:'ridgeentry',position:{x:53,y:19,dir:'left'},facts:{campMasterPassed:true,mountainArrivalPassed:true},words:Object.fromEntries(Object.keys(WORDS).filter(id=>!MOUNTAIN_HEALER_WORDS[id]).map(id=>[id,{taughtAt:1,primary:profile==='beginner'?'listen':'read',modalities:{[profile==='beginner'?'listen':'read']:{taughtAt:1}}}])),letters:{old:{seen:true}},trialHistory:[{district:'earlier'}]},oasisJourney:{campaign:{pages:['bedouin_camp']},mountainArrival:{preserve:true}},time:{isPaused:false},settings:{reducedMotion:false}});
const played=(options={})=>exerciseMountainHealerStory(parent(options.profile),options);
const snapshot=(run,label)=>structuredClone(run.snapshots.find(s=>s.label===label).story);
describe('Healer changing requests and bounded story leaf',()=>{
 it('defaults only an absent leaf, retains independently reordered keys and rejects extra root fields',()=>{
  const fresh=freshMountainHealer();expect(validateMountainHealer()).toEqual(fresh);expect(validateMountainHealer(Object.fromEntries(Object.entries(fresh).reverse()))).toEqual(fresh);
  expect(()=>validateMountainHealer({...fresh,diagnosis:'invented'})).toThrow(/invalid/);
 });
 it('finishes either help order and either revised place without changing older records',()=>{
  for(const order of ['chair-first','message-first'])for(const variant of ['inside','shade']){
   const p=parent(),run=exerciseMountainHealerStory(p,{order,variant}),s=run.state.oasisJourney.mountainHealer;
   expect(s.reported&&s.work.reported).toBe(true);expect(s.destination).toBe(variant);expect(s.initialDestination).not.toBe(variant);expect(s.recipient).toBe('courtmunaaccompanier');expect(s.readings).toHaveLength(4);expect(s.returns).toHaveLength(6);expect(s.attempts.filter(a=>a.correct)).toHaveLength(30);expect(s.attempts.filter(a=>!a.correct)).toHaveLength(3);expect(s.repetitions).toBe(3);expect(s.work.towel).toEqual({store:0,carried:false,placed:variant});expect(run.state.opening.trialHistory).toEqual(p.opening.trialHistory);
  }
 });
 it('records authored writing separately and keeps beginner responses in listening support',()=>{
  expect(played().state.oasisJourney.mountainHealer.attempts.filter(a=>a.mode==='written')).toHaveLength(2);
  const s=played({profile:'beginner'}).state.oasisJourney.mountainHealer;expect(s.attempts.some(a=>a.mode==='written'||a.mode==='spoken')).toBe(false);
 });
 it('keeps an answered source demo outside normal learning and practice records',()=>{
  const p=parent(),run=exerciseMountainHealerStory(p,{demo:true});expect(run.state.opening).toEqual(p.opening);expect(run.state.oasisJourney.mountainHealer.attempts).toEqual([]);expect(run.state.oasisJourney.mountainHealer.practised).toEqual([]);
 });
 it('rejects mismatched saved recipient, changed request, dialogue order and work outcome',()=>{
  for(const change of [s=>s.recipient='courtanwarhealer',s=>s.destination=s.initialDestination,s=>s.completedTalks.reverse(),s=>s.work.accepted=false,s=>s.phase='plan-talk',s=>s.revision++]){
   const s=structuredClone(played().state.oasisJourney.mountainHealer);change(s);expect(()=>validateMountainHealer(s)).toThrow(/invalid/);
  }
 });
 it('rejects arbitrary caller work consequences and remote or reserved player approaches',()=>{
  const run=played(),state=structuredClone(run.state);state.oasisJourney.mountainHealer=snapshot(run,'record-complete');state.opening.map='healerherbgarden';state.opening.position={x:9,y:30,dir:'up'};
  for(const type of ['record-requests','revise-request','confirm-plan','deliver-message','confirm-help','report-help','skip'])expect(canonicalMountainHealerCommand(state,{type,destination:'inside',id:'report'})).toBeNull();
  expect(canonicalMountainHealerCommand(state,{type:'meet',person:'courtanwarhealer',map:'healerreception',x:19,y:12})).toBeNull();state.opening.map='healerreception';state.opening.position={x:19,y:12,dir:'up'};expect(canonicalMountainHealerCommand(state,{type:'meet',person:'courtanwarhealer'})).not.toBeNull();expect(canonicalMountainHealerCommand(state,{type:'meet',person:'courtanwarhealer'},false,{entityTargets:[{map:'healerreception',x:19,y:12}]})).toBeNull();
 });
 it('requires taught practice modality and refuses forged callbacks, reuse tokens and unmodelled answers',()=>{
  const run=played(),state=structuredClone(run.state),s=snapshot(run,'quiet-wrong');state.oasisJourney.mountainHealer=s;state.opening.map='healercourt';state.opening.position={x:42,y:34,dir:'right'};
  const c=mountainHealerConversation(s),ctx={id:c.id,turn:s.turn,revision:s.revision},e={type:'hear',...ctx};expect(canonicalMountainHealerCommand(state,e)).not.toBeNull();delete state.opening.words.idhn.modalities.read;expect(canonicalMountainHealerCommand(state,{...e,taught:true})).toBeNull();
  const copy=structuredClone(s),before=structuredClone(copy);expect(applyMountainHealerEvent(copy,{type:'answer',...ctx,map:c.map,person:c.person,selected:c.turns[0].answer,mode:'selected',token:copy.attempts.at(-1).token,at:9})).toBe(false);expect(copy).toEqual(before);
  const fresh=freshMountainHealer();expect(applyMountainHealerEvent(fresh,{type:'record-requests',destination:'inside'})).toBe(false);expect(fresh).toEqual(freshMountainHealer());
 });
 it('does not let writing precede familiarity or learning, and never treats writing as speech',()=>{
  const run=played(),s=snapshot(run,'family-complete');expect(mountainHealerCanWrite(run.state.opening,s)).toBe(false);expect(run.state.oasisJourney.mountainHealer.attempts.every(a=>!Object.hasOwn(a,'text')&&a.mode!=='spoken')).toBe(true);
 });
 it('requires all four readings and delayed mastery after the physical help story',()=>{
  const run=played();expect(MOUNTAIN_HEALER_DISTRICT.words).toHaveLength(20);expect(Object.keys(MOUNTAIN_HEALER_WORDS)).toHaveLength(22);expect(mountainHealerStoryReady(run.state.oasisJourney.mountainHealer)).toBe(true);expect(mountainHealerReadiness(run.state).ready).toBe(false);
  run.state.oasisJourney.mountainHealer.readings.pop();expect(mountainHealerStoryReady(run.state.oasisJourney.mountainHealer)).toBe(false);
 });
 it('holds story commands while paused and rejects future attempts in a restored story',()=>{
  const run=played(),state=structuredClone(run.state);state.oasisJourney.mountainHealer=snapshot(run,'record-complete');state.opening.map='healerreception';state.opening.position={x:19,y:12,dir:'up'};state.time.isPaused=true;expect(canonicalMountainHealerCommand(state,{type:'meet',person:'courtanwarhealer'})).toBeNull();state.time.isPaused=false;expect(canonicalMountainHealerCommand(state,{type:'meet',person:'courtanwarhealer'},false,{halted:true})).toBeNull();
  const s=snapshot(run,'record-complete');s.attempts.push(run.state.oasisJourney.mountainHealer.attempts.at(-1));expect(()=>validateMountainHealer(s)).toThrow(/invalid/);
 });
 it('makes every authored demo chapter independently valid with a clear real-world arrival',()=>{
  for(const variant of ['inside','shade'])for(const order of ['chair-first','message-first'])for(const id of Object.keys(MOUNTAIN_HEALER_DEMO_MOMENTS)){
   const s=mountainHealerDemoMoment(id,variant,order),pose=mountainHealerDemoPose(id,variant,order);expect(s).not.toBeNull();expect(validateMountainHealer(s,{demo:true})).toEqual(s);expect(healerBlocked(pose.map,pose.position.x,pose.position.y)).toBe(false);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);
  }
 });
 it('continues from a skipped physical help chapter without awarding learning or duplicating the towel',()=>{
  const p=parent(),run=exerciseMountainHealerStory(p,{demo:true,startChapter:'help',variant:'shade',order:'message-first'});expect(run.state.opening).toEqual(p.opening);expect(run.state.oasisJourney.mountainHealer.work.towel).toEqual({store:0,carried:false,placed:'shade'});expect(run.state.oasisJourney.mountainHealer.readings).toHaveLength(4);
 });
 it('rejects normal skips, conflicting demo requests and repeated report consequences',()=>{
  const s=freshMountainHealer();expect(applyMountainHealerEvent(s,{type:'skip',id:'report',variant:'inside',order:'chair-first'})).toBe(false);expect(s).toEqual(freshMountainHealer());expect(applyMountainHealerEvent(s,{type:'skip',id:'report',variant:'inside',order:'chair-first'},{demo:true})).toBe(true);
  const before=structuredClone(s);expect(applyMountainHealerEvent(s,{type:'skip',id:'report',variant:'shade',order:'chair-first'},{demo:true})).toBe(false);expect(applyMountainHealerEvent(s,{type:'skip',id:'report',variant:'inside',order:'chair-first'},{demo:true})).toBe(false);expect(s).toEqual(before);
 });
});
