import {IS_DEMO} from '../../services/playMode.js';
import {canonicalDamascusPlayerCommand} from './damascusPlayerCommands.js';
import {damascusDemoMoment} from './damascusDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const damascusCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.damascus,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalDamascusPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/damascusEvent',payload:canonical});return getState().oasisJourney?.damascus?.revision!==before?.revision;};
export const resetDemoDamascus=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoDamascus'});return true;};
export const setDemoDamascusMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{damascusDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoDamascusMoment',payload});return true;};
