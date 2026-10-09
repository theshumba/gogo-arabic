import {describe,it,expect,vi,afterEach} from 'vitest';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {freshBedouinStars} from '../../../data/oasis/bedouinStars.js';
import {bedouinStarsDemoMoment,BEDOUIN_STARS_DEMO_MOMENTS} from '../../../data/oasis/bedouinStarsDemo.js';
import {bedouinStoriesDemoMoment} from '../../../data/oasis/bedouinStoriesDemo.js';
import {withLoadSave,loadSave} from '../../loadSave.js';
import {createDemoGuard} from '../../demoGuard.js';
afterEach(()=>{vi.doUnmock('../../../services/playMode.js');vi.resetModules();window.localStorage.clear();});
const system=async demo=>{
 vi.resetModules();vi.doMock('../../../services/playMode.js',async()=>{const actual=await vi.importActual('../../../services/playMode.js'),mode=demo?'demo':'normal';return {...actual,IS_DEMO:demo,PLAY_MODE:mode,gameStorage:actual.scopedStorage(window.localStorage,mode)};});
 const journey=await import('../oasisJourneySlice.js'),opening=await import('../openingSlice.js'),d=await import('../demoSlice.js'),save=await import('../../../services/saveManager.js');
 const initial={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),demo:d.default(undefined,{type:'init'}),time:{totalGameMinutes:400,isPaused:false}};
 initial.opening.facts.campStoriesPassed=true;initial.opening.map='watchground';initial.opening.position={x:32,y:29,dir:'down'};initial.opening.words.bayt={heardAt:1,modalities:{}};
 initial.oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];initial.oasisJourney.campaign.met=[...initial.oasisJourney.campaign.pages];initial.oasisJourney.campStories=bedouinStoriesDemoMoment('personal','checks',400);
 const store=configureStore({reducer:withLoadSave(combineReducers({opening:opening.default,oasisJourney:journey.default,demo:d.default,time:(s={})=>s})),preloadedState:initial,middleware:get=>get().concat(createDemoGuard(demo))});return {store,...journey,demo:d,save};
};
describe('Stars root commands, separate chapters and saved predecessors',()=>{
 it('starts only at Nafisa after the actual prior account, pass and fourth page',async()=>{
  const api=await system(false),before=api.store.getState();
  for(const damage of [s=>s.opening.facts.campStoriesPassed=false,s=>s.oasisJourney.campaign.pages=[],s=>s.oasisJourney.campStories.reported=false,s=>s.oasisJourney.campStories.work.reported=false,s=>s.opening.position.x=8]){
   const blocked=structuredClone(before);damage(blocked);api.store.dispatch(loadSave(blocked));api.store.dispatch(api.bedouinStarsCommand({type:'start',route:'return'}));expect(api.store.getState()).toEqual(blocked);
  }
  api.store.dispatch(loadSave(before));api.store.dispatch(api.bedouinStarsCommand({type:'start',route:'return'}));const after=api.store.getState();expect(after.oasisJourney.campStars.phase).toBe('plan-talk');expect(after.oasisJourney.campStars.route).toBe('return');for(const[k,v]of Object.entries(before.oasisJourney))if(k!=='campStars')expect(after.oasisJourney[k]).toEqual(v);expect(after.opening).toEqual(before.opening);
 });
 it('keeps every demo bypass, chapter replacement and reset inert in normal play',async()=>{const api=await system(false),before=api.store.getState();api.store.dispatch(api.bedouinStarsCommand({type:'skip',id:'reading'}));api.store.dispatch(api.setDemoBedouinStarsMoment({id:'report',route:'return',minute:400}));api.store.dispatch(api.resetDemoBedouinStars());expect(api.store.getState()).toEqual(before);});
 it('round-trips all 28 partial source leaves through actual normal slots and public backup parser',async()=>{
  const api=await system(false),before=api.store.getState();for(const route of ['outward','return'])for(const id of Object.keys(BEDOUIN_STARS_DEMO_MOMENTS)){const state={...before,oasisJourney:{...before.oasisJourney,campStars:bedouinStarsDemoMoment(id,route,400)}};expect(api.save.readBackup(api.save.buildBackup(state)).data).toEqual(state);await api.save.saveToSlot(1,{getState:()=>state});expect(api.save.loadSlot(1).data).toEqual(state);api.store.dispatch(loadSave(api.save.loadSlot(1).data));expect(api.store.getState()).toEqual(state);}expect(window.localStorage.getItem('gogo_save_1')).toBeTruthy();expect(window.localStorage.getItem('gogo-demo:gogo_save_1')).toBeNull();
 });
 it('marks story readiness without awarding word strength, a pass, trial or fifth page',async()=>{
  const api=await system(false),before=api.store.getState();api.store.dispatch(loadSave({...before,oasisJourney:{...before.oasisJourney,campStars:bedouinStarsDemoMoment('personal','outward',400)},opening:{...before.opening,position:{x:24,y:33,dir:'up'}}}));const prior=api.store.getState();api.store.dispatch(api.bedouinStarsCommand({type:'rest'}));const after=api.store.getState();expect(after.opening.facts.campStarsReady).toBe(true);expect(after.opening.facts.campStarsPassed).toBeUndefined();expect(after.opening.words).toEqual(prior.opening.words);expect(after.opening.trialHistory).toEqual(prior.opening.trialHistory);expect(after.oasisJourney.campaign).toEqual(prior.oasisJourney.campaign);
 });
 it('keeps chapter travel separate, preserves earlier stories and resets only Stars checks in the demo',async()=>{
  window.localStorage.setItem('gogo_save_1','normal-slot');window.localStorage.setItem('persist:gogo-arabic','normal-progress');const api=await system(true),before=api.store.getState();
  for(const route of ['outward','return'])for(const id of Object.keys(BEDOUIN_STARS_DEMO_MOMENTS)){api.store.dispatch(api.setDemoBedouinStarsMoment({id,route,minute:400}));const state=api.store.getState();expect(state.oasisJourney.campStars.route).toBe(route);expect(state.demo.opening).toEqual(before.demo.opening);expect(state.opening).toEqual(before.opening);for(const[k,v]of Object.entries(before.oasisJourney))if(k!=='campStars')expect(state.oasisJourney[k]).toEqual(v);expect(api.save.readBackup(api.save.buildBackup(state)).data).toEqual(state);}
  await api.save.saveToSlot(1,api.store);expect(api.save.loadSlot(1).data).toEqual(api.store.getState());api.store.dispatch(api.demo.completeDemoCheck('campStars:report'));api.store.dispatch(api.demo.completeDemoCheck('campStories:report'));api.store.dispatch(api.demo.setDemoOpeningFact('campStarsPassed'));api.store.dispatch(api.resetDemoBedouinStars());api.store.dispatch(api.demo.resetDemoBedouinStarsChecks());const after=api.store.getState();expect(after.oasisJourney.campStars).toEqual(freshBedouinStars());expect(after.oasisJourney.campStories).toEqual(before.oasisJourney.campStories);expect(after.demo.completedChecks['campStories:report']).toBeTruthy();expect(after.demo.completedChecks['campStars:report']).toBeUndefined();expect(after.demo.opening.facts.campStarsPassed).toBeUndefined();expect(after.opening).toEqual(before.opening);expect(window.localStorage.getItem('gogo_save_1')).toBe('normal-slot');expect(window.localStorage.getItem('persist:gogo-arabic')).toBe('normal-progress');
 });
});
