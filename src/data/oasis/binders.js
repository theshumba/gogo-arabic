import { normalizeModelReply } from '../opening/modelReply.js';
import { DEPARTURE_LINES } from './caravanDeparture.js';
const line=(ar,en)=>({ar,en,source:'original fusha practice-book exchange; docs/complete-game/library-binders.md',review:'pending-native-review'});
export const BINDERS_LINES={
 bdTorn:line('هَذَا الْكِتَابُ مُمَزَّقٌ.','This book is torn.'),
 bdPages:line('الصَّفَحَاتُ جَافَّةٌ.','The pages are dry.'),
 bdThread:line('نَحْتَاجُ إِلَى خَيْطٍ.','We need thread.'),
 bdNeed:line('مَاذَا نَحْتَاجُ؟','What do we need?'),
 bdUseThread:line('نَحْتَاجُ إِلَى خَيْطٍ.','We need thread.'),
 bdUseCover:line('نَحْتَاجُ إِلَى غِلَافٍ.','We need a cover.'),
 bdCover:line('وَالْغِلَافُ؟','And the cover?'),
 bdReady:line('الْكِتَابُ جَاهِزٌ.','The book is ready.'),
};
export const BINDER_LEAVES=[{id:'first',mark:'١',word:'jamal'},{id:'second',mark:'٢',word:'jumal'},{id:'third',mark:'٣',word:'ilm'}];
export const BINDER_VOWELS=[
 {id:'vowels',words:['jamal','jumal'],answer:'jumal',hint:'Fatḥa gives the short a in camel. Ḍamma gives the short u in sentences. The consonant letters are the same; read their marks too.'},
 {id:'meaning',words:['alam','ilm'],answer:'ilm',hint:'Flag and knowledge use the same consonant letters. Knowledge begins with kasra and has sukūn on lām; flag has two fatḥas.'},
 {id:'shadda',words:['jaaf','maqass'],answer:'jaaf',hint:'Shadda marks a doubled consonant: the final f in dry and the final ṣ in scissors. Hear the complete words, with their marks.'},
];
export const BINDERS_TALK_WORDS=['kitab','mumazzaq','safha','jaaf','khayt','ghilaf','shukran'];
export function binderTurn(turn){const steps=[
 {prompt:'bdTorn',answer:'dpOffer',choices:['dpOffer','shukran'],cue:'Offer to help Farid finish the practice book.'},
 {prompt:'bdPages',answer:'dpNeed',choices:['dpNeed','dpOffer'],cue:'Ask a follow-up question about what is needed.'},
 {prompt:'bdThread',answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:'bdThread',cue:'Ask Farid to repeat the material. His request will actually play again.'},
 {prompt:'bdNeed',answer:'bdUseThread',choices:['bdUseCover','bdUseThread'],cue:'Confirm the material Farid just requested.'},
 {prompt:'bdCover',answer:'bdUseCover',choices:['bdUseThread','bdUseCover'],cue:'Confirm the cover as the next material. You can write the reply you already heard.'},
 {prompt:'bdReady',answer:'shukran',choices:['shukran','dpRepeat'],cue:'Thank Farid. The bound book goes back to Rafiq’s yard table.'},
 ];return steps[turn]||null;}
