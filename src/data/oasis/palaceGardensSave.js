import {freshPalaceGardens,validatePalaceGardens,applyPalaceGardensEvent} from './palaceGardens.js';
import {canonicalPalaceGardensCommand} from './palaceGardensCommands.js';
export const palaceGardensSavedLeaf=(value,{demo=false}={})=>validatePalaceGardens(value,{demo});
export function withPalaceGardensLeaf(journey,{demo=false}={}){
 if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');
 return {...journey,palaceGardens:validatePalaceGardens(journey.palaceGardens,{demo})};
}
export function palaceGardensCommandResult(state,event,{demo=false,physical={}}={}){
 const canonical=canonicalPalaceGardensCommand(state,event,demo,physical);if(!canonical)return null;
 const next=validatePalaceGardens(state.oasisJourney?.palaceGardens??freshPalaceGardens(),{demo});
 if(!applyPalaceGardensEvent(next,canonical,{demo}))return null;
 return validatePalaceGardens(next,{demo});
}
// The parent applies these copies only to its separate demo journey/opening store.
export function palaceGardensDemoResetCopies(journey,opening,{demo=false}={}){
 if(!demo)return null;
 const facts={...opening.facts};delete facts.palaceGardensReady;delete facts.palaceGardensPassed;
 return {journey:{...journey,palaceGardens:freshPalaceGardens()},opening:{...opening,facts,...(opening.trial?.district==='palace_gardens'?{trial:null}:{}),...(Array.isArray(opening.trialHistory)?{trialHistory:opening.trialHistory.filter(t=>t.district!=='palace_gardens')}:{})}};
}
