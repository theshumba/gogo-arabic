import {describe,it,expect,vi,afterEach} from 'vitest';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
import {freshOasisJourney,validateOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {freshBedouinHerds,applyBedouinHerdsEvent,validateBedouinHerds} from '../../../data/oasis/bedouinHerds.js';
import {bedouinHerdsAnimals,bedouinHerdsLeaderAt} from '../../../data/oasis/bedouinHerdsWork.js';
import {BEDOUIN_HERDS_DEMO_MOMENTS,bedouinHerdsDemoMoment} from '../../../data/oasis/bedouinHerdsDemo.js';
import {projectBedouinHerdsSpace} from '../../../data/oasis/bedouinHerdsProjection.js';
import {nativeSpaceBlocked} from '../../../data/oasis/nativePlaceTools.js';
import {createDemoGuard} from '../../demoGuard.js';
import {withLoadSave,loadSave} from '../../loadSave.js';

afterEach(()=>{vi.doUnmock('../../../services/playMode.js');vi.resetModules();window.localStorage.clear();});
const system=async demo=>{
 vi.resetModules();
 vi.doMock('../../../services/playMode.js',async()=>{
  const actual=await vi.importActual('../../../services/playMode.js'),mode=demo?'demo':'normal';
  return {...actual,IS_DEMO:demo,PLAY_MODE:mode,gameStorage:actual.scopedStorage(window.localStorage,mode)};
 });
 const journey=await import('../oasisJourneySlice.js'),opening=await import('../openingSlice.js'),d=await import('../demoSlice.js'),save=await import('../../../services/saveManager.js');
 const initial={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),demo:d.default(undefined,{type:'init'}),time:{totalGameMinutes:360,isPaused:false}};
 initial.opening.facts.farmlandMasterPassed=true;initial.opening.facts.campWelcomePassed=true;
 initial.oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];
 initial.oasisJourney.campaign.met=[...initial.oasisJourney.campaign.pages];
 initial.oasisJourney.harvest.personal='prepare';initial.oasisJourney.farmWorkshops.personal='joinery';
 const store=configureStore({reducer:withLoadSave(combineReducers({opening:opening.default,oasisJourney:journey.default,demo:d.default,time:(s={})=>s})),preloadedState:initial,middleware:get=>get().concat(createDemoGuard(demo))});
 return {store,...journey,demo:d,save};
};
const skip=(id,variant='tree')=>{const s=freshBedouinHerds();applyBedouinHerdsEvent(s,{type:'skip',id,variant,minute:360},true);return s;};
const inTransit=variant=>{
 const s=skip('herder',variant);s.collected=true;s.stock.feed=3;s.phase='escort';s.progress=51;s.herder=bedouinHerdsLeaderAt(variant,51);
 return validateBedouinHerds(s);
};
describe('Herds inside the parent normal and demo save',()=>{
 it('adds an unstarted leaf to an old imported journey without changing any earlier record',()=>{
  const old=freshOasisJourney();delete old.campHerds;old.harvest.personal='prepare';old.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];old.campaign.met=[...old.campaign.pages];
  const before=structuredClone(old),loaded=validateOasisJourney(old);
  expect(loaded.campHerds).toEqual(freshBedouinHerds());expect(old).toEqual(before);
  for(const [key,value]of Object.entries(old))expect(loaded[key]).toEqual(value);
 });
 it('starts from an old persisted leaf through the public command and refuses remote or missing-prerequisite starts',async()=>{
  const api=await system(false),state=api.store.getState(),old={...state,oasisJourney:{...state.oasisJourney}};delete old.oasisJourney.campHerds;
  api.store.dispatch(loadSave(old));
  api.store.dispatch(api.bedouinHerdsCommand({type:'start',variant:'tree'}));expect(api.store.getState()).toEqual(old);
  api.store.dispatch({type:'opening/setOpeningPosition',payload:{map:'herdgate',position:{x:26,y:25,dir:'up'}}});
  api.store.dispatch(api.bedouinHerdsCommand({type:'start',variant:'tree'}));
  const started=api.store.getState();expect(started.oasisJourney.campHerds.phase).toBe('gate-talk');
  for(const [key,value]of Object.entries(old.oasisJourney))expect(started.oasisJourney[key]).toEqual(value);
  const noPage={...started,oasisJourney:{...started.oasisJourney,campHerds:freshBedouinHerds(),campaign:{...started.oasisJourney.campaign,pages:[]}}};
  api.store.dispatch(loadSave(noPage));api.store.dispatch(api.bedouinHerdsCommand({type:'start',variant:'rock'}));expect(api.store.getState()).toEqual(noPage);
 });
 it('keeps normal demo skips, chapter replacement and reset inert',async()=>{
  const api=await system(false),before=api.store.getState();
  api.store.dispatch(api.bedouinHerdsCommand({type:'skip',id:'reading'}));
  api.store.dispatch(api.setDemoBedouinHerdsMoment({id:'report',variant:'tree',minute:360}));api.store.dispatch(api.resetDemoBedouinHerds());
  expect(api.store.getState()).toEqual(before);
 });
 it('round-trips both split-world convoys and partial water work through normal slots and backup loading',async()=>{
  const api=await system(false);
  for(const variant of ['tree','rock']){
   const records=[inTransit(variant),skip('work',variant)];
   records[1].phase='water-work';records[1].watered=false;records[1].waterProgress=1;
   for(const campHerds of records){
    const state={...api.store.getState(),oasisJourney:{...api.store.getState().oasisJourney,campHerds}};
    validateOasisJourney(state.oasisJourney);
    const fromBackup=api.save.readBackup(api.save.buildBackup(state)).data;
    expect(fromBackup).toEqual(state);expect(bedouinHerdsAnimals(fromBackup.oasisJourney.campHerds)).toEqual(bedouinHerdsAnimals(campHerds));
    await api.save.saveToSlot(1,{getState:()=>state});const loaded=api.save.loadSlot(1);expect(loaded.data).toEqual(state);
    api.store.dispatch(loadSave(loaded.data));expect(api.store.getState()).toEqual(state);
   }
  }
  expect(window.localStorage.getItem('gogo_save_1')).toBeTruthy();expect(window.localStorage.getItem('gogo-demo:gogo_save_1')).toBeNull();
 });
 it('rejects impossible Herds in a backup before replacing a live saved journey',async()=>{
  const api=await system(false),before=api.store.getState(),campHerds=inTransit('tree');campHerds.stock.feed=4;
  expect(()=>api.save.readBackup(api.save.buildBackup({...before,oasisJourney:{...before.oasisJourney,campHerds}}))).toThrow(/Camp herd record is invalid/);
  expect(api.store.getState()).toEqual(before);
 });
 it('sets normal story readiness after four comparisons without changing words, trials or pages',async()=>{
  const api=await system(false),campHerds=skip('reading');campHerds.returns=['host'];
  const before=api.store.getState();api.store.dispatch(loadSave({oasisJourney:{...before.oasisJourney,campHerds},opening:{...before.opening,map:'resttent',position:{x:5,y:5,dir:'down'}}}));
  const prior=api.store.getState();api.store.dispatch(api.bedouinHerdsCommand({type:'rest'}));
  const after=api.store.getState();expect(after.opening.facts.campHerdsReady).toBe(true);expect(after.opening.facts.campHerdsPassed).toBeUndefined();
  expect(after.opening.words).toEqual(prior.opening.words);expect(after.opening.trialHistory).toEqual(prior.opening.trialHistory);expect(after.oasisJourney.campaign).toEqual(prior.oasisJourney.campaign);
  // Reported/read state is a fixture here, not a completed normal learning journey.
 });
 it('validates every authored preset and safe arrival for either group without learning evidence',()=>{
  for(const [id,p]of Object.entries(BEDOUIN_HERDS_DEMO_MOMENTS))for(const variant of ['tree','rock']){
   const s=bedouinHerdsDemoMoment(id,variant,360);expect(validateBedouinHerds(s)).toEqual(s);
   expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);const map=projectBedouinHerdsSpace(p.map,s);
   expect(nativeSpaceBlocked(map,p.position.x,p.position.y),id+' safe arrival').toBe(false);
   expect(map.people.some(n=>n.x===p.position.x&&n.y===p.position.y),id+' person-free arrival').toBe(false);
   if(p.person)expect(s.phase).toBe({scribe:'scribe-talk',supply:'supply-talk',herder:'herder-talk',report:'report-talk'}[id]);
  }
  expect(bedouinHerdsDemoMoment('missing','tree',360)).toBeNull();expect(bedouinHerdsDemoMoment('gate','missing',360)).toBeNull();
 });
 it('resets only Herds in demo, keeps normal storage bytes and rejects its backup in normal mode',async()=>{
  window.localStorage.setItem('gogo_save_1','previous-normal-slot');window.localStorage.setItem('persist:gogo-arabic','previous-normal-progress');
  const api=await system(true),prior=api.store.getState();
  api.store.dispatch(api.setDemoBedouinHerdsMoment({id:'report',variant:'rock',minute:360}));
  const moment=api.store.getState();expect(moment.oasisJourney.campHerds.phase).toBe('report-talk');
  const backup=api.save.buildBackup(moment);expect(api.save.readBackup(backup).data).toEqual(moment);
  await api.save.saveToSlot(1,api.store);expect(api.save.loadSlot(1).data).toEqual(moment);
  api.store.dispatch(loadSave({demo:{...api.store.getState().demo,opening:{...api.store.getState().demo.opening,map:'waterstop',position:{x:43,y:26,dir:'up'}}}}));
  api.store.dispatch(api.bedouinHerdsCommand({type:'skip',id:'reading'}));
  expect(api.store.getState().oasisJourney.campHerds.reported).toBe(true);expect(api.store.getState().opening).toEqual(prior.opening);
  api.store.dispatch(api.demo.completeDemoCheck('campHerds:story'));api.store.dispatch(api.demo.completeDemoCheck('campWelcome:story'));api.store.dispatch(api.demo.setDemoOpeningFact('campHerdsPassed'));api.store.dispatch(api.demo.setDemoOpeningFact('campWelcomePassed'));
  api.store.dispatch(api.resetDemoBedouinHerds());api.store.dispatch(api.demo.resetDemoBedouinHerdsChecks());
  expect(api.store.getState().oasisJourney).toEqual(prior.oasisJourney);expect(api.store.getState().demo.completedChecks['campWelcome:story']).toBeTruthy();expect(api.store.getState().demo.completedChecks['campHerds:story']).toBeUndefined();
  expect(api.store.getState().demo.opening.facts).toEqual({campWelcomePassed:true});expect(api.store.getState().opening).toEqual(prior.opening);
  expect(window.localStorage.getItem('gogo_save_1')).toBe('previous-normal-slot');expect(window.localStorage.getItem('persist:gogo-arabic')).toBe('previous-normal-progress');
  const normal=await system(false);expect(()=>normal.save.readBackup(backup)).toThrow(/other play mode/);
 });
});
