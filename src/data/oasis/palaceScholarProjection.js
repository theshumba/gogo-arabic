import{PALACE_SCHOLAR_MAP,PALACE_SCHOLAR_FOLIO}from'./palaceScholarPlaces.js';
export function projectPalaceScholarMap(map,{passed=false,collected=false}={}){if(map?.id!==PALACE_SCHOLAR_MAP)return map;const asset=passed||collected?'palaceScholar-folio-open':'palaceScholar-folio-closed';return{...map,sprites:map.sprites.map(s=>s.objectId===PALACE_SCHOLAR_FOLIO?{...s,asset}:s)};}
