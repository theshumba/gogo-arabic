// Bounded route rehearsal only. No word, trial, page or spoken evidence is granted.
import {MOUNTAIN_PASS_SPACES as spaces,MOUNTAIN_PASS_GUIDE as guide,MOUNTAIN_PASS_STOPS as stops,MOUNTAIN_PASS_ROUTES as routes} from './mountainPassPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
const phases=['idle','meeting','await-plan','walking','await-stop','await-summary','onward','await-retelling','await-correction','await-condition','returning','await-report','reported'];
const exact=(v,keys)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===keys.slice().sort().join(','));
export const passAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const passSame=(a,b)=>passAt(a,b)&&a.dir===b.dir;
export const passBlocked=(map,x,y)=>nativeSpaceBlocked(spaces[map],x,y);
export const freshMountainPassWork=()=>({version:1,phase:'idle',route:null,variant:null,guide:{...guide.home},index:0,checked:[],summaryAgreed:false,retellingHeard:false,corrected:false,conditionAgreed:false,reported:false});
export const passCurrentStop=s=>routes[s.route]?.[s.index]||null;
export const mountainPassGuideActive=s=>['meeting','walking','onward','returning'].includes(s.phase);
export const mountainPassGuideGoal=s=>s.phase==='meeting'?guide.meeting:s.phase==='onward'?guide.onward:s.phase==='returning'?guide.report:stops[passCurrentStop(s)];
export function validateMountainPassPosition(p){
 if(!exact(p,['map','x','y','dir'])||!['passcourt','passshelter','passstation','highpass','passlanding'].includes(p.map)||!['up','down','left','right'].includes(p.dir)||passBlocked(p.map,p.x,p.y)||spaces[p.map].people.some(n=>n.id!==guide.person&&n.x===p.x&&n.y===p.y))throw new Error('This pass guide position is invalid. Your current game has not changed.');
 return {...p};
}
export function validateMountainPassWork(v){
 if(v===undefined)return freshMountainPassWork();const fail=()=>{throw new Error('This departure rehearsal record is invalid. Your current game has not changed.');};
 if(!exact(v,Object.keys(freshMountainPassWork()))||v.version!==1||!phases.includes(v.phase)||!Number.isSafeInteger(v.index)||v.index<0||v.index>3||!Array.isArray(v.checked)||v.checked.length!==v.index||['summaryAgreed','retellingHeard','corrected','conditionAgreed','reported'].some(k=>typeof v[k]!=='boolean'))fail();
 const s={...v,guide:validateMountainPassPosition(v.guide),checked:[...v.checked]};
 if(s.phase==='idle'){if(s.route!==null||s.variant!==null||s.index||s.summaryAgreed||s.retellingHeard||s.corrected||s.conditionAgreed||s.reported||!passSame(s.guide,guide.home))fail();return s;}
 if(!Object.hasOwn(routes,s.route)||!['wrong-time','wrong-need'].includes(s.variant)||s.checked.some((id,i)=>id!==routes[s.route][i]))fail();
 if(['meeting','await-plan'].includes(s.phase)&&s.index!==0||['walking','await-stop'].includes(s.phase)&&s.index>=3||['await-summary','onward','await-retelling','await-correction','await-condition','returning','await-report','reported'].includes(s.phase)&&s.index!==3)fail();
 if(s.summaryAgreed!==['onward','await-retelling','await-correction','await-condition','returning','await-report','reported'].includes(s.phase)||s.retellingHeard!==['await-correction','await-condition','returning','await-report','reported'].includes(s.phase)||s.corrected!==['await-condition','returning','await-report','reported'].includes(s.phase)||s.conditionAgreed!==['returning','await-report','reported'].includes(s.phase)||s.reported!==(s.phase==='reported'))fail();
 if(s.phase==='await-plan'&&!passSame(s.guide,guide.meeting)||s.phase==='await-stop'&&!passSame(s.guide,stops[passCurrentStop(s)])||s.phase==='await-summary'&&!passSame(s.guide,stops[routes[s.route][2]])||['await-retelling','await-correction','await-condition'].includes(s.phase)&&!passSame(s.guide,guide.onward)||['await-report','reported'].includes(s.phase)&&!passSame(s.guide,guide.report))fail();
 return s;
}
export const passPortals=map=>spaces[map]?.objects.flatMap(o=>[...(o.warp?[{map,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),...(o.doors||[]).map(d=>({map,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}}))])||[];
export function mountainPassGuideRoute(s){
 const goal=mountainPassGuideGoal(s);if(!goal)throw new Error('No current departure stopping place.');if(s.guide.map===goal.map)return {...goal};
 const q=[[s.guide.map,[]]],seen=new Set([s.guide.map]);for(let i=0;i<q.length;i++){const[map,path]=q[i];if(map===goal.map)return path[0];for(const p of passPortals(map))if(spaces[p.warp.to]&&!seen.has(p.warp.to)){seen.add(p.warp.to);q.push([p.warp.to,[...path,p]]);}}
 throw new Error('No authored pass rehearsal route.');
}
export function mountainPassGuideEvent(s,e){
 if(!mountainPassGuideActive(s)||!['guide-step','guide-warp'].includes(e.type))return null;const old=s.guide,p={map:e.map,x:e.x,y:e.y,dir:e.dir};
 if(e.type==='guide-step'){const dx=p.x-old.x,dy=p.y-old.y;if(p.map!==old.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===old.dir)return null;}
 else{const t=mountainPassGuideRoute(s),w=t.warp;if(!w||!passSame(old,t)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;}
 try{return validateMountainPassPosition(p);}catch{return null;}
}
export function applyMountainPassWorkEvent(current,e){
 if(!e)return false;const s=structuredClone(current);let changed=false;
 if(['guide-step','guide-warp'].includes(e.type)){const p=mountainPassGuideEvent(s,e);if(p){s.guide=p;changed=true;}}
 if(e.type==='start-guide'&&s.phase==='idle'&&Object.hasOwn(routes,e.route)&&['wrong-time','wrong-need'].includes(e.variant)){s.route=e.route;s.variant=e.variant;s.phase='meeting';changed=true;}
 if(e.type==='guide-arrived'&&mountainPassGuideActive(s)&&passSame(s.guide,mountainPassGuideGoal(s))){s.phase={meeting:'await-plan',walking:'await-stop',onward:'await-retelling',returning:'await-report'}[s.phase];changed=true;}
 if(e.type==='agree-rehearsal'&&s.phase==='await-plan'){s.phase='walking';changed=true;}
 if(e.type==='check-stop'&&s.phase==='await-stop'&&e.stop===passCurrentStop(s)){s.checked.push(e.stop);s.index++;s.phase=s.index===3?'await-summary':'walking';changed=true;}
 if(e.type==='agree-summary'&&s.phase==='await-summary'){s.summaryAgreed=true;s.phase='onward';changed=true;}
 if(e.type==='hear-retelling'&&s.phase==='await-retelling'){s.retellingHeard=true;s.phase='await-correction';changed=true;}
 if(e.type==='correct-retelling'&&s.phase==='await-correction'){s.corrected=true;s.phase='await-condition';changed=true;}
 if(e.type==='agree-condition'&&s.phase==='await-condition'){s.conditionAgreed=true;s.phase='returning';changed=true;}
 if(e.type==='report-rehearsal'&&s.phase==='await-report'){s.reported=true;s.phase='reported';changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainPassWork(s));return true;}catch{return false;}
}
export const passLedger=s=>({route:s.route,stops:[...s.checked],earlierRetellingRetained:s.retellingHeard,correctedRetelling:s.corrected,conditionalPlan:s.conditionAgreed,reported:s.reported,routeBook:mountainPassGuideActive(s)||s.phase!=='idle'?'guide':'station-rack'});
