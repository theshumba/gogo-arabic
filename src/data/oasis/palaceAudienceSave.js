import {freshPalaceAudience,validatePalaceAudience,applyPalaceAudienceEvent} from './palaceAudience.js';
import {canonicalPalaceAudienceCommand} from './palaceAudienceCommands.js';
export const palaceAudienceSavedLeaf=(value,{demo=false}={})=>validatePalaceAudience(value,{demo});
export function withPalaceAudienceLeaf(journey,{demo=false}={}){
 if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');
 return {...journey,palaceAudience:validatePalaceAudience(journey.palaceAudience,{demo})};
}
export function palaceAudienceCommandResult(state,event,{demo=false,physical={}}={}){
 const canonical=canonicalPalaceAudienceCommand(state,event,demo,physical);if(!canonical)return null;
 const next=validatePalaceAudience(state.oasisJourney?.palaceAudience??freshPalaceAudience(),{demo});
 if(!applyPalaceAudienceEvent(next,canonical,{demo}))return null;
 return validatePalaceAudience(next,{demo});
}
// The parent applies these copies only to its separate demo journey/opening store.
export function palaceAudienceDemoResetCopies(journey,opening,{demo=false}={}){
 if(!demo)return null;
 const facts={...opening.facts};delete facts.palaceAudienceReady;delete facts.palaceAudiencePassed;
 return {journey:{...journey,palaceAudience:freshPalaceAudience()},opening:{...opening,facts,...(opening.trial?.district==='palace_audience'?{trial:null}:{}),...(Array.isArray(opening.trialHistory)?{trialHistory:opening.trialHistory.filter(t=>t.district!=='palace_audience')}:{})}};
}
