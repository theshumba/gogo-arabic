import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {freshPalaceChancery,palaceChanceryConversation,palaceChanceryTurn,palaceChanceryReadings,palaceChanceryNextPerson,PALACE_CHANCERY_DEMO_SKIPS,palaceChanceryLine} from './palaceChancery.js';
import {PALACE_CHANCERY_VARIANTS,palaceChanceryParts,palaceChanceryPartSlot,PALACE_CHANCERY_ATTACHMENTS,PALACE_CHANCERY_RECIPIENTS} from './palaceChanceryWork.js';
import {PALACE_CHANCERY_RETURNS} from './palaceChanceryPlaces.js';
import {projectPalaceChancerySpace} from './palaceChanceryProjection.js';
export const PALACE_CHANCERY_REQUIRED_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village','coastal_port'];
export const palaceChanceryAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.palaceArrivalPassed===true&&PALACE_CHANCERY_REQUIRED_PAGES.every(id=>state.oasisJourney?.campaign?.pages?.includes(id)));
export function palaceChanceryCanWrite(o,s,demo=false){const t=palaceChanceryTurn(s),c=palaceChanceryConversation(s);return Boolean(t?.familiarWrite&&(demo||o?.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenPalaceChanceryReply=(s,text)=>typeof text==='string'?palaceChanceryTurn(s)?.choices.find(id=>normalizeModelReply(palaceChanceryLine(id)?.ar)===normalizeModelReply(text))||null:null;
export const PALACE_CHANCERY_WORK_WORDS=['palaceChanceryDraft','palaceChanceryBody','palaceArrivalOpening','palaceArrivalConclusion','palaceArrivalAttachment','unwan','mustalim'];
export const palaceChanceryPartChoices=(s,id)=>{const slot=palaceChanceryPartSlot(s.work[id]);return slot==='opening'||slot==='closing'?['pcOpening','pcClosing']:id==='one'?['pcReadingMorning',palaceChanceryParts(s.work,'two')[1]]:['pcGardenMorning','pcGardenEvening'];};
export function palaceChanceryCanWritePart(o,s,id,demo=false){return Boolean(['one','two'].includes(id)&&palaceChanceryPartSlot(s.work[id])&&(demo||o.profile!=='beginner'&&palaceChanceryPartChoices(s,id).every(line=>s.practised.includes(line))&&PALACE_CHANCERY_WORK_WORDS.every(word=>o.words?.[word]?.modalities?.read?.taughtAt)));}
export function canonicalPalaceChanceryCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.palaceChancery||freshPalaceChancery();if(!e||!o?.position||!palaceChanceryAvailable(state,demo))return null;
 if(e.type==='skip')return demo&&PALACE_CHANCERY_DEMO_SKIPS.includes(e.id)&&(e.variant===undefined||PALACE_CHANCERY_VARIANTS.includes(e.variant))&&(!s.variant||!e.variant||s.variant===e.variant)?{type:'skip',id:e.id,variant:s.variant||e.variant||PALACE_CHANCERY_VARIANTS[0]}:null;
 const map=projectPalaceChancerySpace(o.map,s.work);
 if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.playerTarget&&physical.playerTarget.map===o.map&&(physical.playerTarget.x!==o.position.x||physical.playerTarget.y!==o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(x=>x.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p)),taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('palaceChanceryMaha')&&PALACE_CHANCERY_VARIANTS.includes(e.variant)?{type:'start',variant:e.variant,map:o.map,person:'palaceChanceryMaha'}:null;
 if(e.type==='meet'){const id=palaceChanceryNextPerson(s);return id&&e.person===id&&person(id)?{type:'meet',person:id,map:o.map}:null;}
 const letter=s.phase==='first-writing'||s.phase==='first-despatch'?'one':s.phase==='second-writing'||s.phase==='second-despatch'?'two':null;
 if(['compose-part','attach','collate','despatch'].includes(e.type)){
  if(!letter||e.letter!==letter||!taught(PALACE_CHANCERY_WORK_WORDS))return null;
  const writing=s.phase.endsWith('-writing'),despatch=s.phase.endsWith('-despatch');
  if(e.type==='compose-part'){
   if(!writing||!object('palaceChancery-letter-'+letter+'-card')||e.slot!==palaceChanceryPartSlot(s.work[letter])||!['selected','written'].includes(e.mode))return null;
   if(e.mode==='written'&&(!palaceChanceryCanWritePart(o,s,letter,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const choices=palaceChanceryPartChoices(s,letter),line=e.mode==='written'?choices.find(id=>normalizeModelReply(palaceChanceryLine(id).ar)===normalizeModelReply(e.text)):e.line;
   return choices.includes(line)&&(demo||s.practised.includes(line))?{type:e.type,letter,slot:e.slot,line,mode:e.mode,map:o.map}:null;
  }
  if(e.type==='attach')return writing&&PALACE_CHANCERY_ATTACHMENTS[letter].includes(e.attachment)&&object('palaceChancery-'+e.attachment+'-card')?{type:e.type,letter,attachment:e.attachment,map:o.map}:null;
  if(e.type==='collate')return writing&&object('palaceChancery-collation-card')&&['library','garden'].includes(e.recipient)&&Number.isInteger(e.attachmentCount)&&[1,2].includes(e.attachmentCount)?{type:e.type,letter,recipient:e.recipient,attachmentCount:e.attachmentCount,map:o.map}:null;
  return despatch&&object('palaceChancery-despatch-card')&&['library','garden'].includes(e.recipient)?{type:e.type,letter,recipient:e.recipient,map:o.map}:null;
 }
 const c=palaceChanceryConversation(s),t=palaceChanceryTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={id:c.id,turn:s.turn,revision:s.revision,map:o.map,person:c.person};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!palaceChanceryCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenPalaceChanceryReply(s,e.text):e.selected;
   return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const r=palaceChanceryReadings(s).find(x=>x.id===e.id);
 if(['reading-model','reading'].includes(e.type)){if(s.phase!=='reported'||!r||o.map!==r.map||!object(r.object)||!taught(r.words))return null;const line=e.type==='reading-model'?e.line:e.selected;return r.models.includes(line)?{type:e.type,id:r.id,map:o.map,...(e.type==='reading-model'?{line}:{selected:line})}:null;}
 if(e.type==='return')return s.phase==='reported'&&person(PALACE_CHANCERY_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(x=>x.activity==='palace-chancery-rest'&&near(x))?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.phase==='reported'&&person('palaceChanceryTalal')&&['read','write'].includes(e.id)&&taught(['palaceChanceryStyle','palaceChanceryConciseness'])?{type:e.type,id:e.id,map:o.map}:null;
 return null;
}
