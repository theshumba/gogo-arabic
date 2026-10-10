import {describe,it,expect,vi,afterEach} from 'vitest';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshMountainHealer,MOUNTAIN_HEALER_DEMO_SKIPS} from '../../../data/oasis/mountainHealer.js';
import {mountainHealerDemoMoment,MOUNTAIN_HEALER_DEMO_MOMENTS} from '../../../data/oasis/mountainHealerDemo.js';
import {withLoadSave,loadSave} from '../../loadSave.js';
import {createDemoGuard} from '../../demoGuard.js';
afterEach(()=>{vi.doUnmock('../../../services/playMode.js');vi.resetModules();window.localStorage.clear();});
const system=async demo=>{
 vi.resetModules();vi.doMock('../../../services/playMode.js',async()=>{const actual=await vi.importActual('../../../services/playMode.js'),mode=demo?'demo':'normal';return {...actual,IS_DEMO:demo,PLAY_MODE:mode,gameStorage:actual.scopedStorage(window.localStorage,mode)};});
 const journey=await import('../oasisJourneySlice.js'),opening=await import('../openingSlice.js'),d=await import('../demoSlice.js'),save=await import('../../../services/saveManager.js');
 const initial={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),demo:d.default(undefined,{type:'init'}),time:{isPaused:false}};
 initial.opening.facts.campMasterPassed=true;initial.opening.facts.mountainArrivalPassed=true;initial.opening.map='healerreception';initial.opening.position={x:11,y:13,dir:'right'};initial.opening.words.bayt={heardAt:1,modalities:{}};
 initial.oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];initial.oasisJourney.campaign.met=[...initial.oasisJourney.campaign.pages];
 const store=configureStore({reducer:withLoadSave(combineReducers({opening:opening.default,oasisJourney:journey.default,demo:d.default,time:(s={})=>s})),preloadedState:initial,middleware:get=>get().concat(createDemoGuard(demo))});return {store,...journey,demo:d,save};
};
describe('Healer Court source root commands and separate demo save preparation',()=>{
 it('starts only near Siham after Arrival, the Camp master and fifth page, leaving all earlier work exact',async()=>{
  const api=await system(false),before=api.store.getState();
  for(const damage of [s=>s.opening.facts.mountainArrivalPassed=false,s=>s.opening.facts.campMasterPassed=false,s=>s.oasisJourney.campaign.pages.pop(),s=>s.opening.position.x=8]){const blocked=structuredClone(before);damage(blocked);api.store.dispatch(loadSave(blocked));api.store.dispatch(api.mountainHealerCommand({type:'start',variant:'inside',order:'chair-first'}));expect(api.store.getState()).toEqual(blocked);}
  api.store.dispatch(loadSave(before));api.store.dispatch(api.mountainHealerCommand({type:'start',variant:'inside',order:'chair-first'}));const after=api.store.getState();expect(after.oasisJourney.mountainHealer.phase).toBe('welcome-talk');expect(after.opening).toEqual(before.opening);for(const[k,v]of Object.entries(before.oasisJourney))if(k!=='mountainHealer')expect(after.oasisJourney[k]).toEqual(v);
 });
 it('keeps demo jumps, skips and scoped resets inert in normal play',async()=>{
  const api=await system(false),before=api.store.getState();for(const id of MOUNTAIN_HEALER_DEMO_SKIPS)api.store.dispatch(api.mountainHealerCommand({type:'skip',id,variant:'inside',order:'chair-first'}));for(const id of Object.keys(MOUNTAIN_HEALER_DEMO_MOMENTS))api.store.dispatch(api.setDemoMountainHealerMoment({id,variant:'shade',order:'message-first'}));api.store.dispatch(api.resetDemoMountainHealer());api.store.dispatch(api.demo.resetDemoMountainHealerChecks());expect(api.store.getState()).toEqual(before);
 });
 it('sets story readiness after the coherent account and four readings, without a pass or learning reward',async()=>{
  const api=await system(false),initial=api.store.getState();
  for(const id of ['reported','remembered']){
   const source={...initial,oasisJourney:{...initial.oasisJourney,mountainHealer:mountainHealerDemoMoment(id,'shade','chair-first')}};api.store.dispatch(loadSave(source));api.store.dispatch(api.mountainHealerCommand({type:'return',id:'steward'}));const after=api.store.getState();expect(after.opening.facts.mountainHealerReady).toBe(id==='remembered'?true:undefined);expect(after.opening.facts.mountainHealerPassed).toBeUndefined();expect(after.opening.words).toEqual(initial.opening.words);expect(after.opening.trialHistory).toEqual(initial.opening.trialHistory);expect(after.oasisJourney.campaign).toEqual(initial.oasisJourney.campaign);
  }
 });
 it('restores all 64 source demo chapters in the public codec, keeps travel separate and writes only the demo slot',async()=>{
  window.localStorage.setItem('gogo_save_1','normal-slot');window.localStorage.setItem('persist:gogo-arabic','normal-progress');const api=await system(true),before=api.store.getState();
  for(const variant of ['inside','shade'])for(const order of ['chair-first','message-first'])for(const id of Object.keys(MOUNTAIN_HEALER_DEMO_MOMENTS)){
   api.store.dispatch(api.setDemoMountainHealerMoment({id,variant,order}));const state=api.store.getState();expect(state.oasisJourney.mountainHealer.variant).toBe(variant);expect(state.demo.opening).toEqual(before.demo.opening);expect(state.opening).toEqual(before.opening);for(const[k,v]of Object.entries(before.oasisJourney))if(k!=='mountainHealer')expect(state.oasisJourney[k]).toEqual(v);expect(api.save.readBackup(api.save.buildBackup(state)).data).toEqual(state);
  }
  const valid=api.store.getState();api.store.dispatch(api.setDemoMountainHealerMoment({id:'unknown',variant:'inside',order:'chair-first'}));expect(api.store.getState()).toEqual(valid);api.store.dispatch(api.resetDemoMountainHealer());for(const id of MOUNTAIN_HEALER_DEMO_SKIPS)api.store.dispatch(api.mountainHealerCommand({type:'skip',id,variant:'inside',order:'chair-first'}));expect(api.store.getState().oasisJourney.mountainHealer.readings).toHaveLength(4);expect(api.store.getState().oasisJourney.mountainHealer.attempts).toEqual([]);expect(api.store.getState().opening).toEqual(before.opening);
  await api.save.saveToSlot(1,api.store);expect(api.save.loadSlot(1).data).toEqual(api.store.getState());expect(window.localStorage.getItem('gogo-demo:gogo_save_1')).toBeTruthy();expect(window.localStorage.getItem('gogo_save_1')).toBe('normal-slot');expect(window.localStorage.getItem('persist:gogo-arabic')).toBe('normal-progress');
  api.store.dispatch(api.demo.completeDemoCheck('mountainHealer:report'));api.store.dispatch(api.demo.completeDemoCheck('campMaster:trial'));api.store.dispatch(api.resetDemoMountainHealer());api.store.dispatch(api.demo.resetDemoMountainHealerChecks());const after=api.store.getState();expect(after.oasisJourney.mountainHealer).toEqual(freshMountainHealer());expect(after.demo.completedChecks['mountainHealer:report']).toBeUndefined();expect(after.demo.completedChecks['campMaster:trial']).toBeTruthy();expect(after.opening).toEqual(before.opening);expect(after.oasisJourney.campaign).toEqual(before.oasisJourney.campaign);
 });
});
