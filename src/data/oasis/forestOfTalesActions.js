import {IS_DEMO} from '../../services/playMode.js';
import {canonicalForestOfTalesPlayerCommand} from './forestOfTalesPlayerCommands.js';
import {forestOfTalesDemoMoment} from './forestOfTalesDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const forestOfTalesCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.forestOfTales,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalForestOfTalesPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/forestOfTalesEvent',payload:canonical});return getState().oasisJourney?.forestOfTales?.revision!==before?.revision;};
export const resetDemoForestOfTales=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoForestOfTales'});return true;};
export const setDemoForestOfTalesMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{forestOfTalesDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoForestOfTalesMoment',payload});return true;};
