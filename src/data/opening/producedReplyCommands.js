import{producedReplyCoastalBinding,producedReplyDefinition}from'./producedReplyBindings.js';import{producedReplyReduce,freshProducedReply}from'./producedReplyState.js';
export function canonicalProducedReplyCommand(root,event,{moment,demo=false,physical={},controller}={}){
 const binding=producedReplyCoastalBinding(root,moment,{demo,physical});if(!binding||binding.key!==event?.key||binding.binding!==event.binding||binding.mode!==event.mode||binding.contextToken!==event.contextToken)return null;
 const base={key:binding.key,binding:binding.binding,mode:binding.mode};if(event.type==='open')return{type:'open',...base};if(event.type==='draft')return{type:'draft',...base,text:event.text};
 if(!['model-end','attempt'].includes(event.type)||controller?.definition.contextToken!==binding.contextToken)return null;const receipt=controller.consume(event.receipt,event.type);if(!receipt||receipt.contextToken!==binding.contextToken)return null;
 if(event.type==='model-end')return{type:event.type,...base,id:receipt.id,at:receipt.at};
 const attempt=receipt.attempt;if(!attempt||attempt.profile!==binding.profile||attempt.support==='independent-text-practice'&&!binding.independentAllowed||binding.mode==='demo'&&attempt.support!=='demo')return null;
 if(attempt.support==='independent-text-practice'&&attempt.comparison==='exact-target-model'){
  const prior=root.producedReply?.rows.find(r=>r.key!==binding.key&&producedReplyDefinition(r.key).answer===binding.answer&&r.attempts.some(a=>a.at<attempt.at&&a.support==='independent-text-practice'&&a.comparison==='exact-target-model'));
  // Require the same authored target model in a genuinely different saved context.
  if(prior){attempt.transferFrom=prior.key;}
 }
 return{type:'attempt',...base,attempt};
}
export const producedReplyCommand=(event,options)=>(dispatch,getState)=>{const root=getState(),canonical=canonicalProducedReplyCommand(root,event,options);if(!canonical)return false;const before=root.producedReply||freshProducedReply(options.demo?'demo':'normal'),next=producedReplyReduce(before,canonical);if(next===before){const row=before.rows.find(r=>r.key===canonical.key);return Boolean(row&&(canonical.type==='open'||canonical.type==='model-end'&&row.modelEnds.some(e=>e.id===canonical.id)||canonical.type==='draft'&&typeof canonical.text==='string'&&[row.drafts.original,row.drafts.revised].includes(canonical.text)));}dispatch({type:'producedReply/apply',payload:canonical});return getState().producedReply!==root.producedReply;};
