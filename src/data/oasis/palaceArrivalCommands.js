import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {freshPalaceArrival,palaceArrivalConversation,palaceArrivalTurn,palaceArrivalReadings,palaceArrivalNextPerson,PALACE_ARRIVAL_DEMO_SKIPS,palaceArrivalLine} from './palaceArrival.js';
import {PALACE_ARRIVAL_VARIANTS} from './palaceArrivalWork.js';
import {PALACE_ARRIVAL_RETURNS} from './palaceArrivalPlaces.js';
import {projectPalaceArrivalSpace} from './palaceArrivalProjection.js';
export const PALACE_ARRIVAL_REQUIRED_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village','coastal_port'];
export const palaceArrivalAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.coastalMasterPassed===true&&PALACE_ARRIVAL_REQUIRED_PAGES.every(id=>state.oasisJourney?.campaign?.pages?.includes(id)));
export function palaceArrivalCanWrite(o,s,demo=false){const t=palaceArrivalTurn(s),c=palaceArrivalConversation(s);return Boolean(t?.familiarWrite&&(demo||o?.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenPalaceArrivalReply=(s,text)=>typeof text==='string'?palaceArrivalTurn(s)?.choices.find(id=>normalizeModelReply(palaceArrivalLine(id)?.ar)===normalizeModelReply(text))||null:null;
export const PALACE_ARRIVAL_WORK_WORDS=['palaceArrivalPetition','mawdu','wathiqa','maktaba','hadiqa'];
export function canonicalPalaceArrivalCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.palaceArrival||freshPalaceArrival();
 if(!e||!o?.position||!palaceArrivalAvailable(state,demo))return null;
 if(e.type==='skip')return demo&&PALACE_ARRIVAL_DEMO_SKIPS.includes(e.id)&&(e.variant===undefined||PALACE_ARRIVAL_VARIANTS.includes(e.variant))&&(!s.variant||!e.variant||s.variant===e.variant)?{type:'skip',id:e.id,variant:s.variant||e.variant||'library-first'}:null;
 const map=projectPalaceArrivalSpace(o.map,s.work);
 if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.playerTarget&&physical.playerTarget.map===o.map&&(physical.playerTarget.x!==o.position.x||physical.playerTarget.y!==o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(x=>x.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('palaceArrivalNadir')&&PALACE_ARRIVAL_VARIANTS.includes(e.variant)?{type:'start',variant:e.variant,map:o.map,person:'palaceArrivalNadir'}:null;
 if(e.type==='meet'){const id=palaceArrivalNextPerson(s);return id&&e.person===id&&person(id)?{type:'meet',person:id,map:o.map}:null;}
 if(e.type==='inspect-files')return s.phase==='inspect-files'&&object('palaceArrival-old-register-card')&&taught(PALACE_ARRIVAL_WORK_WORDS)&&['book-copy','garden-door'].includes(e.firstTopic)&&['book-copy','garden-door'].includes(e.secondTopic)?{type:e.type,firstTopic:e.firstTopic,secondTopic:e.secondTopic,map:o.map}:null;
 if(['file-first','file-second'].includes(e.type))return s.phase===e.type&&object(e.type==='file-first'?'palaceArrival-first-form-card':'palaceArrival-second-form-card')&&taught(PALACE_ARRIVAL_WORK_WORDS)&&['library','garden'].includes(e.office)&&['book-copy','garden-door'].includes(e.topic)?{type:e.type,office:e.office,topic:e.topic,map:o.map}:null;
 const c=palaceArrivalConversation(s),t=palaceArrivalTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={id:c.id,turn:s.turn,revision:s.revision,map:o.map,person:c.person};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!palaceArrivalCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenPalaceArrivalReply(s,e.text):e.selected;
   return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const r=palaceArrivalReadings(s).find(x=>x.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(s.phase!=='reported'||!r||o.map!==r.map||!object(r.object)||!taught(r.words))return null;
  const line=e.type==='reading-model'?e.line:e.selected;return r.models.includes(line)?{type:e.type,id:r.id,map:o.map,...(e.type==='reading-model'?{line}:{selected:line})}:null;
 }
 if(e.type==='return')return s.phase==='reported'&&person(PALACE_ARRIVAL_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(x=>x.activity==='palace-arrival-rest'&&near(x))?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.phase==='reported'&&person('palaceArrivalSami')&&['read','summarise'].includes(e.id)&&taught(['palaceArrivalSummary','palaceArrivalStatement'])?{type:e.type,id:e.id,map:o.map}:null;
 return null;
}
