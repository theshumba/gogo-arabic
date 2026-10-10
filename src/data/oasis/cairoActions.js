import {IS_DEMO} from '../../services/playMode.js';
import {canonicalCairoPlayerCommand} from './cairoPlayerCommands.js';
import {cairoDemoMoment} from './cairoDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const cairoCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.cairo,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalCairoPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/cairoEvent',payload:canonical});return getState().oasisJourney?.cairo?.revision!==before?.revision;};
export const resetDemoCairo=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoCairo'});return true;};
export const setDemoCairoMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{cairoDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoCairoMoment',payload});return true;};
