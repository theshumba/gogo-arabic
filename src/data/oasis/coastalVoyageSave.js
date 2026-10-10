import {freshCoastalVoyage,validateCoastalVoyage,applyCoastalVoyageEvent} from './coastalVoyage.js';
import {canonicalCoastalVoyageCommand} from './coastalVoyageCommands.js';
export const coastalVoyageSavedLeaf=(value,{demo=false}={})=>validateCoastalVoyage(value,{demo});
export function withCoastalVoyageLeaf(journey,{demo=false}={}){if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');return {...journey,coastalVoyage:validateCoastalVoyage(journey.coastalVoyage,{demo})};}
export function coastalVoyageCommandResult(state,event,{demo=false,physical={}}={}){const canonical=canonicalCoastalVoyageCommand(state,event,demo,physical);if(!canonical)return null;const next=validateCoastalVoyage(state.oasisJourney?.coastalVoyage??freshCoastalVoyage(),{demo});if(!applyCoastalVoyageEvent(next,canonical,{demo}))return null;return validateCoastalVoyage(next,{demo});}
