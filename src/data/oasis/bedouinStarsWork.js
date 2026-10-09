import {BEDOUIN_STARS_SPACES as spaces,BEDOUIN_STARS_GUIDE as guide,BEDOUIN_STARS_STOPS as stops,BEDOUIN_STARS_ROUTES as routes} from './bedouinStarsPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
const phases=['idle','meeting','await-plan','walking','await-observation','await-comparison','await-correction','await-relay','returning','await-report','reported'];
const integer=n=>Number.isSafeInteger(n)&&n>=0;
const keys=(v,k)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===k.slice().sort().join(','));
export const starsAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const starsSame=(a,b)=>Boolean(starsAt(a,b)&&a.dir===b.dir);
export const starsTerrainBlocked=(map,x,y)=>nativeSpaceBlocked(spaces[map],x,y);
export const freshBedouinStarsWork=()=>({version:1,phase:'idle',route:null,guide:{...guide.home},index:0,observations:[],compared:false,corrected:false,relayed:false,reported:false});
export const starsCurrentStop=s=>routes[s.route]?.[s.index]||null;
export function validateBedouinStarsGuide(p){
 if(!keys(p,['map','x','y','dir'])||!['guidetent','watchground','ridgeroute'].includes(p.map)||!['up','down','left','right'].includes(p.dir)||starsTerrainBlocked(p.map,p.x,p.y)||spaces[p.map].people.some(n=>n.id!==guide.person&&n.x===p.x&&n.y===p.y))throw new Error('This guide position is invalid. Your current game has not changed.');
 return {...p};
}
export function validateBedouinStarsWork(v){
 if(v===undefined)return freshBedouinStarsWork();
 const fail=()=>{throw new Error('This ridge route record is invalid. Your current game has not changed.');};
 if(!keys(v,Object.keys(freshBedouinStarsWork()))||v.version!==1||!phases.includes(v.phase)||!integer(v.index)||v.index>3||!Array.isArray(v.observations)||v.observations.length!==v.index||['compared','corrected','relayed','reported'].some(k=>typeof v[k]!=='boolean'))fail();
 const s={...v,guide:validateBedouinStarsGuide(v.guide),observations:[...v.observations]};
 if(s.phase==='idle'){if(s.route!==null||s.index||s.compared||s.corrected||s.relayed||s.reported||!starsSame(s.guide,guide.home))fail();return s;}
 if(!Object.hasOwn(routes,s.route)||s.observations.some((id,i)=>id!==routes[s.route][i]))fail();
 if(['meeting','await-plan'].includes(s.phase)&&s.index!==0||['walking','await-observation'].includes(s.phase)&&s.index>=3||['await-comparison','await-correction','await-relay','returning','await-report','reported'].includes(s.phase)&&s.index!==3)fail();
 if(s.compared!==['await-correction','await-relay','returning','await-report','reported'].includes(s.phase)||s.corrected!==['await-relay','returning','await-report','reported'].includes(s.phase)||s.relayed!==['returning','await-report','reported'].includes(s.phase)||s.reported!==(s.phase==='reported'))fail();
 if(s.phase==='await-plan'&&!starsSame(s.guide,guide.meeting)||s.phase==='await-observation'&&!starsSame(s.guide,stops[starsCurrentStop(s)])||['await-comparison','await-correction','await-relay'].includes(s.phase)&&!starsSame(s.guide,stops[routes[s.route][2]])||['await-report','reported'].includes(s.phase)&&!starsSame(s.guide,guide.report))fail();
 if(s.phase==='meeting'&&!['guidetent','watchground'].includes(s.guide.map)||['walking','returning'].includes(s.phase)&&!['watchground','ridgeroute'].includes(s.guide.map))fail();
 return s;
}
export const starsPortals=id=>spaces[id]?.objects.flatMap(o=>[...(o.warp?[{map:id,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),...(o.doors||[]).map(d=>({map:id,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}}))])||[];
export const bedouinStarsGuideActive=s=>['meeting','walking','returning'].includes(s.phase);
export const bedouinStarsGuideGoal=s=>s.phase==='meeting'?guide.meeting:s.phase==='returning'?guide.report:stops[starsCurrentStop(s)];
export function bedouinStarsGuideRoute(s){const goal=bedouinStarsGuideGoal(s);if(!goal)throw new Error('This guide has no current authored stopping place.');if(s.guide.map===goal.map)return {...goal};const portal=starsPortals(s.guide.map).find(t=>t.warp.to===goal.map);if(!portal)throw new Error('This guide has no authored route to the stopping place.');return portal;}
export function bedouinStarsGuideEvent(s,e){
 if(!bedouinStarsGuideActive(s)||!['guide-step','guide-warp'].includes(e.type))return null;
 const old=s.guide,p={map:e.map,x:e.x,y:e.y,dir:e.dir};
 if(e.type==='guide-step'){const dx=p.x-old.x,dy=p.y-old.y;if(p.map!==old.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===old.dir)return null;}
 else{const t=bedouinStarsGuideRoute(s),w=t.warp;if(!w||!starsSame(old,t)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;}
 try{return validateBedouinStarsGuide(p);}catch{return null;}
}
export function applyBedouinStarsWorkEvent(s,e){
 if(!e)return false;
 if(['guide-step','guide-warp'].includes(e.type)){const p=bedouinStarsGuideEvent(s,e);if(!p)return false;s.guide=p;return true;}
 if(e.type==='start-guide'&&s.phase==='idle'&&Object.hasOwn(routes,e.route)){s.route=e.route;s.phase='meeting';return true;}
 if(e.type==='guide-arrived'&&bedouinStarsGuideActive(s)&&starsSame(s.guide,bedouinStarsGuideGoal(s))){s.phase=s.phase==='meeting'?'await-plan':s.phase==='walking'?'await-observation':'await-report';return true;}
 if(e.type==='leave-watch'&&s.phase==='await-plan'){s.phase='walking';return true;}
 if(e.type==='observe-landmark'&&s.phase==='await-observation'&&e.stop===starsCurrentStop(s)){s.observations.push(e.stop);s.index++;s.phase=s.index===3?'await-comparison':'walking';return true;}
 if(e.type==='compare-observations'&&s.phase==='await-comparison'){s.compared=true;s.phase='await-correction';return true;}
 if(e.type==='correct-route'&&s.phase==='await-correction'){s.corrected=true;s.phase='await-relay';return true;}
 if(e.type==='relay-route'&&s.phase==='await-relay'){s.relayed=true;s.phase='returning';return true;}
 if(e.type==='report-route'&&s.phase==='await-report'){s.reported=true;s.phase='reported';return true;}
 return false;
}
export const bedouinStarsRouteAsset=s=>'camp-stars-route-'+(s.reported?'reported-'+s.route:s.corrected?'corrected-'+s.route:s.route?'proposed-'+s.route:'empty');
