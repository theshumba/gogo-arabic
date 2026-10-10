// Parent invokes only after Travel and Islets are genuinely registered.
import {coastalIsletsPlacementCandidate} from './coastalIsletsConnection.js';
import {coastalIsletsLiveProjectionKey} from './coastalIsletsProjection.js';
import {COASTAL_ISLETS_ART} from './coastalIsletsArt.js';
import {COASTAL_ISLETS_WORD_ART} from './coastalIsletsTeaching.js';
import {COASTAL_ISLETS_IDS} from './coastalIsletsPlaces.js';
export const COASTAL_ISLETS_PRELOAD_KEYS=[...Object.keys(COASTAL_ISLETS_ART),...Object.keys(COASTAL_ISLETS_WORD_ART),...Object.keys(COASTAL_ISLETS_IDS).map(id=>'ground-'+id)];
export function coastalIsletsSceneProjection(work,compile,base,textures){for(const id of COASTAL_ISLETS_PRELOAD_KEYS)if(!textures?.exists?.(id))throw Error('Preload the exact original Islets texture '+id);return {key:coastalIsletsLiveProjectionKey(work),placements:coastalIsletsPlacementCandidate(compile,base,work),held:null};}
