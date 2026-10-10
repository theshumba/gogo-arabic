import {freshPalaceGallery,validatePalaceGallery,applyPalaceGalleryEvent} from './palaceGallery.js';
import {canonicalPalaceGalleryCommand} from './palaceGalleryCommands.js';
export const palaceGallerySavedLeaf=(value,{demo=false}={})=>validatePalaceGallery(value,{demo});
export function withPalaceGalleryLeaf(journey,{demo=false}={}){
 if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');
 return {...journey,palaceGallery:validatePalaceGallery(journey.palaceGallery,{demo})};
}
export function palaceGalleryCommandResult(state,event,{demo=false,physical={}}={}){
 const canonical=canonicalPalaceGalleryCommand(state,event,demo,physical);if(!canonical)return null;
 const next=validatePalaceGallery(state.oasisJourney?.palaceGallery??freshPalaceGallery(),{demo});
 if(!applyPalaceGalleryEvent(next,canonical,{demo}))return null;
 return validatePalaceGallery(next,{demo});
}
// The parent applies these copies only to its separate demo journey/opening store.
export function palaceGalleryDemoResetCopies(journey,opening,{demo=false}={}){
 if(!demo)return null;
 const facts={...opening.facts};delete facts.palaceGalleryReady;delete facts.palaceGalleryPassed;
 return {journey:{...journey,palaceGallery:freshPalaceGallery()},opening:{...opening,facts,...(opening.trial?.district==='palace_gallery'?{trial:null}:{}),...(Array.isArray(opening.trialHistory)?{trialHistory:opening.trialHistory.filter(t=>t.district!=='palace_gallery')}:{})}};
}
