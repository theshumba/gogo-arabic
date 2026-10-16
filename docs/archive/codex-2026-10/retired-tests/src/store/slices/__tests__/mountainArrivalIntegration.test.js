import {describe,it,expect,vi,afterEach} from 'vitest';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshMountainArrival,MOUNTAIN_ARRIVAL_DEMO_SKIPS} from '../../../data/oasis/mountainArrival.js';
import {mountainArrivalDemoMoment,MOUNTAIN_ARRIVAL_DEMO_MOMENTS} from '../../../data/oasis/mountainArrivalDemo.js';
import {withLoadSave,loadSave} from '../../loadSave.js';
import {createDemoGuard} from '../../demoGuard.js';
afterEach(()=>{vi.doUnmock('../../../services/playMode.js');vi.resetModules();window.localStorage.clear();});
const system=async demo=>{
 vi.resetModules();vi.doMock('../../../services/playMode.js',async()=>{const actual=await vi.importActual('../../../services/playMode.js'),mode=demo?'demo':'normal';return {...actual,IS_DEMO:demo,PLAY_MODE:mode,gameStorage:actual.scopedStorage(window.localStorage,mode)};});
 const journey=await import('../oasisJourneySlice.js'),opening=await import('../openingSlice.js'),d=await import('../demoSlice.js'),save=await import('../../../services/saveManager.js');
 const initial={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),demo:d.default(undefined,{type:'init'}),time:{isPaused:false}};
 initial.opening.facts.campMasterPassed=true;initial.opening.map='ridgeentry';initial.opening.position={x:29,y:28,dir:'right'};initial.opening.words.bayt={heardAt:1,modalities:{}};
 initial.oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];initial.oasisJourney.campaign.met=[...initial.oasisJourney.campaign.pages];
 const store=configureStore({reducer:withLoadSave(combineReducers({opening:opening.default,oasisJourney:journey.default,demo:d.default,time:(s={})=>s})),preloadedState:initial,middleware:get=>get().concat(createDemoGuard(demo))});return {store,...journey,demo:d,save};
};
describe('Mountain Arrival source root commands and separate demo save preparation',()=>{
 it('starts only near Zayna after the Camp master and fifth page, leaving all earlier work exact',async()=>{
  const api=await system(false),before=api.store.getState();
  for(const damage of [s=>s.opening.facts.campMasterPassed=false,s=>s.oasisJourney.campaign.pages.pop(),s=>s.opening.position.x=8]){const blocked=structuredClone(before);damage(blocked);api.store.dispatch(loadSave(blocked));api.store.dispatch(api.mountainArrivalCommand({type:'start',situation:'cold'}));expect(api.store.getState()).toEqual(blocked);}
  api.store.dispatch(loadSave(before));api.store.dispatch(api.mountainArrivalCommand({type:'start',situation:'cold'}));const after=api.store.getState();expect(after.oasisJourney.mountainArrival.phase).toBe('welcome-talk');expect(after.opening).toEqual(before.opening);for(const[k,v]of Object.entries(before.oasisJourney))if(k!=='mountainArrival')expect(after.oasisJourney[k]).toEqual(v);
 });
 it('keeps demo jumps, skips and scoped resets inert in normal play',async()=>{
  const api=await system(false),before=api.store.getState();for(const id of MOUNTAIN_ARRIVAL_DEMO_SKIPS)api.store.dispatch(api.mountainArrivalCommand({type:'skip',id,situation:'cold'}));for(const id of Object.keys(MOUNTAIN_ARRIVAL_DEMO_MOMENTS))api.store.dispatch(api.setDemoMountainArrivalMoment({id,situation:'heat'}));api.store.dispatch(api.resetDemoMountainArrival());api.store.dispatch(api.demo.resetDemoMountainArrivalChecks());expect(api.store.getState()).toEqual(before);
 });
 it('sets story readiness after the coherent account and four readings, without a pass or learning reward',async()=>{
  const api=await system(false),initial=api.store.getState();
  for(const id of ['remembered','personal']){
   const source={...initial,oasisJourney:{...initial.oasisJourney,mountainArrival:mountainArrivalDemoMoment(id,'heat')}};api.store.dispatch(loadSave(source));api.store.dispatch(api.mountainArrivalCommand({type:'return',id:'coordinator'}));const after=api.store.getState();expect(after.opening.facts.mountainArrivalReady).toBe(id==='personal'?true:undefined);expect(after.opening.facts.mountainArrivalPassed).toBeUndefined();expect(after.opening.words).toEqual(initial.opening.words);expect(after.opening.trialHistory).toEqual(initial.opening.trialHistory);expect(after.oasisJourney.campaign).toEqual(initial.oasisJourney.campaign);
  }
 });
 it('restores all 34 source demo chapters in the public codec, keeps travel separate and writes only the demo slot',async()=>{
  window.localStorage.setItem('gogo_save_1','normal-slot');window.localStorage.setItem('persist:gogo-arabic','normal-progress');const api=await system(true),before=api.store.getState();
  for(const situation of ['heat','cold'])for(const id of Object.keys(MOUNTAIN_ARRIVAL_DEMO_MOMENTS)){
   api.store.dispatch(api.setDemoMountainArrivalMoment({id,situation}));const state=api.store.getState();expect(state.oasisJourney.mountainArrival.situation).toBe(situation);expect(state.demo.opening).toEqual(before.demo.opening);expect(state.opening).toEqual(before.opening);for(const[k,v]of Object.entries(before.oasisJourney))if(k!=='mountainArrival')expect(state.oasisJourney[k]).toEqual(v);expect(api.save.readBackup(api.save.buildBackup(state)).data).toEqual(state);
  }
  const valid=api.store.getState();api.store.dispatch(api.setDemoMountainArrivalMoment({id:'unknown',situation:'cold'}));expect(api.store.getState()).toEqual(valid);api.store.dispatch(api.resetDemoMountainArrival());for(const id of MOUNTAIN_ARRIVAL_DEMO_SKIPS)api.store.dispatch(api.mountainArrivalCommand({type:'skip',id,situation:'cold'}));expect(api.store.getState().oasisJourney.mountainArrival.readings).toHaveLength(4);expect(api.store.getState().oasisJourney.mountainArrival.attempts).toEqual([]);expect(api.store.getState().opening).toEqual(before.opening);
  await api.save.saveToSlot(1,api.store);expect(api.save.loadSlot(1).data).toEqual(api.store.getState());expect(window.localStorage.getItem('gogo-demo:gogo_save_1')).toBeTruthy();expect(window.localStorage.getItem('gogo_save_1')).toBe('normal-slot');expect(window.localStorage.getItem('persist:gogo-arabic')).toBe('normal-progress');
  api.store.dispatch(api.demo.completeDemoCheck('mountainArrival:report'));api.store.dispatch(api.demo.completeDemoCheck('campMaster:trial'));api.store.dispatch(api.resetDemoMountainArrival());api.store.dispatch(api.demo.resetDemoMountainArrivalChecks());const after=api.store.getState();expect(after.oasisJourney.mountainArrival).toEqual(freshMountainArrival());expect(after.demo.completedChecks['mountainArrival:report']).toBeUndefined();expect(after.demo.completedChecks['campMaster:trial']).toBeTruthy();expect(after.opening).toEqual(before.opening);expect(after.oasisJourney.campaign).toEqual(before.oasisJourney.campaign);
 });
});
