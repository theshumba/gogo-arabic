import {MOUNTAIN_SCHOLAR_MAP,MOUNTAIN_SCHOLAR_FOLIO} from './mountainScholarPlaces.js';
export function projectMountainScholarMap(map,facts={},campaign={}){
 if(map?.id!==MOUNTAIN_SCHOLAR_MAP)return map;
 const asset=facts.mountainMasterPassed===true||campaign.pages?.includes('mountain_village')?'mountain-scholar-folio-open':'mountain-scholar-folio-closed';
 return {...map,sprites:map.sprites.map(p=>p.objectId===MOUNTAIN_SCHOLAR_FOLIO?{...p,asset}:p)};
}
