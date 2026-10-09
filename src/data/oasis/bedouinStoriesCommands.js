import {NATIVE_WORDS} from './roadCurriculum.js';
import {wordModality} from '../opening/learning.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {BEDOUIN_STORIES_WORDS,BEDOUIN_STORIES_DISTRICT} from './bedouinStoriesCurriculum.js';
import {freshBedouinStories,bedouinStoriesConversation,bedouinStoriesTurn,writtenBedouinStoriesReply,bedouinStoriesReadings,STORIES_RETURNS} from './bedouinStories.js';
import {projectBedouinStoriesSpace} from './bedouinStoriesProjection.js';
import {STORIES_VARIANTS,storiesSame,storiesAllArrived} from './bedouinStoriesWork.js';
import {BEDOUIN_STORIES_STATIONS as stations} from './bedouinStoriesPlaces.js';
import {canonicalBedouinStoriesWorkCommand,bedouinStoriesAvailable} from './bedouinStoriesWorkCommands.js';
export function bedouinStoriesCanWrite(o,s,demo=false){
 const t=bedouinStoriesTurn(s);
 return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&BEDOUIN_STORIES_DISTRICT.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));
}
export function canonicalBedouinStoriesCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.campStories||freshBedouinStories();
 if(!e||!o?.position||!bedouinStoriesAvailable(state,demo))return null;
 const minute=state.time?.totalGameMinutes;
 const prior=state.oasisJourney?.campWeavers,completedDesign=prior?.reported&&prior.work?.reported&&prior.work.output==='displayed'&&STORIES_VARIANTS.includes(prior.work.design)?prior.work.design:null;
 const demoVariant=s.variant||completedDesign||(STORIES_VARIANTS.includes(e.variant)?e.variant:'stripes');
 if(e.type==='skip')return demo&&Number.isSafeInteger(minute)&&minute>=0&&!s.practised.length&&!s.attempts.length&&['plan','storyteller','witness','recorder','gather','comparison','work','report','reading'].includes(e.id)?{type:'skip',id:e.id,variant:demoVariant,minute}:null;
 const workTypes=['worker-step','worker-warp','gather-accounts','begin-record','record-step','inspect-record'];
 if(e.type==='start-accounts')return s.phase==='ready-to-gather'?canonicalBedouinStoriesWorkCommand(state,e,demo,physical):null;
 if(workTypes.includes(e.type))return ['gathering','recording'].includes(s.phase)?canonicalBedouinStoriesWorkCommand(state,e,demo,physical):null;
 // The report is the final exchange after a check and the recorder's separate walk.
 if(e.type==='report-record')return null;
 const map=projectBedouinStoriesSpace(o.map,s.work,s.personal);
 if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{
  const b=t.on?map.objects.find(p=>p.id===t.on):t;if(!b)return false;const p=o.position;
  return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;
 };
 const person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start'){
  const variant=demo?demoVariant:state.oasisJourney.campWeavers.work.design;
  return s.phase==='idle'&&person('husamcirclehost')&&STORIES_VARIANTS.includes(variant)?{type:'start',variant,map:o.map,person:'husamcirclehost',...(demo?{minute}:{})}:null;
 }
 if(e.type==='meet'){
  const expected={'find-storyteller':'yusrastoryteller','find-witness':'arwawitness','find-recorder':'burhanrecorder',gathering:'burhanrecorder',recording:'husamcirclehost'}[s.phase];
  if(s.phase==='gathering'&&(s.work.phase!=='await-comparison'||!storiesAllArrived(s.work)))return null;
  if(s.phase==='recording'&&(s.work.phase!=='return-report'||!storiesSame(s.work.actors.recorder,stations.recorder.report)))return null;
  return expected&&e.person===expected&&person(expected)?{type:'meet',person:expected,map:o.map}:null;
 }
 const c=bedouinStoriesConversation(s),t=bedouinStoriesTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(BEDOUIN_STORIES_DISTRICT.words)||c.id==='comparison'&&(s.work.phase!=='await-comparison'||!storiesAllArrived(s.work))||c.id==='report'&&(s.work.phase!=='return-report'||!s.work.inspected||!storiesSame(s.work.actors.recorder,stations.recorder.report)))return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!bedouinStoriesCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenBedouinStoriesReply(s,e.text,{...NATIVE_WORDS,...BEDOUIN_STORIES_WORDS}):e.selected;
   return t.choices.includes(selected)?{type:'answer',...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const r=bedouinStoriesReadings(s).find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(!s.reported||!r||o.map!==r.map||!taught(r.words)||!object(r.object))return null;
  return e.type==='reading-model'?r.models.includes(e.line)?{type:e.type,id:r.id,line:e.line,map:o.map}:null:r.models.includes(e.selected)?{type:e.type,id:r.id,selected:e.selected,map:o.map}:null;
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(STORIES_RETURNS,e.id)&&person(STORIES_RETURNS[e.id])?{type:'return',id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(p=>p.activity==='camp-stories-rest'&&near(p))?{type:'rest',map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='memorypath'&&object('stories-overlooked-detail-card')?{type:'discover',map:o.map}:null;
 if(e.type==='personal')return s.reported&&['colour','material'].includes(e.id)&&person('nabilareflector')&&taught(['dhikra','qumash','tasmeem'])?{type:'personal',id:e.id,map:o.map}:null;
 return null;
}
