import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {freshPalaceGallery,palaceGalleryConversation,palaceGalleryTurn,palaceGalleryReadings,palaceGalleryReturnSpecs,palaceGalleryNextPerson,PALACE_GALLERY_DEMO_SKIPS,palaceGalleryLine} from './palaceGallery.js';
import {PALACE_GALLERY_VARIANTS,palaceGalleryComparisons,palaceGalleryRevision,palaceGalleryComparisonModels} from './palaceGalleryWork.js';
import {projectPalaceGallerySpace} from './palaceGalleryProjection.js';
import {palaceChanceryStoryReady} from './palaceChanceryReadiness.js';
export const PALACE_GALLERY_REQUIRED_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village','coastal_port'];
export const palaceGalleryAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.palaceChanceryPassed===true&&palaceChanceryStoryReady(state.oasisJourney?.palaceChancery)&&PALACE_GALLERY_REQUIRED_PAGES.every(id=>state.oasisJourney?.campaign?.pages?.includes(id)));
export function palaceGalleryCanWrite(o,s,demo=false){const t=palaceGalleryTurn(s),c=palaceGalleryConversation(s);return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenPalaceGalleryReply=(s,text)=>typeof text==='string'?palaceGalleryTurn(s)?.choices.find(id=>normalizeModelReply(palaceGalleryLine(id)?.ar)===normalizeModelReply(text))||null:null;
export const PALACE_GALLERY_WORK_WORDS=['palaceGalleryComparison','palaceGalleryWording','palaceGalleryVowel','palaceGalleryAccuracy','kitab','satr','maana'];
export const palaceGalleryCurrentComparison=s=>s.phase==='compare-originals'?palaceGalleryComparisons(s.work)[s.work.comparisons.length]:s.phase==='compare-amendment'?palaceGalleryRevision(s.work):null;
export function palaceGalleryCanWriteComparison(o,s,demo=false){const spec=palaceGalleryCurrentComparison(s);return Boolean(spec&&(demo||o.profile!=='beginner'&&s.comparisonModels[spec.id]?.length===4&&PALACE_GALLERY_WORK_WORDS.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export function canonicalPalaceGalleryCommand(state,e,demo=false,physical={}){const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.palaceGallery||freshPalaceGallery();if(!e||!o?.position||!palaceGalleryAvailable(state,demo))return null;
 if(e.type==='skip')return demo&&PALACE_GALLERY_DEMO_SKIPS.includes(e.id)&&(e.variant===undefined||PALACE_GALLERY_VARIANTS.includes(e.variant))&&(!s.variant||!e.variant||s.variant===e.variant)?{type:'skip',id:e.id,variant:s.variant||e.variant||PALACE_GALLERY_VARIANTS[0]}:null;
 const map=projectPalaceGallerySpace(o.map,s.work);if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.playerTarget&&physical.playerTarget.map===o.map&&(physical.playerTarget.x!==o.position.x||physical.playerTarget.y!==o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(x=>x.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;},person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p)),taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('palaceGalleryHusayn')&&PALACE_GALLERY_VARIANTS.includes(e.variant)?{type:'start',variant:e.variant,map:o.map,person:'palaceGalleryHusayn'}:null;
 if(e.type==='meet'){const id=palaceGalleryNextPerson(s);return id&&e.person===id&&person(id)?{type:'meet',person:id,map:o.map}:null;}
 if(['compare-model','compare','compare-amendment'].includes(e.type)){
  const spec=palaceGalleryCurrentComparison(s);if(!spec||e.id!==spec.id||!object(spec.object)||!taught(PALACE_GALLERY_WORK_WORDS))return null;const models=palaceGalleryComparisonModels(spec);
  if(e.type==='compare-model')return models.includes(e.line)?{type:e.type,id:spec.id,line:e.line,map:o.map}:null;
  if(e.type!==(s.phase==='compare-originals'?'compare':'compare-amendment')||!['selected','written'].includes(e.mode)||e.mode==='written'&&(!palaceGalleryCanWriteComparison(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
  const passage=e.mode==='written'?models.slice(0,2).find(id=>normalizeModelReply(palaceGalleryLine(id).ar)===normalizeModelReply(e.text)):e.passage;
  return models.slice(0,2).includes(passage)&&models.slice(2).includes(e.ending)&&['book-present','book-read','line-read','paper-from-book'].includes(e.meaning)?{type:e.type,id:spec.id,passage,ending:e.ending,meaning:e.meaning,mode:e.mode,map:o.map}:null;
 }
 const c=palaceGalleryConversation(s),t=palaceGalleryTurn(s);if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;const context={id:c.id,turn:s.turn,revision:s.revision,map:o.map,person:c.person};
  if(e.type==='answer'){if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!palaceGalleryCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;const selected=e.mode==='written'?writtenPalaceGalleryReply(s,e.text):e.selected;return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;}
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const r=palaceGalleryReadings(s).find(x=>x.id===e.id),ret=palaceGalleryReturnSpecs(s).find(x=>x.id===e.id);
 if(['reading-model','reading'].includes(e.type)){if(s.phase!=='reported'||!r||o.map!==r.map||!object(r.object)||!taught(r.words))return null;const line=e.type==='reading-model'?e.line:e.selected;return r.models.includes(line)?{type:e.type,id:r.id,map:o.map,...(e.type==='reading-model'?{line}:{selected:line})}:null;}
 if(['return-model','return'].includes(e.type)){if(s.phase!=='reported'||!ret||o.map!==ret.map||!person(ret.id)||!taught(ret.words))return null;const line=e.type==='return-model'?e.line:e.selected;return ret.models.includes(line)?{type:e.type,id:ret.id,map:o.map,...(e.type==='return-model'?{line}:{selected:line})}:null;}
 if(e.type==='rest')return map.objects.some(x=>x.activity==='palace-gallery-rest'&&near(x))?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.phase==='reported'&&person('palaceGallerySuhail')&&['hear','compare'].includes(e.id)&&taught(['palaceGalleryPronunciation','palaceGalleryComparison'])?{type:e.type,id:e.id,map:o.map}:null;return null;
}
