import {FARM_WORKSHOPS_SPACES,FARM_WORKSHOPS_MAKER_STATIONS} from './farmWorkshopsPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
export const freshFarmWorkshopsMakers=()=>Object.fromEntries(Object.entries(FARM_WORKSHOPS_MAKER_STATIONS).map(([id,t])=>[id,{...t.home}]));
// Earlier construction saves default only positions, without inventing prior walking.
export const farmWorkshopsMakerPositions=s=>s.makers||freshFarmWorkshopsMakers();
export const farmWorkshopsMakerGoal=(s,id)=>{
 const t=FARM_WORKSHOPS_MAKER_STATIONS[id];return s.confirmed.includes(id)&&!s.reports.includes(id)?t.site:t.home;
};
export const farmWorkshopsMakerAt=(s,id,station='site')=>{
 const p=farmWorkshopsMakerPositions(s)[id],t=FARM_WORKSHOPS_MAKER_STATIONS[id]?.[station];
 return Boolean(p&&t&&p.map===t.map&&p.x===t.x&&p.y===t.y&&p.dir===t.dir);
};
export function validateFarmWorkshopsMakers(v){
 if(v===undefined)return freshFarmWorkshopsMakers();
 const fail=()=>{throw new Error('This Workshop maker position is invalid. Your current game has not changed.');};
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!=='joinery,mill')fail();
 return Object.fromEntries(Object.entries(v).map(([id,p])=>{
  const t=FARM_WORKSHOPS_MAKER_STATIONS[id],space=FARM_WORKSHOPS_SPACES[t.home.map];
  if(!p||p.map!==t.home.map||!['up','down','left','right'].includes(p.dir)||nativeSpaceBlocked(space,p.x,p.y)||space.people.some(n=>n.id!==t.person&&n.x===p.x&&n.y===p.y))fail();
  return [id,{map:p.map,x:p.x,y:p.y,dir:p.dir}];
 }));
}
