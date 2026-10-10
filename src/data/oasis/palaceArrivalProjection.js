import {PALACE_ARRIVAL_SPACES} from './palaceArrivalPlaces.js';
import {palaceArrivalFirstOffice} from './palaceArrivalWork.js';
// Documents stay on real supports. This work has no carried object or fabricated authorisation.
export function projectPalaceArrivalSpace(id,work){
 const source=PALACE_ARRIVAL_SPACES[id];if(!source||!work)return source;
 const first=palaceArrivalFirstOffice(work.variant),received=office=>first===office?work.firstReceived:work.secondReceived;
 const asset=o=>o.id==='palaceArrival-correction-card'?(work.amended?'palaceArrival-amendment':'palaceArrival-blank-receipt'):o.id==='palaceArrival-library-receipt-card'?(received('library')?'palaceArrival-received':'palaceArrival-blank-receipt'):o.id==='palaceArrival-garden-receipt-card'?(received('garden')?'palaceArrival-received':'palaceArrival-blank-receipt'):o.asset;
 return {...source,objects:source.objects.map(o=>({...o,...(o.asset?{asset:asset(o)}:{})}))};
}
export function projectPalaceArrivalMap(map,story){
 if(!PALACE_ARRIVAL_SPACES[map?.id]||!story?.work)return map;
 const replacements=Object.fromEntries(projectPalaceArrivalSpace(map.id,story.work).objects.filter(o=>o.asset).map(o=>[o.id,o.asset]));
 return {...map,sprites:map.sprites.map(s=>replacements[s.objectId]?{...s,asset:replacements[s.objectId]}:s)};
}
