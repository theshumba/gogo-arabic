// Source-only requests and escort. Registration, teaching and earned learning are separate.
import {MOUNTAIN_ARRIVAL_SPACES as spaces,MOUNTAIN_ARRIVAL_TRAVELLER as traveller,MOUNTAIN_ARRIVAL_ROUTES as routes,MOUNTAIN_ARRIVAL_RETURNS as returns} from './mountainArrivalPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
export const arrivalAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const arrivalSame=(a,b)=>arrivalAt(a,b)&&a.dir===b.dir;
export const arrivalTerrainBlocked=(map,x,y)=>nativeSpaceBlocked(spaces[map],x,y);
export const freshMountainArrivalWork=()=>({version:1,phase:'idle',destination:null,traveller:{...traveller.home},leg:0,clarified:false,confirmed:false,rested:false,accounted:false,reported:false});
const exact=(v,keys)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===keys.slice().sort().join(','));
const phases=['idle','await-clarification','await-confirmation','walking','await-rest','await-account','returning','await-report','reported'];
export const mountainArrivalMoving=s=>['walking','returning'].includes(s.phase);
export const mountainArrivalItinerary=s=>(s.phase==='returning'?returns:routes)[s.destination];
export const mountainArrivalGoal=s=>mountainArrivalItinerary(s)?.[s.leg]||null;
export function validateArrivalTraveller(p){
 if(!exact(p,['map','x','y','dir'])||!['ridgesquare','restcourtyard','travellerslodge'].includes(p.map)||!['up','down','left','right'].includes(p.dir)||arrivalTerrainBlocked(p.map,p.x,p.y)||spaces[p.map].people.some(n=>n.id!==traveller.person&&n.x===p.x&&n.y===p.y))throw new Error('This traveller position is invalid. Your current game has not changed.');
 return {...p};
}
export function validateMountainArrivalWork(v){
 if(v===undefined)return freshMountainArrivalWork();
 const fail=()=>{throw new Error('This arrival account is invalid. Your current game has not changed.');};
 if(!exact(v,Object.keys(freshMountainArrivalWork()))||v.version!==1||!phases.includes(v.phase)||!Number.isSafeInteger(v.leg)||v.leg<0||v.leg>3||['clarified','confirmed','rested','accounted','reported'].some(k=>typeof v[k]!=='boolean'))fail();
 const s={...v,traveller:validateArrivalTraveller(v.traveller)},i=phases.indexOf(s.phase);
 if(s.phase==='idle'){if(s.destination!==null||s.leg||i||s.clarified||s.confirmed||s.rested||s.accounted||s.reported||!arrivalSame(s.traveller,traveller.home))fail();return s;}
 if(!Object.hasOwn(routes,s.destination)||s.clarified!==(i>=2)||s.confirmed!==(i>=3)||s.rested!==(i>=5)||s.accounted!==(i>=6)||s.reported!==(i===8))fail();
 if(i<3&&(s.leg!==0||!arrivalSame(s.traveller,traveller.home)))fail();
 if(['await-rest','await-account'].includes(s.phase)&&(s.leg!==3||!arrivalSame(s.traveller,routes[s.destination].at(-1))))fail();
 if(['await-report','reported'].includes(s.phase)&&(s.leg!==3||!arrivalSame(s.traveller,traveller.home)))fail();
 if(mountainArrivalMoving(s)){
  if(s.leg>=3)fail();const itinerary=mountainArrivalItinerary(s),previous=s.leg?itinerary[s.leg-1]:s.phase==='walking'?traveller.home:routes[s.destination].at(-1);
  if(![previous.map,itinerary[s.leg].map].includes(s.traveller.map))fail();
 }
 return s;
}
export const arrivalPortals=id=>spaces[id]?.objects.flatMap(o=>[...(o.warp?[{map:id,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),...(o.doors||[]).map(d=>({map:id,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}}))])||[];
export function mountainArrivalRoute(s){
 const goal=mountainArrivalGoal(s);if(!goal)throw new Error('This traveller has no authored next stopping place.');
 if(s.traveller.map===goal.map)return {...goal};
 const portal=arrivalPortals(s.traveller.map).find(p=>p.warp.to===goal.map);if(!portal)throw new Error('This traveller has no authored route to that stopping place.');return portal;
}
export function mountainArrivalMovement(s,e){
 if(!mountainArrivalMoving(s)||!['traveller-step','traveller-warp'].includes(e.type))return null;
 const old=s.traveller,p={map:e.map,x:e.x,y:e.y,dir:e.dir};
 if(e.type==='traveller-step'){
  const dx=p.x-old.x,dy=p.y-old.y;
  if(p.map!==old.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===old.dir)return null;
 }else{
  const portal=mountainArrivalRoute(s),w=portal.warp;
  if(!w||!arrivalSame(old,portal)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;
 }
 try{return validateArrivalTraveller(p);}catch{return null;}
}
export function applyMountainArrivalWorkEvent(s,e){
 if(!e)return false;
 if(e.type==='start-request'&&s.phase==='idle'&&Object.hasOwn(routes,e.destination)){s.destination=e.destination;s.phase='await-clarification';return true;}
 if(e.type==='clarify-request'&&s.phase==='await-clarification'){s.clarified=true;s.phase='await-confirmation';return true;}
 if(e.type==='confirm-plan'&&s.phase==='await-confirmation'){s.confirmed=true;s.phase='walking';return true;}
 if(['traveller-step','traveller-warp'].includes(e.type)){const p=mountainArrivalMovement(s,e);if(!p)return false;s.traveller=p;return true;}
 if(e.type==='traveller-arrived'&&mountainArrivalMoving(s)&&arrivalSame(s.traveller,mountainArrivalGoal(s))){s.leg++;if(s.leg===3)s.phase=s.phase==='walking'?'await-rest':'await-report';return true;}
 if(e.type==='confirm-rest'&&s.phase==='await-rest'){s.rested=true;s.phase='await-account';return true;}
 if(e.type==='receive-account'&&s.phase==='await-account'){s.accounted=true;s.leg=0;s.phase='returning';return true;}
 if(e.type==='report-arrival'&&s.phase==='await-report'){s.reported=true;s.phase='reported';return true;}
 return false;
}
