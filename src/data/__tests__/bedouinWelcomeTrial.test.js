import {describe,it,expect,vi,afterEach} from 'vitest';
import {freshOpeningLearning,applyOpeningAnswer,openingProgress} from '../opening/learning.js';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {validateBedouinWelcome} from '../oasis/bedouinWelcome.js';
import {BEDOUIN_WELCOME_DEMO_MOMENTS,bedouinWelcomeDemoMoment} from '../oasis/bedouinWelcomeDemo.js';
import {NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS} from '../oasis/districtTrials.js';
import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import openingReducer,{startOpeningTrial,answerOpeningTrial} from '../../store/slices/openingSlice.js';
import demoReducer,{completeDemoCheck,setDemoOpeningFact,resetDemoBedouinWelcomeChecks} from '../../store/slices/demoSlice.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';
const at=1700000000000,spec=NATIVE_TRIALS.campWelcome,start={district:'campWelcome',words:spec.words,token:'camp-trial',at:at+120000,calm:true};
function taught(profile){const o=freshOpeningLearning();o.profile=profile;o.facts={delivered:true,farmlandMasterPassed:true,campWelcomeReady:true};const modality=profile==='beginner'?'listen':'read';o.words=Object.fromEntries(spec.words.map(id=>[id,{taughtAt:at,primary:modality,modalities:{[modality]:{taughtAt:at,independent:0,assisted:0}}}]));return o;}
function strong(profile){const o=taught(profile);for(const id of spec.words)applyOpeningAnswer(o,{id,correct:true,modality:profile==='beginner'?'listen':'read',at:at+120000,token:'recall:'+id});return o;}
afterEach(()=>{vi.doUnmock('../../services/playMode.js');vi.resetModules();});
describe('Camp welcome strict trial, guarded road and isolated demo moments',()=>{
 it('keeps twenty words, 97 percent strength and both story facts, without a fifth scholar or page',()=>{
  expect(spec.words).toHaveLength(20);expect(new Set(spec.words).size).toBe(20);expect(spec.strong).toBe(.97);expect(spec.requires).toEqual(['farmlandMasterPassed','campWelcomeReady']);expect(NATIVE_TRIAL_MOMENTS.campWelcome).toMatchObject({id:'sahmhost',map:'hosttent',trial:true});expect(NATIVE_TRIALS.bedouinMaster).toBeUndefined();
 });
 it('refuses new, omitted, assisted and wrong-modality evidence in all three profiles',()=>{
  for(const profile of ['beginner','letters','reader']){
   expect(openingProgress(taught(profile),at+120000,spec).ready).toBe(false);expect(openingReducer(taught(profile),startOpeningTrial(start)).trial).toBeNull();
   for(const fact of spec.requires){const o=strong(profile);delete o.facts[fact];expect(openingReducer(o,startOpeningTrial(start)).trial).toBeNull();}
   const o=strong(profile);delete o.words.mudif;expect(openingReducer(o,startOpeningTrial(start)).trial).toBeNull();
   const assisted=taught(profile);for(const id of spec.words)applyOpeningAnswer(assisted,{id,correct:true,assisted:true,modality:profile==='beginner'?'listen':'read',token:'help:'+id,at:at+120000});expect(openingProgress(assisted,at+120000,spec).ready).toBe(false);
   const wrong=taught(profile),before=structuredClone(wrong);expect(applyOpeningAnswer(wrong,{id:'mudif',correct:true,modality:profile==='beginner'?'read':'listen',token:'wrong-mode',at:at+120000})).toBe(false);expect(wrong).toEqual(before);
  }
 });
 it('requires a perfect twenty answers, restores a partial trial and prevents duplicate passes',()=>{
  for(const profile of ['beginner','letters','reader'])for(const wrong of [true,false]){
   let o=openingReducer(strong(profile),startOpeningTrial(start));
   for(const [i,id]of spec.words.entries()){if(i===9)o=readBackup(buildBackup({opening:o,oasisJourney:freshOasisJourney()})).data.opening;o=openingReducer(o,answerOpeningTrial({id,correct:!(wrong&&i===0),token:'answer:'+i,at:at+121000}));}
   expect(o.facts.campWelcomePassed).toBe(wrong?undefined:true);expect(o.trial.status).toBe(wrong?'not-yet':'passed');expect(o.trialHistory).toHaveLength(1);expect(openingReducer(o,answerOpeningTrial({id:spec.words.at(-1),correct:true,token:'again',at:at+121000}))).toEqual(o);
  }
 });
 it('opens a built road and return with safe arrivals away from reverse portals',()=>{
  const road=getOpeningMap('camproad'),portal=road.interactions.find(i=>i.id==='camp-welcome-road');expect(portal.requiresMasterPage).toBe('farmland');expect(portal.requires).toEqual(['farmlandMasterPassed']);
  const camp=getOpeningMap(portal.warp.to),back=camp.interactions.find(i=>i.id==='camp-farmland-return');expect(back.warp.to).toBe('camproad');
  for(const [map,w]of [[camp,portal.warp],[road,back.warp]]){expect(openingBlocked(map,w.x,w.y)).toBe(false);expect(map.interactions.some(i=>i.warp&&i.x===w.x&&i.y===w.y)).toBe(false);}
 });
 it('builds every moment in both variants with no attempts, practice, new pages or occupied arrivals',()=>{
  for(const variant of ['rania','munira'])for(const[id,p]of Object.entries(BEDOUIN_WELCOME_DEMO_MOMENTS)){
   const s=bedouinWelcomeDemoMoment(id,variant,360);expect(validateBedouinWelcome(s)).toEqual(s);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(s.readings).toEqual([]);
   const j=freshOasisJourney();j.campWelcome=s;expect(validateOasisJourney(j)).toEqual(j);expect(j.campaign.pages).toEqual([]);const map=getOpeningMap(p.map,{},null,undefined,j);expect(openingBlocked(map,p.position.x,p.position.y)).toBe(false);expect(map.interactions.some(i=>i.warp&&i.x===p.position.x&&i.y===p.position.y)).toBe(false);
  }
 });
 it('makes moment changes inert in normal mode and scopes reset to Camp checks in demo',async()=>{
  for(const mode of [false,true]){
   vi.resetModules();vi.doMock('../../services/playMode.js',()=>({IS_DEMO:mode}));const reducer=(await import('../../store/slices/oasisJourneySlice.js')).default,j=freshOasisJourney();j.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];j.campaign.met=[...j.campaign.pages];
   const changed=reducer(j,{type:'oasisJourney/setDemoBedouinWelcomeMoment',payload:{id:'reported',variant:'munira',minute:360}});expect(changed.campWelcome.reported).toBe(mode);for(const[k,v]of Object.entries(j))if(k!=='campWelcome')expect(changed[k]).toEqual(v);
  }
  let d=demoReducer(undefined,{type:'init'});for(const id of ['campWelcome:trial','campWelcome:word:mudif','harvest:reading','campaign:farmland-page'])d=demoReducer(d,completeDemoCheck(id));d=demoReducer(d,setDemoOpeningFact('campWelcomePassed'));d=demoReducer(d,setDemoOpeningFact('farmlandMasterPassed'));d=demoReducer(d,resetDemoBedouinWelcomeChecks());expect(Object.keys(d.completedChecks)).toEqual(['harvest:reading','campaign:farmland-page']);expect(d.opening.facts).toEqual({farmlandMasterPassed:true});
 });
});
