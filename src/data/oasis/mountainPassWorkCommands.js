import {MOUNTAIN_PASS_SPACES as spaces,MOUNTAIN_PASS_GUIDE as guide,MOUNTAIN_PASS_ROUTES as routes} from './mountainPassPlaces.js';
import {applyMountainPassWorkEvent,mountainPassGuideEvent,mountainPassGuideActive,mountainPassGuideGoal,passAt,passSame,passBlocked,passCurrentStop} from './mountainPassWork.js';
const opening=(root,demo)=>demo?root.demo?.opening:root.opening;
export const mountainPassAvailable=(root,demo=false)=>Boolean(demo||root.opening?.facts?.mountainShelterPassed&&root.oasisJourney?.mountainShelter?.reported&&root.oasisJourney?.mountainShelter?.work?.reported&&root.opening?.facts?.mountainWeatherPassed&&root.opening?.facts?.mountainHearthPassed&&root.opening?.facts?.mountainHealerPassed&&root.opening?.facts?.mountainArrivalPassed&&root.opening?.facts?.campMasterPassed&&root.oasisJourney?.campaign?.pages?.includes('bedouin_camp'));
export function mountainPassReserved(root,work,physical,p,id=guide.person,demo=false){
 const o=opening(root,demo);return Boolean(passAt({map:o?.map,...o?.position},p)||spaces[p.map]?.people.some(n=>n.id!==guide.person&&passAt({...n,map:p.map},p))||id!==guide.person&&passAt(work.guide,p)||physical?.player&&passAt(physical.player,p)||physical?.playerTarget&&passAt(physical.playerTarget,p)||physical?.entityTargets?.some(n=>n.id!==id&&passAt(n,p)));
}
// The authored story must independently earn each meaning; source exercises mark those fixtures.
export function canonicalMountainPassWorkCommand(root,e,demo=false,physical={}){
 const story=root.oasisJourney?.mountainPass,work=story?.work,o=opening(root,demo);
 if(!e||!work||!o?.position||!mountainPassAvailable(root,demo)||physical.halted||root.time?.isPaused)return null;
 const near=(map,p)=>Boolean(p&&o.map===map&&!passBlocked(map,o.position.x,o.position.y)&&!mountainPassReserved({...root,opening:null,demo:{opening:null}},work,{entityTargets:physical.entityTargets||[]},{map,...o.position},null,demo)&&Math.max(p.x-o.position.x,0,o.position.x-p.x-(p.w||1)+1)+Math.max(p.y-o.position.y,0,o.position.y-p.y-(p.h||1)+1)<=1);
 const person=id=>Object.entries(spaces).flatMap(([map,s])=>s.people.filter(p=>p.id===id).map(p=>({map,...p})))[0];
 if(e.type==='start-guide')return work.phase==='idle'&&story.agreed&&Object.hasOwn(routes,story.route)&&['wrong-time','wrong-need'].includes(story.variant)&&near('passcourt',person('passnabilcoordinator'))?{type:e.type,route:story.route,variant:story.variant}:null;
 if(['guide-step','guide-warp'].includes(e.type)){const p=mountainPassGuideEvent(work,e);return p&&!mountainPassReserved(root,work,physical,p,guide.person,demo)?{type:e.type,...p}:null;}
 if(e.type==='guide-arrived')return mountainPassGuideActive(work)&&passSame(work.guide,mountainPassGuideGoal(work))?{type:e.type}:null;
 if(e.type==='agree-rehearsal')return work.phase==='await-plan'&&story.briefed&&near(work.guide.map,work.guide)?{type:e.type}:null;
 if(e.type==='check-stop'){
  const stop=passCurrentStop(work),map={shelter:'passshelter',station:'passstation',pass:'highpass'}[stop],p=spaces[map]?.objects.find(p=>p.activity==='pass-stop-check'&&p.stop===stop);
  return work.phase==='await-stop'&&e.stop===stop&&story.stopReplies?.includes(stop)&&near(map,p)?{type:e.type,stop}:null;
 }
 const checks={'agree-summary':['await-summary','summaryAgreed','passkhadijaresthost'],'hear-retelling':['await-retelling','retellingHeard','passiyadnextguide'],'correct-retelling':['await-correction','corrected','passiyadnextguide'],'agree-condition':['await-condition','conditionAgreed','passiyadnextguide'],'report-rehearsal':['await-report','reported','passnabilcoordinator']},check=checks[e.type];
 if(check){const[phase,flag,id]=check,p=person(id);return work.phase===phase&&story[flag]===true&&near(p.map,p)?{type:e.type}:null;}
 return null;
}
export function executeMountainPassWork(root,event,physical={},demo=false){
 const e=canonicalMountainPassWorkCommand(root,event,demo,physical);return e?applyMountainPassWorkEvent(root.oasisJourney.mountainPass.work,e):false;
}
