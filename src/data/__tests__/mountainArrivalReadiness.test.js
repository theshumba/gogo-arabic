import {describe,it,expect} from 'vitest';
import {freshOpeningLearning,applyOpeningAnswer} from '../opening/learning.js';
import {MOUNTAIN_ARRIVAL_TRIAL,mountainArrivalStoryReady,mountainArrivalReadiness} from '../oasis/mountainArrivalReadiness.js';
import {mountainArrivalDemoMoment} from '../oasis/mountainArrivalDemo.js';
import {MOUNTAIN_ARRIVAL_DISTRICT} from '../oasis/mountainArrivalCurriculum.js';
const at=1700000000000;
const taught=profile=>{const o=freshOpeningLearning(),mode=profile==='beginner'?'listen':'read';o.profile=profile;o.facts={campMasterPassed:true};o.words=Object.fromEntries(MOUNTAIN_ARRIVAL_DISTRICT.words.map(id=>[id,{taughtAt:at,primary:mode,modalities:{[mode]:{taughtAt:at,assisted:0,independent:0}}}]));return o;};
const state=profile=>({opening:taught(profile),oasisJourney:{mountainArrival:mountainArrivalDemoMoment('personal','heat'),campaign:{pages:['bedouin_camp']}}});
const recall=(o,assisted=false,offset=120000)=>{for(const id of MOUNTAIN_ARRIVAL_DISTRICT.words)expect(applyOpeningAnswer(o,{id,modality:o.words[id].primary,correct:true,assisted,token:'source-recall:'+id,at:at+offset})).toBe(true);};
describe('Mountain Arrival unregistered source trial contract',()=>{
 it('requires twenty unique words, 97 percent strength and the Camp/report prerequisites',()=>{
  expect(MOUNTAIN_ARRIVAL_TRIAL.words).toHaveLength(20);expect(new Set(MOUNTAIN_ARRIVAL_TRIAL.words).size).toBe(20);expect(MOUNTAIN_ARRIVAL_TRIAL.strong).toBe(.97);expect(MOUNTAIN_ARRIVAL_TRIAL.requires).toEqual(['campMasterPassed','mountainArrivalReady']);
  expect(mountainArrivalReadiness({}).ready).toBe(false);
 });
 for(const profile of ['beginner','letters','reader'])it(profile+' requires all taught words and delayed independent recall in each practised modality',()=>{
  const s=state(profile);expect(mountainArrivalReadiness(s,at+120000).ready).toBe(false);recall(s.opening);expect(mountainArrivalReadiness(s,at+120000)).toMatchObject({total:20,taught:20,strong:20,storyReady:true,ready:true});
  const missing=structuredClone(s);delete missing.opening.words.qadam;expect(mountainArrivalReadiness(missing,at+120000).ready).toBe(false);
  const weak=structuredClone(s);delete weak.opening.words.qadam.modalities[weak.opening.words.qadam.primary].delayedRecallAt;expect(mountainArrivalReadiness(weak,at+120000)).toMatchObject({strong:19,ready:false});
  const assisted=state(profile);recall(assisted.opening,true);expect(mountainArrivalReadiness(assisted,at+120000).ready).toBe(false);
  const immediate=state(profile);recall(immediate.opening,false,1000);expect(mountainArrivalReadiness(immediate,at+1000).ready).toBe(false);
  const wrong=state(profile),mode=profile==='beginner'?'read':'listen';for(const id of MOUNTAIN_ARRIVAL_TRIAL.words)expect(applyOpeningAnswer(wrong.opening,{id,modality:mode,correct:true,token:'wrong:'+id,at:at+120000})).toBe(false);expect(mountainArrivalReadiness(wrong,at+120000).ready).toBe(false);
 });
 it('keeps Camp page, coherent rest/report and all four remembered readings necessary',()=>{
  const original=state('reader');recall(original.opening);
  for(const change of [s=>s.opening.facts.campMasterPassed=false,s=>s.oasisJourney.campaign.pages=[],s=>s.oasisJourney.mountainArrival.readings.pop(),s=>s.oasisJourney.mountainArrival.work.reported=false,s=>s.oasisJourney.mountainArrival.weather='fog',s=>s.oasisJourney.mountainArrival.reported=false,s=>s.oasisJourney.mountainArrival.restConfirmed=false]){const s=structuredClone(original);change(s);const before=structuredClone(s);expect(mountainArrivalReadiness(s,at+120000).ready).toBe(false);expect(s).toEqual(before);}
  expect(mountainArrivalStoryReady(undefined)).toBe(false);expect(mountainArrivalStoryReady(mountainArrivalDemoMoment('remembered','cold'))).toBe(false);
 });
});
