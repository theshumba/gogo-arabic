import {IS_DEMO} from '../../services/playMode.js';
import {startOpeningTrial} from '../../store/slices/openingSlice.js';
import {canonicalMountainScholarCommand,canonicalMountainScholarRecapCommand,canonicalMountainScholarTrialStart} from './mountainScholarCommands.js';
import {MOUNTAIN_SCHOLAR_WORLD} from './mountainScholarCurriculum.js';

// Shared reducers/registrations remain unapplied. These actions fail closed until connected.
export const mountainScholarCommand=(event,physical)=>(dispatch,getState)=>{
 const s=getState();
 if(['meet','page'].includes(event?.type)){
  const e=canonicalMountainScholarCommand(s,{...event,world:MOUNTAIN_SCHOLAR_WORLD},IS_DEMO,physical);if(!e)return;
  dispatch({type:'oasisJourney/campaignEvent',payload:e});
  if(e.type==='meet')dispatch({type:'oasisJourney/mountainScholarEvent',payload:{type:'meet'}});
  return;
 }
 const e=canonicalMountainScholarRecapCommand(s,event,IS_DEMO,physical);
 if(e)dispatch({type:'oasisJourney/mountainScholarEvent',payload:e});
};
export const startMountainScholarTrial=payload=>(dispatch,getState)=>{
 const e=canonicalMountainScholarTrialStart(getState(),payload,IS_DEMO);
 if(e)dispatch(startOpeningTrial(e));
};
export const resetDemoMountainScholar=()=>dispatch=>{
 if(!IS_DEMO)return;
 dispatch({type:'oasisJourney/resetDemoMountainScholar'});
 dispatch({type:'demo/resetDemoMountainScholarChecks'});
};
