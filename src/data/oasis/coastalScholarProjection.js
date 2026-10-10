import {COASTAL_SCHOLAR_SPACES,COASTAL_SCHOLAR_MAP,COASTAL_SCHOLAR_FOLIO} from './coastalScholarPlaces.js';
import {validateCoastalScholar} from './coastalScholar.js';
export function projectCoastalScholarSpace(map,value,options={}){if(map!==COASTAL_SCHOLAR_MAP)return null;const s=validateCoastalScholar(value,options),source=COASTAL_SCHOLAR_SPACES[map];return {...source,objects:source.objects.map(o=>o.id===COASTAL_SCHOLAR_FOLIO?{...o,asset:'coastalScholar-folio-'+(s.pageVisited?'open':'closed')}:o),people:source.people.map(p=>({...p}))};}
