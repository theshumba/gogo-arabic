// Parent invokes only after Boatyard and Travel are genuinely registered.
import {coastalTravelPlacementCandidate} from './coastalTravelConnection.js';
import {coastalTravelLiveProjectionKey} from './coastalTravelProjection.js';
import {COASTAL_TRAVEL_ART} from './coastalTravelArt.js';
import {COASTAL_TRAVEL_WORD_ART} from './coastalTravelTeaching.js';
import {COASTAL_TRAVEL_IDS} from './coastalTravelPlaces.js';
export const COASTAL_TRAVEL_PRELOAD_KEYS=[...Object.keys(COASTAL_TRAVEL_ART),...Object.keys(COASTAL_TRAVEL_WORD_ART),...Object.keys(COASTAL_TRAVEL_IDS).map(id=>'ground-'+id)];
export function coastalTravelSceneProjection(work,compile,base,textures){for(const id of COASTAL_TRAVEL_PRELOAD_KEYS)if(!textures?.exists?.(id))throw Error('Preload the exact original Travel texture '+id);return {key:coastalTravelLiveProjectionKey(work),placements:coastalTravelPlacementCandidate(compile,base,work),held:null};}
