import {describe,it,expect,vi,afterEach} from 'vitest';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {freshBedouinStories} from '../../../data/oasis/bedouinStories.js';
import {bedouinStoriesDemoMoment,BEDOUIN_STORIES_DEMO_MOMENTS} from '../../../data/oasis/bedouinStoriesDemo.js';
import {bedouinWeaversDemoMoment} from '../../../data/oasis/bedouinWeaversDemo.js';
import {withLoadSave,loadSave} from '../../loadSave.js';
import {createDemoGuard} from '../../demoGuard.js';
afterEach(()=>{vi.doUnmock('../../../services/playMode.js');vi.resetModules();window.localStorage.clear();});
const system=async demo=>{
 vi.resetModules();vi.doMock('../../../services/playMode.js',async()=>{
  const actual=await vi.importActual('../../../services/playMode.js'),mode=demo?'demo':'normal';
  return {...actual,IS_DEMO:demo,PLAY_MODE:mode,gameStorage:actual.scopedStorage(window.localStorage,mode)};
 });
 const journey=await import('../oasisJourneySlice.js'),opening=await import('../openingSlice.js'),d=await import('../demoSlice.js'),save=await import('../../../services/saveManager.js');
 const initial={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),demo:d.default(undefined,{type:'init'}),time:{totalGameMinutes:400,isPaused:false}};
 initial.opening.facts.campWeaversPassed=true;initial.opening.map='storycircle';initial.opening.position={x:32,y:30,dir:'down'};
 initial.oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];initial.oasisJourney.campaign.met=[...initial.oasisJourney.campaign.pages];
 initial.oasisJourney.campWeavers=bedouinWeaversDemoMoment('remembered','checks',400);
 const store=configureStore({reducer:withLoadSave(combineReducers({opening:opening.default,oasisJourney:journey.default,demo:d.default,time:(s={})=>s})),preloadedState:initial,middleware:get=>get().concat(createDemoGuard(demo))});
 return {store,...journey,demo:d,save};
};
describe('Stories root commands, chapters and separate saves',()=>{
 it('starts only at Husam after the actual prior cloth work, preserving that design',async()=>{
  const api=await system(false),before=api.store.getState();
  for(const damage of [s=>s.opening.facts.campWeaversPassed=false,s=>s.oasisJourney.campaign.pages=[],s=>s.oasisJourney.campWeavers.reported=false,s=>s.oasisJourney.campWeavers.work.output='dry',s=>s.opening.position.x=8]){
   const blocked=structuredClone(before);damage(blocked);api.store.dispatch(loadSave(blocked));api.store.dispatch(api.bedouinStoriesCommand({type:'start',variant:'stripes'}));expect(api.store.getState()).toEqual(blocked);
  }
  api.store.dispatch(loadSave(before));api.store.dispatch(api.bedouinStoriesCommand({type:'start',variant:'stripes'}));const after=api.store.getState();expect(after.oasisJourney.campStories.phase).toBe('plan-talk');expect(after.oasisJourney.campStories.variant).toBe('checks');
  for(const[key,value]of Object.entries(before.oasisJourney))if(key!=='campStories')expect(after.oasisJourney[key]).toEqual(value);expect(after.opening).toEqual(before.opening);
 });
 it('keeps all demo skips, chapter replacement and reset inert in normal play',async()=>{
  const api=await system(false),before=api.store.getState();api.store.dispatch(api.bedouinStoriesCommand({type:'skip',id:'reading'}));api.store.dispatch(api.setDemoBedouinStoriesMoment({id:'report',variant:'stripes',minute:400}));api.store.dispatch(api.resetDemoBedouinStories());expect(api.store.getState()).toEqual(before);
 });
 it('round-trips all authored partial states through actual slots and backups without replacing earlier leaves',async()=>{
  const api=await system(false),before=api.store.getState();
  for(const id of Object.keys(BEDOUIN_STORIES_DEMO_MOMENTS)){
   const state={...before,oasisJourney:{...before.oasisJourney,campStories:bedouinStoriesDemoMoment(id,'checks',400)}};
   expect(api.save.readBackup(api.save.buildBackup(state)).data).toEqual(state);await api.save.saveToSlot(1,{getState:()=>state});expect(api.save.loadSlot(1).data).toEqual(state);api.store.dispatch(loadSave(api.save.loadSlot(1).data));expect(api.store.getState()).toEqual(state);
  }
  expect(window.localStorage.getItem('gogo_save_1')).toBeTruthy();expect(window.localStorage.getItem('gogo-demo:gogo_save_1')).toBeNull();
 });
 it('marks story readiness without awarding word evidence, a pass or a fifth page',async()=>{
  const api=await system(false),before=api.store.getState(),campStories=bedouinStoriesDemoMoment('personal','checks',400);
  api.store.dispatch(loadSave({...before,oasisJourney:{...before.oasisJourney,campStories},opening:{...before.opening,map:'memorypath',position:{x:33,y:25,dir:'down'}}}));
  const prior=api.store.getState();api.store.dispatch(api.bedouinStoriesCommand({type:'rest'}));const after=api.store.getState();expect(after.opening.facts.campStoriesReady).toBe(true);expect(after.opening.facts.campStoriesPassed).toBeUndefined();expect(after.opening.words).toEqual(prior.opening.words);expect(after.opening.trialHistory).toEqual(prior.opening.trialHistory);expect(after.oasisJourney.campaign).toEqual(prior.oasisJourney.campaign);
 });
 it('preserves a completed demo cloth despite a conflicting chapter dropdown and resets only Stories',async()=>{
  window.localStorage.setItem('gogo_save_1','normal-slot');window.localStorage.setItem('persist:gogo-arabic','normal-progress');
  const api=await system(true),before=api.store.getState();
  for(const id of Object.keys(BEDOUIN_STORIES_DEMO_MOMENTS)){
   api.store.dispatch(api.setDemoBedouinStoriesMoment({id,variant:'stripes',minute:400}));const state=api.store.getState();expect(state.oasisJourney.campStories.variant).toBe('checks');expect(state.oasisJourney.campWeavers).toEqual(before.oasisJourney.campWeavers);expect(api.save.readBackup(api.save.buildBackup(state)).data).toEqual(state);
  }
  await api.save.saveToSlot(1,api.store);expect(api.save.loadSlot(1).data).toEqual(api.store.getState());api.store.dispatch(api.demo.completeDemoCheck('campStories:report'));api.store.dispatch(api.demo.completeDemoCheck('campWeavers:work'));api.store.dispatch(api.demo.setDemoOpeningFact('campStoriesPassed'));
  api.store.dispatch(api.resetDemoBedouinStories());api.store.dispatch(api.demo.resetDemoBedouinStoriesChecks());const after=api.store.getState();expect(after.oasisJourney.campStories).toEqual(freshBedouinStories());expect(after.oasisJourney.campWeavers).toEqual(before.oasisJourney.campWeavers);expect(after.opening).toEqual(before.opening);expect(after.demo.completedChecks['campWeavers:work']).toBeTruthy();expect(after.demo.completedChecks['campStories:report']).toBeUndefined();expect(after.demo.opening.facts.campStoriesPassed).toBeUndefined();expect(window.localStorage.getItem('gogo_save_1')).toBe('normal-slot');expect(window.localStorage.getItem('persist:gogo-arabic')).toBe('normal-progress');
 });
 it('backfills a matching completed cloth only when the demo has no finished cloth',async()=>{
  const api=await system(true),before=api.store.getState();api.store.dispatch(api.resetDemoBedouinWeavers());api.store.dispatch(api.setDemoBedouinStoriesMoment({id:'comparison',variant:'stripes',minute:400}));const after=api.store.getState();expect(after.oasisJourney.campWeavers.reported).toBe(true);expect(after.oasisJourney.campWeavers.work.design).toBe('stripes');expect(after.oasisJourney.campStories.variant).toBe('stripes');expect(after.oasisJourney.campWeavers.attempts).toEqual([]);expect(after.opening).toEqual(before.opening);expect(after.oasisJourney.campaign).toEqual(before.oasisJourney.campaign);
 });
});
