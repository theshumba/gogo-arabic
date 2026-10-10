import {freshPalaceCouncil,validatePalaceCouncil,applyPalaceCouncilEvent} from './palaceCouncil.js';
import {canonicalPalaceCouncilCommand} from './palaceCouncilCommands.js';
export const palaceCouncilSavedLeaf=(value,{demo=false}={})=>validatePalaceCouncil(value,{demo});
export function withPalaceCouncilLeaf(journey,{demo=false}={}){
 if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');
 return {...journey,palaceCouncil:validatePalaceCouncil(journey.palaceCouncil,{demo})};
}
export function palaceCouncilCommandResult(state,event,{demo=false,physical={}}={}){
 const canonical=canonicalPalaceCouncilCommand(state,event,demo,physical);if(!canonical)return null;
 const next=validatePalaceCouncil(state.oasisJourney?.palaceCouncil??freshPalaceCouncil(),{demo});
 if(!applyPalaceCouncilEvent(next,canonical,{demo}))return null;
 return validatePalaceCouncil(next,{demo});
}
// The parent applies these copies only to its separate demo journey/opening store.
export function palaceCouncilDemoResetCopies(journey,opening,{demo=false}={}){
 if(!demo)return null;
 const facts={...opening.facts};delete facts.palaceCouncilReady;delete facts.palaceCouncilPassed;
 return {journey:{...journey,palaceCouncil:freshPalaceCouncil()},opening:{...opening,facts,...(opening.trial?.district==='palace_council'?{trial:null}:{}),...(Array.isArray(opening.trialHistory)?{trialHistory:opening.trialHistory.filter(t=>t.district!=='palace_council')}:{})}};
}
