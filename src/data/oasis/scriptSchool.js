import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
const line=(ar,en)=>({ar,en,source:'original fusha Script School exchange; docs/complete-game/library-script-school.md',review:'pending-native-review'});
export const SCRIPT_LINES={
 scDescribe:line('مَا الْوَصْفُ؟','What is the description?'),
 scNeedPen:line('أَحْتَاجُ إِلَى قَلَمٍ.','I need a pen.'),
 scNeedNotebook:line('أَحْتَاجُ إِلَى دَفْتَرٍ.','I need a notebook.'),
 scNeedCard:line('أَحْتَاجُ إِلَى بِطَاقَةٍ.','I need a card.'),
 scNeedBoard:line('أَحْتَاجُ إِلَى لَوْحَةٍ.','I need a board.'),
 scLongPen:line('قَلَمٌ طَوِيلٌ','a long pen'),scShortPen:line('قَلَمٌ قَصِيرٌ','a short pen'),
 scNewNotebook:line('دَفْتَرٌ جَدِيدٌ','a new notebook'),scOldNotebook:line('دَفْتَرٌ قَدِيمٌ','an old notebook'),
 scBigCard:line('بِطَاقَةٌ كَبِيرَةٌ','a big card'),scSmallCard:line('بِطَاقَةٌ صَغِيرَةٌ','a small card'),
 scCleanBoard:line('لَوْحَةٌ نَظِيفَةٌ','a clean board'),scDirtyBoard:line('لَوْحَةٌ وَسِخَةٌ','a dirty board'),
 scBigBook:line('كِتَابٌ كَبِيرٌ','a big book'),scSmallBook:line('كِتَابٌ صَغِيرٌ','a small book'),
 scNewBook:line('كِتَابٌ جَدِيدٌ','a new book'),scNewCard:line('بِطَاقَةٌ جَدِيدَةٌ','a new card'),
 scEasyLesson:line('دَرْسٌ سَهْلٌ','an easy lesson'),scClearLine:line('سَطْرٌ وَاضِحٌ','a clear line of writing'),scBeautifulShape:line('شَكْلٌ جَمِيلٌ','a beautiful shape'),
};
export const SCRIPT_REQUESTS=[
 {id:'pen',learner:'salim',name:'Salim',map:'scriptclass',site:'class',need:'scNeedPen',answer:'scLongPen',choices:['scShortPen','scLongPen'],words:['qalam','tawil','qasir'],noun:'قَلَمٌ',adjectives:['طَوِيلَةٌ','طَوِيلٌ'],ending:1},
 {id:'notebook',learner:'salim',name:'Salim',map:'scriptclass',site:'class',need:'scNeedNotebook',answer:'scNewNotebook',choices:['scNewNotebook','scOldNotebook'],words:['daftar','jadid','qadim'],noun:'دَفْتَرٌ',adjectives:['جَدِيدٌ','جَدِيدَةٌ'],ending:0},
 {id:'card',learner:'wafa',name:'Wafa',map:'practicegarden',site:'garden',need:'scNeedCard',answer:'scSmallCard',choices:['scBigCard','scSmallCard'],words:['bitaqa','kabir','saghir'],noun:'بِطَاقَةٌ',adjectives:['صَغِيرٌ','صَغِيرَةٌ'],ending:1},
 {id:'board',learner:'wafa',name:'Wafa',map:'practicegarden',site:'garden',need:'scNeedBoard',answer:'scCleanBoard',choices:['scCleanBoard','scDirtyBoard'],words:['lawha','nazif','wasikh'],noun:'لَوْحَةٌ',adjectives:['نَظِيفَةٌ','نَظِيفٌ'],ending:0},
];
export const SCRIPT_AGREEMENT=[
 {id:'big-book',answer:'scBigBook',choices:['scBigCard','scBigBook'],words:['kitab','bitaqa','kabir'],cue:'A big book: book is masculine, so its adjective here is kabīr.'},
 {id:'small-card',answer:'scSmallCard',choices:['scSmallCard','scSmallBook'],words:['kitab','bitaqa','saghir'],cue:'A small card: card is feminine, so its adjective here ends in ta marbuta.'},
 {id:'new-book',answer:'scNewBook',choices:['scNewCard','scNewBook'],words:['kitab','bitaqa','jadid'],cue:'A new book: compare the whole noun phrase with a new card.'},
 {id:'new-card',answer:'scNewCard',choices:['scNewCard','scNewBook'],words:['kitab','bitaqa','jadid'],cue:'A new card: the feminine ending belongs on this adjective too.'},
];
export const SCRIPT_PRACTICE=[{id:'easy',line:'scEasyLesson',words:['dars','sahl']},{id:'clear',line:'scClearLine',words:['satr','wadih']},{id:'beautiful',line:'scBeautifulShape',words:['shakl','jamil']}];
export const scriptRequest=s=>SCRIPT_REQUESTS[s.confirmed.length]||null;
export function scriptTurn(s){const r=scriptRequest(s);if(!r)return null;return [
 {prompt:r.need,answer:'scDescribe',choices:['scDescribe','shukran'],cue:`${r.name} needs a useful note. Ask for the description.`},
 {prompt:r.answer,answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:r.answer,cue:'Ask to hear the description again. The actual description will play.'},
 {prompt:r.need,answer:r.answer,choices:r.choices,cue:'Confirm the description you heard.'},
 {prompt:'scDescribe',answer:r.answer,choices:[...r.choices].reverse(),cue:'Confirm the familiar description again. You can write before opening the current models.'},
 ][s.turn]||null;}
