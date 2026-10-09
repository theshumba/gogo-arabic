import {describe,it,expect} from 'vitest';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {freshOpeningLearning} from '../opening/learning.js';
import {freshBedouinDeparture} from '../oasis/bedouinDeparture.js';
import {bedouinDepartureDemoMoment,BEDOUIN_DEPARTURE_DEMO_MOMENTS} from '../oasis/bedouinDepartureDemo.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';
const old=()=>{const j=freshOasisJourney();delete j.campDeparture;j.campStars.rested=true;return j;};
describe('Departure additive parent save and real Stars predecessors',()=>{
 it('adds only the absent leaf and leaves the original save untouched',()=>{
  const previous=old(),before=structuredClone(previous),loaded=validateOasisJourney(previous);expect(previous).toEqual(before);expect(loaded.campDeparture).toEqual(freshBedouinDeparture());for(const[k,v]of Object.entries(previous))expect(loaded[k]).toEqual(v);
 });
 it('round-trips all 56 explicit source chapter fixtures through public backups',()=>{
  for(const order of ['blue','green'])for(const last of ['hill','valley'])for(const id of Object.keys(BEDOUIN_DEPARTURE_DEMO_MOMENTS)){
   const state={player:{name:'Departure source fixture'},stats:{totalPlayTime:0},opening:freshOpeningLearning(),oasisJourney:{...old(),campDeparture:bedouinDepartureDemoMoment(id,order,last,400)}};expect(readBackup(buildBackup(state)).data).toEqual(state);
  }
 });
 for(const profile of ['reader','letters','beginner'])it('preserves the '+profile+' opening record while adding the missing source leaf',()=>{
  const opening={...freshOpeningLearning(),profile,facts:{campStarsPassed:true},words:{bayt:{heardAt:1,taughtAt:2,primary:'listen',modalities:{listen:{taughtAt:2,assisted:3,independent:4}}}},letters:{ba:{heardAt:1}},trialHistory:[]};
  const prior={opening,oasisJourney:old()},before=structuredClone(prior),loaded=readBackup(buildBackup(prior)).data;expect(prior).toEqual(before);expect(loaded.opening).toEqual(opening);expect(loaded.oasisJourney.campDeparture).toEqual(freshBedouinDeparture());for(const[k,v]of Object.entries(prior.oasisJourney))expect(loaded.oasisJourney[k]).toEqual(v);
 });
 it('refuses corrupt work, time and demo evidence before changing any prior save',()=>{
  const prior={opening:freshOpeningLearning(),oasisJourney:{...old(),campDeparture:bedouinDepartureDemoMoment('personal','green','hill',400)}};
  for(const damage of [s=>s.departureTime='morning',s=>s.work.companion.x=999,s=>s.work.loads.green='source',s=>s.councilReported=false,s=>s.readings.push('not-authored')]){
   const state=structuredClone(prior);damage(state.oasisJourney.campDeparture);expect(()=>readBackup(buildBackup(state))).toThrow(/invalid/);expect(prior.oasisJourney.campDeparture.departureTime).toBe('evening');
  }
 });
});
