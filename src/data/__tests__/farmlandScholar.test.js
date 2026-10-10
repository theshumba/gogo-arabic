import {describe,it,expect} from 'vitest';
import {configureStore} from '@reduxjs/toolkit';
import {FARMLAND_WORLD_WORDS,FARMLAND_WORLD_DISTRICTS,FARMLAND_WORLD_FACTS} from '../oasis/farmlandWorldCurriculum.js';
import {FARMLAND_PLANNED_WORDS} from '../oasis/harvestCurriculum.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {freshOpeningLearning,applyOpeningAnswer} from '../opening/learning.js';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {applyCampaignEvent,validateCampaignJourney} from '../oasis/campaignJourney.js';
import {canonicalFarmlandScholarCommand,farmlandScholarObjective} from '../oasis/farmlandScholar.js';
import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import {NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS} from '../oasis/districtTrials.js';
import openingReducer,{startOpeningTrial,answerOpeningTrial} from '../../store/slices/openingSlice.js';
import journeyReducer,{campaignCommand,resetDemoFarmlandScholar} from '../../store/slices/oasisJourneySlice.js';
import demoReducer,{setDemoOpeningFact,completeDemoCheck,resetDemoFarmlandScholarChecks} from '../../store/slices/demoSlice.js';
import {createDemoGuard} from '../../store/demoGuard.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';

