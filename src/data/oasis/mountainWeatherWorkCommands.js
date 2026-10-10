import {MOUNTAIN_WEATHER_SPACES as spaces} from './mountainWeatherPlaces.js';
import {MOUNTAIN_WEATHER_ACTORS as actors,WEATHER_DYNAMIC_IDS,weatherAt,weatherSame,weatherBlocked,weatherMovement,weatherActorMoving,weatherTask,weatherTaskReady} from './mountainWeatherWork.js';
const opening=(state,demo)=>demo?state.demo?.opening:state.opening;
export const mountainWeatherAvailable=(state,demo=false)=>Boolean(demo||state.oasisJourney?.mountainHearth?.reported&&state.opening?.facts?.mountainHearthPassed&&state.opening.facts.mountainHealerPassed&&state.opening.facts.mountainArrivalPassed&&state.opening.facts.campMasterPassed&&state.oasisJourney?.campaign?.pages?.includes('bedouin_camp'));
export function weatherReserved(state,s,physical,p,except=null,demo=false){
 const o=opening(state,demo);return weatherAt({map:o?.map,...o?.position},p)||weatherAt(physical.player,p)||weatherAt(physical.playerTarget,p)||spaces[p.map]?.people.some(n=>!WEATHER_DYNAMIC_IDS.includes(n.id)&&n.x===p.x&&n.y===p.y)||Object.entries(s.actors).some(([role,a])=>role!==except&&weatherAt(a,p))||physical.entityTargets?.some(a=>a.role!==except&&weatherAt(a,p));
}
export function canonicalMountainWeatherWorkCommand(state,e,demo=false,physical={}){
 const story=state.oasisJourney?.mountainWeather,s=story?.work,o=opening(state,demo);if(!e||!s||!o?.position||!mountainWeatherAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 const near=p=>Boolean(p&&o.map===p.map&&!weatherBlocked(o.map,o.position.x,o.position.y)&&!weatherReserved({...state,opening:null,demo:{opening:null}},s,{entityTargets:physical.entityTargets||[]},{map:o.map,...o.position},null,demo)&&Math.abs(o.position.x-p.x)+Math.abs(o.position.y-p.y)<=1);
 const person=(map,id)=>({map,...spaces[map].people.find(p=>p.id===id)});
 const coordinator=person('weatherridge','weathernadircoordinator'),archivist=person('weatherrecords','weatherwidadarchivist'),visitor=person('weathercovered','weatherhusamvisitor');
 if(e.type==='request-comparison')return s.phase==='idle'&&story.accountHeard&&story.visitorAccountAsked&&['east-wet','west-wet'].includes(story.observationVariant)&&near(coordinator)?{type:e.type,variant:story.observationVariant}:null;
 if(e.type==='start-job')return s.phase==='working'&&Object.hasOwn(actors,e.role)&&!s.jobs[e.role]&&near(s.actors[e.role])?{type:e.type,role:e.role}:null;
 if(['worker-step','worker-warp'].includes(e.type)){const p=weatherMovement(s,e);return p&&!weatherReserved(state,s,physical,p,e.role,demo)?{type:e.type,role:e.role,...p}:null;}
 if(e.type==='worker-arrived')return Object.hasOwn(actors,e.role)&&weatherActorMoving(e.role,s)&&weatherSame(s.actors[e.role],weatherTask(e.role,s).goal)&&weatherTaskReady(e.role,s)?{type:e.type,role:e.role}:null;
 if(e.type==='worker-work')return Object.hasOwn(actors,e.role)&&s.jobs[e.role]&&s.actors[e.role].started&&Number.isInteger(e.delta)&&e.delta>0&&e.delta<=50?{type:e.type,role:e.role,delta:e.delta}:null;
 if(e.type==='check-comparison')return s.phase==='await-comparison'&&story.comparisonExplained&&near(archivist)?{type:e.type}:null;
 if(e.type==='correct-record')return s.phase==='await-correction'&&story.correctionExplained&&story.oldAccountRetained&&near(archivist)?{type:e.type}:null;
 if(e.type==='agree-route')return s.phase==='await-plan'&&story.uncertaintyExplained&&story.routeChosen==='covered'&&near(visitor)?{type:e.type}:null;
 if(e.type==='report-route')return s.phase==='await-report'&&story.reported&&near(coordinator)?{type:e.type}:null;
 return null;
}
