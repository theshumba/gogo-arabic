import {freshCoastalBoatyard,validateCoastalBoatyard,applyCoastalBoatyardEvent} from './coastalBoatyard.js';
import {canonicalCoastalBoatyardCommand} from './coastalBoatyardCommands.js';
export const coastalBoatyardSavedLeaf=(value,{demo=false}={})=>validateCoastalBoatyard(value,{demo});
export function withCoastalBoatyardLeaf(journey,{demo=false}={}){if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');return {...journey,coastalBoatyard:validateCoastalBoatyard(journey.coastalBoatyard,{demo})};}
export function coastalBoatyardCommandResult(state,event,{demo=false,physical={}}={}){
 const canonical=canonicalCoastalBoatyardCommand(state,event,demo,physical);if(!canonical)return null;
 const next=validateCoastalBoatyard(state.oasisJourney?.coastalBoatyard??freshCoastalBoatyard(),{demo});
 if(!applyCoastalBoatyardEvent(next,canonical,{demo}))return null;
 return validateCoastalBoatyard(next,{demo});
}
