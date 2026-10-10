import {freshCoastalTravel,validateCoastalTravel,applyCoastalTravelEvent} from './coastalTravel.js';
import {canonicalCoastalTravelCommand} from './coastalTravelCommands.js';
export const coastalTravelSavedLeaf=(value,{demo=false}={})=>validateCoastalTravel(value,{demo});
export function withCoastalTravelLeaf(journey,{demo=false}={}){if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');return {...journey,coastalTravel:validateCoastalTravel(journey.coastalTravel,{demo})};}
export function coastalTravelCommandResult(state,event,{demo=false,physical={}}={}){const canonical=canonicalCoastalTravelCommand(state,event,demo,physical);if(!canonical)return null;const next=validateCoastalTravel(state.oasisJourney?.coastalTravel??freshCoastalTravel(),{demo});if(!applyCoastalTravelEvent(next,canonical,{demo}))return null;return validateCoastalTravel(next,{demo});}
