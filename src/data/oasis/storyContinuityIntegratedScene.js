// Explicit composition with the frozen Palace compiler candidate. This registers nothing in the actual player.
import {palacePlayerCompileCandidate,palacePlayerSourceSpaces} from './palacePlayerIntegrationScene.js';
import {PALACE_PLAYER_MODULES} from './palacePlayerIntegrationRegistry.js';
import {storyContinuityCompile} from './storyContinuityPlaces.js';
let cached;
export function storyContinuityIntegratedScene(){if(cached)return cached;const p=palacePlayerCompileCandidate(),{spaces}=palacePlayerSourceSpaces(),ds=Object.values(PALACE_PLAYER_MODULES);return cached=storyContinuityCompile({base:p.built,extraSpaces:spaces,extraCast:ds.flatMap(d=>d.cast),extraAssets:Object.assign({},...ds.map(d=>({...d.assets,...d.wordAssets})))});}
