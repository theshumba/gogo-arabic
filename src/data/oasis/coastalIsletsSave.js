import {freshCoastalIslets,validateCoastalIslets,applyCoastalIsletsEvent} from './coastalIslets.js';
import {canonicalCoastalIsletsCommand} from './coastalIsletsCommands.js';
export const coastalIsletsSavedLeaf=(value,{demo=false}={})=>validateCoastalIslets(value,{demo});
export function withCoastalIsletsLeaf(journey,{demo=false}={}){if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');return {...journey,coastalIslets:validateCoastalIslets(journey.coastalIslets,{demo})};}
export function coastalIsletsCommandResult(state,event,{demo=false,physical={}}={}){const canonical=canonicalCoastalIsletsCommand(state,event,demo,physical);if(!canonical)return null;const next=validateCoastalIslets(state.oasisJourney?.coastalIslets??freshCoastalIslets(),{demo});if(!applyCoastalIsletsEvent(next,canonical,{demo}))return null;return validateCoastalIslets(next,{demo});}
