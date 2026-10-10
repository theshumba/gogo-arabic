import {describe,it,expect} from 'vitest';
import {configureStore} from '@reduxjs/toolkit';
import journeyReducer,{startMountainArrivalTrial} from '../oasisJourneySlice.js';
import openingReducer from '../openingSlice.js';
import {freshOpeningLearning,applyOpeningAnswer} from '../../../data/opening/learning.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {mountainArrivalDemoMoment} from '../../../data/oasis/mountainArrivalDemo.js';
import {MOUNTAIN_ARRIVAL_DISTRICT} from '../../../data/oasis/mountainArrivalCurriculum.js';
const at=1700000000000;
function ready(){
 const opening=freshOpeningLearning(),oasisJourney=freshOasisJourney();
 Object.assign(opening,{profile:'reader',map:'ridgeguidehouse',position:{x:12,y:10,dir:'right'},facts:{delivered:true,campMasterPassed:true,mountainArrivalReady:true}});
 for(const id of MOUNTAIN_ARRIVAL_DISTRICT.words){opening.words[id]={taughtAt:at,primary:'read',modalities:{read:{taughtAt:at,assisted:0,independent:0}}};applyOpeningAnswer(opening,{id,modality:'read',correct:true,at:at+120000,token:'trial-fixture:'+id});}
 oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];oasisJourney.campaign.met=[...oasisJourney.campaign.pages];oasisJourney.mountainArrival=mountainArrivalDemoMoment('personal','heat');return {opening,oasisJourney};
}
const begin=s=>{const store=configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer},preloadedState:s});store.dispatch(startMountainArrivalTrial({district:'mountainArrival',words:[...MOUNTAIN_ARRIVAL_DISTRICT.words],token:'normal-arrival-trial',at:at+120000,calm:true}));return store.getState();};
describe('Normal Arrival trial start',()=>{
 it('starts only after the coherent story, all readings, fifth page and delayed modality practice',()=>{
  const s=ready(),after=begin(s);expect(after.opening.trial).toMatchObject({district:'mountainArrival',status:'active',index:0});expect(after.oasisJourney).toEqual(s.oasisJourney);expect(after.opening.words).toEqual(s.opening.words);
  for(const damage of [s=>s.oasisJourney.campaign.pages.pop(),s=>s.oasisJourney.mountainArrival.readings.pop(),s=>s.oasisJourney.mountainArrival.work.reported=false,s=>s.opening.facts.campMasterPassed=false,s=>delete s.opening.words.qadam.modalities.read.delayedRecallAt,s=>s.opening.words.qadam.primary='listen',s=>s.opening.map='ridgeentry',s=>s.opening.position.x=4]){const bad=ready();damage(bad);expect(begin(bad)).toEqual(bad);}
 });
});
