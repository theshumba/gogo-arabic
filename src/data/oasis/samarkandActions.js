import {IS_DEMO} from '../../services/playMode.js';
import {canonicalSamarkandPlayerCommand} from './samarkandPlayerCommands.js';
import {samarkandDemoMoment} from './samarkandDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const samarkandCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.samarkand,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalSamarkandPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/samarkandEvent',payload:canonical});return getState().oasisJourney?.samarkand?.revision!==before?.revision;};
export const resetDemoSamarkand=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoSamarkand'});return true;};
export const setDemoSamarkandMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{samarkandDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoSamarkandMoment',payload});return true;};
