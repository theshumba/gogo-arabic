import {freshCoastalArrival,validateCoastalArrival,applyCoastalArrivalEvent} from './coastalArrival.js';
import {canonicalCoastalArrivalCommand} from './coastalArrivalCommands.js';
// Proposed additive root leaf adapter. It never mutates an imported backup or any earlier leaf.
export function coastalArrivalSavedLeaf(value,{demo=false}={}){return validateCoastalArrival(value,{demo});}
export function withCoastalArrivalLeaf(journey,{demo=false}={}){
 if(!journey||typeof journey!=='object'||Array.isArray(journey))throw new Error('Invalid journey container.');
 return {...journey,coastalArrival:validateCoastalArrival(journey.coastalArrival,{demo})};
}
// Parent thunk must call this at the actual current player pose, then atomically dispatch only this leaf.
export function coastalArrivalCommandResult(state,event,{demo=false,physical={}}={}){
 const canonical=canonicalCoastalArrivalCommand(state,event,demo,physical);if(!canonical)return null;
 const next=validateCoastalArrival(state.oasisJourney?.coastalArrival??freshCoastalArrival(),{demo});
 if(!applyCoastalArrivalEvent(next,canonical,{demo}))return null;
 return validateCoastalArrival(next,{demo});
}
