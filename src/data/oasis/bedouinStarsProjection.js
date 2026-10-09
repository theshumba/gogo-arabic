import {BEDOUIN_STARS_SPACES as spaces,BEDOUIN_STARS_GUIDE as guide} from './bedouinStarsPlaces.js';
import {bedouinStarsRouteAsset} from './bedouinStarsWork.js';
const replacements=(s,personal)=>({'stars-route-record-card':bedouinStarsRouteAsset(s),'stars-corrected-route-card':bedouinStarsRouteAsset(s),'stars-traveller-route-card':bedouinStarsRouteAsset(s),'stars-guide-account-card':bedouinStarsRouteAsset(s),'stars-ridge-observation-card':'camp-stars-observation-'+(s.observations.at(-1)||'hill'),'stars-observed-position-card':'camp-stars-observation-'+(s.observations.at(-1)||'hill'),'stars-chart-personal-card':'camp-stars-personal-'+(personal||'view')});
export function projectBedouinStarsSpace(id,work,personal=null){const source=spaces[id];if(!source||!work)return source;const r=replacements(work,personal),people=source.people.filter(p=>p.id!==guide.person);if(work.guide.map===id)people.push({id:guide.person,...work.guide,activity:'camp-stars-guide'});return {...source,objects:source.objects.map(o=>r[o.id]?{...o,asset:r[o.id]}:o),people};}
export function projectBedouinStarsMap(map,work,baseMaps,personal=null){
 if(!spaces[map?.id]||!work)return map;const r=replacements(work,personal),people=map.people.filter(p=>p.id!==guide.person),p=work.guide;
 if(p.map===map.id){const n=Object.values(baseMaps).flatMap(m=>m.people).find(n=>n.id===guide.person);if(!n)throw new Error('Missing native Stars guide row.');people.push({...n,...p,xPx:p.x*16,yPx:p.y*16-8,frame:Math.floor(n.frame/16)*16+{down:0,left:4,right:8,up:12}[p.dir],depth:(p.y+1)*16});}
 return {...map,people,sprites:map.sprites.map(s=>r[s.objectId]?{...s,asset:r[s.objectId]}:s),interactions:map.interactions.map(o=>r[o.id]?{...o,asset:r[o.id]}:o)};
}
