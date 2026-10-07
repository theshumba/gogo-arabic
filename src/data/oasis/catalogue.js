import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
const line=(ar,en)=>({ar,en,source:'original fusha catalogue exchange; docs/complete-game/library-catalogue.md',review:'pending-native-review'});
export const CATALOGUE_LINES={
 caWhich:line('أَيُّ نُسْخَةٍ؟','Which copy?'),
 caNeedDictionary:line('أَحْتَاجُ إِلَى مُعْجَمٍ.','I need a dictionary.'),
 caNeedStory:line('أَحْتَاجُ إِلَى قِصَّةٍ.','I need a story.'),
 caNeedMagazine:line('أَحْتَاجُ إِلَى مَجَلَّةٍ.','I need a magazine.'),
 caNearDictionary:line('هَذَا الْمُعْجَمُ.','This dictionary.'),
 caFarDictionary:line('ذَلِكَ الْمُعْجَمُ.','That dictionary.'),
 caNearStory:line('هَذِهِ الْقِصَّةُ.','This story.'),
 caFarStory:line('تِلْكَ الْقِصَّةُ.','That story.'),
 caNearMagazine:line('هَذِهِ الْمَجَلَّةُ.','This magazine.'),
 caFarMagazine:line('تِلْكَ الْمَجَلَّةُ.','That magazine.'),
 caThisBook:line('هَذَا كِتَابٌ.','This is a book.'),
 caThatBook:line('ذَلِكَ كِتَابٌ.','That is a book.'),
 caThisCard:line('هَذِهِ بِطَاقَةٌ.','This is a card.'),
 caThatCard:line('تِلْكَ بِطَاقَةٌ.','That is a card.'),
};
export const CATALOGUE_REQUESTS=[
 {id:'dictionary',word:'mujam',reader:'Nadim',need:'caNeedDictionary',near:'caNearDictionary',far:'caFarDictionary',stand:'far',title:'Road words',card:1},
 {id:'story',word:'qissa',reader:'Sahar',need:'caNeedStory',near:'caNearStory',far:'caFarStory',stand:'near',title:'The lantern walk',card:2},
 {id:'magazine',word:'majalla',reader:'Amir',need:'caNeedMagazine',near:'caNearMagazine',far:'caFarMagazine',stand:'far',title:'Courtyard notes',card:3},
];
export const CATALOGUE_TALK_WORDS=['hadha','hadhihi','dhalika','tilka','nuskha','mujam','qissa','majalla','shukran'];
export const CATALOGUE_POINTING=[
 {id:'near-book',answer:'caThisBook',choices:['caThatBook','caThisBook'],words:['hadha','dhalika','kitab'],cue:'A book rests beside the speaker. Say: This is a book.'},
 {id:'far-book',answer:'caThatBook',choices:['caThisBook','caThatBook'],words:['hadha','dhalika','kitab'],cue:'A book rests on the far stand. Say: That is a book.'},
 {id:'near-card',answer:'caThisCard',choices:['caThisCard','caThatCard'],words:['hadhihi','tilka','bitaqa'],cue:'A card rests beside the speaker. Say: This is a card.'},
 {id:'far-card',answer:'caThatCard',choices:['caThatCard','caThisCard'],words:['hadhihi','tilka','bitaqa'],cue:'A card rests on the far stand. Say: That is a card.'},
];
export const catalogueRequest=s=>CATALOGUE_REQUESTS[s.collected.length]||null;
export function catalogueTurn(s){const r=catalogueRequest(s);if(!r)return null;const chosen=r[r.stand],choices=[r.near,r.far];return [
 {prompt:r.need,answer:'caWhich',choices:['caWhich','shukran'],cue:`Basil reads ${r.reader}’s request. Ask which copy is needed.`},
 {prompt:chosen,answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:chosen,cue:'Ask to hear the description again. Basil will repeat the actual words.'},
 {prompt:'caWhich',answer:chosen,choices,cue:'Confirm the copy Basil indicated. Distance is measured from his place between the stands.'},
 {prompt:'caWhich',answer:chosen,choices:[...choices].reverse(),cue:'Confirm it once more before taking the book. You can write the familiar reply before opening its models.'},
 ][s.turn]||null;}
