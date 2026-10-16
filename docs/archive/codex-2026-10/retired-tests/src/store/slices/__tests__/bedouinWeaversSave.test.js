import {describe,it,expect,vi,afterEach} from 'vitest';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
import {freshOasisJourney,validateOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {freshBedouinWeavers} from '../../../data/oasis/bedouinWeavers.js';
import {BEDOUIN_WEAVERS_DEMO_MOMENTS,bedouinWeaversDemoMoment} from '../../../data/oasis/bedouinWeaversDemo.js';
import {createDemoGuard} from '../../demoGuard.js';
import {withLoadSave,loadSave} from '../../loadSave.js';
afterEach(()=>{vi.doUnmock('../../../services/playMode.js');vi.resetModules();window.localStorage.clear();});
const system=async demo=>{
 vi.resetModules();vi.doMock('../../../services/playMode.js',async()=>{
  const actual=await vi.importActual('../../../services/playMode.js'),mode=demo?'demo':'normal';
  return {...actual,IS_DEMO:demo,PLAY_MODE:mode,gameStorage:actual.scopedStorage(window.localStorage,mode)};
 });
 const journey=await import('../oasisJourneySlice.js'),opening=await import('../openingSlice.js'),d=await import('../demoSlice.js'),save=await import('../../../services/saveManager.js');
 const initial={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),demo:d.default(undefined,{type:'init'}),time:{totalGameMinutes:360,isPaused:false}};
 initial.opening.facts.campWelcomePassed=true;initial.opening.facts.campHerdsPassed=true;
 initial.oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];initial.oasisJourney.campaign.met=[...initial.oasisJourney.campaign.pages];
 initial.oasisJourney.harvest.personal='prepare';initial.oasisJourney.farmWorkshops.personal='joinery';
 const store=configureStore({reducer:withLoadSave(combineReducers({opening:opening.default,oasisJourney:journey.default,demo:d.default,time:(s={})=>s})),preloadedState:initial,middleware:get=>get().concat(createDemoGuard(demo))});
 return {store,...journey,demo:d,save};
};
describe('Weavers parent saves and isolated demo chapters',()=>{
 it('adds a fresh leaf to old imported journeys without replacing earlier progress',()=>{
  const old=freshOasisJourney();delete old.campWeavers;old.harvest.personal='prepare';const before=structuredClone(old),loaded=validateOasisJourney(old);
  expect(loaded.campWeavers).toEqual(freshBedouinWeavers());expect(old).toEqual(before);for(const [key,value]of Object.entries(old))expect(loaded[key]).toEqual(value);
 });
 it('starts from an absent persisted leaf only beside Munim with the Camp passes and fourth page',async()=>{
  const api=await system(false),old={...api.store.getState(),oasisJourney:{...api.store.getState().oasisJourney}};delete old.oasisJourney.campWeavers;api.store.dispatch(loadSave(old));
  api.store.dispatch(api.bedouinWeaversCommand({type:'start',variant:'stripes'}));expect(api.store.getState()).toEqual(old);
  api.store.dispatch({type:'opening/setOpeningPosition',payload:{map:'weaverscourt',position:{x:37,y:28,dir:'up'}}});
  const ready=api.store.getState();
  for(const missing of ['campWelcomePassed','campHerdsPassed','page']){
   const blocked={...ready,opening:{...ready.opening,facts:{...ready.opening.facts}},oasisJourney:{...ready.oasisJourney,campaign:{...ready.oasisJourney.campaign}}};
   if(missing==='page')blocked.oasisJourney.campaign.pages=[];else delete blocked.opening.facts[missing];
   api.store.dispatch(loadSave(blocked));api.store.dispatch(api.bedouinWeaversCommand({type:'start',variant:'stripes'}));expect(api.store.getState()).toEqual(blocked);
  }
  api.store.dispatch(loadSave(ready));api.store.dispatch(api.bedouinWeaversCommand({type:'start',variant:'stripes'}));expect(api.store.getState().oasisJourney.campWeavers.phase).toBe('order-talk');
  for(const [key,value]of Object.entries(old.oasisJourney))expect(api.store.getState().oasisJourney[key]).toEqual(value);
 });
 it('keeps normal demo skip, chapter replacement and reset inert',async()=>{
  const api=await system(false),before=api.store.getState();api.store.dispatch(api.bedouinWeaversCommand({type:'skip',id:'reading'}));api.store.dispatch(api.setDemoBedouinWeaversMoment({id:'report',variant:'stripes',minute:360}));api.store.dispatch(api.resetDemoBedouinWeavers());expect(api.store.getState()).toEqual(before);
 });
 it('round-trips both partial loom and drying records through real normal slots and backups',async()=>{
  const api=await system(false);
  for(const variant of ['stripes','checks'])for(const id of ['order','supplies','loom','drying','report']){
   const state={...api.store.getState(),oasisJourney:{...api.store.getState().oasisJourney,campWeavers:bedouinWeaversDemoMoment(id,variant,360)}};
   expect(api.save.readBackup(api.save.buildBackup(state)).data).toEqual(state);await api.save.saveToSlot(1,{getState:()=>state});expect(api.save.loadSlot(1).data).toEqual(state);api.store.dispatch(loadSave(api.save.loadSlot(1).data));expect(api.store.getState()).toEqual(state);
  }
  expect(window.localStorage.getItem('gogo_save_1')).toBeTruthy();expect(window.localStorage.getItem('gogo-demo:gogo_save_1')).toBeNull();
  // These chapter states are explicit fixtures, not earned normal progress.
 });
 it('rejects corrupt conservation and request revisions before changing a live save',async()=>{
  const api=await system(false),before=api.store.getState();
  for(const damage of [s=>s.work.stock.wool++,s=>s.revision=0,s=>s.work.design='checks']){
   const campWeavers=bedouinWeaversDemoMoment('loom','stripes',360);damage(campWeavers);
   expect(()=>api.save.readBackup(api.save.buildBackup({...before,oasisJourney:{...before.oasisJourney,campWeavers}}))).toThrow(/invalid/);expect(api.store.getState()).toEqual(before);
  }
 });
 it('marks only story readiness after all five comparisons, without granting word evidence or a page',async()=>{
  const api=await system(false),before=api.store.getState(),campWeavers=bedouinWeaversDemoMoment('remembered','stripes',360);
  const {applyBedouinWeaversEvent}=await import('../../../data/oasis/bedouinWeavers.js');applyBedouinWeaversEvent(campWeavers,{type:'skip',id:'reading',minute:360},true);
  api.store.dispatch(loadSave({oasisJourney:{...before.oasisJourney,campWeavers},opening:{...before.opening,map:'weavertent',position:{x:6,y:7,dir:'up'}}}));const prior=api.store.getState();api.store.dispatch(api.bedouinWeaversCommand({type:'rest'}));const after=api.store.getState();
  expect(after.opening.facts.campWeaversReady).toBe(true);expect(after.opening.facts.campWeaversPassed).toBeUndefined();expect(after.opening.words).toEqual(prior.opening.words);expect(after.opening.trialHistory).toEqual(prior.opening.trialHistory);expect(after.oasisJourney.campaign).toEqual(prior.oasisJourney.campaign);
 });
 it('validates every demo chapter without normal dialogue evidence',()=>{
  for(const id of Object.keys(BEDOUIN_WEAVERS_DEMO_MOMENTS))for(const variant of ['stripes','checks']){
   const s=bedouinWeaversDemoMoment(id,variant,360),j=freshOasisJourney();j.campWeavers=s;expect(validateOasisJourney(j,{demo:true})).toEqual(j);expect(s.practised).toEqual([]);expect(s.attempts).toEqual([]);
  }
  expect(bedouinWeaversDemoMoment('missing','stripes',360)).toBeNull();expect(bedouinWeaversDemoMoment('order','missing',360)).toBeNull();
 });
 it('resets only Weavers and preserves normal storage and earlier Camp story in demo',async()=>{
  window.localStorage.setItem('gogo_save_1','normal-slot');window.localStorage.setItem('persist:gogo-arabic','normal-progress');
  const api=await system(true),prior=api.store.getState();api.store.dispatch(api.setDemoBedouinWeaversMoment({id:'report',variant:'checks',minute:360}));const current=api.store.getState(),backup=api.save.buildBackup(current);expect(api.save.readBackup(backup).data).toEqual(current);
  await api.save.saveToSlot(1,api.store);expect(api.save.loadSlot(1).data).toEqual(current);
  api.store.dispatch(api.demo.completeDemoCheck('campWeavers:report'));api.store.dispatch(api.demo.completeDemoCheck('campHerds:story'));api.store.dispatch(api.demo.setDemoOpeningFact('campWeaversPassed'));api.store.dispatch(api.demo.setDemoOpeningFact('campHerdsPassed'));
  api.store.dispatch(api.resetDemoBedouinWeavers());api.store.dispatch(api.demo.resetDemoBedouinWeaversChecks());expect(api.store.getState().oasisJourney).toEqual(prior.oasisJourney);expect(api.store.getState().opening).toEqual(prior.opening);expect(api.store.getState().demo.completedChecks['campHerds:story']).toBeTruthy();expect(api.store.getState().demo.completedChecks['campWeavers:report']).toBeUndefined();expect(api.store.getState().demo.opening.facts).toEqual({campHerdsPassed:true});
  expect(window.localStorage.getItem('gogo_save_1')).toBe('normal-slot');expect(window.localStorage.getItem('persist:gogo-arabic')).toBe('normal-progress');const normal=await system(false);expect(()=>normal.save.readBackup(backup)).toThrow(/other play mode/);
 });
});
