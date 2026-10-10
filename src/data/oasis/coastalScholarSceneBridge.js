import{COASTAL_SCHOLAR_ART,COASTAL_SCHOLAR_MAP}from'./coastalScholarPlaces.js';import{projectCoastalScholarSpace}from'./coastalScholarProjection.js';
// Includes unplaced dynamic open folio so a restored earned page cannot skip preload.
export const COASTAL_SCHOLAR_PRELOAD_KEYS=[...Object.keys(COASTAL_SCHOLAR_ART),'ground-'+COASTAL_SCHOLAR_MAP];
export function coastalScholarSceneProjection(leaf,textures,options={}){for(const key of COASTAL_SCHOLAR_PRELOAD_KEYS)if(!textures?.exists?.('opening:'+key))throw Error('Preload the exact Coastal scholar texture '+key);return projectCoastalScholarSpace(COASTAL_SCHOLAR_MAP,leaf,options);}
