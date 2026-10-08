// Bounded authored responses, shared by new native journeys. No raw text or spoken score is stored.
export const freshNativeDialogue=()=>({turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],attempts:[]});
export const clearNativeDialogue=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export const uniqueNativeId=(list,id)=>{if(!list.includes(id))list.push(id);};
export function applyNativeDialogue(s,e,c,{demo=false,task}={}){
 const t=c?.turns[s.turn];
 if(!t||e.map!==c.map||e.person!==c.person||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision)return {changed:false};
 if(e.type==='hear'){s.heard=true;return {changed:true};}
 if(!s.heard)return {changed:false};
 if(e.type==='help'){s.supported=true;return {changed:true};}
 if(e.type==='model'&&t.choices.includes(e.line)){
  s.supported=true;uniqueNativeId(s.models,e.line);if(!demo)uniqueNativeId(s.practised,e.line);return {changed:true};
 }
 if(e.type==='replay'&&e.line===t.repeat&&!s.replayed){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);return {changed:true};}
 if(e.type!=='answer'||!t.choices.includes(e.selected)||!['selected','written'].includes(e.mode))return {changed:false};
 if(e.mode==='selected'&&s.models.length!==t.choices.length||e.mode==='written'&&(!t.familiarWrite||!demo&&!t.choices.every(id=>s.practised.includes(id)))||t.repeat&&e.selected===t.answer&&!s.replayed)return {changed:false};
 if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return {changed:false};
 const correct=e.selected===t.answer;
 if(!demo)s.attempts=[...s.attempts,{id:c.id,turn:s.turn,revision:s.revision,variant:s.variant,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task}].slice(-64);
 if(correct){s.turn++;clearNativeDialogue(s);}else s.supported=true;
 return {changed:true,correct,finished:correct&&s.turn===c.turns.length};
}
export function validateNativeDialogue(v,c,{fail,allChoices,specForAttempt,attemptAllowed,task,demo=false}){
 const list=(a,allowed)=>{
  if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];
 };
 if(!Number.isInteger(v.turn)||v.turn<0||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||['heard','supported','replayed'].some(k=>typeof v[k]!=='boolean'))fail();
 const t=c?.turns[v.turn];if(c?!t:v.turn!==0||v.heard||v.models?.length||v.supported||v.replayed)fail();
 const models=list(v.models,t?.choices||[]),practised=list(v.practised,allChoices);
 if(models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!t?.repeat||!v.heard||!v.repetitions))fail();
 if(!Array.isArray(v.attempts)||v.attempts.length>64||demo&&(practised.length||v.attempts.length))fail();
 const tokens=new Set();const attempts=v.attempts.map(a=>{
  const spec=specForAttempt(a),step=spec?.turns[a?.turn];
  if(!step||!Number.isInteger(a.turn)||!attemptAllowed(a)||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.mode==='written'&&!step.familiarWrite||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0||a.task!==task)fail();
  tokens.add(a.token);return {id:a.id,turn:a.turn,revision:a.revision,variant:a.variant,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task};
 });
 return {turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,attempts};
}