export const catalogueLine=(id,words)=>CATALOGUE_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenCatalogueReply=(s,text,words)=>catalogueTurn(s)?.choices.find(id=>normalizeModelReply(catalogueLine(id,words)?.ar)===normalizeModelReply(text))||null;
export const freshCatalogue=()=>({phase:'idle',turn:0,collected:[],copied:[],heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],pointing:[],pointingModels:{},reading:null,returns:0,attempts:[]});
const clearTurn=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const phases=['idle','searching','choosing','copying','ready','reported'];
export function applyCatalogueEvent(s,e,demo=false){
 if(!e)return;const spec=catalogueTurn(s),r=catalogueRequest(s),add=(a,id)=>{if(!a.includes(id))a.push(id);};
 if(e.type==='start'&&s.phase==='idle')s.phase='searching';
 if(s.phase==='searching'&&spec){
  if(e.type==='hear'&&e.turn===s.turn&&e.id===r.id)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&spec.repeat&&s.heard){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.turn===s.turn&&e.id===r.id&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==spec.choices.length||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;
   if(!demo)s.attempts=[...s.attempts,{id:r.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-catalogue-exchange'}].slice(-60);
   if(correct){s.turn++;clearTurn(s);if(s.turn===4)s.phase='choosing';}else s.supported=true;
  }
 }
 if(e.type==='collect'&&s.phase==='choosing'&&r&&e.stand===r.stand){s.collected.push(r.id);s.turn=0;s.phase=s.collected.length===3?'copying':'searching';}
 if(e.type==='copy'&&s.phase==='copying'&&CATALOGUE_REQUESTS.find(r=>r.id===e.id)?.word===e.word){add(s.copied,e.id);if(s.copied.length===3)s.phase='ready';}
 if(e.type==='deliver'&&s.phase==='ready')s.phase='reported';
 if(e.type==='return'&&s.phase==='reported')s.returns=Math.min(20,s.returns+1);
 const p=CATALOGUE_POINTING.find(p=>p.id===e.id);
 if(e.type==='pointing-model'&&p&&p.choices.includes(e.line)){s.pointingModels[p.id]??=[];add(s.pointingModels[p.id],e.line);}
 if(e.type==='pointing'&&p&&s.pointingModels[p.id]?.length===2&&e.selected===p.answer)add(s.pointing,p.id);
 if(e.type==='reading'&&CATALOGUE_REQUESTS.some(r=>r.word===e.word))s.reading=e.word;
 if(e.type==='skip'&&demo){
  if(e.id==='search'&&['idle','searching','choosing'].includes(s.phase)){s.collected=CATALOGUE_REQUESTS.map(r=>r.id);s.turn=0;clearTurn(s);s.phase='copying';}
  if(e.id==='copy'&&!['ready','reported'].includes(s.phase)){s.collected=CATALOGUE_REQUESTS.map(r=>r.id);s.copied=[...s.collected];s.turn=0;clearTurn(s);s.phase='ready';}
  if(e.id==='pointing')s.pointing=CATALOGUE_POINTING.map(p=>p.id);
 }
}
export function validateCatalogue(v){
 if(v===undefined)return freshCatalogue();
 const fail=()=>{throw new Error('This Catalogue record is invalid. Your current game has not changed.');};
 if(!v||!phases.includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>4||['heard','supported','replayed'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||!Number.isInteger(v.returns)||v.returns<0||v.returns>20||v.reading!==null&&!CATALOGUE_REQUESTS.some(r=>r.word===v.reading))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const ids=CATALOGUE_REQUESTS.map(r=>r.id),collected=list(v.collected,ids),copied=list(v.copied,ids),pointing=list(v.pointing,CATALOGUE_POINTING.map(p=>p.id));
 const spec=catalogueTurn({...v,collected}),replies=['caWhich','shukran','dpRepeat',...CATALOGUE_REQUESTS.flatMap(r=>[r.near,r.far])],models=list(v.models,spec?.choices||[]),practised=list(v.practised,replies);
 if(collected.some((id,i)=>id!==ids[i])||copied.some(id=>!collected.includes(id))||v.phase==='idle'&&(v.turn||collected.length||v.repetitions||practised.length)||['searching','choosing'].includes(v.phase)&&collected.length===3||['copying','ready','reported'].includes(v.phase)&&collected.length!==3||v.phase==='choosing'&&v.turn!==4||v.phase==='searching'&&v.turn===4||['idle','copying','ready','reported'].includes(v.phase)&&v.turn||['ready','reported'].includes(v.phase)&&copied.length!==3||!['copying','ready','reported'].includes(v.phase)&&copied.length||v.phase==='copying'&&copied.length===3||v.phase!=='searching'&&(v.heard||models.length||v.supported||v.replayed)||v.supported&&!v.heard||models.length&&!v.supported||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions)||v.returns&&v.phase!=='reported')fail();
 if(!v.pointingModels||Array.isArray(v.pointingModels)||typeof v.pointingModels!=='object'||Object.keys(v.pointingModels).some(id=>!CATALOGUE_POINTING.some(p=>p.id===id)))fail();
 const pointingModels=Object.fromEntries(Object.entries(v.pointingModels).map(([id,a])=>[id,list(a,CATALOGUE_POINTING.find(p=>p.id===id).choices)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||v.phase==='idle'&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const index=ids.indexOf(a?.id),step=index<0?null:catalogueTurn({collected:ids.slice(0,index),turn:a.turn});if(!step||!Number.isInteger(a.turn)||index>collected.length||index===collected.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['written','selected'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-catalogue-exchange'};});
 return {phase:v.phase,turn:v.turn,collected,copied,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,pointing,pointingModels,reading:v.reading,returns:v.returns,attempts};
}
export function catalogueObjective(map,s=freshCatalogue()){
 if(map==='cataloguehall')return ({idle:'Dima’s index cabinet holds three readers’ requests. Meet her beside it.',searching:'Meet Basil beyond the middle arch to identify the requested copies.',choosing:'Take the copy Basil described from its actual stand.',copying:'Bring the three books to Hana, through the hall’s right-hand arch.',ready:'The cards are ready. Bring the books to the quiet study, beyond the shelf crossing.',reported:'Books delivered. Study four examples in the index room, then meet Dima.'})[s.phase];
 if(map==='shelfcrossing')return ['copying','ready','reported'].includes(s.phase)?'The requested copies are set aside. Return to the hall or visit the readers.':s.phase==='choosing'?'Take the requested copy. Near and far are measured from Basil.':'Basil stands beside the near book. The other stand is farther north.';
 if(map==='indexroom')return 'The supported card compares this and that in complete sentences.';
 if(map==='copydesk')return 'Hana matches the recovered books to their index cards.';
 if(map==='quietstudy')return s.phase==='reported'?'The readers have their books. Return to read with them.':'Nadim, Sahar and Amir are waiting for their books.';
 if(map==='cataloguerhome')return 'Choose a book for Dima’s personal reading list.';
 return null;
}
