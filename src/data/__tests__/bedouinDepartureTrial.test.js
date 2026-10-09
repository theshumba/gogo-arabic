import {describe,it,expect} from 'vitest';
import {freshOpeningLearning,applyOpeningAnswer,openingProgress} from '../opening/learning.js';
import {freshOasisJourney} from '../oasis/journey.js';
import {NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS} from '../oasis/districtTrials.js';
import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import openingReducer,{startOpeningTrial,answerOpeningTrial} from '../../store/slices/openingSlice.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';
const at=1700000000000,spec=NATIVE_TRIALS.campDeparture,start={district:'campDeparture',words:spec.words,token:'stars-trial',at:at+120000,calm:true};
function taught(profile){const o=freshOpeningLearning();o.profile=profile;o.facts={delivered:true,campStarsPassed:true,campDepartureReady:true};const modality=profile==='beginner'?'listen':'read';o.words=Object.fromEntries(spec.words.map(id=>[id,{taughtAt:at,primary:modality,modalities:{[modality]:{taughtAt:at,independent:0,assisted:0}}}]));return o;}
function strong(profile){const o=taught(profile);for(const id of spec.words)applyOpeningAnswer(o,{id,correct:true,modality:profile==='beginner'?'listen':'read',at:at+120000,token:'recall:'+id});return o;}
describe('Departure strict trial and physical Camp road',()=>{
 it('keeps twenty words, 97 percent strength and both story requirements without a fifth page',()=>{
  expect(spec.words).toHaveLength(20);expect(new Set(spec.words).size).toBe(20);expect(spec.strong).toBe(.97);expect(spec.requires).toEqual(['campStarsPassed','campDepartureReady']);
  expect(NATIVE_TRIAL_MOMENTS.campDeparture).toEqual({id:'azizacoordinator',activity:'camp-departure-plan',map:'departurecircle',trial:true});expect(NATIVE_TRIALS.bedouinMaster).toBeUndefined();
 });
 it('refuses new, assisted, omitted and wrong-modality evidence for every profile',()=>{
  for(const profile of ['beginner','letters','reader']){
   expect(openingProgress(taught(profile),at+120000,spec).ready).toBe(false);expect(openingReducer(taught(profile),startOpeningTrial(start)).trial).toBeNull();
   for(const fact of spec.requires){const o=strong(profile);delete o.facts[fact];expect(openingReducer(o,startOpeningTrial(start)).trial).toBeNull();}
   const missing=strong(profile);delete missing.words.majlis;expect(openingReducer(missing,startOpeningTrial(start)).trial).toBeNull();
   const assisted=taught(profile);for(const id of spec.words)applyOpeningAnswer(assisted,{id,correct:true,assisted:true,modality:profile==='beginner'?'listen':'read',token:'help:'+id,at:at+120000});expect(openingProgress(assisted,at+120000,spec).ready).toBe(false);
   const wrong=taught(profile),before=structuredClone(wrong);expect(applyOpeningAnswer(wrong,{id:'majlis',correct:true,modality:profile==='beginner'?'read':'listen',token:'wrong-mode',at:at+120000})).toBe(false);expect(wrong).toEqual(before);
  }
 });
 it('requires perfect answers, restores a partial trial and prevents duplicate passes in all profiles',()=>{
  for(const profile of ['beginner','letters','reader'])for(const wrong of [true,false]){
   let o=openingReducer(strong(profile),startOpeningTrial(start));
   for(const [i,id]of spec.words.entries()){if(i===9)o=readBackup(buildBackup({opening:o,oasisJourney:freshOasisJourney()})).data.opening;o=openingReducer(o,answerOpeningTrial({id,correct:!(wrong&&i===0),token:'answer:'+i,at:at+121000}));}
   expect(o.facts.campDeparturePassed).toBe(wrong?undefined:true);expect(o.trial.status).toBe(wrong?'not-yet':'passed');expect(o.trialHistory).toHaveLength(1);
   expect(openingReducer(o,answerOpeningTrial({id:spec.words.at(-1),correct:true,token:'again',at:at+121000}))).toEqual(o);
   expect(o.facts.campStarsPassed).toBe(true);expect(o.facts.bedouinMasterPassed).toBeUndefined();
  }
 });
 it('connects the checked account to Stars at clear arrivals away from reverse portals',()=>{
  const road=getOpeningMap('watchground'),portal=road.interactions.find(i=>i.id==='camp-departure-arrival-path');expect(portal.requiresMasterPage).toBe('farmland');expect(portal.requires).toEqual(['campStarsPassed']);
  const stories=getOpeningMap(portal.warp.to),back=stories.interactions.find(i=>i.id==='departure-stars-return');expect(back.warp.to).toBe('watchground');
  for(const [map,w]of [[stories,portal.warp],[road,back.warp]]){expect(openingBlocked(map,w.x,w.y)).toBe(false);expect(map.interactions.some(i=>i.warp&&i.x===w.x&&i.y===w.y)).toBe(false);}
 });
});
