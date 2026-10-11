import{normalizeModelReply}from'../data/opening/modelReply.js';import{producedReplyText,PRODUCED_REPLY_LIMITS}from'../data/opening/producedReplyState.js';
const active=new Set();
export const producedReplySuspendAll=()=>{for(const c of active)c.interrupt();};
export function producedReplyComparison(definition,text){const exact=t=>t.normalize('NFC').replace(/\s+/gu,' ').trim(),matched=definition.choices.find(id=>exact(text)===exact(definition.models[id].ar));return{comparison:matched===definition.answer?'exact-target-model':matched?'exact-other-model':normalizeModelReply(text)===normalizeModelReply(definition.models[definition.answer].ar)?'same-letters-as-target':'unreviewed-wording',matchedModel:matched||null};}
export function createProducedReplyController({definition,audio,onEvent=()=>false,onChange=()=>{},clock=Date.now,token=()=>crypto.randomUUID()}={}){
 if(!definition||active.size>=8)throw Error('Optional reply practice unavailable. Continue the exchange.');let closed=false,generation=0,receipt=null;
 let state={busy:false,support:!definition.independentAllowed,assisted:!definition.independentAllowed,questionEnded:false,draft:'',attempt:null,compared:false,followupEnded:false,note:'Optional text practice. Return to the conversation at any time.'};
 const emit=()=>{if(!closed)onChange({...state});},persist=e=>{try{return Boolean(onEvent({...e,key:definition.key,binding:definition.binding,mode:definition.mode,contextToken:definition.contextToken}));}catch{return false;}},proof=(type,payload)=>{const receiptID=token();receipt={receiptID,type,...payload,contextToken:definition.contextToken};const accepted=persist({type,receipt:receiptID});receipt=null;return accepted;};
 const c={
  definition,snapshot:()=>({...state}),open(){return persist({type:'open'});},consume(id,type){if(!receipt||receipt.receiptID!==id||receipt.type!==type)return null;const result=receipt;receipt=null;return result;},
  draft(text,{restored=false}={}){if(closed||state.busy||!producedReplyText(text))return false;state.draft=text;state.compared=false;state.attempt=null;if(restored)state.assisted=true;emit();return true;},
  support(show){if(closed)return;state.support=Boolean(show);if(show)state.assisted=true;emit();},
  freshAttempt(){if(closed||state.busy)return;state.draft='';state.attempt=null;state.compared=false;state.assisted=state.support||!definition.independentAllowed;emit();},
  keep(){if(closed||state.busy||!state.draft.trim())return false;const ok=persist({type:'draft',text:state.draft});state.note=ok?'Draft kept in this mode’s local save and exported game backup.':'Draft was not kept. The record may be full or this exchange has changed.';emit();return ok;},
  submit(){if(closed||state.busy||!state.questionEnded||!state.draft.trim())return false;const at=clock(),comparison=producedReplyComparison(definition,state.draft),attempt={token:token(),at,profile:definition.profile,kind:'typed-text-practice',support:definition.mode==='demo'?'demo':state.assisted||!definition.independentAllowed?'assisted':'independent-text-practice',...comparison,transferFrom:null};const ok=proof('attempt',{attempt});if(ok){state.attempt=attempt;state.note='Reply retained as text practice. Hear the authored model, then compare.';}else state.note='Reply was not retained. Return to the exchange or keep a draft.';emit();return ok;},
  async hear(role='question',selected){
   if(closed||state.busy)return false;const id=role==='question'?definition.prompt:role==='clarification'?definition.clarification:role==='followup'?definition.followup:role==='reply'?selected||definition.answer:null;if(!id||!definition.models[id]||role==='reply'&&!definition.choices.includes(id))return false;
   const chosen=id;
   if(role==='reply'||definition.choices.includes(chosen))state.assisted=true;const epoch=++generation;state.busy=true;state.note='';emit();try{if(!audio?.play)throw Error('This canonical model is unavailable.');await audio.play(definition.models[chosen].id);if(closed||epoch!==generation)return false;if(!proof('model-end',{id:chosen,at:clock()})){state.note='This exchange changed. No playback practice was retained.';return false;}if(role==='question')state.questionEnded=true;if(role==='followup')state.followupEnded=true;return true;}catch(e){if(!closed&&epoch===generation)state.note=e.message||'The model did not finish.';return false;}finally{if(!closed&&epoch===generation){state.busy=false;emit();}}
  },
  async compare(){if(!state.attempt)return false;const epoch=generation,ok=await c.hear('reply',definition.answer);if(ok&&!closed&&generation===epoch+1){state.compared=true;state.note='Compare your text with the unchanged authored model. Acceptable variants await native review.';emit();}return ok;},
  interrupt(){generation++;receipt=null;if(state.busy)try{audio?.stop?.();}catch{}state.busy=false;state.questionEnded=false;state.attempt=null;state.compared=false;state.followupEnded=false;state.assisted=true;state.note='Practice paused. Return or hear the question again.';emit();},
  destroy(){if(closed)return;c.interrupt();closed=true;state.draft='';state.attempt=null;receipt=null;active.delete(c);},
 };
 active.add(c);return c;
}