export const scriptLine=(id,words)=>SCRIPT_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenScriptReply=(s,text,words)=>scriptTurn(s)?.choices.find(id=>normalizeModelReply(scriptLine(id,words)?.ar)===normalizeModelReply(text))||null;
export const freshScriptSchool=()=>({phase:'idle',turn:0,confirmed:[],assembled:[],installed:[],heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],assemblyModels:[],agreement:[],agreementModels:{},practice:null,returns:[],attempts:[]});
const clearTurn=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
export function applyScriptEvent(s,e,demo=false){
 if(!e)return;const r=scriptRequest(s),spec=scriptTurn(s);
 if(e.type==='start'&&s.phase==='idle')s.phase='talking';
 if(s.phase==='talking'&&spec){
  if(e.type==='hear'&&e.id===r.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&spec.repeat&&s.heard){s.replayed=true;s.repetitions=Math.min(40,s.repetitions+1);}
  if(e.type==='answer'&&e.id===r.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==spec.choices.length||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;
   if(!demo)s.attempts=[...s.attempts,{id:r.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-script-description'}].slice(-80);
   if(correct){s.turn++;clearTurn(s);if(s.turn===4){s.confirmed.push(r.id);s.turn=0;if(s.confirmed.length===4)s.phase='assembling';}}else s.supported=true;
  }
 }
 const request=SCRIPT_REQUESTS.find(r=>r.id===e.id);
 if(e.type==='assembly-model'&&s.phase==='assembling'&&request)add(s.assemblyModels,request.id);
 if(e.type==='assemble'&&s.phase==='assembling'&&request&&s.assemblyModels.includes(e.id)&&e.ending===request.ending){add(s.assembled,e.id);if(s.assembled.length===4)s.phase='ready';}
 if(e.type==='install'&&s.phase==='ready'&&['class','garden'].includes(e.site)){add(s.installed,e.site);if(s.installed.length===2)s.phase='reported';}
 if(e.type==='return'&&s.installed.includes(e.site))add(s.returns,e.site);
 const p=SCRIPT_AGREEMENT.find(p=>p.id===e.id);
 if(e.type==='agreement-model'&&p&&p.choices.includes(e.line)){s.agreementModels[p.id]??=[];add(s.agreementModels[p.id],e.line);}
 if(e.type==='agreement'&&p&&s.agreementModels[p.id]?.length===2&&e.selected===p.answer)add(s.agreement,p.id);
 if(e.type==='practice'&&SCRIPT_PRACTICE.some(p=>p.id===e.id))s.practice=e.id;
 if(e.type==='skip'&&demo){
  if(e.id==='talk'&&['idle','talking'].includes(s.phase)){s.confirmed=SCRIPT_REQUESTS.map(r=>r.id);s.turn=0;clearTurn(s);s.phase='assembling';}
  if(e.id==='assemble'&&!['ready','reported'].includes(s.phase)){s.confirmed=SCRIPT_REQUESTS.map(r=>r.id);s.assembled=[...s.confirmed];s.turn=0;clearTurn(s);s.phase='ready';}
  if(e.id==='agreement')s.agreement=SCRIPT_AGREEMENT.map(p=>p.id);
 }
}
export function validateScriptSchool(v){
 if(v===undefined)return freshScriptSchool();
 const fail=()=>{throw new Error('This Script School record is invalid. Your current game has not changed.');};
 if(!v||!['idle','talking','assembling','ready','reported'].includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>3||['heard','supported','replayed'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>40||v.practice!==null&&!SCRIPT_PRACTICE.some(p=>p.id===v.practice))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const ids=SCRIPT_REQUESTS.map(r=>r.id),confirmed=list(v.confirmed,ids),assembled=list(v.assembled,ids),installed=list(v.installed,['class','garden']),returns=list(v.returns,installed),assemblyModels=list(v.assemblyModels,ids),agreement=list(v.agreement,SCRIPT_AGREEMENT.map(p=>p.id));
 const spec=scriptTurn({...v,confirmed}),models=list(v.models,spec?.choices||[]),practised=list(v.practised,['scDescribe','shukran','dpRepeat',...SCRIPT_REQUESTS.flatMap(r=>r.choices)]);
 if(confirmed.some((id,i)=>id!==ids[i])||assembled.some(id=>!confirmed.includes(id))||assemblyModels.some(id=>!confirmed.includes(id))||v.phase==='idle'&&(confirmed.length||v.turn||v.repetitions||practised.length)||v.phase==='talking'&&confirmed.length===4||['assembling','ready','reported'].includes(v.phase)&&confirmed.length!==4||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||['idle','talking'].includes(v.phase)&&(assembled.length||assemblyModels.length||installed.length)||v.phase==='assembling'&&(assembled.length===4||installed.length)||['ready','reported'].includes(v.phase)&&assembled.length!==4||v.phase==='ready'&&installed.length===2||v.phase==='reported'&&installed.length!==2||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 if(!v.agreementModels||typeof v.agreementModels!=='object'||Array.isArray(v.agreementModels)||Object.keys(v.agreementModels).some(id=>!SCRIPT_AGREEMENT.some(p=>p.id===id)))fail();
 const agreementModels=Object.fromEntries(Object.entries(v.agreementModels).map(([id,a])=>[id,list(a,SCRIPT_AGREEMENT.find(p=>p.id===id).choices)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>80||v.phase==='idle'&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const index=ids.indexOf(a?.id),step=index<0?null:scriptTurn({confirmed:ids.slice(0,index),turn:a.turn});if(!step||!Number.isInteger(a.turn)||index>confirmed.length||index===confirmed.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['written','selected'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-script-description'};});
 return {phase:v.phase,turn:v.turn,confirmed,assembled,installed,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,assemblyModels,agreement,agreementModels,practice:v.practice,returns,attempts};
}
export function scriptObjective(map,s=freshScriptSchool()){
 if(!['scriptcourt','practicegarden','scriptclass','vowelroom','letterworkshop','scripthome'].includes(map))return null;
 if(map==='vowelroom')return 'Yusra compares masculine and feminine descriptions at the vowel desk.';
 if(map==='scripthome')return 'Choose a personal practice card for Tasnim’s desk.';
 if(s.phase==='idle')return 'Meet Tasnim beside the lesson board in the school court.';
 if(s.phase==='talking')return `Meet ${scriptRequest(s).name} in the ${scriptRequest(s).site==='class'?'script class':'practice garden'} for the next description.`;
 if(s.phase==='assembling')return 'Najwa can help assemble the four notes in the letter workshop.';
 if(s.phase==='ready')return `Bring the notes to the ${s.installed.includes('class')?'practice garden':s.installed.includes('garden')?'script class':'script class and practice garden'}.`;
 return 'The learners have their notes. Study the four descriptions with Yusra, then meet Tasnim.';
}