// Candidate taught words and completed recalls are explicit reducer fixtures, not browser lessons.
const at=1700000000000;
const taught=()=>({...freshOpeningLearning(),started:true,profile:'reader',map:'seedlibrary',position:{x:23,y:14,dir:'up'},facts:{delivered:true,...Object.fromEntries(FARMLAND_WORLD_FACTS.map(f=>[f,true]))},words:Object.fromEntries(FARMLAND_WORLD_WORDS.map(id=>[id,{taughtAt:at,heardAt:at,primary:'read',modalities:{read:{taughtAt:at,independent:0,assisted:0}}}]))});
const earlier=()=>{const j=freshOasisJourney();j.campaign={met:['oasis_village','ancient_library','desert_marketplace'],pages:['oasis_village','ancient_library','desert_marketplace'],arrivals:['ancient_library','desert_marketplace','farmland']};return j;};
const store=(o=taught(),j=earlier())=>configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer},preloadedState:{opening:o,oasisJourney:j}});
const strong=()=>{const o=taught();for(const id of FARMLAND_WORLD_WORDS)applyOpeningAnswer(o,{id,correct:true,modality:'read',at:at+120000,token:'recall:'+id});return o;};
const start={district:'farmlandMaster',words:FARMLAND_WORLD_WORDS,token:'farmland-master',at:at+120000,calm:true};
describe('Farmland scholar and fourth page',()=>{
 it('joins exactly six banks and twenty contextual reuses into the planned 120 registered words',()=>{
  expect(FARMLAND_WORLD_DISTRICTS).toHaveLength(6);expect(FARMLAND_WORLD_WORDS).toHaveLength(120);expect(new Set(FARMLAND_WORLD_WORDS)).toEqual(new Set(FARMLAND_PLANNED_WORDS));expect(FARMLAND_WORLD_WORDS.every(id=>NATIVE_WORDS[id])).toBe(true);
  expect(NATIVE_TRIALS.farmlandMaster).toMatchObject({words:FARMLAND_WORLD_WORDS,requires:FARMLAND_WORLD_FACTS,strong:.97,gate:'harvestPassed'});expect(NATIVE_TRIAL_MOMENTS.farmlandMaster).toMatchObject({map:'seedlibrary',activity:'farmland-scholar',trial:true});
 });
 it('refuses fresh cards, each missing district pass and every omitted word',()=>{
  expect(openingReducer(taught(),startOpeningTrial(start)).trial).toBeNull();const ready=strong();
  for(const fact of FARMLAND_WORLD_FACTS){const o=structuredClone(ready);delete o.facts[fact];expect(openingReducer(o,startOpeningTrial(start)).trial,fact).toBeNull();}
  for(const id of FARMLAND_WORLD_WORDS){const o=structuredClone(ready);delete o.words[id];expect(openingReducer(o,startOpeningTrial(start)).trial,id).toBeNull();}
 });
 it('preserves a 48-answer partial challenge, passes all 120 once and leaves earlier passes intact',()=>{
  let o=openingReducer(strong(),startOpeningTrial(start));for(const[i,id]of FARMLAND_WORLD_WORDS.entries()){if(i===48){o=JSON.parse(JSON.stringify(o));expect(o.trial.index).toBe(48);expect(o.trial.district).toBe('farmlandMaster');}o=openingReducer(o,answerOpeningTrial({id,correct:true,token:'trial:'+i,at:at+121000}));}
  expect(o.facts.farmlandMasterPassed).toBe(true);expect(FARMLAND_WORLD_FACTS.every(f=>o.facts[f])).toBe(true);expect(o.trialHistory).toHaveLength(1);const before=o;expect(openingReducer(o,answerOpeningTrial({id:FARMLAND_WORLD_WORDS.at(-1),correct:true,token:'again',at:at+121000}))).toEqual(before);
 });
 it('refuses wrong, assisted, expired and unpractised-modality answers',()=>{
  for(const patch of [{correct:false},{correct:true,assisted:true}]){let failed=openingReducer(strong(),startOpeningTrial(start));for(const[i,id]of FARMLAND_WORLD_WORDS.entries())failed=openingReducer(failed,answerOpeningTrial({id,correct:true,token:'answer:'+i,at:at+121000,...(i===0?patch:{})}));expect(failed.facts.farmlandMasterPassed).toBeUndefined();expect(failed.trial.status).toBe('not-yet');}
  const timed=openingReducer(strong(),startOpeningTrial({...start,calm:false}));expect(openingReducer(timed,answerOpeningTrial({id:timed.trial.words[0],correct:true,token:'late',at:timed.trial.deadline+1})).facts.farmlandMasterPassed).toBeUndefined();
  const o=taught(),before=structuredClone(o.words);expect(applyOpeningAnswer(o,{id:'hasad',correct:true,modality:'listen',token:'different',at:at+120000})).toBe(false);expect(o.words).toEqual(before);
 });
 it('collects only beside the supported folio or Akram after the actual regional pass and third page',()=>{
  const passed=()=>({...taught(),facts:{...taught().facts,farmlandMasterPassed:true}});
  for(const mutate of [o=>delete o.facts.farmlandMasterPassed,o=>o.map='harvestgreen',o=>o.position={x:18,y:7,dir:'left'},o=>o.position={x:23,y:13,dir:'down'},...FARMLAND_WORLD_FACTS.map(f=>o=>delete o.facts[f])]){const o=passed();mutate(o);const s=store(o),before=structuredClone(s.getState());s.dispatch(campaignCommand({type:'page',world:'farmland',map:'seedlibrary',x:23,y:15}));expect(s.getState()).toEqual(before);}
  const j=earlier();j.campaign.pages=j.campaign.pages.filter(w=>w!=='desert_marketplace');const missingPage=store(passed(),j);missingPage.dispatch(campaignCommand({type:'page',world:'farmland'}));expect(missingPage.getState().oasisJourney.campaign.pages).not.toContain('farmland');
  for(const position of [{x:23,y:14,dir:'up'},{x:26,y:13,dir:'left'}]){const o=passed();o.position=position;const s=store(o);for(let i=0;i<3;i++)s.dispatch(campaignCommand({type:'page',world:'farmland'}));expect(s.getState().oasisJourney.campaign.pages).toEqual([...earlier().campaign.pages,'farmland']);expect(s.getState().opening).toEqual(o);expect(validateOasisJourney(s.getState().oasisJourney)).toEqual(s.getState().oasisJourney);}
 });
 it('remembers the meeting without changing words or the shared Harvest work and rejects remote meetings',()=>{
  const s=store(),before=structuredClone(s.getState());s.dispatch(campaignCommand({type:'meet',world:'farmland'}));expect(s.getState().oasisJourney.campaign.met).toEqual([...before.oasisJourney.campaign.met,'farmland']);expect(s.getState().opening).toEqual(before.opening);expect(s.getState().oasisJourney.harvest).toEqual(before.oasisJourney.harvest);
  const o=taught();o.position={x:18,y:7,dir:'left'};const remote=store(o);remote.dispatch(campaignCommand({type:'meet',world:'farmland'}));expect(remote.getState().oasisJourney.campaign).toEqual(earlier().campaign);
 });
 it('accepts additive fourth-page records, rejects unbuilt sixth pages, duplicates and unowned meetings',()=>{
  const c=structuredClone(earlier().campaign);applyCampaignEvent(c,{type:'page',world:'farmland'});expect(validateCampaignJourney(c)).toEqual(c);
  for(const patch of [{met:[...c.met,'mountain_village'],pages:[...c.pages,'mountain_village']},{pages:[...c.pages,'farmland']},{met:c.met.filter(w=>w!=='farmland')}])expect(()=>validateCampaignJourney({...c,...patch})).toThrow(/invalid/);
 });
 it('round-trips an earlier three-page backup and a partial regional trial with its fourth page',()=>{
  const earlierState={opening:strong(),oasisJourney:earlier()};
  expect(readBackup(buildBackup(earlierState)).data).toEqual(earlierState);
  const state=structuredClone(earlierState);state.opening=openingReducer(state.opening,startOpeningTrial(start));
  for(const[i,id]of FARMLAND_WORLD_WORDS.slice(0,48).entries())state.opening=openingReducer(state.opening,answerOpeningTrial({id,correct:true,token:'backup:'+i,at:at+121000}));
  expect(readBackup(buildBackup(state)).data).toEqual(state);
  const passed=store({...strong(),facts:{...strong().facts,farmlandMasterPassed:true}},earlier());passed.dispatch(campaignCommand({type:'page',world:'farmland'}));
  expect(readBackup(buildBackup(passed.getState())).data).toEqual(passed.getState());
 });
 it('isolates demo page bypass and master reset from normal words, district passes and earlier page checks',()=>{
  const normal=taught(),state={opening:normal,demo:{opening:{map:'seedlibrary',position:normal.position,facts:{}}},oasisJourney:earlier()};expect(canonicalFarmlandScholarCommand(state,{type:'page',world:'farmland'},true)).toEqual({type:'page',world:'farmland'});
  const s=configureStore({reducer:{opening:openingReducer,demo:demoReducer},middleware:g=>g().concat(createDemoGuard(true)),preloadedState:{opening:normal}});for(const fact of ['harvestPassed','marketMasterPassed','farmlandMasterPassed'])s.dispatch(setDemoOpeningFact(fact));for(const id of ['harvest:reading','farmlandMaster:trial','campaign:farmland-page','campaign:market-page','campaign:library-page','campaign:oasis-page'])s.dispatch(completeDemoCheck(id));s.dispatch(resetDemoFarmlandScholarChecks());expect(s.getState().demo.opening.facts).toEqual({harvestPassed:true,marketMasterPassed:true});expect(Object.keys(s.getState().demo.completedChecks)).toEqual(['harvest:reading','campaign:market-page','campaign:library-page','campaign:oasis-page']);expect(s.getState().opening).toEqual(normal);
  const n=store();const before=structuredClone(n.getState());n.dispatch(resetDemoFarmlandScholar());expect(n.getState()).toEqual(before);
 });
 it('opens the native folio on its unchanged support from the pass or owned page',()=>{
  const find=m=>m.sprites.find(s=>s.objectId==='harvest-scholar-folio'),closed=find(getOpeningMap('seedlibrary'));expect(closed.asset).toBe('farm-harvest-folio-empty');
  for(const m of [getOpeningMap('seedlibrary',{farmlandMasterPassed:true}),getOpeningMap('seedlibrary',{},null,undefined,{campaign:{pages:['farmland']}})]){expect(find(m)).toEqual({...closed,asset:'farm-harvest-folio-page'});expect(openingBlocked(m,23,15)).toBe(false);}
  expect(farmlandScholarObjective('seedlibrary',{pages:['farmland']},{})).toMatch(/fourth manuscript page/);expect(farmlandScholarObjective('seedlibrary',{},{})).toBeNull();
 });
});
