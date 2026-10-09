import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {BEDOUIN_STARS_DISTRICT} from './bedouinStarsCurriculum.js';
import {freshBedouinStars,bedouinStarsConversation,bedouinStarsTurn,bedouinStarsReadings,BEDOUIN_STARS_LINES,STARS_RETURNS,BEDOUIN_STARS_DEMO_SKIPS} from './bedouinStars.js';
import {projectBedouinStarsSpace} from './bedouinStarsProjection.js';
import {canonicalBedouinStarsWorkCommand,bedouinStarsAvailable} from './bedouinStarsWorkCommands.js';
import {BEDOUIN_STARS_ROUTES as routes,BEDOUIN_STARS_GUIDE as guide} from './bedouinStarsPlaces.js';
export function bedouinStarsCanWrite(o,s,demo=false){const t=bedouinStarsTurn(s);return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&BEDOUIN_STARS_DISTRICT.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenBedouinStarsReply=(s,text)=>bedouinStarsTurn(s)?.choices.find(id=>normalizeModelReply(BEDOUIN_STARS_LINES[id]?.ar)===normalizeModelReply(text))||null;
export function canonicalBedouinStarsCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.campStars||freshBedouinStars();if(!e||!o?.position||!bedouinStarsAvailable(state,demo))return null;
 if(e.type==='skip'){
  const minute=state.time?.totalGameMinutes,route=s.route||e.route||'outward';
  return demo&&Number.isSafeInteger(minute)&&minute>=0&&Object.hasOwn(routes,route)&&BEDOUIN_STARS_DEMO_SKIPS.includes(e.id)&&!s.practised.length&&!s.attempts.length?{type:'skip',id:e.id,route,minute}:null;
 }
 if(['guide-step','guide-warp','guide-arrived'].includes(e.type))return ['meeting','walking','returning'].includes(s.phase)?canonicalBedouinStarsWorkCommand(state,e,demo,physical):null;
 if(e.type==='start-guide')return s.phase==='ready-guide'?canonicalBedouinStarsWorkCommand(state,e,demo,physical):null;
 if(['leave-watch','observe-landmark','compare-observations','correct-route','relay-route','report-route'].includes(e.type))return null;
 const map=projectBedouinStarsSpace(o.map,s.work,s.personal);if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t.on?map.objects.find(p=>p.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>map.people.some(p=>p.id===id&&near(p));
 const object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('nafisasurveyor')&&Object.hasOwn(routes,e.route)?{type:'start',route:e.route,map:o.map,person:'nafisasurveyor'}:null;
 if(e.type==='meet'){
  const expected={meeting:guide.person,walking:guide.person,observed:'lamisobserver','find-chart':'sihamchartkeeper','find-traveller':'nawfaltraveller',returning:'nafisasurveyor'}[s.phase];
  if(s.phase==='meeting'&&s.work.phase!=='await-plan'||s.phase==='walking'&&s.work.phase!=='await-observation'||s.phase==='returning'&&s.work.phase!=='await-report')return null;
  return expected&&e.person===expected&&person(expected)?{type:'meet',person:expected,map:o.map}:null;
 }
 const reading=bedouinStarsReadings(s).find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(!s.reported||!reading||o.map!==reading.map||!object(reading.object)||!taught(reading.words))return null;
  return e.type==='reading-model'?reading.models.includes(e.line)?{type:e.type,id:reading.id,line:e.line,map:o.map}:null:reading.models.includes(e.selected)?{type:e.type,id:reading.id,selected:e.selected,map:o.map}:null;
 }
 const c=bedouinStarsConversation(s),t=bedouinStarsTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(BEDOUIN_STARS_DISTRICT.words))return null;
  if(c.id==='brief'&&s.work.phase!=='await-plan'||c.id.startsWith('stop-')&&s.work.phase!=='await-observation'||c.id==='comparison'&&s.work.phase!=='await-comparison'||c.id==='correction'&&s.work.phase!=='await-correction'||c.id==='relay'&&s.work.phase!=='await-relay'||c.id==='report'&&s.work.phase!=='await-report')return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!bedouinStarsCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenBedouinStarsReply(s,e.text):e.selected;return t.choices.includes(selected)?{type:'answer',...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(STARS_RETURNS,e.id)&&person(STARS_RETURNS[e.id])?{type:'return',id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(p=>p.activity==='camp-stars-rest'&&near(p))?{type:'rest',map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='travellerstop'&&map.objects.some(p=>p.id==='stars-traveller-discovery-card'&&near(p))&&taught(['wadi','manzhar'])?{type:'discover',map:o.map}:null;
 if(e.type==='personal')return s.reported&&['horizon','peak'].includes(e.id)&&person('lamisobserver')&&taught(['manzhar','ufuq','qimma'])?{type:'personal',id:e.id,map:o.map}:null;
 return null;
}
