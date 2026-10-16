import {describe,it,expect,vi,afterEach} from 'vitest';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {freshBedouinDeparture,BEDOUIN_DEPARTURE_DEMO_SKIPS} from '../../../data/oasis/bedouinDeparture.js';
import {bedouinDepartureDemoMoment,BEDOUIN_DEPARTURE_DEMO_MOMENTS} from '../../../data/oasis/bedouinDepartureDemo.js';
import {bedouinStarsDemoMoment} from '../../../data/oasis/bedouinStarsDemo.js';
import {withLoadSave,loadSave} from '../../loadSave.js';
import {createDemoGuard} from '../../demoGuard.js';
afterEach(()=>{vi.doUnmock('../../../services/playMode.js');vi.resetModules();window.localStorage.clear();});
const system=async demo=>{
 vi.resetModules();vi.doMock('../../../services/playMode.js',async()=>{const actual=await vi.importActual('../../../services/playMode.js'),mode=demo?'demo':'normal';return {...actual,IS_DEMO:demo,PLAY_MODE:mode,gameStorage:actual.scopedStorage(window.localStorage,mode)};});
 const journey=await import('../oasisJourneySlice.js'),opening=await import('../openingSlice.js'),d=await import('../demoSlice.js'),save=await import('../../../services/saveManager.js');
 const initial={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),demo:d.default(undefined,{type:'init'}),time:{totalGameMinutes:400,isPaused:false}};
 initial.opening.facts.campStarsPassed=true;initial.opening.map='departurecircle';initial.opening.position={x:33,y:28,dir:'right'};initial.opening.words.bayt={heardAt:1,modalities:{}};
 initial.oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];initial.oasisJourney.campaign.met=[...initial.oasisJourney.campaign.pages];initial.oasisJourney.campStars=bedouinStarsDemoMoment('personal','return',400);
 const store=configureStore({reducer:withLoadSave(combineReducers({opening:opening.default,oasisJourney:journey.default,demo:d.default,time:(s={})=>s})),preloadedState:initial,middleware:get=>get().concat(createDemoGuard(demo))});return {store,...journey,demo:d,save};
};
describe('Departure root commands, parent backup and separate demo state',()=>{
 it('starts from the completed prior route, pass and fourth page and ignores a forged normal landmark',async()=>{
  const api=await system(false),before=api.store.getState();
  for(const damage of [s=>s.opening.facts.campStarsPassed=false,s=>s.oasisJourney.campaign.pages=[],s=>s.oasisJourney.campStars.reported=false,s=>s.oasisJourney.campStars.work.reported=false,s=>s.opening.position.x=8]){
   const blocked=structuredClone(before);damage(blocked);api.store.dispatch(loadSave(blocked));api.store.dispatch(api.bedouinDepartureCommand({type:'start',order:'green',lastLandmark:'valley'}));expect(api.store.getState()).toEqual(blocked);
  }
  api.store.dispatch(loadSave(before));api.store.dispatch(api.bedouinDepartureCommand({type:'start',order:'green',lastLandmark:'valley'}));const after=api.store.getState();expect(after.oasisJourney.campDeparture.phase).toBe('plan-talk');expect(after.oasisJourney.campDeparture.lastLandmark).toBe('hill');for(const[k,v]of Object.entries(before.oasisJourney))if(k!=='campDeparture')expect(after.oasisJourney[k]).toEqual(v);expect(after.opening).toEqual(before.opening);
 });
 it('keeps demo skips, replacements, reset and the new demo pass inert in normal play',async()=>{
  const api=await system(false),before=api.store.getState();for(const id of BEDOUIN_DEPARTURE_DEMO_SKIPS)api.store.dispatch(api.bedouinDepartureCommand({type:'skip',id}));api.store.dispatch(api.setDemoBedouinDepartureMoment({id:'personal',order:'green',lastLandmark:'hill',minute:400}));api.store.dispatch(api.resetDemoBedouinDeparture());api.store.dispatch(api.demo.setDemoOpeningFact('campDeparturePassed'));api.store.dispatch(api.demo.resetDemoBedouinDepartureChecks());expect(api.store.getState()).toEqual(before);
 });
 it('round-trips 56 normal source leaf fixtures through actual slots and the public backup parser',async()=>{
  const api=await system(false),before=api.store.getState();for(const order of ['blue','green'])for(const lastLandmark of ['hill','valley'])for(const id of Object.keys(BEDOUIN_DEPARTURE_DEMO_MOMENTS)){
   const state={...before,oasisJourney:{...before.oasisJourney,campDeparture:bedouinDepartureDemoMoment(id,order,lastLandmark,400)}};expect(api.save.readBackup(api.save.buildBackup(state)).data).toEqual(state);await api.save.saveToSlot(1,{getState:()=>state});expect(api.save.loadSlot(1).data).toEqual(state);api.store.dispatch(loadSave(api.save.loadSlot(1).data));expect(api.store.getState()).toEqual(state);
  }expect(window.localStorage.getItem('gogo_save_1')).toBeTruthy();expect(window.localStorage.getItem('gogo-demo:gogo_save_1')).toBeNull();
 });
 it('sets only story readiness and leaves the pass, words, prior trials and fifth page unearned',async()=>{
  const api=await system(false),before=api.store.getState();api.store.dispatch(loadSave({...before,oasisJourney:{...before.oasisJourney,campDeparture:bedouinDepartureDemoMoment('personal','blue','hill',400)}}));const prior=api.store.getState();api.store.dispatch(api.bedouinDepartureCommand({type:'rest'}));expect(api.store.getState()).toEqual(prior);
  api.store.dispatch(loadSave({...prior,opening:{...prior.opening,map:'counciltent',position:{x:12,y:10,dir:'right'}}}));api.store.dispatch(api.bedouinDepartureCommand({type:'return',id:'scholar'}));const after=api.store.getState();expect(after.opening.facts.campDepartureReady).toBe(true);expect(after.opening.facts.campDeparturePassed).toBeUndefined();expect(after.opening.words).toEqual(prior.opening.words);expect(after.opening.trialHistory).toEqual(prior.opening.trialHistory);expect(after.oasisJourney.campaign).toEqual(prior.oasisJourney.campaign);
 });
 it('separates chapter replacement from travel and preserves the normal stores through demo skips and reset',async()=>{
  window.localStorage.setItem('gogo_save_1','normal-slot');window.localStorage.setItem('persist:gogo-arabic','normal-progress');const api=await system(true),before=api.store.getState();
  for(const order of ['blue','green'])for(const lastLandmark of ['hill','valley'])for(const id of Object.keys(BEDOUIN_DEPARTURE_DEMO_MOMENTS)){
   api.store.dispatch(api.setDemoBedouinDepartureMoment({id,order,lastLandmark,minute:400}));const state=api.store.getState();expect(state.oasisJourney.campDeparture.order).toBe(order);expect(state.oasisJourney.campDeparture.lastLandmark).toBe(lastLandmark);expect(state.demo.opening).toEqual(before.demo.opening);expect(state.opening).toEqual(before.opening);for(const[k,v]of Object.entries(before.oasisJourney))if(k!=='campDeparture')expect(state.oasisJourney[k]).toEqual(v);expect(api.save.readBackup(api.save.buildBackup(state)).data).toEqual(state);
  }
  api.store.dispatch(api.resetDemoBedouinDeparture());for(const id of BEDOUIN_DEPARTURE_DEMO_SKIPS)api.store.dispatch(api.bedouinDepartureCommand({type:'skip',id,order:'green',lastLandmark:'valley'}));expect(api.store.getState().oasisJourney.campDeparture.readings).toHaveLength(5);expect(api.store.getState().oasisJourney.campDeparture.attempts).toEqual([]);expect(api.store.getState().opening).toEqual(before.opening);
  await api.save.saveToSlot(1,api.store);expect(api.save.loadSlot(1).data).toEqual(api.store.getState());api.store.dispatch(api.demo.completeDemoCheck('campDeparture:road'));api.store.dispatch(api.demo.completeDemoCheck('campStars:report'));api.store.dispatch(api.demo.setDemoOpeningFact('campDeparturePassed'));api.store.dispatch(api.resetDemoBedouinDeparture());api.store.dispatch(api.demo.resetDemoBedouinDepartureChecks());const after=api.store.getState();expect(after.oasisJourney.campDeparture).toEqual(freshBedouinDeparture());expect(after.oasisJourney.campStars).toEqual(before.oasisJourney.campStars);expect(after.demo.completedChecks['campStars:report']).toBeTruthy();expect(after.demo.completedChecks['campDeparture:road']).toBeUndefined();expect(after.demo.opening.facts.campDeparturePassed).toBeUndefined();expect(after.opening).toEqual(before.opening);expect(window.localStorage.getItem('gogo_save_1')).toBe('normal-slot');expect(window.localStorage.getItem('persist:gogo-arabic')).toBe('normal-progress');
 });
});
