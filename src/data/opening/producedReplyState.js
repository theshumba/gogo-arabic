import{producedReplyDefinition}from'./producedReplyBindings.js';
export const PRODUCED_REPLY_LIMITS=Object.freeze({rows:24,attempts:12,text:240,token:80});
export const freshProducedReply=(mode='normal')=>{if(!['normal','demo'].includes(mode))throw Error('Reply mode');return{version:1,mode,rows:[]};};
export const producedReplyText=text=>typeof text==='string'&&text.length<=PRODUCED_REPLY_LIMITS.text&&!/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/u.test(text);
const shape=(value,keys)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join('|')===keys.sort().join('|');
const at=v=>Number.isSafeInteger(v)&&v>0;
export function validateProducedReply(value,{mode='normal'}={}){
 if(value===undefined)return freshProducedReply(mode);const fail=()=>{throw Error('Invalid optional reply record');};
 if(!shape(value,['version','mode','rows'])||value.version!==1||value.mode!==mode||!Array.isArray(value.rows)||value.rows.length>PRODUCED_REPLY_LIMITS.rows)fail();
 const keys=new Set(),tokens=new Set(),rows=value.rows.map(r=>{
  if(!shape(r,['key','binding','drafts','attempts','modelEnds'])||keys.has(r.key))fail();const d=producedReplyDefinition(r.key);keys.add(r.key);if(r.binding!==d.binding||!shape(r.drafts,['original','revised'])||[r.drafts.original,r.drafts.revised].some(t=>t!==null&&(!producedReplyText(t)||!t.trim()))||r.drafts.revised!==null&&r.drafts.original===null||!Array.isArray(r.attempts)||r.attempts.length>PRODUCED_REPLY_LIMITS.attempts||!Array.isArray(r.modelEnds)||r.modelEnds.length>Object.keys(d.models).length)fail();
  const ends=new Set(),modelEnds=r.modelEnds.map(e=>{if(!shape(e,['id','at'])||!d.models[e.id]||ends.has(e.id)||!at(e.at))fail();ends.add(e.id);return{...e};});
  const attempts=r.attempts.map(a=>{if(!shape(a,['token','at','profile','kind','support','comparison','matchedModel','transferFrom'])||typeof a.token!=='string'||!a.token||a.token.length>PRODUCED_REPLY_LIMITS.token||tokens.has(a.token)||!at(a.at)||!['beginner','letters','reader'].includes(a.profile)||a.kind!=='typed-text-practice'||!['assisted','independent-text-practice','demo'].includes(a.support)||mode==='demo'&&a.support!=='demo'||mode==='normal'&&a.support==='demo'||a.profile==='beginner'&&a.support==='independent-text-practice'||!['exact-target-model','exact-other-model','same-letters-as-target','unreviewed-wording'].includes(a.comparison)||a.matchedModel!==null&&!d.choices.includes(a.matchedModel)||a.comparison==='exact-target-model'&&a.matchedModel!==d.answer||a.comparison==='exact-other-model'&&(!a.matchedModel||a.matchedModel===d.answer)||!a.comparison.startsWith('exact-')&&a.matchedModel!==null||a.transferFrom!==null&&typeof a.transferFrom!=='string')fail();if(!modelEnds.some(e=>e.id===d.prompt&&e.at<=a.at))fail();tokens.add(a.token);return{...a};});
  return{key:r.key,binding:r.binding,drafts:{...r.drafts},attempts,modelEnds};
 });
 for(const r of rows)for(const a of r.attempts)if(a.transferFrom!==null){const prior=rows.find(p=>p.key===a.transferFrom),d=producedReplyDefinition(r.key);if(!prior||prior.key===r.key||a.support!=='independent-text-practice'||a.comparison!=='exact-target-model'||producedReplyDefinition(prior.key).answer!==d.answer||!prior.attempts.some(p=>p.at< a.at&&p.support==='independent-text-practice'&&p.comparison==='exact-target-model'))fail();}
 return{version:1,mode,rows};
}
export function producedReplyReduce(state,event){
 const s=validateProducedReply(state,{mode:state?.mode||'normal'}),row=s.rows.find(r=>r.key===event.key);if(event.mode!==s.mode)return state;let d;try{d=producedReplyDefinition(event.key);}catch{return state;}if(event.binding!==d.binding)return state;
 if(event.type==='open'){if(row||s.rows.length===PRODUCED_REPLY_LIMITS.rows)return state;s.rows.push({key:d.key,binding:d.binding,drafts:{original:null,revised:null},attempts:[],modelEnds:[]});return s;}if(!row)return state;
 if(event.type==='draft'&&producedReplyText(event.text)&&event.text.trim()){if(row.drafts.original===null)row.drafts.original=event.text;else if(row.drafts.original!==event.text)row.drafts.revised=event.text;else return state;}
 else if(event.type==='model-end'&&d.models[event.id]&&at(event.at)){if(row.modelEnds.some(e=>e.id===event.id))return state;row.modelEnds.push({id:event.id,at:event.at});}
 else if(event.type==='attempt'&&row.attempts.length<PRODUCED_REPLY_LIMITS.attempts){if(s.rows.some(r=>r.attempts.some(a=>a.token===event.attempt?.token)))return state;row.attempts.push(event.attempt);}
 else return state;try{return validateProducedReply(s,{mode:s.mode});}catch{return state;}
}
// Save validation checks earlier read teaching without changing any learning state.
export function validateProducedReplyForRoot(root,{mode='normal'}={}){const leaf=validateProducedReply(root?.producedReply,{mode});if(mode==='normal')for(const row of leaf.rows){const d=producedReplyDefinition(row.key);for(const a of row.attempts)if(a.support==='independent-text-practice'&&d.words.some(id=>{const taught=root.opening?.words?.[id]?.modalities?.read?.taughtAt;return!Number.isFinite(taught)||taught<=0||taught>a.at;}))throw Error('Optional text record has no earlier read teaching');}return leaf;}
