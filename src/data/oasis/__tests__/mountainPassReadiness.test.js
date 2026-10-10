import {describe,it,expect} from 'vitest';
import {mountainPassReadiness,MOUNTAIN_PASS_TRIAL} from '../mountainPassReadiness.js';
import {mountainPassDemoMoment} from '../mountainPassDemo.js';
import {MOUNTAIN_PASS_CORE} from '../mountainPassCurriculum.js';
import {createEmptyCard,State} from 'ts-fsrs';
const at=1700000000000;
function fixture(profile='reader'){
 const modality=profile==='beginner'?'listen':'read',record={taughtAt:at-120000,delayedRecallAt:at-30000,lastCorrect:true,card:{...createEmptyCard(new Date(at-120000)),reps:1,stability:10,state:State.Review,last_review:new Date(at-30000).toISOString()}};
 return {opening:{profile,words:Object.fromEntries(MOUNTAIN_PASS_CORE.map(id=>[id,{taughtAt:at-120000,primary:modality,modalities:{[modality]:structuredClone(record)}}])),facts:Object.fromEntries(['mountainShelterPassed','mountainWeatherPassed','mountainHearthPassed','mountainHealerPassed','mountainArrivalPassed','campMasterPassed'].map(k=>[k,true]))},oasisJourney:{campaign:{pages:['bedouin_camp']},mountainWeather:{variant:'east-wet'},mountainShelter:{variant:'sami-quiet',reported:true,work:{reported:true}},mountainPass:mountainPassDemoMoment('remembered')}};
}
describe('Unregistered departure readiness keeps the current normal trial rule',()=>{
 it('uses twenty words, 97% strength and the actual Shelter/Departure ready facts',()=>{expect(MOUNTAIN_PASS_TRIAL.words).toHaveLength(20);expect(MOUNTAIN_PASS_TRIAL.strong).toBe(.97);expect(MOUNTAIN_PASS_TRIAL.requires).toEqual(['mountainShelterPassed','mountainPassReady']);});
 it('mere taught or assisted records cannot unlock the trial',()=>{const r=fixture();for(const w of Object.values(r.opening.words)){w.modalities.read={taughtAt:at-120000,assisted:2,card:{reps:1,stability:10,last_review:new Date(at).toISOString()}};}expect(mountainPassReadiness(r,at)).toMatchObject({taught:20,strong:0,storyReady:true,ready:false});});
 it('requires the practised modality, a retained correction, all four readings and actual earlier context',()=>{
  for(const mutate of [r=>r.opening.words.tansiq.modalities={},r=>r.oasisJourney.mountainPass.readings.pop(),r=>r.oasisJourney.mountainPass.corrected=false,r=>r.oasisJourney.mountainWeather.variant='west-wet',r=>r.oasisJourney.mountainShelter.work.reported=false]){const r=fixture();mutate(r);expect(mountainPassReadiness(r,at).ready).toBe(false);}
 });
 it('twenty independently recalled fixtures can become ready in each profile, while nineteen cannot meet 97%',()=>{
  for(const profile of ['reader','letters','beginner']){const r=fixture(profile),modality=profile==='beginner'?'listen':'read';expect(mountainPassReadiness(r,at)).toMatchObject({strong:20,storyReady:true,ready:true});r.opening.words.tansiq.modalities[modality].delayedRecallAt=null;expect(mountainPassReadiness(r,at)).toMatchObject({strong:19,ready:false});}
 });
});
