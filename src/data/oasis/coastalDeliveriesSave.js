import {freshCoastalDeliveries,validateCoastalDeliveries,applyCoastalDeliveriesEvent} from './coastalDeliveries.js';
import {canonicalCoastalDeliveriesCommand} from './coastalDeliveriesCommands.js';
export const coastalDeliveriesSavedLeaf=(value,{demo=false}={})=>validateCoastalDeliveries(value,{demo});
export function withCoastalDeliveriesLeaf(journey,{demo=false}={}){if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid journey container.');return {...journey,coastalDeliveries:validateCoastalDeliveries(journey.coastalDeliveries,{demo})};}
export function coastalDeliveriesCommandResult(state,event,{demo=false,physical={}}={}){const canonical=canonicalCoastalDeliveriesCommand(state,event,demo,physical);if(!canonical)return null;const next=validateCoastalDeliveries(state.oasisJourney?.coastalDeliveries??freshCoastalDeliveries(),{demo});if(!applyCoastalDeliveriesEvent(next,canonical,{demo}))return null;return validateCoastalDeliveries(next,{demo});}
