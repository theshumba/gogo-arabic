import {freshPalaceChancery,validatePalaceChancery,applyPalaceChanceryEvent} from './palaceChancery.js';
import {canonicalPalaceChanceryCommand} from './palaceChanceryCommands.js';
export const palaceChancerySavedLeaf=(value,{demo=false}={})=>validatePalaceChancery(value,{demo});
export function withPalaceChanceryLeaf(journey,{demo=false}={}){
 if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');
 return {...journey,palaceChancery:validatePalaceChancery(journey.palaceChancery,{demo})};
}
export function palaceChanceryCommandResult(state,event,{demo=false,physical={}}={}){
 const canonical=canonicalPalaceChanceryCommand(state,event,demo,physical);if(!canonical)return null;
 const next=validatePalaceChancery(state.oasisJourney?.palaceChancery??freshPalaceChancery(),{demo});
 if(!applyPalaceChanceryEvent(next,canonical,{demo}))return null;
 return validatePalaceChancery(next,{demo});
}
// The parent applies these copies only to its separate demo journey/opening store.
export function palaceChanceryDemoResetCopies(journey,opening,{demo=false}={}){
 if(!demo)return null;
 const facts={...opening.facts};delete facts.palaceChanceryReady;delete facts.palaceChanceryPassed;
 return {journey:{...journey,palaceChancery:freshPalaceChancery()},opening:{...opening,facts,...(opening.trial?.district==='palace_chancery'?{trial:null}:{}),...(Array.isArray(opening.trialHistory)?{trialHistory:opening.trialHistory.filter(t=>t.district!=='palace_chancery')}:{})}};
}
