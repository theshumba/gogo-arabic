import {describe,it,expect,vi} from 'vitest';
import {configureStore} from '@reduxjs/toolkit';
vi.mock('../playMode.js',()=>({IS_DEMO:true}));
import opening from '../../store/slices/openingSlice.js';
import oasisJourney,{farmWorkshopsCommand,resetDemoFarmWorkshops} from '../../store/slices/oasisJourneySlice.js';
import demo,{completeDemoCheck,setDemoOpeningFact,resetDemoFarmWorkshopsChecks} from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';

describe('isolated Workshop demo consequences',()=>{
 it('skips, reveals and resets only Workshop work and demo checks without changing normal evidence',()=>{
  const normal=freshOpeningLearning();normal.profile='reader';normal.facts.animalCarePassed=true;normal.words.qamh={taughtAt:123,independent:1};
  const journey=freshOasisJourney();journey.campaign.pages=['desert_marketplace'];journey.animalCare.personal='care';
  const st=configureStore({reducer:{opening,oasisJourney,demo},preloadedState:{opening:normal,oasisJourney:journey}}),before=structuredClone(st.getState());
  for(const id of ['mill','joinery-plan','work','reading']){st.dispatch(farmWorkshopsCommand({type:'skip',id}));st.dispatch(completeDemoCheck('farmWorkshops:'+id));}
  expect(st.getState().oasisJourney.farmWorkshops).toMatchObject({reported:true,phase:'reported',readings:expect.any(Array),attempts:[],practised:[]});
  expect(st.getState().oasisJourney.farmWorkshops.readings).toHaveLength(4);expect(st.getState().opening).toEqual(before.opening);
  st.dispatch(setDemoOpeningFact('farmWorkshopsPassed'));st.dispatch(setDemoOpeningFact('animalCarePassed'));st.dispatch(completeDemoCheck('animalCare:trial'));st.dispatch(completeDemoCheck('reading:kept'));
  st.dispatch(resetDemoFarmWorkshops());st.dispatch(resetDemoFarmWorkshopsChecks());
  expect(st.getState().oasisJourney.farmWorkshops).toEqual(before.oasisJourney.farmWorkshops);expect(st.getState().demo.opening.facts).toEqual({animalCarePassed:true});
  expect(Object.keys(st.getState().demo.completedChecks)).toEqual(['animalCare:trial','reading:kept']);
  for(const [key,value]of Object.entries(before.oasisJourney))if(key!=='farmWorkshops')expect(st.getState().oasisJourney[key]).toEqual(value);
  expect(st.getState().opening).toEqual(before.opening);
 });
});