export const binderLine=(id,words)=>BINDERS_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenBinderReply=(turn,text,words)=>binderTurn(turn)?.choices.find(id=>normalizeModelReply(binderLine(id,words)?.ar)===normalizeModelReply(text))||null;
export const freshBinders=()=>({phase:'idle',leaves:[],dryModels:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],vowels:[],vowelModels:{},bookmark:null,returns:0,attempts:[]});
const resetTurn=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const phases=['idle','sorting','drying','binding','ready','reported'];
export function applyBindersEvent(s,e,demo=false){
 if(!e)return;const spec=binderTurn(s.turn),add=(list,id)=>{if(!list.includes(id))list.push(id);};
 if(e.type==='start'&&s.phase==='idle')s.phase='sorting';
 if(e.type==='sort'&&s.phase==='sorting'&&BINDER_LEAVES[s.leaves.length]?.id===e.id){s.leaves.push(e.id);if(s.leaves.length===3)s.phase='drying';}
 if(e.type==='dry-model'&&s.phase==='drying'&&['jaaf','mubtall'].includes(e.id))add(s.dryModels,e.id);
 if(e.type==='dry'&&s.phase==='drying'&&s.dryModels.length===2&&e.selected==='jaaf')s.phase='binding';
 if(s.phase==='binding'&&spec){
  if(e.type==='hear'&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&spec.repeat&&s.heard){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==spec.choices.length||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||!Number.isFinite(e.at)||e.at<=0||s.attempts.some(a=>a.token===e.token))return;
   const correct=e.selected===spec.answer;
   if(!demo)s.attempts=[...s.attempts,{turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-practice-book-exchange'}].slice(-40);
   if(correct){s.turn++;resetTurn(s);if(s.turn===6)s.phase='ready';}else s.supported=true;
  }
 }
 const vowel=BINDER_VOWELS.find(v=>v.id===e.id);
 if(e.type==='vowel-model'&&vowel&&vowel.words.includes(e.word)){s.vowelModels[vowel.id]??=[];add(s.vowelModels[vowel.id],e.word);}
 if(e.type==='vowel'&&vowel&&s.vowelModels[vowel.id]?.length===2&&e.selected===vowel.answer)add(s.vowels,vowel.id);
 if(e.type==='bookmark'&&['safha','ghilaf','hibr'].includes(e.word))s.bookmark=e.word;
 if(e.type==='return'&&s.phase==='reported')s.returns=Math.min(20,s.returns+1);
 if(e.type==='report'&&s.phase==='ready')s.phase='reported';
 if(e.type==='skip'&&demo){
  const level={sort:2,dry:3,talk:4}[e.id];
  if(level!==undefined&&phases.indexOf(s.phase)<level){s.leaves=BINDER_LEAVES.map(l=>l.id);s.phase=phases[level];if(level===4){s.turn=6;resetTurn(s);}}
  if(e.id==='vowels')s.vowels=BINDER_VOWELS.map(v=>v.id);
 }
}
export function validateBinders(v){
 if(v===undefined)return freshBinders();
 const fail=()=>{throw new Error('This Binders’ Lane record is invalid. Your current game has not changed.');};
 if(!v||!phases.includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>6||['heard','supported','replayed'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||!Number.isInteger(v.returns)||v.returns<0||v.returns>20||v.bookmark!==null&&!['safha','ghilaf','hibr'].includes(v.bookmark))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];},spec=binderTurn(v.turn),allReplies=[...new Set(Array.from({length:6},(_,i)=>binderTurn(i).choices).flat())];
 const leaves=list(v.leaves,BINDER_LEAVES.map(l=>l.id)),models=list(v.models,spec?.choices||[]),dryModels=list(v.dryModels,['jaaf','mubtall']),practised=list(v.practised,allReplies),vowels=list(v.vowels,BINDER_VOWELS.map(a=>a.id));
 if(leaves.some((id,i)=>id!==BINDER_LEAVES[i].id)||phases.indexOf(v.phase)>=2&&leaves.length!==3||v.phase==='sorting'&&leaves.length===3||v.phase==='idle'&&leaves.length||phases.indexOf(v.phase)<3&&(v.turn||practised.length||v.repetitions)||phases.indexOf(v.phase)>=4&&v.turn!==6||v.phase==='binding'&&v.turn===6||v.phase!=='binding'&&(v.heard||v.supported||v.replayed||models.length)||v.supported&&!v.heard||models.length&&!v.supported||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions)||v.returns&&v.phase!=='reported'||phases.indexOf(v.phase)<2&&dryModels.length)fail();
 if(!v.vowelModels||Array.isArray(v.vowelModels)||typeof v.vowelModels!=='object'||Object.keys(v.vowelModels).some(id=>!BINDER_VOWELS.some(a=>a.id===id)))fail();
 const vowelModels=Object.fromEntries(Object.entries(v.vowelModels).map(([id,a])=>[id,list(a,BINDER_VOWELS.find(w=>w.id===id).words)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>40||phases.indexOf(v.phase)<3&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const step=binderTurn(a?.turn);if(!step||!Number.isInteger(a.turn)||a.turn>v.turn||!step.choices.includes(a.selected)||!['written','selected'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-practice-book-exchange'};});
 return {phase:v.phase,leaves,dryModels,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,vowels,vowelModels,bookmark:v.bookmark,returns:v.returns,attempts};
}
export function bindersObjective(map,s=freshBinders()){
 if(map==='binderyard')return ({idle:'Meet Rafiq beside the press. His practice book needs its pages put back in order.',sorting:'Nasma keeps the surviving marked pages in the western paper store.',drying:'Take the ordered leaves to Muna’s drying rack in the eastern room.',binding:'The dry leaves are ready. Meet Farid in the northern binding workshop.',ready:'The bound practice book is back on the yard table. Tell Rafiq.',reported:'Rafiq remembers the repaired book. Study the mark board on the western paper lane, then meet Farid for the district trial.'})[s.phase];
 if(map==='paperstore')return 'Nasma’s two worktables hold the surviving leaves. Follow their existing marks and leave missing text blank.';
 if(map==='dryingroom')return 'Muna’s rack holds the ordered leaves. Compare wet and dry before returning to the binding workshop.';
 if(map==='bindingworkshop')return 'Meet Farid beside the press to finish the book.';
 if(map==='paperlane')return 'The supported board beside the rack compares complete words, short vowels and shadda.';
 if(map==='binderhome')return 'Salwa makes a small bookmark from a familiar word. You can return to change it.';
 return null;
}
