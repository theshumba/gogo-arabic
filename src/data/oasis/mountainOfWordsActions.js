import {IS_DEMO} from '../../services/playMode.js';
import {canonicalMountainOfWordsPlayerCommand} from './mountainOfWordsPlayerCommands.js';
import {mountainOfWordsDemoMoment} from './mountainOfWordsDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const mountainOfWordsCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.mountainOfWords,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalMountainOfWordsPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/mountainOfWordsEvent',payload:canonical});return getState().oasisJourney?.mountainOfWords?.revision!==before?.revision;};
export const resetDemoMountainOfWords=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoMountainOfWords'});return true;};
export const setDemoMountainOfWordsMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{mountainOfWordsDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoMountainOfWordsMoment',payload});return true;};
