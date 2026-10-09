import {BEDOUIN_STARS_SPACES as spaces,BEDOUIN_STARS_GUIDE as guide,BEDOUIN_STARS_ROUTES as routes} from './bedouinStarsPlaces.js';
import {starsAt,starsSame,starsTerrainBlocked,starsCurrentStop,bedouinStarsGuideEvent,bedouinStarsGuideActive,bedouinStarsGuideGoal} from './bedouinStarsWork.js';
const opening=(s,demo)=>demo?s.demo?.opening:s.opening;
export const bedouinStarsAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.campStoriesPassed&&state.oasisJourney?.campaign?.pages?.includes('farmland')&&state.oasisJourney?.campStories?.reported&&state.oasisJourney.campStories.work?.reported);
export function bedouinStarsReserved(state,s,physical,p,except=null,demo=false){
 const o=opening(state,demo);return starsAt({map:o?.map,...o?.position},p)||starsAt(physical.player,p)||starsAt(physical.playerTarget,p)||spaces[p.map]?.people.some(n=>n.id!==guide.person&&n.x===p.x&&n.y===p.y)||except!==guide.person&&starsAt(s.guide,p)||physical.entityTargets?.some(q=>q.id!==except&&starsAt(q,p));
}
export function canonicalBedouinStarsWorkCommand(state,e,demo=false,physical={}){
 const story=state.oasisJourney?.campStars,s=story?.work,o=opening(state,demo);
 if(!e||!s||!o?.position||!bedouinStarsAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 const near=(map,p)=>Boolean(p&&o.map===map&&!starsTerrainBlocked(map,o.position.x,o.position.y)&&!bedouinStarsReserved({...state,opening:null,demo:{opening:null}},s,{entityTargets:physical.entityTargets||[]},{map,...o.position},null,demo)&&Math.max(p.x-o.position.x,0,o.position.x-p.x-(p.w||1)+1)+Math.max(p.y-o.position.y,0,o.position.y-p.y-(p.h||1)+1)<=1);
 const person=id=>Object.entries(spaces).flatMap(([map,s])=>s.people.filter(p=>p.id===id).map(p=>({map,...p})))[0];
 if(e.type==='start-guide')return s.phase==='idle'&&story.agreed&&Object.hasOwn(routes,story.route)&&near('watchground',person('nafisasurveyor'))?{type:e.type,route:story.route}:null;
 if(['guide-step','guide-warp'].includes(e.type)){const p=bedouinStarsGuideEvent(s,e);return p&&!bedouinStarsReserved(state,s,physical,p,guide.person,demo)?{type:e.type,...p}:null;}
 if(e.type==='guide-arrived')return bedouinStarsGuideActive(s)&&starsSame(s.guide,bedouinStarsGuideGoal(s))?{type:e.type}:null;
 if(e.type==='leave-watch')return s.phase==='await-plan'&&story.briefed&&near(s.guide.map,s.guide)?{type:e.type}:null;
 if(e.type==='observe-landmark'){const stop=starsCurrentStop(s);return s.phase==='await-observation'&&e.stop===stop&&story.stopReplies?.includes(stop)&&near(s.guide.map,s.guide)?{type:e.type,stop}:null;}
 const checks={'compare-observations':['await-comparison','compared','lamisobserver'],'correct-route':['await-correction','corrected','sihamchartkeeper'],'relay-route':['await-relay','relayed','nawfaltraveller'],'report-route':['await-report','reported','nafisasurveyor']},check=checks[e.type];
 if(check){const[phase,flag,id]=check,p=person(id);return s.phase===phase&&story[flag]===true&&near(p.map,p)?{type:e.type}:null;}
 return null;
}
