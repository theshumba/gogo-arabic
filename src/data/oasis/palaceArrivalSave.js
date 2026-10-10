import {freshPalaceArrival,validatePalaceArrival,applyPalaceArrivalEvent} from './palaceArrival.js';
import {canonicalPalaceArrivalCommand} from './palaceArrivalCommands.js';
export const palaceArrivalSavedLeaf=(value,{demo=false}={})=>validatePalaceArrival(value,{demo});
export function withPalaceArrivalLeaf(journey,{demo=false}={}){
 if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');
 return {...journey,palaceArrival:validatePalaceArrival(journey.palaceArrival,{demo})};
}
export function palaceArrivalCommandResult(state,event,{demo=false,physical={}}={}){
 const canonical=canonicalPalaceArrivalCommand(state,event,demo,physical);if(!canonical)return null;
 const next=validatePalaceArrival(state.oasisJourney?.palaceArrival??freshPalaceArrival(),{demo});
 if(!applyPalaceArrivalEvent(next,canonical,{demo}))return null;
 return validatePalaceArrival(next,{demo});
}
// The parent applies these copies only to its separate demo journey/opening store.
export function palaceArrivalDemoResetCopies(journey,opening,{demo=false}={}){
 if(!demo)return null;
 const facts={...opening.facts};delete facts.palaceArrivalReady;delete facts.palaceArrivalPassed;
 return {journey:{...journey,palaceArrival:freshPalaceArrival()},opening:{...opening,facts,...(opening.trial?.district==='palace_arrival'?{trial:null}:{}),...(Array.isArray(opening.trialHistory)?{trialHistory:opening.trialHistory.filter(t=>t.district!=='palace_arrival')}:{})}};
}
